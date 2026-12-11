#!/usr/bin/env node
/**
 * Couverture d'article de blog (1200×630, WebP) aux couleurs du site.
 *
 *   node scripts/couverture-article.mjs <slug> [--photo images/rituel.jpg] [--titre "…"] [--surtitre "…"]
 *
 * - Lit src/content/blog/<slug>.md : le titre affiché est le `h1` du
 *   frontmatter (sauf --titre), le surtitre par défaut est « Blog · <date> ».
 * - Fond : une photo EXISTANTE de public/images (--photo, défaut rituel.jpg),
 *   recouverte d'un dégradé bleu canard très foncé pour la lisibilité.
 * - Couleurs lues dans @theme (src/styles/global.css) : jamais de HEX en dur.
 * - Polices : Poppins (titres) et Inter (texte), comme le site (Google Fonts,
 *   avec repli sur les polices installées si le réseau manque).
 * - Sorties : public/images/blog/<slug>.webp (1200×630, < 150 Ko visé)
 *   et public/images/blog/<slug>-600.webp (600×315, pour les vignettes).
 *
 * Dépendances : playwright (préinstallé, local ou global) et sharp (fourni avec Astro).
 */
import { readFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

/** Module du projet, sinon installation globale (playwright est souvent global). */
async function load(name) {
  try {
    const m = await import(name);
    return m.default ?? m;
  } catch {
    const globalRoot = execSync('npm root -g').toString().trim();
    return createRequire(join(globalRoot, 'noop.js'))(name);
  }
}
const { chromium } = await load('playwright');
const sharp = await load('sharp');

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// --- Arguments ---------------------------------------------------------
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
if (!slug) {
  console.error('Usage : node scripts/couverture-article.mjs <slug> [--photo images/x.jpg] [--titre "…"] [--surtitre "…"]');
  process.exit(1);
}

// --- Frontmatter de l'article -------------------------------------------
const mdPath = join(ROOT, 'src/content/blog', `${slug}.md`);
const md = readFileSync(mdPath, 'utf8');
const fm = md.split(/^---$/m)[1] ?? '';
const field = (k) => {
  const m = fm.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'));
  return m ? m[1].trim().replace(/^["']|["']$/g, '') : '';
};
const titre = opt('titre', field('h1') || field('title'));
const date = field('date');
const dateFr = date
  ? new Date(`${date}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  : '';
const surtitre = opt('surtitre', dateFr ? `Blog · ${dateFr}` : 'Blog');

// --- Couleurs du thème (@theme de global.css) ----------------------------
const css = readFileSync(join(ROOT, 'src/styles/global.css'), 'utf8');
const color = (token) => {
  const m = css.match(new RegExp(`--color-${token}:\\s*(#[0-9a-fA-F]{3,8})`));
  if (!m) throw new Error(`Couleur --color-${token} introuvable dans global.css`);
  return m[1];
};
const C = {
  darker: color('forest-darker'),
  forest: color('forest'),
  peach: color('peach'),
  cream: color('cream'),
};

// --- Photo de fond (fichier local, inclus en data URI) -------------------
const photoRel = opt('photo', 'images/rituel.jpg');
const photoPath = join(ROOT, 'public', photoRel);
const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }[
  extname(photoPath).toLowerCase()
];
const photo = `data:${mime};base64,${readFileSync(photoPath).toString('base64')}`;
const logo = `data:image/png;base64,${readFileSync(join(ROOT, 'public/images/logo-clair.png')).toString('base64')}`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600&family=Poppins:wght@500;600&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: Inter, 'Inter Display', sans-serif; }
  .cover { position: relative; width: 1200px; height: 630px; background: url('${photo}') center/cover no-repeat; }
  .voile { position: absolute; inset: 0;
    background: linear-gradient(90deg, ${C.darker}f5 0%, ${C.darker}e6 46%, ${C.darker}66 72%, ${C.darker}10 100%); }
  .texte { position: absolute; left: 72px; top: 56px; bottom: 120px; width: 660px;
    display: flex; flex-direction: column; justify-content: center; color: ${C.cream}; }
  .surtitre { display: flex; align-items: center; gap: 14px; font-size: 20px; font-weight: 600;
    letter-spacing: .18em; text-transform: uppercase; color: ${C.peach}; }
  .trait { width: 44px; height: 3px; border-radius: 9px; background: ${C.peach}; }
  h1 { margin-top: 26px; font-family: Poppins, sans-serif; font-weight: 600; font-size: 54px;
    line-height: 1.12; letter-spacing: -0.01em; text-wrap: balance; }
  .pied { position: absolute; left: 72px; bottom: 52px; display: flex; align-items: center; gap: 18px; }
  .pied img { height: 40px; width: auto; }
  .pied span { font-size: 18px; color: ${C.cream}cc; }
  .filet { position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: ${C.forest}; }
</style></head><body>
<div class="cover"><div class="voile"></div>
  <div class="texte"><p class="surtitre"><span class="trait"></span>${esc(surtitre)}</p><h1>${esc(titre)}</h1></div>
  <div class="pied"><img src="${logo}" alt=""><span>Bagnères-de-Bigorre · Hautes-Pyrénées</span></div>
  <div class="filet"></div>
</div></body></html>`;

// --- Rendu ---------------------------------------------------------------
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
await page.evaluate(() => document.fonts.ready);
// Titre trop long : on réduit la taille jusqu'à ce qu'il tienne.
await page.evaluate(() => {
  const h = document.querySelector('h1');
  const box = document.querySelector('.texte');
  let size = 54;
  while (size > 34 && box.scrollHeight > box.clientHeight) h.style.fontSize = `${(size -= 2)}px`;
});
const png = await page.screenshot({ type: 'png' });
await browser.close();

const outDir = join(ROOT, 'public/images/blog');
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${slug}.webp`);
const outSmall = join(outDir, `${slug}-600.webp`);
let quality = 82;
await sharp(png).webp({ quality }).toFile(out);
while (statSync(out).size > 150 * 1024 && quality > 50) {
  quality -= 8;
  await sharp(png).webp({ quality }).toFile(out);
}
await sharp(png).resize(600, 315).webp({ quality: 80 }).toFile(outSmall);

console.log(`${out} (${Math.round(statSync(out).size / 1024)} Ko, qualité ${quality})`);
console.log(`${outSmall} (${Math.round(statSync(outSmall).size / 1024)} Ko)`);
