import { defineConfig } from 'astro/config';

export default defineConfig({
  // Sayt manzili. O'z domeningiz ulansa (masalan megabit.uz), shu yerni ham o'zgartiring.
  site: 'https://s404ruz.github.io',
  markdown: {
    shikiConfig: { theme: 'github-light', wrap: false },
  },
});
