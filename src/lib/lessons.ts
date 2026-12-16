import { getCollection, type CollectionEntry } from 'astro:content';
import site from '../data/site.json';

export type Lesson = CollectionEntry<'lessons'>;
export type Course = (typeof site.courses)[number];

export const courses = site.courses;

export async function getCourseItems(courseSlug: string) {
  const all = await getCollection('lessons', (e) => e.data.course === courseSlug);
  const byNumber = (a: Lesson, b: Lesson) => a.data.number - b.data.number;
  // Bir kursda ikki dars sarlavhasi bir xil bo'lsa (masalan "Ma'lumot tuzilmalari"), izohni sarlavhaga qo'shamiz.
  const seen = new Map<string, number>();
  for (const e of all) seen.set(e.data.title, (seen.get(e.data.title) ?? 0) + 1);
  for (const e of all) {
    if ((seen.get(e.data.title) ?? 0) > 1 && e.data.subtitle) {
      e.data.title = `${e.data.title}: ${e.data.subtitle}`;
      e.data.subtitle = undefined;
    }
  }
  return {
    lessons: all.filter((e) => e.data.kind !== 'topshiriq').sort(byNumber),
    assignments: all.filter((e) => e.data.kind === 'topshiriq').sort(byNumber),
  };
}

export const lessonUrl = (e: Lesson) => `/${e.data.course}/${e.data.slug}/`;
export const kindLabel = (e: Lesson) => (e.data.kind === 'topshiriq' ? 'Topshiriq' : `${e.data.number}-${e.data.kind}`);
