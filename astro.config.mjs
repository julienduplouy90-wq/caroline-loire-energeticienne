// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, readdirSync } from 'node:fs';

// Dates des articles du blog (frontmatter `dateModified`, sinon `date`) :
// elles alimentent <lastmod> du sitemap pour /blog/<slug>/ et /blog/.
const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);
const blogLastmod = new Map();
for (const file of readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md'))) {
  const fm = readFileSync(new URL(file, BLOG_DIR), 'utf8').split(/^---$/m)[1] ?? '';
  if (/^draft:\s*true/m.test(fm)) continue;
  const d = (fm.match(/^dateModified:\s*["']?(\d{4}-\d{2}-\d{2})/m) ?? fm.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m))?.[1];
  if (d) blogLastmod.set(file.replace(/\.md$/, ''), d);
}
const blogLatest = [...blogLastmod.values()].sort().at(-1);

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
      serialize(item) {
        const m = item.url.match(/\/blog\/(?:([^/]+)\/)?$/);
        if (m) {
          const d = m[1] ? blogLastmod.get(m[1]) : blogLatest;
          if (d) item.lastmod = new Date(`${d}T12:00:00Z`).toISOString();
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
