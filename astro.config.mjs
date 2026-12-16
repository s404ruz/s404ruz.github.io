import { defineConfig } from 'astro/config';

export default defineConfig({
  // Sayt manzili (GitHub Pages, megabit.uz domeni ulangan)
  site: 'https://megabit.uz',
  markdown: {
    shikiConfig: { theme: 'github-light', wrap: false },
  },
});
