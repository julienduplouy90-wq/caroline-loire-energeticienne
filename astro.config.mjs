// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Hébergé chez Hostinger (dist/ poussé sur la branche `hostinger` par
// .github/workflows/deploy.yml) et en ligne sur le domaine définitif
// carolineloire-energeticienne.fr, qui remplace l'ancien WordPress (o2switch).
// `INDEXABLE` est donc à true dans src/data/site.ts.
export default defineConfig({
  site: 'https://carolineloire-energeticienne.fr',
  base: '/',
  trailingSlash: 'always',
  integrations: [
    // /outils/ regroupe les pages privées de Caroline (générateur de cartes
    // cadeaux) : jamais dans le sitemap, en plus de leur noindex.
    // Pages juridiques en noindex : hors sitemap elles aussi.
    sitemap({
      filter: (page) =>
        !page.includes('/outils/') && !/\/(mentions-legales|politique-de-confidentialite)\/$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
