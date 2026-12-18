// Dars paytidagi test. O'qituvchi ochadi, talabalar kod bilan kiradi, o'qituvchi boshlaydi, vaqt hamma uchun umumiy.
// Javoblar har belgilanganda saqlanadi: vaqt tugasa yoki internet uzilsa, belgilanganlari qoladi.
import type { User } from './auth';
import { isCourse, pickQuestions, type Question, SOURCES } from './bank';
import { ApiError, type Env, int, newCode, normalizeCode, now, randomToken, readJson, sha256, str } from './util';

const GRACE = 5; // vaqt tugagan lahzada yo'lda bo'lgan javoblar uchun, soniya

interface Times { started_at: number | null; ends_at: number | null }
type Status = 'waiting' | 'running' | 'finished';
const statusOf = (e: Times): Status =>
  e.ends_at !== null && e.ends_at <= now() ? 'finished' : e.started_at === null ? 'waiting' : 'running';

type Answers = Record<string, string[]>;
const isCorrect = (q: Question, chosen: string[] = []) =>
  chosen.length === q.answer.length && chosen.every((k) => q.answer.includes(k));
const score = (qs: Question[], a: Answers) => qs.filter((q, i) => isCorrect(q, a[i])).length;
const answered = (a: Answers) => Object.values(a).filter((k) => k.length).length;

/** Tartib talabaga bog'liq va doimiy: sahifa yangilansa ham savollar joyi almashmaydi. */
function shuffled<T>(items: T[], seed: number): T[] {
  let s = Math.imul(seed, 0x9e3779b1) >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- Talaba ----

async function examByCode(env: Env, code: unknown) {
  const exam = await env.DB.prepare('SELECT id, group_id, started_at, ends_at FROM exams WHERE code = ?')
    .bind(normalizeCode(code, 'Test kodi')).first<{ id: number; group_id: number } & Times>();
  if (!exam) throw new ApiError(404, 'Bunday kodli test topilmadi. Kodni tekshiring.');
  return exam;
}

/** Telegram hisobi bilan kirish. Boshqa qurilmadan kirilsa, test o'sha yerda davom etadi, eskisi uziladi. */
export async function joinExam(req: Request, user: User, env: Env) {
  const exam = await examByCode(env, (await readJson(req)).code);
  const link = await env.DB.prepare('SELECT student_id, status FROM links WHERE group_id = ? AND telegram_id = ?')
    .bind(exam.group_id, user.telegramId).first<{ student_id: number; status: string }>();
  if (!link) throw new ApiError(403, "Siz bu guruhga qo'shilmagansiz. Avval \"Hisobim\" sahifasida guruh kodini yozing.");
  if (link.status !== 'approved') throw new ApiError(403, "O'qituvchi sizni hali guruhga tasdiqlamagan. Unga ayting va qayta urinib ko'ring.");

  const token = randomToken();
  const row = await env.DB.prepare(
    `INSERT INTO attempts (exam_id, student_id, token_hash, joined_at) SELECT ?1, ?2, ?3, ?4
     WHERE ?5 OR EXISTS (SELECT 1 FROM attempts WHERE exam_id = ?1 AND student_id = ?2 AND joined_at IS NOT NULL)
     ON CONFLICT (exam_id, student_id) DO UPDATE SET token_hash = excluded.token_hash, pass_hash = NULL,
       joined_at = COALESCE(joined_at, excluded.joined_at)
     RETURNING id`,
  ).bind(exam.id, link.student_id, await sha256(token), now(), statusOf(exam) === 'finished' ? 0 : 1).first();
  if (!row) throw new ApiError(410, 'Bu test yakunlangan.');
  return { token };
}

/** Telefonsiz talaba: o'qituvchi bergan bir martalik kod bilan kirish. */
export async function enterExam(req: Request, env: Env) {
  const body = await readJson(req);
  const exam = await examByCode(env, body.code);
  if (statusOf(exam) === 'finished') throw new ApiError(410, 'Bu test yakunlangan.');
  const token = randomToken();
  const row = await env.DB.prepare(
    `UPDATE attempts SET token_hash = ?, pass_hash = NULL, joined_at = COALESCE(joined_at, ?)
     WHERE exam_id = ? AND pass_hash = ? RETURNING id`,
  ).bind(await sha256(token), now(), exam.id, await sha256(normalizeCode(body.pass, 'Shaxsiy kod'))).first();
  if (!row) throw new ApiError(403, "Shaxsiy kod noto'g'ri yoki ishlatib bo'lingan. O'qituvchidan yangisini so'rang.");
  return { token };
}

const tokenHash = async (req: Request) => {
  const token = req.headers.get('Authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw new ApiError(401, 'Test kodini qaytadan kiriting.');
  return sha256(token);
};
const LOST = "Test boshqa qurilmada ochilgan yoki o'chirilgan.";

/** Yengil so'rov: boshlandimi, vaqt uzaytirildimi, yakunlandimi. */
export async function examState(req: Request, env: Env) {
  const r = await env.DB.prepare(
    `SELECT e.started_at, e.ends_at, a.submitted_at FROM attempts a JOIN exams e ON e.id = a.exam_id WHERE a.token_hash = ?`,
  ).bind(await tokenHash(req)).first<{ submitted_at: number | null } & Times>();
  if (!r) throw new ApiError(401, LOST);
  return { status: statusOf(r), endsAt: r.ends_at, now: now(), submitted: r.submitted_at !== null };
}

export async function examFull(req: Request, env: Env) {
  const r = await env.DB.prepare(
    `SELECT a.id, a.answers, a.submitted_at, e.title, e.questions, e.duration, e.show_answers, e.started_at, e.ends_at, s.full_name
     FROM attempts a JOIN exams e ON e.id = a.exam_id JOIN students s ON s.id = a.student_id WHERE a.token_hash = ?`,
  ).bind(await tokenHash(req)).first<{
    id: number; answers: string; submitted_at: number | null; title: string; questions: string; duration: number; show_answers: number; full_name: string;
  } & Times>();
  if (!r) throw new ApiError(401, LOST);

  const status = statusOf(r);
  const submitted = r.submitted_at !== null;
  const all = JSON.parse(r.questions) as Question[];
  const answers = JSON.parse(r.answers) as Answers;
  const base = { title: r.title, student: r.full_name, status, endsAt: r.ends_at, now: now(), submitted, total: all.length, duration: r.duration };

  // Savollar boshlanmasidan oldin, to'g'ri javoblar esa hamma uchun yakunlanmasidan oldin yuborilmaydi
  const review = status === 'finished' && r.show_answers === 1;
  const visible = review || (status === 'running' && !submitted);
  return {
    ...base,
    answers: visible ? answers : {},
    correct: status === 'finished' ? score(all, answers) : null,
    questions: !visible ? [] : shuffled(all.map((q, i) => ({ q, i })), r.id).map(({ q, i }) => ({
      id: i,
      question: q.question,
      code: q.code,
      multi: q.answer.length > 1,
      options: shuffled(q.options, r.id * 1000 + i),
      ...(review && { answer: q.answer, explanation: q.explanation }),
    })),
  };
}

export async function saveAnswer(req: Request, env: Env) {
  const body = await readJson(req);
  const id = body.id;
  const keys = body.keys;
  if (!Number.isInteger(id) || (id as number) < 0 || (id as number) >= MAX_QUESTIONS) throw new ApiError(400, "Savol noto'g'ri.");
  if (!Array.isArray(keys) || keys.some((k) => !['A', 'B', 'C', 'D'].includes(k))) throw new ApiError(400, "Javob noto'g'ri.");
  const hash = await tokenHash(req);
  const row = await env.DB.prepare(
    `UPDATE attempts SET answers = json_set(answers, '$."' || ?1 || '"', json(?2))
     WHERE token_hash = ?3 AND submitted_at IS NULL
       AND EXISTS (SELECT 1 FROM exams e WHERE e.id = attempts.exam_id AND e.started_at IS NOT NULL AND e.ends_at + ?4 > ?5)
     RETURNING id`,
  ).bind(String(id), JSON.stringify([...new Set(keys)]), hash, GRACE, now()).first();
  if (!row) {
    const exists = await env.DB.prepare('SELECT 1 FROM attempts WHERE token_hash = ?').bind(hash).first();
    throw exists ? new ApiError(410, 'Vaqt tugagan yoki test topshirilgan.') : new ApiError(401, LOST);
  }
  return { ok: true };
}

export async function submitExam(req: Request, env: Env) {
  const row = await env.DB.prepare(
    `UPDATE attempts SET submitted_at = COALESCE(submitted_at, ?1) WHERE token_hash = ?2
       AND EXISTS (SELECT 1 FROM exams e WHERE e.id = attempts.exam_id AND e.started_at IS NOT NULL) RETURNING id`,
  ).bind(now(), await tokenHash(req)).first();
  if (!row) throw new ApiError(401, LOST);
  return { ok: true };
}

// ---- O'qituvchi ----

const MAX_QUESTIONS = 100;

export async function listExams(env: Env) {
  const { results } = await env.DB.prepare(
    `SELECT e.id, e.code, e.title, e.source, e.created_at, e.started_at, e.ends_at, g.name AS "group",
       (SELECT COUNT(*) FROM attempts a WHERE a.exam_id = e.id AND a.joined_at IS NOT NULL) AS joined
     FROM exams e JOIN groups g ON g.id = e.group_id ORDER BY e.id DESC LIMIT 50`,
  ).all<{ id: number; code: string; title: string; source: string; created_at: number; group: string; joined: number } & Times>();
  return {
    exams: results.map(({ started_at, ends_at, created_at, ...e }) => ({ ...e, createdAt: created_at, status: statusOf({ started_at, ends_at }) })),
  };
}

export async function createExam(req: Request, env: Env) {
  const b = await readJson(req);
  const title = str(b.title, 'Test nomi', 120);
  const groupId = int(b.groupId, 'Guruh');
  const minutes = int(b.minutes, 'Vaqt');
  const count = int(b.count, 'Savollar soni');
  if (minutes > 180) throw new ApiError(400, "Vaqt ko'pi bilan 180 daqiqa.");
  if (count > MAX_QUESTIONS) throw new ApiError(400, `Savollar ko'pi bilan ${MAX_QUESTIONS} ta.`);
  if (!SOURCES.includes(b.source as string) || !isCourse(b.course)) throw new ApiError(400, 'Savollar manbasini tanlang.');
  const lessons = Array.isArray(b.lessons) ? b.lessons.filter((n): n is number => Number.isInteger(n)) : [];
  if (!lessons.length) throw new ApiError(400, 'Kamida bitta mavzu tanlang.');

  const questions = await pickQuestions(env, b.source as string, b.course, lessons, count);
  if (questions.length < count) throw new ApiError(400, `Tanlangan mavzularda faqat ${questions.length} ta savol bor.`);
  const row = await env.DB.prepare(
    `INSERT INTO exams (code, group_id, title, source, duration, show_answers, questions, created_at)
     SELECT ?, id, ?, ?, ?, ?, ?, ? FROM groups WHERE id = ? AND archived = 0 RETURNING id`,
  ).bind(newCode(5), title, b.source, minutes * 60, b.showAnswers === true ? 1 : 0, JSON.stringify(questions), now(), groupId).first();
  if (!row) throw new ApiError(404, 'Guruh topilmadi yoki arxivda.');
  return row;
}

/** Jonli kuzatuv: guruhdagi har bir talaba, kirgan-kirmagani va javoblari soni. Ball faqat yakunlangach chiqadi. */
export async function getExam(id: number, env: Env) {
  const exam = await env.DB.prepare(
    `SELECT e.*, g.name AS group_name FROM exams e JOIN groups g ON g.id = e.group_id WHERE e.id = ?`,
  ).bind(id).first<{
    id: number; code: string; group_id: number; group_name: string; title: string; source: string; duration: number; show_answers: number; questions: string;
  } & Times>();
  if (!exam) throw new ApiError(404, 'Test topilmadi.');
  const { results } = await env.DB.prepare(
    `SELECT s.id, s.full_name, a.id AS attempt_id, a.answers, a.joined_at, a.submitted_at, a.pass_hash IS NOT NULL AS has_pass
     FROM students s LEFT JOIN attempts a ON a.student_id = s.id AND a.exam_id = ?1 WHERE s.group_id = ?2 ORDER BY s.full_name`,
  ).bind(id, exam.group_id).all<{
    id: number; full_name: string; attempt_id: number | null; answers: string | null; joined_at: number | null; submitted_at: number | null; has_pass: number;
  }>();

  const status = statusOf(exam);
  const questions = JSON.parse(exam.questions) as Question[];
  return {
    exam: {
      id: exam.id, code: exam.code, title: exam.title, group: exam.group_name, source: exam.source, status, total: questions.length,
      duration: exam.duration, showAnswers: exam.show_answers === 1, endsAt: exam.ends_at, now: now(),
    },
    students: results.map((s) => {
      const a = JSON.parse(s.answers ?? '{}') as Answers;
      return {
        id: s.id, name: s.full_name, attemptId: s.attempt_id, joined: s.joined_at !== null, submitted: s.submitted_at !== null,
        hasPass: Boolean(s.has_pass), answered: answered(a), correct: status === 'finished' && s.joined_at !== null ? score(questions, a) : null,
      };
    }),
  };
}

async function changeExam(env: Env, sql: string, error: string, ...args: unknown[]) {
  if (!(await env.DB.prepare(`${sql} RETURNING id`).bind(...args).first())) throw new ApiError(409, error);
  return { ok: true };
}

export const startExam = (id: number, env: Env) =>
  changeExam(env, 'UPDATE exams SET started_at = ?1, ends_at = ?1 + duration WHERE id = ?2 AND started_at IS NULL AND ends_at IS NULL',
    'Test allaqachon boshlangan yoki yakunlangan.', now(), id);

export const finishExam = (id: number, env: Env) =>
  changeExam(env, 'UPDATE exams SET ends_at = ?1 WHERE id = ?2 AND (ends_at IS NULL OR ends_at > ?1)', 'Test allaqachon yakunlangan.', now(), id);

export async function extendExam(id: number, req: Request, env: Env) {
  const minutes = int((await readJson(req)).minutes, 'Vaqt');
  if (minutes > 60) throw new ApiError(400, "Bir martada ko'pi bilan 60 daqiqa qo'shiladi.");
  return changeExam(env, 'UPDATE exams SET ends_at = ends_at + ?1 WHERE id = ?2 AND ends_at > ?3', 'Test hozir ishlamayapti.', minutes * 60, id, now());
}

export const deleteExam = (id: number, env: Env) => changeExam(env, 'DELETE FROM exams WHERE id = ?', 'Test topilmadi.', id);

/** Telefonsiz talaba uchun bir martalik shaxsiy kod. Kodning o'zi saqlanmaydi, kerak bo'lsa yangisi beriladi. */
export async function issuePass(id: number, req: Request, env: Env) {
  const studentId = int((await readJson(req)).studentId, 'Talaba');
  const pass = newCode(6);
  await changeExam(env,
    `INSERT INTO attempts (exam_id, student_id, pass_hash)
     SELECT e.id, s.id, ?1 FROM exams e JOIN students s ON s.group_id = e.group_id
     WHERE e.id = ?2 AND s.id = ?3 AND (e.ends_at IS NULL OR e.ends_at > ?4)
     ON CONFLICT (exam_id, student_id) DO UPDATE SET pass_hash = excluded.pass_hash`,
    'Test yakunlangan yoki talaba bu guruhda emas.', await sha256(pass), id, studentId, now());
  return { pass };
}

/** Talaba bilmasdan topshirib qo'ysa, vaqt tugamagan bo'lsa davom ettirish. */
export const reopenAttempt = (id: number, env: Env) =>
  changeExam(env,
    `UPDATE attempts SET submitted_at = NULL WHERE id = ?1 AND submitted_at IS NOT NULL
       AND EXISTS (SELECT 1 FROM exams e WHERE e.id = attempts.exam_id AND e.ends_at > ?2)`,
    'Test yakunlangan yoki talaba hali topshirmagan.', id, now());
