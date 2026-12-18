// Notion'dagi kurs sahifalaridan darslarni Markdown fayllarga, har bir kursning "Testlar" bazasidan savollarni src/data/tests.json ga ko'chiradi.
// Ishlatish:  npm run sync
// Talab: .env faylida NOTION_TOKEN, kurs sahifalari integration bilan ulashilgan bo'lishi kerak.

import { Client } from '@notionhq/client';
import { NotionToMarkdown } from 'notion-to-md';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { demoteHeadings, unlinkFakeAutolinks } from './markdown-fixes.mjs';
import { compressImage } from './images.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LESSONS_DIR = path.join(root, 'src', 'content', 'lessons');
const IMAGES_DIR = path.join(root, 'public', 'notion');

const token = process.env.NOTION_TOKEN;
if (!token) {
  console.error("NOTION_TOKEN topilmadi. .env.example faylini .env deb nusxalang va tokenni yozing.");
  process.exit(1);
}

const site = JSON.parse(await readFile(path.join(root, 'src', 'data', 'site.json'), 'utf8'));
const notion = new Client({ auth: token });
const n2m = new NotionToMarkdown({ notionClient: notion, config: { parseChildPages: false } });

// Rasmlar: Notion fayl havolalari bir soatda eskiradi, shuning uchun ularni saytga yuklab olamiz.
// PNG/JPG rasmlar WebP ga siqiladi (bir necha barobar yengil, ko'rinishi deyarli o'zgarmaydi). SVG va GIF o'zgarmaydi.
const COMPRESS = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const images = new Map(); // fayl nomi -> URL
n2m.setCustomTransformer('image', async (block) => {
  const img = block.image;
  const caption = (img.caption || []).map((t) => t.plain_text).join('').replace(/[\[\]]/g, '');
  if (img.type === 'external') return `![${caption}](${img.external.url})`;
  const url = img.file.url;
  const ext = (path.extname(new URL(url).pathname) || '.png').toLowerCase();
  const name = `${block.id.replace(/-/g, '')}${COMPRESS.has(ext) ? '.webp' : ext}`;
  images.set(name, url);
  return `![${caption}](/notion/${name})`;
});

// Tarmoq uzilishi (ECONNRESET, timeout) yoki Notion band bo'lsa (429, 5xx) so'rovni qayta yuboradi.
// "Topilmadi" yoki "ruxsat yo'q" kabi xatolarda darhol to'xtaydi.
async function retry(what, fn, attempts = 5) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (err) {
      const status = err.status ?? err.cause?.status;
      const permanent = status && status < 500 && status !== 429;
      if (permanent || i >= attempts) throw err;
      const wait = 2000 * i;
      console.warn(`  qayta urinish ${i}/${attempts - 1} (${what}): ${err.cause?.code ?? err.code ?? err.message}, ${wait / 1000} s kutiladi`);
      await new Promise((r) => setTimeout(r, wait));
    }
  }
}

const LANG_MAP = { 'c++': 'cpp', 'plain text': 'text', 'shell': 'bash', 'c#': 'csharp' };

function fixMarkdown(md) {
  return unlinkFakeAutolinks(demoteHeadings(md))
    .replace(/^```(.+)$/gm, (_, lang) => '```' + (LANG_MAP[lang.trim().toLowerCase()] ?? lang.trim().toLowerCase()))
    .replace(/\n{3,}/g, '\n\n')
    .trim() + '\n';
}

async function listChildPages(blockId) {
  const pages = [];
  let cursor;
  do {
    const res = await retry('sahifalar ro\'yxati', () => notion.blocks.children.list({ block_id: blockId, start_cursor: cursor, page_size: 100 }));
    for (const b of res.results) if (b.type === 'child_page') pages.push(b);
    cursor = res.has_more ? res.next_cursor : undefined;
  } while (cursor);
  return pages;
}

const clean = (s) => s.replace(/\s+/g, ' ').trim();

// "4-dars. Takrorlanuvchi jarayonlar: for, while" -> { number: 4, kind: 'dars', title, subtitle }
function parseTitle(raw) {
  const t = clean(raw);
  if (/\(eski( variant)?\)/i.test(t)) return { skip: 'eski variant' };

  const deadline = t.match(/^deadline\s*(\d+)/i);
  if (deadline) return { kind: 'topshiriq', number: +deadline[1], title: `Deadline ${deadline[1]}` };
  if (/^topshiriqlar?$/i.test(t)) return { kind: 'topshiriq', number: 0, title: 'Topshiriqlar' };

  const m = t.match(/^(\d+)\s*-\s*(dars|mavzu)\b\s*[.:]?\s*(.*)$/i);
  if (!m) return { skip: 'raqamsiz sahifa' };
  const rest = clean(m[3].replace(/\(yangi( variant)?\)/i, '')).replace(/[.\s]+$/, '');
  if (!rest) return { skip: "sarlavhasi bo'sh" };

  const cut = [rest.indexOf(': '), rest.indexOf('. ')].filter((i) => i > 0);
  const at = cut.length ? Math.min(...cut) : -1;
  return {
    kind: m[2].toLowerCase(),
    number: +m[1],
    title: at > 0 ? rest.slice(0, at) : rest,
    subtitle: at > 0 ? rest.slice(at + 2).trim() : undefined,
  };
}

const yaml = (obj) =>
  Object.entries(obj)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}: ${typeof v === 'number' ? v : JSON.stringify(v)}`)
    .join('\n');

const files = []; // { file, content }
let skipped = 0;
// GitHub Actions hisobotiga yoziladigan ma'lumotlar
const report = { skippedPages: [], skippedTests: [], warnings: [] };
// "npm run sync:testlar" — darslarni qayta yuklamasdan faqat test savollarini yangilaydi.
const onlyTests = process.argv.includes('--testlar');

// Saytga chiqadigan sahifalar: Notion id (chiziqchasiz) -> { url, label }. "Sahifaga havola" bloklari uchun kerak.
const published = new Map();
const plan = []; // { course, chosen }
const inlined = new Set(); // ichiga qo'shilgan sahifalar (takror va cheksiz aylanishdan saqlaydi)
const nid = (id) => id.replace(/-/g, '');

// Notion'dagi "Link to page" bloki: sahifa saytda bo'lsa, unga havola qo'yiladi.
// Bo'lmasa (masalan, topshiriq ichidagi alohida masalalar sahifasi), uning matni shu joyga bo'lim sifatida qo'shiladi.
n2m.setCustomTransformer('link_to_page', async (block) => {
  const target = block.link_to_page;
  if (target.type !== 'page_id') return '';
  const id = target.page_id;
  const pub = published.get(nid(id));
  if (pub) return `[${pub.label}](${pub.url})`;
  if (inlined.has(nid(id))) return '';
  inlined.add(nid(id));
  try {
    const page = await retry('ichki sahifa', () => notion.pages.retrieve({ page_id: id }));
    const titleProp = Object.values(page.properties).find((p) => p.type === 'title');
    const title = clean((titleProp?.title ?? []).map((t) => t.plain_text).join(''));
    const md = n2m.toMarkdownString(await retry(title || id, () => n2m.pageToMarkdown(id))).parent ?? '';
    console.log(`    ichiga qo'shildi: ${title}`);
    return `## ${title}\n\n${md.trim()}`;
  } catch (err) {
    const msg = `Havola qilingan Notion sahifasini o'qib bo'lmadi (${id}): ${err.code ?? err.message}. U saytda chiqmaydi.`;
    console.warn(`  Diqqat: ${msg}`);
    report.warnings.push(msg);
    return '';
  }
});

for (const course of onlyTests ? [] : site.courses) {
  console.log(`\n${course.title}`);
  const children = await listChildPages(course.notionId);
  const chosen = new Map(); // slug -> { page, info }
  let assignmentNo = 0;

  for (const page of children) {
    const info = parseTitle(page.child_page.title);
    if (info.skip) {
      console.log(`  o'tkazildi (${info.skip}): ${clean(page.child_page.title)}`);
      report.skippedPages.push({ course: course.title, title: clean(page.child_page.title), why: info.skip });
      skipped++;
      continue;
    }
    if (info.kind === 'topshiriq' && info.number === 0) info.number = ++assignmentNo;
    if (info.kind === 'topshiriq' && info.title === 'Topshiriqlar') info.title = `${info.number}-topshiriq`;
    const slug = info.kind === 'topshiriq' ? `topshiriq-${info.number}` : `${info.number}-${info.kind}`;
    const prev = chosen.get(slug);
    // Bir xil raqamli ikki sahifa bo'lsa, sarlavhasi to'liqrog'ini olamiz.
    if (prev) {
      const keepNew = (info.title + (info.subtitle ?? '')).length > (prev.info.title + (prev.info.subtitle ?? '')).length;
      const dropped = clean((keepNew ? prev : { page }).page.child_page.title);
      console.log(`  takror ${slug}: "${dropped}" o'tkazildi`);
      report.skippedPages.push({ course: course.title, title: dropped, why: `${slug} takrorlangan` });
      skipped++;
      if (!keepNew) continue;
    }
    chosen.set(slug, { page, info, slug });
  }

  for (const { page, info, slug } of chosen.values()) {
    const label = info.kind === 'topshiriq' ? info.title : `${info.number}-${info.kind}. ${info.title}`;
    published.set(nid(page.id), { url: `/${course.slug}/${slug}/`, label });
  }
  plan.push({ course, chosen });
}

// Avval barcha kurslardagi sahifalar ro'yxati to'planadi, so'ng matnlar yuklanadi:
// shunda bir darsdan boshqa kursdagi darsga havola ham to'g'ri chiqadi.
for (const { course, chosen } of plan) {
  console.log(`\n${course.title}: yuklanmoqda`);
  for (const { page, info, slug } of chosen.values()) {
    const md = n2m.toMarkdownString(await retry(slug, () => n2m.pageToMarkdown(page.id))).parent ?? '';
    const front = yaml({
      title: info.title,
      subtitle: info.subtitle,
      course: course.slug,
      kind: info.kind,
      number: info.number,
      slug,
      notionId: page.id,
      updated: page.last_edited_time,
    });
    files.push({ file: path.join(LESSONS_DIR, course.slug, `${slug}.md`), content: `---\n${front}\n---\n\n${fixMarkdown(md)}` });
    console.log(`  + ${slug}: ${info.title}`);
  }
}

// ---- Testlar bazalari ----
// Har bir kursning o'z "Testlar" bazasi bor (site.json → courses[].testsDatabaseId), u kurs sahifasining ichida turadi.
// Ustunlar: Savol, Dars, A, B, C, D, Javob, Izoh, Kod, Holat. Faqat Holat = "Tayyor" savollar olinadi.
const TESTS_FILE = path.join(root, 'src', 'data', 'tests.json');
const plain = (arr = []) => arr.map((t) => t.plain_text).join('');
// Notion'da `kod` ko'rinishida belgilangan so'zlar saytda ham kod bo'lib chiqishi uchun backtick bilan saqlanadi.
const rich = (arr = []) => clean(arr.map((t) => (t.annotations?.code ? '`' + t.plain_text + '`' : t.plain_text)).join(''));

// Bir kursning bazasi o'qilmasa, o'sha kursning eski savollari saytda qoladi.
const oldTests = existsSync(TESTS_FILE) ? JSON.parse(await readFile(TESTS_FILE, 'utf8')) : [];
let tests = null;
let testsProblem;
const testCounts = []; // { course, count, old }

async function loadCourseTests(course) {
  const db = await retry(`${course.title} testlari`, () => notion.databases.retrieve({ database_id: course.testsDatabaseId }));
  const dataSourceId = db.data_sources?.[0]?.id;
  if (!dataSourceId) throw new Error("bazada ma'lumot manbai topilmadi");
  const rows = [];
  let cursor;
  do {
    const res = await retry(`${course.title} testlari`, () => notion.dataSources.query({
      data_source_id: dataSourceId,
      start_cursor: cursor,
      page_size: 100,
      filter: { property: 'Holat', select: { equals: 'Tayyor' } },
      sorts: [{ timestamp: 'created_time', direction: 'ascending' }],
    }));
    rows.push(...res.results);
    cursor = res.has_more ? res.next_cursor : undefined;
  } while (cursor);

  const list = [];
  for (const row of rows) {
    const p = row.properties;
    const question = rich(p.Savol?.title);
    const lesson = p.Dars?.number;
    const options = ['A', 'B', 'C', 'D'].map((key) => ({ key, text: rich(p[key]?.rich_text) })).filter((o) => o.text);
    const answer = (p.Javob?.multi_select ?? []).map((o) => o.name).filter((k) => options.some((o) => o.key === k));
    const problem =
      !question ? "savol matni bo'sh" :
      lesson == null ? 'Dars raqami yozilmagan' :
      options.length < 2 ? 'kamida 2 ta variant kerak' :
      !answer.length ? "Javob ustunida bo'sh variant yoki javob yo'q" : null;
    if (problem) {
      console.log(`  o'tkazildi (${problem}): ${question || row.url}`);
      report.skippedTests.push({ course: course.title, question: question || '(savol matni yo\'q)', url: row.url, why: problem });
      continue;
    }
    list.push({
      id: row.id.replace(/-/g, ''),
      course: course.slug,
      lesson,
      question,
      code: plain(p.Kod?.rich_text).replace(/\s+$/, '') || undefined,
      options,
      answer,
      explanation: rich(p.Izoh?.rich_text) || undefined,
    });
  }
  return list;
}

const testCourses = site.courses.filter((c) => c.testsDatabaseId);
if (testCourses.length) {
  console.log('\nTestlar');
  const problems = [];
  const collected = [];
  for (const course of testCourses) {
    try {
      const list = await loadCourseTests(course);
      collected.push(...list);
      testCounts.push({ course: course.title, count: list.length });
      console.log(`  ${course.title}: ${list.length} ta savol`);
    } catch (err) {
      const kept = oldTests.filter((t) => t.course === course.slug);
      collected.push(...kept);
      testCounts.push({ course: course.title, count: kept.length, old: true });
      problems.push(err.code === 'object_not_found'
        ? `${course.title}: testlar bazasi topilmadi (integratsiya ulanmagan bo'lishi mumkin: bazada ••• → Connections). Eski ${kept.length} ta savol qoldirildi.`
        : `${course.title}: testlarni yuklab bo'lmadi (${err.message}). Eski ${kept.length} ta savol qoldirildi.`);
    }
  }
  if (problems.length < testCourses.length) tests = collected; // hech bo'lmasa bitta baza o'qildi
  if (problems.length) testsProblem = problems.join(' ');
}

// Hammasi muvaffaqiyatli yuklangandan keyingina eski fayllarni almashtiramiz.
const downloaded = new Map();
const failed = [];
for (const [name, url] of images) {
  if (existsSync(path.join(IMAGES_DIR, name))) { downloaded.set(name, null); continue; } // avval yuklangan
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      downloaded.set(name, name.endsWith('.webp') ? await compressImage(buf) : buf);
      lastErr = undefined;
      break;
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
  if (lastErr) failed.push(`${name}: ${lastErr.cause?.code ?? lastErr.message}`);
}

if (!onlyTests && existsSync(LESSONS_DIR)) await rm(LESSONS_DIR, { recursive: true });
await mkdir(IMAGES_DIR, { recursive: true });
for (const { file, content } of files) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content, 'utf8');
}
for (const [name, buf] of downloaded) if (buf) await writeFile(path.join(IMAGES_DIR, name), buf);
// Darslarda endi ishlatilmaydigan eski rasmlarni o'chiramiz (masalan, WebP ga o'tishdan oldingi PNG lar).
let removedImages = 0;
if (!onlyTests) {
  for (const f of await readdir(IMAGES_DIR)) {
    if (!images.has(f)) { await rm(path.join(IMAGES_DIR, f)); removedImages++; }
  }
}
if (tests) await writeFile(TESTS_FILE, JSON.stringify(tests, null, 2) + '\n', 'utf8');

console.log(`\nTayyor: ${files.length} ta sahifa, ${downloaded.size} ta rasm, ${tests ? tests.length : 'eski'} ta test savoli. O'tkazildi: ${skipped}.`);
if (removedImages) console.log(`Ishlatilmaydigan ${removedImages} ta eski rasm o'chirildi.`);
if (testsProblem) {
  console.warn(`\nDiqqat: ${testsProblem}`);
  report.warnings.push(testsProblem);
  process.exitCode = 2;
}
if (failed.length) {
  console.warn(`\nDiqqat: ${failed.length} ta rasm yuklanmadi (tarmoq). Keyinroq "npm run sync" ni qayta ishga tushiring:`);
  for (const f of failed) console.warn(`  - ${f}`);
  report.warnings.push(`${failed.length} ta rasm yuklanmadi: ${failed.join('; ')}`);
  process.exitCode = 2;
}
if (report.warnings.length) process.exitCode = 2;

// GitHub Actions'da ishga tushirish sahifasida qisqa hisobot ko'rsatiladi.
if (process.env.GITHUB_STEP_SUMMARY) {
  const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const lines = [
    '## Notion\'dan yuklash',
    '',
    `| Darslar va topshiriqlar | Rasmlar | Test savollari |`,
    `|---|---|---|`,
    `| ${files.length} | ${downloaded.size} | ${tests ? tests.length : 'eski nusxa'} |`,
    '',
  ];
  if (testCounts.length) {
    lines.push('| Kurs | Test savollari |', '|---|---|',
      ...testCounts.map((t) => `| ${esc(t.course)} | ${t.count}${t.old ? ' (eski nusxa)' : ''} |`), '');
  }
  if (report.warnings.length) {
    lines.push('### ⚠️ Diqqat', '', ...report.warnings.map((w) => `- ${esc(w)}`), '');
  }
  if (report.skippedTests.length) {
    lines.push(`### Saytga chiqmagan test savollari (${report.skippedTests.length})`, '',
      'Notion\'da tuzating, keyingi yangilanishda chiqadi.', '',
      '| Kurs | Savol | Sabab |', '|---|---|---|',
      ...report.skippedTests.map((t) => `| ${esc(t.course)} | [${esc(t.question.slice(0, 80))}](${t.url}) | ${esc(t.why)} |`), '');
  }
  if (report.skippedPages.length) {
    lines.push('<details><summary>O\'tkazib yuborilgan Notion sahifalari (' + report.skippedPages.length + ')</summary>', '',
      '| Kurs | Sahifa | Sabab |', '|---|---|---|',
      ...report.skippedPages.map((p) => `| ${esc(p.course)} | ${esc(p.title) || '(nomsiz)'} | ${esc(p.why)} |`),
      '', '</details>', '');
  }
  await writeFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n', { flag: 'a' });
}
