// Serverni vaqtinchalik bo'sh baza bilan kompyuterda ishga tushirib, to'liq yo'lni tekshiradi: npm test
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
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
let log = '';

before(async () => {
  execFileSync(process.execPath, [wrangler, 'd1', 'migrations', 'apply', 'megabit', '--local', '--persist-to', db], { cwd, env, stdio: 'pipe' });
  server = spawn(process.execPath, [wrangler, 'dev', '--port', String(PORT), '--persist-to', db,
    '--var', `WEBHOOK_SECRET:${HOOK}`, '--var', `TEACHER_IDS:${TEACHER}`, '--var', 'BOT_USERNAME:test_bot',
    '--var', 'ALLOWED_ORIGINS:https://megabit.uz'], { cwd, env });
  server.stdout.on('data', (d) => (log += d));
  server.stderr.on('data', (d) => (log += d));
  for (let i = 0; i < 120; i++) {
    try { await fetch(URL_); return; } catch { await new Promise((r) => setTimeout(r, 500)); }
  }
  throw new Error('Server ishga tushmadi:\n' + log);
});

after(() => {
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
  assert.deepEqual((await call('GET', '/me', { token })).data, { firstName: 'TG5', teacher: false, memberships: [] });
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
