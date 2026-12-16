import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Har bir dars yoki topshiriq: src/content/lessons/<kurs>/<slug>.md
// Fayllarni `npm run sync` Notion'dan yaratadi.
const lessons = defineCollection({
  // id fayl yo'lidan olinadi (masalan "dasturlash-2/topshiriq-1"), aks holda frontmatter'dagi
  // `slug` turli kurslarda to'qnashadi.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/lessons',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    course: z.string(),
    kind: z.enum(['dars', 'mavzu', 'topshiriq']),
    number: z.number(),
    slug: z.string(),
    notionId: z.string().optional(),
    updated: z.string().optional(),
  }),
});

export const collections = { lessons };
