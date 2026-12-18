// Serverni internetga chiqaradi va Telegram botga ulaydi: `npm run ulash` (server papkasida).
// Oldin: `npx wrangler login` va server/.env ichida BOT_TOKEN. Qayta ishga tushirish xavfsiz, baza o'chmaydi.
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { appendFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const server = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.join(server, '.env');
const tomlFile = path.join(server, 'wrangler.toml');
const siteFile = path.join(server, '..', 'src', 'data', 'site.json');
const wranglerJs = path.join(server, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const step = (t) => console.log(`\n▸ ${t}`);
function fail(t) {
  console.error(`\n✗ ${t}`);
  process.exit(1);
}

/** Natijasi kerak bo'lsa `capture`, aks holda chiqishi ekranga ko'rinadi. Tokenlar wrangler'ga muhit orqali berilmaydi. */
function wrangler(args, { capture = false, input, env } = {}) {
  const { BOT_TOKEN, NOTION_TOKEN, ...clean } = process.env;
  const r = spawnSync(process.execPath, [wranglerJs, ...args], {
    cwd: server,
    encoding: 'utf8',
    input,
    env: { ...clean, ...env },
    stdio: [input === undefined ? (capture ? 'ignore' : 'inherit') : 'pipe', capture ? 'pipe' : 'inherit', capture ? 'pipe' : 'inherit'],
  });
  if (r.status !== 0) fail(`wrangler ${args.slice(0, 2).join(' ')} bajarilmadi.\n${capture ? r.stderr || r.stdout : ''}`);
  return r.stdout ?? '';
}

const token = process.env.BOT_TOKEN?.trim();
if (!token) fail('server/.env faylida BOT_TOKEN yo\'q. Uni @BotFather beradi: BOT_TOKEN=123456:ABC...');

/** Xato matnlarida token ko'rinmasligi uchun URL hech qachon chop etilmaydi. */
async function telegram(method, body = {}) {
  let data;
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    data = await res.json();
  } catch {
    fail("Telegram'ga ulanib bo'lmadi. Internetni tekshiring.");
  }
  if (!data.ok) fail(`Telegram ${method}: ${data.description}`);
  return data.result;
}

step('Bot tekshirilmoqda');
const bot = await telegram('getMe');
console.log(`  @${bot.username}`);

let teacherIds = process.env.TEACHER_IDS?.trim();
if (!teacherIds) {
  step("O'qituvchi hisobini aniqlash");
  await telegram('deleteWebhook');
  let { update_id: offset } = (await telegram('getUpdates', { offset: -1 })).at(-1) ?? { update_id: 0 };
  console.log(`  Telegram'da @${bot.username} botini ochib, Start bosing yoki istalgan xabar yozing. Kutyapman (3 daqiqa)...`);
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const until = Date.now() + 180_000;
  while (!teacherIds && Date.now() < until) {
    for (const u of await telegram('getUpdates', { offset: offset + 1, timeout: 20, allowed_updates: ['message'] })) {
      offset = u.update_id;
      const from = u.message?.from;
      if (!from || u.message.chat.type !== 'private') continue;
      const name = [from.first_name, from.last_name].filter(Boolean).join(' ');
      const answer = await rl.question(`  "${name}" yozdi. Bu sizmisiz? O'qituvchi huquqi shu hisobga beriladi (ha/yo'q): `);
      if (/^h/i.test(answer.trim())) { teacherIds = String(from.id); break; }
    }
    await sleep(300);
  }
  rl.close();
  if (!teacherIds) fail("O'qituvchi aniqlanmadi. Skriptni qayta ishga tushiring.");
  const old = readFileSync(envFile, 'utf8');
  appendFileSync(envFile, `${old.endsWith('\n') ? '' : '\n'}TEACHER_IDS=${teacherIds}\n`);
}
if (!/^\d+(\s*,\s*\d+)*$/.test(teacherIds)) fail("server/.env dagi TEACHER_IDS raqam bo'lishi kerak (bir nechta bo'lsa vergul bilan).");

step("Ma'lumotlar bazasi");
const findDb = () => JSON.parse(wrangler(['d1', 'list', '--json'], { capture: true })).find((d) => d.name === 'megabit');
let db = findDb();
if (!db) {
  wrangler(['d1', 'create', 'megabit'], { capture: true });
  db = findDb() ?? fail('Baza yaratilmadi.');
}
writeFileSync(tomlFile, readFileSync(tomlFile, 'utf8')
  .replace(/^database_id = .*$/m, `database_id = "${db.uuid}"`)
  .replace(/^BOT_USERNAME = .*$/m, `BOT_USERNAME = "${bot.username}"`));
wrangler(['d1', 'migrations', 'apply', 'megabit', '--remote'], { env: { CI: '1' } });

step('Server internetga chiqarilmoqda');
const tmp = mkdtempSync(path.join(tmpdir(), 'megabit-'));
const outFile = path.join(tmp, 'deploy.ndjson');
wrangler(['deploy'], { env: { WRANGLER_OUTPUT_FILE_PATH: outFile } });
const apiUrl = readFileSync(outFile, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))
  .flatMap((e) => (e.type === 'deploy' ? e.targets ?? [] : []))
  .map((t) => String(t).match(/(?:https:\/\/)?([\w.-]+\.workers\.dev)/)?.[1]).filter(Boolean).map((h) => `https://${h}`)[0];
rmSync(tmp, { recursive: true, force: true });
if (!apiUrl) fail("Server manzili topilmadi. Cloudflare'da workers.dev manzili yoqilganini tekshiring.");

step("Maxfiy qiymatlar Cloudflare'ga yozilmoqda");
const notionToken = process.env.NOTION_TOKEN?.trim(); // loyiha papkasidagi .env dan
if (!notionToken) console.log("  Ogohlantirish: .env faylida NOTION_TOKEN yo'q, savollarni Notion'dan yangilab bo'lmaydi.");
const webhookSecret = randomBytes(32).toString('hex');
wrangler(['secret', 'bulk'], { input: JSON.stringify({ WEBHOOK_SECRET: webhookSecret, TEACHER_IDS: teacherIds, ...(notionToken && { NOTION_TOKEN: notionToken }) }) });

step('Bot serverga ulanmoqda');
await telegram('setWebhook', { url: `${apiUrl}/telegram/webhook`, secret_token: webhookSecret, allowed_updates: ['message'], drop_pending_updates: true });

step('Tekshiruv (yangi manzil ochilishi 5 daqiqagacha cho\'zilishi mumkin)');
let ok = false;
for (let i = 0; i < 60 && !ok; i++) {
  ok = await fetch(`${apiUrl}/auth/start`, { method: 'POST' }).then((r) => r.ok, () => false);
  if (!ok) await sleep(5000); // yangi workers.dev manzili ochilishi bir necha daqiqa olishi mumkin
}
if (!ok) fail(`${apiUrl} javob bermadi. Birozdan keyin skriptni qayta ishga tushiring.`);

writeFileSync(siteFile, readFileSync(siteFile, 'utf8').replace(/"apiUrl": ".*?"/, `"apiUrl": "${apiUrl}"`));
console.log(`\n✓ Tayyor: ${apiUrl}\n  Sayt ham ulanishi uchun src/data/site.json va server/wrangler.toml o'zgarishlari GitHub'ga yuborilishi kerak.`);
