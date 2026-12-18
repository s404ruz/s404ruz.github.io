// O'qituvchi paneli: guruhlar, talabalar ro'yxati, Telegram hisoblarini tasdiqlash.
import { ApiError, type Env, now, randomChars, readJson, str } from './util';

// O'xshash belgilar (0/O, 1/I/L) yo'q: kod doskadan ko'chiriladi
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newCode = () => randomChars(CODE_ALPHABET, 6);

export async function listGroups(env: Env) {
  const { results } = await env.DB.prepare(
    `SELECT g.id, g.name, g.join_code AS code, g.archived,
       (SELECT COUNT(*) FROM students s WHERE s.group_id = g.id) AS students,
       (SELECT COUNT(*) FROM links l WHERE l.group_id = g.id AND l.status = 'approved') AS linked,
       (SELECT COUNT(*) FROM links l WHERE l.group_id = g.id AND l.status = 'pending') AS pending
     FROM groups g ORDER BY g.archived, g.name`,
  ).all();
  return { groups: results };
}

export async function createGroup(req: Request, env: Env) {
  const name = str((await readJson(req)).name, 'Guruh nomi', 60);
  return env.DB.prepare('INSERT INTO groups (name, join_code, created_at) VALUES (?, ?, ?) RETURNING id, name, join_code AS code')
    .bind(name, newCode(), now()).first();
}

export async function getGroup(id: number, env: Env) {
  const group = await env.DB.prepare('SELECT id, name, join_code AS code, archived FROM groups WHERE id = ?').bind(id).first();
  if (!group) throw new ApiError(404, 'Guruh topilmadi.');
  const [students, links] = await env.DB.batch([
    env.DB.prepare('SELECT id, full_name AS name FROM students WHERE group_id = ? ORDER BY full_name').bind(id),
    env.DB.prepare(
      `SELECT l.id, l.student_id AS studentId, l.status, a.first_name AS telegramName
       FROM links l JOIN accounts a USING (telegram_id) WHERE l.group_id = ? ORDER BY l.created_at`,
    ).bind(id),
  ]);
  return { group, students: students.results, links: links.results };
}

export async function updateGroup(id: number, req: Request, env: Env) {
  const body = await readJson(req);
  const name = body.name === undefined ? null : str(body.name, 'Guruh nomi', 60);
  const archived = typeof body.archived === 'boolean' ? Number(body.archived) : null;
  const code = body.newCode === true ? newCode() : null;
  const row = await env.DB.prepare(
    `UPDATE groups SET name = COALESCE(?, name), archived = COALESCE(?, archived), join_code = COALESCE(?, join_code)
     WHERE id = ? RETURNING id`,
  ).bind(name, archived, code, id).first();
  if (!row) throw new ApiError(404, 'Guruh topilmadi.');
  return { ok: true };
}

export async function addStudents(groupId: number, req: Request, env: Env) {
  const raw = (await readJson(req)).names;
  if (!Array.isArray(raw)) throw new ApiError(400, "Talabalar ro'yxati yozilmagan.");
  const names = [...new Set(raw.filter((n) => typeof n === 'string' && n.trim()).map((n) => str(n, 'Talaba ismi', 100)))];
  if (!names.length) throw new ApiError(400, "Talabalar ro'yxati bo'sh.");
  if (names.length > 200) throw new ApiError(400, "Bir martada ko'pi bilan 200 ta talaba qo'shiladi.");
  const { results } = await env.DB.prepare(
    `INSERT INTO students (group_id, full_name)
     SELECT g.id, j.value FROM groups g, json_each(?) j WHERE g.id = ?
     ON CONFLICT (group_id, full_name) DO NOTHING RETURNING id`,
  ).bind(JSON.stringify(names), groupId).all();
  return { added: results.length, skipped: names.length - results.length };
}

export async function renameStudent(id: number, req: Request, env: Env) {
  const name = str((await readJson(req)).name, 'Talaba ismi', 100);
  const row = await env.DB.prepare('UPDATE OR IGNORE students SET full_name = ? WHERE id = ? RETURNING id').bind(name, id).first();
  if (!row) throw new ApiError(409, 'Guruhda shunday ismli talaba bor yoki talaba topilmadi.');
  return { ok: true };
}

export async function deleteStudent(id: number, env: Env) {
  const row = await env.DB.prepare('DELETE FROM students WHERE id = ? RETURNING id').bind(id).first();
  if (!row) throw new ApiError(404, 'Talaba topilmadi.');
  return { ok: true };
}

export async function approveLink(id: number, env: Env) {
  const row = await env.DB.prepare(
    `UPDATE links SET status = 'approved' WHERE id = ?1 AND status = 'pending'
       AND NOT EXISTS (SELECT 1 FROM links o WHERE o.student_id = links.student_id AND o.status = 'approved')
     RETURNING student_id`,
  ).bind(id).first<{ student_id: number }>();
  if (!row) throw new ApiError(409, "So'rov topilmadi yoki bu ism boshqa hisobga bog'langan.");
  // Shu ismni tanlagan qolgan so'rovlar endi o'tmaydi: ular qayta tanlashi uchun o'chiriladi
  await env.DB.prepare("DELETE FROM links WHERE student_id = ? AND status = 'pending'").bind(row.student_id).run();
  return { ok: true };
}

/** Bitta ismni bitta hisob tanlagan so'rovlarni birdan tasdiqlash. Bahslilari qo'lda hal qilinadi. */
export async function approveAll(groupId: number, env: Env) {
  const { results } = await env.DB.prepare(
    `UPDATE links SET status = 'approved' WHERE group_id = ? AND status = 'pending'
       AND student_id IN (SELECT student_id FROM links GROUP BY student_id HAVING COUNT(*) = 1)
     RETURNING id`,
  ).bind(groupId).all();
  return { approved: results.length };
}

/** So'rovni rad etish yoki tasdiqlangan bog'lanishni uzish (masalan, talaba yangi Telegram hisob ochganda). */
export async function removeLink(id: number, env: Env) {
  const row = await env.DB.prepare('DELETE FROM links WHERE id = ? RETURNING id').bind(id).first();
  if (!row) throw new ApiError(404, "Bog'lanish topilmadi.");
  return { ok: true };
}
