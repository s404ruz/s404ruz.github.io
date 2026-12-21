// Savollar banki: Notion'dagi Mashq va Nazorat bazalaridan o'qib, D1 ga yozadi.
// Nazorat savollari GitHub'ga umuman tushmaydi, chunki repo va uning loglari ochiq.
import site from '../../src/data/site.json';
import { ApiError, type Env, now, readJson } from './util';

// "Nazorat savollari" sahifasidagi bazalar. ID maxfiy emas: o'qish uchun baribir NOTION_TOKEN kerak.
const NAZORAT: Record<string, string> = {
  'dasturlash-1': '43abf1d8d31f81f6b39fffcf441e92ac',
  'dasturlash-2': '43abf1d8d31f816cbd6cdbffff97bf76',
  'dasturlash-asoslari': '43abf1d8d31f81bdaf67def806e7227f',
  'malumotlar-bazasi': '43dbf1d8d31f81e499c3e28449730403',
  'ic-design': '43dbf1d8d31f81a3928cfea9e0b7a7e0',
};

export const SOURCES = ['mashq', 'nazorat'];
export const isCourse = (slug: unknown): slug is string => site.courses.some((c) => c.slug === slug);

export interface Question {
  question: string;
  code?: string;
  options: { key: string; text: string }[];
  answer: string[];
  explanation?: string;
}

type Rich = { plain_text: string; annotations?: { code?: boolean } }[];
interface Row {
  id: string;
  properties: Record<string, { title?: Rich; rich_text?: Rich; number?: number | null; multi_select?: { name: string }[] }>;
}

const plain = (r: Rich = []) => r.map((t) => t.plain_text).join('');
// scripts/sync-notion.mjs dagi kabi: Notion'dagi `kod` belgisi backtick bo'lib saqlanadi
const rich = (r: Rich = []) => r.map((t) => (t.annotations?.code ? `\`${t.plain_text}\`` : t.plain_text)).join('').trim();

async function notion<T>(env: Env, method: string, path: string, body?: unknown): Promise<T> {
  if (!env.NOTION_TOKEN) throw new ApiError(503, "Serverga Notion hali ulanmagan. Qo'llanma: docs/SERVER.md.");
  const res = await fetch(`${env.NOTION_API || 'https://api.notion.com'}/v1${path}`, {
    method,
    headers: { Authorization: `Bearer ${env.NOTION_TOKEN}`, 'Notion-Version': '2025-09-03', 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.ok) return res.json();
  if (res.status === 404) throw new ApiError(502, "Notion bazasi topilmadi. Notion'da sahifani integratsiyaga ulang: ••• → Connections.");
  if (res.status === 401) throw new ApiError(502, 'Notion tokeni yaroqsiz.');
  if (res.status === 429) throw new ApiError(503, "Notion so'rovlarni chekladi. Bir daqiqadan keyin urinib ko'ring.");
  throw new ApiError(502, `Notion xatosi (${res.status}). Birozdan keyin urinib ko'ring.`);
}

function parseRow(row: Row, source: string) {
  const p = row.properties;
  const question = rich(p.Savol?.title);
  const lesson = p.Dars?.number;
  const options = ['A', 'B', 'C', 'D'].map((key) => ({ key, text: rich(p[key]?.rich_text) })).filter((o) => o.text);
  const answer = (p.Javob?.multi_select ?? []).map((o) => o.name).filter((k) => options.some((o) => o.key === k));
  if (!question || lesson == null || options.length < 2 || !answer.length) return { problem: question || '(savol matni yo\'q)' };
  const data: Question = {
    question,
    code: plain(p.Kod?.rich_text).replace(/\s+$/, '') || undefined,
    options,
    answer,
    explanation: rich(p.Izoh?.rich_text) || undefined,
  };
  return { id: `${source}:${row.id.replace(/-/g, '')}`, lesson, data };
}

/**
 * Bitta bazaning bir bo'lagini (50 savol) yangilaydi. Sayt `cursor` tugaguncha takrorlaydi:
 * shunda katta baza ham bepul tarifning bir so'rovga beriladigan hisoblash vaqtiga sig'adi.
 */
export async function syncBank(req: Request, env: Env) {
  const body = await readJson(req);
  const { source, course } = body;
  if (!SOURCES.includes(source as string) || !isCourse(course)) throw new ApiError(400, "Kurs yoki baza noto'g'ri.");
  const databaseId = source === 'nazorat' ? NAZORAT[course] : site.courses.find((c) => c.slug === course)!.testsDatabaseId;
  if (!databaseId) throw new ApiError(400, 'Bu kurs uchun baza yo\'q.');
  const cursor = typeof body.cursor === 'string' ? body.cursor : undefined;
  const run = cursor && Number.isSafeInteger(body.run) ? (body.run as number) : Date.now();

  const db = await notion<{ data_sources?: { id: string }[] }>(env, 'GET', `/databases/${databaseId}`);
  const ds = db.data_sources?.[0]?.id;
  if (!ds) throw new ApiError(502, "Notion bazasida ma'lumot manbai topilmadi.");
  const page = await notion<{ results: Row[]; has_more: boolean; next_cursor: string | null }>(env, 'POST', `/data_sources/${ds}/query`, {
    start_cursor: cursor,
    page_size: 50,
    filter: { property: 'Holat', select: { equals: 'Tayyor' } },
  });

  const rows = page.results.map((r) => parseRow(r, source as string));
  const good = rows.filter((r) => 'data' in r);
  const statements = [
    env.DB.prepare(
      `INSERT INTO questions (id, source, course, lesson, data, run)
       SELECT value ->> 'id', ?1, ?2, value ->> 'lesson', value -> 'data', ?3 FROM json_each(?4) WHERE true
       ON CONFLICT (id) DO UPDATE SET course = excluded.course, lesson = excluded.lesson, data = excluded.data, run = excluded.run`,
    ).bind(source, course, run, JSON.stringify(good)),
  ];
  const next = page.has_more ? page.next_cursor : null;
  if (!next) statements.push(env.DB.prepare('DELETE FROM questions WHERE source = ? AND course = ? AND run <> ?').bind(source, course, run));
  await env.DB.batch(statements);
  return { count: good.length, skipped: rows.flatMap((r) => ('problem' in r ? [r.problem] : [])), cursor: next, run };
}

/** Har bir manba, kurs va darsda nechta savol bor. */
export async function bankCounts(env: Env) {
  const { results } = await env.DB.prepare(
    'SELECT source, course, lesson, COUNT(*) AS count FROM questions GROUP BY source, course, lesson',
  ).all();
  return { bank: results, notion: Boolean(env.NOTION_TOKEN), now: now() };
}

/** Tasodifiy savollar, tanlangan darslardan iloji boricha teng olinadi. */
export async function pickQuestions(env: Env, source: string, course: string, lessons: number[], count: number): Promise<Question[]> {
  const { results } = await env.DB.prepare(
    `SELECT data FROM (
       SELECT data, ROW_NUMBER() OVER (PARTITION BY lesson ORDER BY random()) AS n FROM questions
       WHERE source = ? AND course = ? AND lesson IN (SELECT value FROM json_each(?))
     ) ORDER BY n, random() LIMIT ?`,
  ).bind(source, course, JSON.stringify(lessons), count).all<{ data: string }>();
  return results.map((r) => JSON.parse(r.data));
}
