import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Blog — un fichier Markdown par article dans src/content/blog/.
 * Le nom du fichier donne le slug (URL /blog/<slug>/).
 * Mode d'emploi complet : docs/PLAYBOOK-ARTICLES.md.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    /** Balise <title> (≤ 60 caractères, mot-clé en tête). */
    title: z.string().max(70),
    /** Meta description (140 à 155 caractères). */
    description: z.string().min(110).max(170),
    /** Titre visible (h1) de l'article. */
    h1: z.string(),
    /** Chapeau affiché sous le h1 et sur la carte de l'index. */
    intro: z.string(),
    /** Réponse directe « En bref » (2-3 phrases, extractible par les moteurs génératifs). */
    enBref: z.string(),
    /** Date de publication (AAAA-MM-JJ). */
    date: z.coerce.date(),
    /** Date de dernière modification (sinon = date). Sert au sitemap (lastmod). */
    dateModified: z.coerce.date().optional(),
    /** Mot-clé principal puis mots-clés secondaires. */
    keywords: z.array(z.string()).min(1),
    /** Couverture 1200×630 générée par scripts/couverture-article.mjs (chemin depuis public/). */
    image: z.string(),
    imageAlt: z.string(),
    /** Questions-réponses visibles ET reprises dans le JSON-LD FAQPage. */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** Bandeau d'appel final (facultatif) : sinon le texte par défaut du gabarit. */
    cta: z.object({ title: z.string(), text: z.string() }).optional(),
    /** Brouillon : true = non publié (ni page, ni index, ni sitemap). */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
