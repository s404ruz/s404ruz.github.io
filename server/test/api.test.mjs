// Serverni vaqtinchalik bo'sh baza bilan kompyuterda ishga tushirib, to'liq yo'lni tekshiradi: npm test
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cwd = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const wrangler = path.join(cwd, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
const PORT = 8799;
const URL_ = `http://127.0.0.1:${PORT}`;
const HOOK = 'test-webhook-secret';
const TEACHER = 1000;
const db = mkdtempSync(path.join(tmpdir(), 'megabit-test-'));
const env = { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' };
let server;

// Soxta Notion: bitta bazada 60 ta savol (ikki bo'lakda keladi), biri nuqsonli
const text = (s, code = false) => [{ plain_text: s, annotations: { code } }];
let notionRows = [];
const makeRow = (i, lesson) => ({
  id: `aaaa-${i}`,
  properties: {
    Savol: { title: [...text(`Savol ${i} `), ...text('cout', true)] }, Dars: { number: lesson },
    A: { rich_text: text('bir') }, B: { rich_text: text('ikki') }, C: { rich_text: text('uch') }, D: { rich_text: [] },
    Javob: { multi_select: i % 2 ? [{ name: 'A' }] : [{ name: 'B' }, { name: 'C' }] }, Izoh: { rich_text: text('SIRLI IZOH') }, Kod: { rich_text: text('int x;\n') },
  },
});
const notion = createServer((req, res) => {
  let raw = '';
  req.on('data', (d) => (raw += d)).on('end', () => {
    const send = (status, v) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(v)); };
    if (req.headers.authorization !== 'Bearer test-notion') return send(401, {});
    if (req.method === 'GET') return req.url.endsWith('/43abf1d8d31f816cbd6cdbffff97bf76') ? send(404, {}) : send(200, { data_sources: [{ id: 'ds' }] });
    const start = Number(JSON.parse(raw).start_cursor ?? 0);
    send(200, { results: notionRows.slice(start, start + 50), has_more: start + 50 < notionRows.length, next_cursor: String(start + 50) });
  });
});
let log = '';

before(async () => {
  await new Promise((r) => notion.listen(0, '127.0.0.1', r));
  execFileSync(process.execPath, [wrangler, 'd1', 'migrations', 'apply', 'megabit', '--local', '--persist-to', db], { cwd, env, stdio: 'pipe' });
  server = spawn(process.execPath, [wrangler, 'dev', '--port', String(PORT), '--persist-to', db,
    '--var', `WEBHOOK_SECRET:${HOOK}`, '--var', `TEACHER_IDS:${TEACHER}`, '--var', 'BOT_USERNAME:test_bot',
    '--var', 'NOTION_TOKEN:test-notion', '--var', `NOTION_API:http://127.0.0.1:${notion.address().port}`,
    '--var', 'ALLOWED_ORIGINS:https://megabit.uz'], { cwd, env });
  server.stdout.on('data', (d) => (log += d));
  server.stderr.on('data', (d) => (log += d));
  for (let i = 0; i < 120; i++) {
    try { await fetch(URL_); return; } catch { await new Promise((r) => setTimeout(r, 500)); }
  }
  throw new Error('Server ishga tushmadi:\n' + log);
});

after(() => {
  notion.close();
  if (process.platform === 'win32') execFileSync('taskkill', ['/PID', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  else server.kill();
  try { rmSync(db, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* vaqtinchalik papka */ }
});

async function call(method, url, { token, body, headers } = {}) {
  const res = await fetch(URL_ + url, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...headers },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, headers: res.headers, data: await res.json().catch(() => null) };
}
const bot = (id, text, { secret = HOOK, name = `TG${id}`, type = 'private' } = {}) =>
  fetch(`${URL_}/telegram/webhook`, {
    method: 'POST',
    headers: { 'X-Telegram-Bot-Api-Secret-Token': secret },
    body: JSON.stringify({ message: { text, chat: { id, type }, from: { id, first_name: name } } }),
  });
const botCode = async (id, req, o) => (await (await bot(id, `/start ${req.id}`, o)).json()).text.match(/<code>(\d{6})<\/code>/)?.[1];
async function login(id, name) {
  const req = (await call('POST', '/auth/start')).data;
  const code = await botCode(id, req, { name });
  const r = await call('POST', '/auth/verify', { body: { id: req.id, secret: req.secret, code } });
  assert.equal(r.status, 200, JSON.stringify(r.data));
  return r.data.token;
}
const wrong = (c) => (c === '000000' ? '111111' : '000000');

test('kirish: kod faqat boshlagan brauzerda va bir marta ishlaydi', async () => {
  const req = (await call('POST', '/auth/start')).data;
  assert.match(req.link, /^https:\/\/t\.me\/test_bot\?start=/);
  const verify = (over) => call('POST', '/auth/verify', { body: { id: req.id, secret: req.secret, code: '123456', ...over } });
  assert.equal((await verify()).status, 400, 'Start bosilmagan');

  const code = await botCode(5, req);
  assert.match(code, /^\d{6}$/);
  assert.equal((await verify({ code, secret: 'boshqa-brauzer' })).status, 410);
  assert.equal((await verify({ code: wrong(code) })).status, 400);
  assert.equal(await botCode(6, req), undefined, 'boshqa hisob havolani egallay olmaydi');
  const ok = await verify({ code });
  assert.equal(ok.status, 200);
  assert.equal((await verify({ code })).status, 410, 'ikkinchi marta ishlamaydi');

  const token = ok.data.token;
  assert.deepEqual((await call('GET', '/me', { token })).data, { firstName: 'TG5', teacher: false, memberships: [], exams: [] });
  await call('POST', '/auth/logout', { token });
  assert.equal((await call('GET', '/me', { token })).status, 401);
});

test('kirish: 5 ta xato urinishdan keyin to\'g\'ri kod ham o\'tmaydi', async () => {
  const req = (await call('POST', '/auth/start')).data;
  const code = await botCode(7, req);
  const go = (c) => call('POST', '/auth/verify', { body: { id: req.id, secret: req.secret, code: c } });
  const tries = await Promise.all(Array.from({ length: 8 }, () => go(wrong(code))));
  assert.ok(tries.every((t) => t.status !== 200));
  assert.equal((await go(code)).status, 410);
});

test('webhook: begona so\'rov va guruh chatlari rad etiladi', async () => {
  assert.equal((await bot(5, '/id', { secret: 'xato' })).status, 403);
  assert.equal(await (await bot(5, '/id', { type: 'group' })).text(), 'ok');
  assert.match((await (await bot(5, '/id')).json()).text, /<code>5<\/code>/);
});

test('ruxsatlar va CORS', async () => {
  assert.equal((await call('GET', '/me')).status, 401);
  const token = await login(20, 'Ali');
  for (const [m, u] of [['GET', '/teacher/groups'], ['POST', '/teacher/groups'], ['DELETE', '/teacher/students/1'], ['POST', '/teacher/links/1/approve']]) {
    assert.equal((await call(m, u, { token })).status, 403, `${m} ${u}`);
  }
  const cors = async (Origin) => (await call('GET', '/me', { headers: { Origin } })).headers.get('access-control-allow-origin');
  assert.equal(await cors('https://megabit.uz'), 'https://megabit.uz');
  assert.equal(await cors('https://yomon.example'), null);
});

test('guruh: ro\'yxat, ism tanlash, tasdiqlash, uzish', async () => {
  const t = await login(TEACHER, 'Ustoz');
  const T = (m, u, body) => call(m, '/teacher' + u, { token: t, body });
  const g = (await T('POST', '/groups', { name: ' 921-22  guruh ' })).data;
  assert.equal(g.name, '921-22 guruh');
  assert.match(g.code, /^[A-HJKMNP-Z2-9]{6}$/);

  const names = ["Aliyev Vali", "O'rinov Sardor", '  Aliyev   Vali ', '', '12345'];
  assert.deepEqual((await T('POST', `/groups/${g.id}/students`, { names })).data, { added: 3, skipped: 0 });
  assert.deepEqual((await T('POST', `/groups/${g.id}/students`, { names: ['Aliyev Vali', 'Karimova Nodira'] })).data, { added: 1, skipped: 1 });

  const [a, b] = [await login(31, 'A'), await login(32, 'B')];
  assert.equal((await call('POST', '/join/lookup', { token: a, body: { code: 'ZZZZZZ' } })).status, 404);
  const list = (await call('POST', '/join/lookup', { token: a, body: { code: g.code.toLowerCase() } })).data;
  assert.equal(list.students.length, 4);
  const id = (n) => list.students.find((s) => s.name === n).id;
  const claim = (token, studentId, code = g.code) => call('POST', '/join/claim', { token, body: { code, studentId } });

  // Boshqa guruhning talabasini shu guruh kodi bilan tanlab bo'lmaydi
  const g2 = (await T('POST', '/groups', { name: 'Boshqa' })).data;
  await T('POST', `/groups/${g2.id}/students`, { names: ['Begona'] });
  const other = (await T('GET', `/groups/${g2.id}`)).data.students[0].id;
  assert.equal((await claim(a, other)).status, 409);

  // Ikkalasi bitta ismni tanladi: birdan tasdiqlash bahsli ismga tegmaydi
  assert.equal((await claim(a, id('Karimova Nodira'))).status, 200);
  assert.equal((await claim(a, id('Aliyev Vali'))).status, 200, 'tasdiqlanguncha almashtirish mumkin');
  assert.equal((await claim(b, id('Aliyev Vali'))).status, 200);
  assert.deepEqual((await T('POST', `/groups/${g.id}/approve-all`)).data, { approved: 0 });
  let full = (await T('GET', `/groups/${g.id}`)).data;
  assert.equal(full.links.length, 2);
  const linkOf = (n) => full.links.find((l) => l.telegramName === n).id;
  assert.equal((await T('POST', `/links/${linkOf('A')}/approve`)).status, 200);
  full = (await T('GET', `/groups/${g.id}`)).data;
  assert.deepEqual(full.links.map((l) => [l.telegramName, l.status]), [['A', 'approved']]);

  assert.equal((await claim(b, id('Aliyev Vali'))).status, 409, 'band ism');
  assert.equal((await claim(a, id('Karimova Nodira'))).status, 409, 'tasdiqlangan hisob ism almashtira olmaydi');
  assert.equal((await call('DELETE', `/links/${linkOf('A')}`, { token: a })).status, 404, 'tasdiqlanganni talaba uza olmaydi');

  await claim(b, id("O'rinov Sardor"));
  const mine = (await call('GET', '/me', { token: b })).data.memberships[0];
  assert.deepEqual([mine.group, mine.student, mine.status], ['921-22 guruh', "O'rinov Sardor", 'pending']);
  assert.equal((await call('DELETE', `/links/${mine.id}`, { token: a })).status, 404, 'birovning tanlovi');
  assert.deepEqual((await T('POST', `/groups/${g.id}/approve-all`)).data, { approved: 1 });

  // Uzilgach ism yana bo'shaydi; kod almashsa eskisi ishlamaydi
  assert.equal((await T('DELETE', `/links/${linkOf('A')}`)).status, 200);
  assert.equal((await claim(b, id('Aliyev Vali'))).status, 409);
  await T('PATCH', `/groups/${g.id}`, { newCode: true });
  assert.equal((await claim(a, id('Aliyev Vali'))).status, 404);

  assert.equal((await T('PATCH', `/students/${id('12345')}`, { name: 'Aliyev Vali' })).status, 409, 'takror ism');
  assert.equal((await T('PATCH', `/students/${id('12345')}`, { name: 'Yangi Talaba' })).status, 200);
  assert.equal((await T('DELETE', `/students/${id("O'rinov Sardor")}`)).status, 200);
  assert.deepEqual((await call('GET', '/me', { token: b })).data.memberships, []);

  await T('PATCH', `/groups/${g.id}`, { archived: true });
  const groups = (await T('GET', '/groups')).data.groups;
  assert.deepEqual(groups.map((x) => [x.name, x.archived, x.students, x.linked]), [['Boshqa', 0, 1, 0], ['921-22 guruh', 1, 3, 0]]);
});

test('savollar banki: bo\'laklab o\'qish, nuqsonlilarni tashlash, o\'chirilganini olib tashlash', async () => {
  const t = await login(TEACHER, 'Ustoz');
  const sync = (body) => call('POST', '/teacher/bank/sync', { token: t, body });
  const full = async () => {
    const a = (await sync({ source: 'nazorat', course: 'dasturlash-1' })).data;
    return a.cursor ? [a, (await sync({ source: 'nazorat', course: 'dasturlash-1', cursor: a.cursor, run: a.run })).data] : [a];
  };
  notionRows = Array.from({ length: 60 }, (_, i) => makeRow(i, i < 55 ? 1 : 2));
  notionRows[3].properties.Javob.multi_select = [{ name: 'D' }]; // D varianti bo'sh
  const [a, b] = await full();
  assert.deepEqual([a.count, a.skipped.length, b.count, b.cursor], [49, 1, 10, null]);
  const bank = async () => (await call('GET', '/teacher/bank', { token: t })).data.bank;
  assert.deepEqual(await bank(), [{ source: 'nazorat', course: 'dasturlash-1', lesson: 1, count: 54 }, { source: 'nazorat', course: 'dasturlash-1', lesson: 2, count: 5 }]);
  notionRows = notionRows.slice(50);
  await full();
  assert.deepEqual((await bank()).map((x) => x.count), [5, 5]);
  assert.equal((await sync({ source: 'nazorat', course: 'dasturlash-2' })).status, 502, 'ulanmagan baza');
  assert.equal((await sync({ source: 'boshqa', course: 'dasturlash-1' })).status, 400);
});

test('dars testi: kirish, javoblar, vaqt, natija', async () => {
  const t = await login(TEACHER, 'Ustoz');
  const T = (m, u, body) => call(m, '/teacher' + u, { token: t, body });
  const g = (await T('POST', '/groups', { name: 'Test guruhi' })).data;
  await T('POST', `/groups/${g.id}/students`, { names: ['Ali', 'Bek', 'Gul'] });
  const roster = Object.fromEntries((await T('GET', `/groups/${g.id}`)).data.students.map((s) => [s.name, s.id]));
  const ali = await login(41, 'Ali');
  await call('POST', '/join/claim', { token: ali, body: { code: g.code, studentId: roster.Ali } });

  const opts = { title: 'Nazorat 1', groupId: g.id, source: 'nazorat', course: 'dasturlash-1', lessons: [1, 2], count: 6, minutes: 10, showAnswers: true };
  assert.equal((await T('POST', '/exams', { ...opts, count: 99 })).status, 400, 'savol yetmaydi');
  assert.equal((await T('POST', '/exams', { ...opts, lessons: [] })).status, 400);
  const id = (await T('POST', '/exams', opts)).data.id;
  const monitor = async () => (await T('GET', `/exams/${id}`)).data;
  const code = (await monitor()).exam.code;

  const join = (token) => call('POST', '/exam/join', { token, body: { code } });
  assert.equal((await join(ali)).status, 403, 'tasdiqlanmagan');
  await T('POST', `/groups/${g.id}/approve-all`);
  assert.equal((await join(await login(42, 'Begona'))).status, 403, 'guruhda emas');
  assert.deepEqual((await call('GET', '/me', { token: ali })).data.exams, [{ code, title: 'Nazorat 1' }]);
  let a = (await join(ali)).data.token;

  const view = async (token) => (await call('GET', '/exam', { token })).data;
  const answer = (token, qid, keys) => call('POST', '/exam/answer', { token, body: { id: qid, keys } });
  let v = await view(a);
  assert.deepEqual([v.status, v.questions, v.total, v.student], ['waiting', [], 6, 'Ali'], 'boshlanmasdan savol ko\'rinmaydi');
  assert.equal((await answer(a, 0, ['A'])).status, 410);
  assert.equal((await call('POST', '/exam/submit', { token: a })).status, 401, 'boshlanmagan testni topshirib bo\'lmaydi');

  // Telefonsiz talaba: kod bir marta va faqat o'z guruhida ishlaydi
  const pass = (await T('POST', `/exams/${id}/pass`, { studentId: roster.Bek })).data.pass;
  const enter = (p) => call('POST', '/exam/enter', { body: { code, pass: p } });
  assert.equal((await enter('AAAAAA')).status, 403);
  const b = (await enter(pass.toLowerCase())).data.token;
  assert.ok(b);
  assert.equal((await enter(pass)).status, 403, 'ikkinchi marta');
  assert.equal((await T('POST', `/exams/${id}/pass`, { studentId: 999999 })).status, 409);

  assert.equal((await T('POST', `/exams/${id}/start`)).status, 200);
  assert.equal((await T('POST', `/exams/${id}/start`)).status, 409);
  v = await view(a);
  assert.equal(v.questions.length, 6);
  assert.ok(!JSON.stringify(v).match(/SIRLI|"answer"/), 'test paytida javob va izoh yuborilmaydi');
  assert.deepEqual((await view(a)).questions, v.questions, 'tartib doimiy');
  assert.equal(v.questions[0].question.includes('`cout`'), true);

  // Ali hammasini to'g'ri, bittasini avval xato belgilaydi; Bek bitta savolga yarim javob beradi
  const right = (q) => (q.multi ? ['C', 'B'] : ['A']);
  await answer(a, v.questions[0].id, v.questions[0].multi ? ['A'] : ['B']);
  const saved = await Promise.all(v.questions.map((q) => answer(a, q.id, right(q))));
  assert.ok(saved.every((r) => r.status === 200), 'parallel javoblar');
  assert.equal((await answer(a, 0, ['Z'])).status, 400);
  assert.equal((await answer(a, 1000, ['A'])).status, 400);
  const multi = v.questions.find((q) => q.multi);
  if (multi) await answer(b, multi.id, ['B']);
  else await answer(b, v.questions[0].id, ['B']);

  let m = await monitor();
  assert.deepEqual(m.students.map((s) => [s.name, s.joined, s.answered, s.correct]), [['Ali', true, 6, null], ['Bek', true, 1, null], ['Gul', false, 0, null]]);

  // Boshqa qurilma: test o'sha yerda davom etadi, eskisi uziladi
  const a2 = (await join(ali)).data.token;
  assert.equal((await call('GET', '/exam/state', { token: a })).status, 401);
  a = a2;
  assert.equal(Object.keys((await view(a)).answers).length, 6, 'javoblar saqlangan');

  assert.equal((await call('POST', '/exam/submit', { token: a })).status, 200);
  assert.equal((await answer(a, 0, ['A'])).status, 410, 'topshirgach o\'zgarmaydi');
  v = await view(a);
  assert.deepEqual([v.submitted, v.correct, v.questions], [true, null, []]);
  m = await monitor();
  assert.equal((await T('POST', `/attempts/${m.students[0].attemptId}/reopen`)).status, 200);
  assert.equal((await view(a)).submitted, false);

  const before = m.exam.endsAt;
  await T('POST', `/exams/${id}/extend`, { minutes: 5 });
  assert.equal((await call('GET', '/exam/state', { token: b })).data.endsAt, before + 300);

  await T('POST', `/exams/${id}/finish`);
  v = await view(a);
  assert.deepEqual([v.status, v.correct, v.total], ['finished', 6, 6]);
  assert.ok(v.questions.every((q) => q.answer.length && q.explanation));
  m = await monitor();
  assert.deepEqual(m.students.map((s) => s.correct), [6, 0, null]);
  assert.equal((await enter(pass)).status, 410);
  assert.equal((await join(ali)).status, 200, 'qatnashgan talaba natijasini keyin ham ko\'radi');
  assert.equal((await T('POST', `/exams/${id}/extend`, { minutes: 5 })).status, 409);
  assert.deepEqual((await call('GET', '/me', { token: ali })).data.exams, []);

  // Javoblar yashirilgan test; tokensiz va talaba tokeni bilan o'qituvchi bo'limi yopiq
  const id2 = (await T('POST', '/exams', { ...opts, showAnswers: false })).data.id;
  const code2 = (await T('GET', `/exams/${id2}`)).data.exam.code;
  const s2 = (await call('POST', '/exam/join', { token: ali, body: { code: code2 } })).data.token;
  await T('POST', `/exams/${id2}/start`);
  await T('POST', `/exams/${id2}/finish`);
  v = await view(s2);
  assert.deepEqual([v.correct, v.questions], [0, []]);
  assert.equal((await call('GET', `/teacher/exams/${id}`, { token: ali })).status, 403);
  assert.equal((await call('GET', `/teacher/exams/${id}`, { token: a })).status, 401);
  assert.equal((await T('DELETE', `/exams/${id2}`)).status, 200);
  assert.equal((await T('GET', '/exams')).data.exams.length, 1);
});
