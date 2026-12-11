import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'blog'>;

/** Libellés du blog (index, fil d'Ariane, pied de page). */
export const BLOG = {
  path: '/blog',
  label: 'Blog',
  title: 'Blog énergie, Reiki et chamanisme | Caroline Loire',
  description:
    'Conseils et pratiques simples autour de l’énergie, du Reiki et du chamanisme, par Caroline Loire, énergéticienne à Bagnères-de-Bigorre (Hautes-Pyrénées).',
};

/** Articles publiés (hors brouillons), du plus récent au plus ancien. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('blog', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** « 11 décembre 2026 ». */
export function formatDate(d: Date): string {
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });
}

/** AAAA-MM-JJ, pour l'attribut datetime et le JSON-LD. */
export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Temps de lecture estimé (230 mots par minute), au moins 1 min. */
export function readingMinutes(markdown = ''): number {
  const words = markdown.replace(/[#>*_`\[\]()|-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
