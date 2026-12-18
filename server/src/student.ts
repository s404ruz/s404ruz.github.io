// Talaba: o'z guruhlari, guruhga qo'shilish.
import type { User } from './auth';
import { ApiError, type Env, int, normalizeCode, now, readJson } from './util';

export async function me(user: User, env: Env) {
  const { results } = await env.DB.prepare(
    `SELECT l.id, l.status, g.name AS "group", s.full_name AS student
     FROM links l JOIN groups g ON g.id = l.group_id JOIN students s ON s.id = l.student_id
     WHERE l.telegram_id = ? AND g.archived = 0 ORDER BY g.name`,
  ).bind(user.telegramId).all();
  // Guruhida hozir ochiq turgan testlar: talaba kodni yozmasdan ham kira oladi
  const exams = await env.DB.prepare(
    `SELECT e.code, e.title FROM links l JOIN exams e ON e.group_id = l.group_id
     WHERE l.telegram_id = ?1 AND l.status = 'approved' AND e.created_at > ?2 - 86400 AND (e.ends_at IS NULL OR e.ends_at > ?2) ORDER BY e.id DESC`,
  ).bind(user.telegramId, now()).all();
  return { firstName: user.firstName, teacher: user.teacher, memberships: results, exams: exams.results };
}

async function groupByCode(env: Env, code: string) {
  const group = await env.DB.prepare('SELECT id, name FROM groups WHERE join_code = ? AND archived = 0')
    .bind(code).first<{ id: number; name: string }>();
  if (!group) throw new ApiError(404, "Bunday kodli guruh topilmadi. Kodni o'qituvchidan qayta so'rang.");
  return group;
}

/** Guruh kodi bo'yicha hali band bo'lmagan ismlar. */
export async function lookupGroup(req: Request, env: Env) {
  const group = await groupByCode(env, normalizeCode((await readJson(req)).code, 'Guruh kodi'));
  const { results } = await env.DB.prepare(
    `SELECT id, full_name AS name FROM students s WHERE group_id = ?
     AND NOT EXISTS (SELECT 1 FROM links l WHERE l.student_id = s.id AND l.status = 'approved') ORDER BY full_name`,
  ).bind(group.id).all();
  return { group: group.name, students: results };
}

export async function claim(req: Request, user: User, env: Env) {
  const body = await readJson(req);
  const group = await groupByCode(env, normalizeCode(body.code, 'Guruh kodi'));
  const studentId = int(body.studentId, 'Talaba');

  const mine = await env.DB.prepare('SELECT status FROM links WHERE group_id = ? AND telegram_id = ?')
    .bind(group.id, user.telegramId).first<{ status: string }>();
  if (mine?.status === 'approved') throw new ApiError(409, "Siz bu guruhga allaqachon qo'shilgansiz.");

  // Tasdiqlanmagan tanlovni almashtirish mumkin; band ism yoki boshqa guruh talabasi o'tmaydi.
  const row = await env.DB.prepare(
    `INSERT INTO links (group_id, student_id, telegram_id, status, created_at)
     SELECT s.group_id, s.id, ?1, 'pending', ?2 FROM students s
     WHERE s.id = ?3 AND s.group_id = ?4
       AND NOT EXISTS (SELECT 1 FROM links l WHERE l.student_id = s.id AND l.status = 'approved')
     ON CONFLICT (group_id, telegram_id) DO UPDATE SET student_id = excluded.student_id, created_at = excluded.created_at
       WHERE links.status = 'pending'
     RETURNING id`,
  ).bind(user.telegramId, now(), studentId, group.id).first();
  if (!row) throw new ApiError(409, "Bu ism band yoki ro'yxatdan o'chirilgan. Ro'yxatni yangilab, qayta tanlang.");
  return { ok: true };
}

/** Xato tanlangan ismni o'qituvchi tasdiqlagunicha bekor qilish. */
export async function cancelClaim(id: number, user: User, env: Env) {
  const row = await env.DB.prepare("DELETE FROM links WHERE id = ? AND telegram_id = ? AND status = 'pending' RETURNING id")
    .bind(id, user.telegramId).first();
  if (!row) throw new ApiError(404, "Bu tanlov topilmadi yoki allaqachon tasdiqlangan.");
  return { ok: true };
}
