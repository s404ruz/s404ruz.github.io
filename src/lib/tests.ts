import { codeToHtml } from 'shiki';
import raw from '../data/tests.json';
import { courses } from './lessons';

// src/data/tests.json — "npm run sync" Notion'dagi "Testlar" bazasidan yozadi.
export type RawQuestion = {
  id: string;
  course: string;
  lesson: number;
  question: string;
  code?: string;
  options: { key: string; text: string }[];
  answer: string[];
  explanation?: string;
};

// Saytga yuboriladigan ko'rinish: kod Shiki bilan oldindan bo'yalgan HTML bo'ladi.
export type Question = Omit<RawQuestion, 'code'> & { codeHtml?: string; codeLang?: string };

const all = raw as unknown as RawQuestion[];
const cache = new Map<string, Question[]>();

async function prepare(q: RawQuestion): Promise<Question> {
  const { code, ...rest } = q;
  if (!code) return rest;
  const lang = courses.find((c) => c.slug === q.course)?.lang === 'Python' ? 'python' : 'cpp';
  const codeHtml = await codeToHtml(code, { lang, theme: 'github-light' });
  return { ...rest, codeHtml, codeLang: lang === 'cpp' ? 'C++' : 'Python' };
}

export async function getCourseQuestions(courseSlug: string): Promise<Question[]> {
  if (!cache.has(courseSlug)) {
    cache.set(courseSlug, await Promise.all(all.filter((q) => q.course === courseSlug).map(prepare)));
  }
  return cache.get(courseSlug)!;
}

export async function getLessonQuestions(courseSlug: string, lessonNumber: number) {
  return (await getCourseQuestions(courseSlug)).filter((q) => q.lesson === lessonNumber);
}

// Natijalar talaba brauzerida shu kalit bilan saqlanadi (localStorage).
export const resultKey = (courseSlug: string, lessonSlug: string) => `megabit:test:${courseSlug}/${lessonSlug}`;
