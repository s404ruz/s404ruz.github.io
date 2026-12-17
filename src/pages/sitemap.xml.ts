// Google uchun saytdagi barcha sahifalar ro'yxati: https://megabit.uz/sitemap.xml
import type { APIRoute } from 'astro';
import { courses, getCourseItems, lessonUrl } from '../lib/lessons';
import { getLessonQuestions } from '../lib/tests';

export const GET: APIRoute = async ({ site }) => {
  const urls: { path: string; lastmod?: string }[] = [{ path: '/' }, { path: '/testlar/' }];

  for (const course of courses) {
    const { lessons, assignments } = await getCourseItems(course.slug);
    urls.push({ path: `/${course.slug}/` }, { path: `/${course.slug}/testlar/` });
    for (const e of [...lessons, ...assignments]) {
      const lastmod = e.data.updated?.slice(0, 10);
      urls.push({ path: lessonUrl(e), lastmod });
      if (e.data.kind !== 'topshiriq' && (await getLessonQuestions(course.slug, e.data.number)).length) {
        urls.push({ path: `${lessonUrl(e)}test/` });
      }
    }
  }

  const body = urls
    .map(({ path, lastmod }) => `  <url><loc>${new URL(path, site)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
