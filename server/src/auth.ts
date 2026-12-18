// Telegram orqali kirish.
//  1. Sayt /auth/start so'raydi: havola (t.me/bot?start=ID) va faqat shu brauzer biladigan `secret` oladi.
//  2. Talaba botda Start bosadi, bot 6 xonali kod beradi.
//  3. Talaba kodni saytga yozadi. Kod faqat `secret` bor brauzerda ishlaydi.
// Shuning uchun birov talabaga o'z havolasini yuborib, uning hisobiga kira olmaydi: kod havola egasiga emas, talabaga boradi.
import { ApiError, type Env, now, randomChars, randomToken, readJson, sameSecret, sha256, str } from './util';

const LOGIN_TTL = 10 * 60;
const SESSION_TTL = 120 * 24 * 3600; // bir semestr
const MAX_ATTEMPTS = 5;

export interface User {
  telegramId: number;
  firstName: string;
  teacher: boolean;
  tokenHash: string;
}

const isTeacher = (env: Env, id: number) =>
  (env.TEACHER_IDS ?? '').split(',').map((s) => s.trim()).filter(Boolean).includes(String(id));

export async function startLogin(env: Env) {
  if (!env.BOT_USERNAME) throw new ApiError(503, 'Telegram bot hali ulanmagan.');
  const id = randomToken(18);
  const secret = randomToken();
  await env.DB.prepare('INSERT INTO login_requests (id, secret_hash, expires_at) VALUES (?, ?, ?)')
    .bind(id, await sha256(secret), now() + LOGIN_TTL).run();
  return { id, secret, link: `https://t.me/${env.BOT_USERNAME}?start=${id}`, expiresIn: LOGIN_TTL };
}

export async function verifyLogin(req: Request, env: Env) {
  const body = await readJson(req);
  const id = str(body.id, "Kirish so'rovi");
  const secret = str(body.secret, "Kirish so'rovi");
  const code = str(body.code, 'Kod').replace(/\s/g, '');

  // Urinish avval sanaladi, keyin tekshiriladi: parallel so'rovlar bilan limitni aylanib o'tib bo'lmaydi.
  const row = await env.DB.prepare(
    `UPDATE login_requests SET attempts = attempts + 1
     WHERE id = ? AND secret_hash = ? AND expires_at > ? AND attempts < ? AND code_hash IS NOT NULL
     RETURNING telegram_id, first_name, code_hash, attempts`,
  ).bind(id, await sha256(secret), now(), MAX_ATTEMPTS)
    .first<{ telegram_id: number; first_name: string; code_hash: string; attempts: number }>();

  if (!row) {
    const exists = await env.DB.prepare('SELECT code_hash, attempts FROM login_requests WHERE id = ? AND secret_hash = ? AND expires_at > ?')
      .bind(id, await sha256(secret), now()).first<{ code_hash: string | null; attempts: number }>();
    if (exists && !exists.code_hash) throw new ApiError(400, "Avval botda Start tugmasini bosing, kodni bot beradi.");
    throw new ApiError(410, "Kirish vaqti tugagan yoki urinishlar soni oshib ketgan. Qaytadan boshlang.");
  }
  if (row.code_hash !== (await sha256(`${id}:${code}`))) {
    const left = MAX_ATTEMPTS - row.attempts;
    throw new ApiError(left ? 400 : 410, left ? `Kod noto'g'ri. Yana ${left} marta urinish mumkin.` : "Kod noto'g'ri. Qaytadan boshlang.");
  }

  const used = await env.DB.prepare('DELETE FROM login_requests WHERE id = ? RETURNING id').bind(id).first();
  if (!used) throw new ApiError(410, 'Bu kod ishlatib bo\'lingan. Qaytadan boshlang.');

  const token = randomToken();
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO accounts (telegram_id, first_name, created_at) VALUES (?, ?, ?)
       ON CONFLICT (telegram_id) DO UPDATE SET first_name = excluded.first_name`,
    ).bind(row.telegram_id, row.first_name, now()),
    env.DB.prepare('INSERT INTO sessions (token_hash, telegram_id, expires_at) VALUES (?, ?, ?)')
      .bind(await sha256(token), row.telegram_id, now() + SESSION_TTL),
  ]);
  return { token };
}

export async function requireUser(req: Request, env: Env): Promise<User> {
  const token = req.headers.get('Authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw new ApiError(401, 'Avval saytga kiring.');
  const tokenHash = await sha256(token);
  const row = await env.DB.prepare(
    `SELECT a.telegram_id, a.first_name FROM sessions s JOIN accounts a USING (telegram_id)
     WHERE s.token_hash = ? AND s.expires_at > ?`,
  ).bind(tokenHash, now()).first<{ telegram_id: number; first_name: string }>();
  if (!row) throw new ApiError(401, 'Kirish muddati tugagan. Qaytadan kiring.');
  return { telegramId: row.telegram_id, firstName: row.first_name, teacher: isTeacher(env, row.telegram_id), tokenHash };
}

export async function logout(user: User, env: Env) {
  await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(user.tokenHash).run();
  return { ok: true };
}

/** Telegram'dan kelgan xabar. Javob webhook javobining o'zida qaytadi, shuning uchun serverga bot tokeni kerak emas. */
export async function telegramWebhook(req: Request, env: Env): Promise<Response> {
  const given = req.headers.get('X-Telegram-Bot-Api-Secret-Token') ?? '';
  if (!env.WEBHOOK_SECRET || !(await sameSecret(given, env.WEBHOOK_SECRET))) return new Response('forbidden', { status: 403 });

  const update = (await readJson(req)) as {
    message?: { text?: string; chat: { id: number; type: string }; from?: { id: number; first_name?: string; is_bot?: boolean } };
  };
  const msg = update.message;
  if (!msg?.from || msg.from.is_bot || msg.chat.type !== 'private') return new Response('ok');

  const reply = (text: string) =>
    Response.json({ method: 'sendMessage', chat_id: msg.chat.id, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true } });

  const text = (msg.text ?? '').trim();
  if (text === '/id') return reply(`Sizning Telegram ID raqamingiz: <code>${msg.from.id}</code>`);

  const loginId = text.match(/^\/start ([A-Za-z0-9_-]{10,64})$/)?.[1];
  if (!loginId) return reply("Salom! Bu megabit.uz saytiga kirish boti.\n\nKirish uchun saytda <b>Kirish</b> tugmasini bosing: https://megabit.uz/hisob/");

  const code = randomChars('0123456789', 6);
  const firstName = (msg.from.first_name ?? '').slice(0, 64) || 'Nomsiz';
  // Havolaga birinchi bo'lib Start bosgan hisob biriktiriladi, keyin uni boshqasi almashtira olmaydi.
  const bound = await env.DB.prepare(
    `UPDATE login_requests SET telegram_id = ?1, first_name = ?2, code_hash = ?3
     WHERE id = ?4 AND expires_at > ?5 AND (telegram_id IS NULL OR telegram_id = ?1) RETURNING id`,
  ).bind(msg.from.id, firstName, await sha256(`${loginId}:${code}`), loginId, now()).first();
  if (!bound) return reply('Bu kirish havolasi eskirgan. Saytga qaytib, <b>Kirish</b> tugmasini yana bosing.');
  return reply(
    `Saytga kirish kodi: <code>${code}</code>\n\nUni megabit.uz sahifasiga yozing. Kod 10 daqiqa ishlaydi.\n\nKirishni siz boshlamagan bo'lsangiz, kodni hech kimga bermang.`,
  );
}

export async function cleanup(env: Env) {
  await env.DB.batch([
    env.DB.prepare('DELETE FROM login_requests WHERE expires_at < ?').bind(now()),
    env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now()),
  ]);
}
