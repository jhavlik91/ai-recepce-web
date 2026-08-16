import { defineConfig } from 'astro/config';

// Projektová stránka na GitHub Pages běží v podadresáři podle názvu repozitáře.
export default defineConfig({
  site: 'https://jhavlik91.github.io',
  base: '/ai-recepce-web',
  build: { format: 'directory' },
});
