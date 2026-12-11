# Playbook — articles du blog (carolineloire-energeticienne.fr)

Rythme : **un article toutes les deux semaines**, 1 000 à 1 400 mots, sujet de saison ou
tendance du domaine de Caroline Loire (énergie, Reiki, chamanisme, soins énergétiques,
pratiques de bien-être), optimisé SEO et GEO (ChatGPT, Perplexity, AI Overviews).
Ce document suffit à une session automatique pour produire l'article de A à Z.

Lire d'abord `CLAUDE.md` (règles du site, impératives).

---

## 1. Choisir le sujet

1. **Relire le journal** « Articles publiés » (en bas de ce fichier) et la liste
   `ls src/content/blog/` : pas deux fois le même mot-clé principal, alterner les angles
   (saison / pratique pas à pas / question fréquente / découverte d'un outil / Reiki /
   chamanisme / vie à Bagnères-de-Bigorre et dans les Pyrénées).
2. **Saison et actualité** : WebSearch sur la période qui arrive (2 à 4 semaines devant) :
   solstices et équinoxes, changement d'heure, rentrée, fêtes de fin d'année, Nouvel An,
   printemps, vacances, nouvelle lune, journée mondiale du Reiki, etc. Exemples de requêtes :
   « <thème> <mois> <année> », « comment <verbe> énergie <saison> », « rituel <événement> ».
3. **Intention de recherche réelle** : WebSearch sur le mot-clé candidat ; regarder ce que
   montrent les résultats (guides pratiques ? définitions ? listes ?). Retenir un mot-clé
   principal + 3 à 5 secondaires, avec ancrage local (Bagnères-de-Bigorre, Hautes-Pyrénées,
   Pyrénées) quand c'est naturel.
4. **Lien avec l'offre réelle** : le sujet doit mener naturellement vers au moins une page
   de service (`/soins-energetiques/`, `/chamanisme/`, `/formations-reiki/`,
   `/ateliers-chamaniques/`, `/cartes-cadeaux/`) et une page Ressources (`/reiki/`,
   `/shamballa/`, `/lahochi/`, `/lithotherapie/`, `/radiesthesie/`, `/oracles/`,
   `/fleurs-de-bach/`, `/hypnose/`).
5. **Coordination Tambouloup** : tambouloup.fr publie aussi un article toutes les deux
   semaines (voyage chamanique, tambour). Garder ici un angle distinct : ressourcement
   personnel, énergie, Reiki, soin — pas le rituel du tambour.

## 2. Règles de contenu (impératives)

- **Ne jamais inventer de fait métier** : tarifs, durées, diplômes, déroulés, dates de stage,
  nombre de clients, anecdotes de cabinet, témoignages. Reprendre uniquement ce qui figure
  sur le site (`src/data/site.ts`, `src/data/contenu.json`, `src/data/pages/*.json`,
  `src/data/resources.ts`, pages `src/pages/*.astro`). En cas de doute : ne pas l'écrire.
- **Aucun faux avis**, aucune statistique inventée. Tout chiffre ou fait vérifiable vient
  d'une source réelle vérifiée (WebSearch / WebFetch), citée en lien sortant.
- **Écrire au positif** : dire ce que la pratique *est*, jamais ce qu'elle *n'est pas*.
  **Pas** de mention « ne remplace pas un avis médical », pas de promesse de guérison.
- **Aucune adresse e-mail.** CTA = prise de rendez-vous, téléphone, formulaire (gabarit).
- Ton de Caroline : première personne, chaleureux, simple, inclusif avec « (e) »
  (« fatigué(e) »). Apostrophes typographiques **’** et guillemets « … ». Le site n'utilise
  **pas** d'espaces insécables avant `: ; ? !` : espaces normales.
- Pas de formules IA (« plongeons », « dans un monde où », « en conclusion », « n'hésitez pas »).

## 3. Créer l'article — fichiers et commandes

Branche : `git checkout main && git pull && git checkout -b claude/article-<slug>`.

### 3.1 Le fichier Markdown

`src/content/blog/<slug>.md` — le nom du fichier **est** le slug (URL `/blog/<slug>/`).
Slug court, kebab-case, sans accents, avec le mot-clé. Schéma validé au build
(`src/content.config.ts`) :

```yaml
---
title: "Mot-clé en tête : promesse"          # <title>, ≤ 60 caractères
description: "…"                              # meta description, 140-155 caractères
h1: "Titre visible complet"                  # un seul h1 (rendu par le gabarit)
intro: "Chapeau de 2 phrases"                # sous le h1 + carte de l'index
enBref: "Réponse directe en 2-3 phrases"     # encadré « En bref » (GEO)
date: 2026-12-11
dateModified: 2026-12-11                      # à changer à chaque mise à jour → lastmod
keywords:
  - mot-clé principal
  - secondaire 1
image: images/blog/<slug>.webp               # généré à l'étape 3.2
imageAlt: "Description de l'image + titre"
faq:                                          # 3 à 5 questions, réellement posées
  - q: "Question ?"
    a: "Réponse autonome de 2-3 phrases."
cta:                                          # facultatif : bandeau final
  title: "…"
  text: "…"
draft: false
---
```

Corps en Markdown (sans h1 : commencer par un paragraphe, puis des `##`) :

- 1 paragraphe d'accroche, puis des `##` dont **plusieurs formulés en questions**,
  `###` pour les étapes ; listes à puces, étapes numérotées, **un tableau** si utile.
- Section « Quand se faire accompagner ? » (ou équivalent) qui relie aux services.
- Conclusion courte sans « en conclusion ».
- La FAQ, l'encadré « En bref », l'auteur, la date, le temps de lecture, l'image, le
  bandeau CTA et les liens « À lire aussi » sont **ajoutés par le gabarit** : ne pas les
  écrire dans le corps.

**Liens internes** dans le Markdown : chemin absolu **avec barre oblique finale**
(`[soin énergétique](/soins-energetiques/)`) — c'est l'équivalent de `u()` pour le Markdown.
3 à 6 liens internes, ancres descriptives.

**Liens inter-sites** (1 à 2 par article, s'ils sont utiles au lecteur) :
- Tambouloup : `https://tambouloup.fr/`, `https://tambouloup.fr/voyage-chamanique/`,
  `https://tambouloup.fr/tambour-chamanique/`, `https://tambouloup.fr/formation-chamanisme/`.
- Alexandre Godgenger (ostéopathe) : `https://alexandre-godgenger.fr/` (ce sens est permis ;
  l'inverse, ostéo → Caroline, est interdit).
- Vérifier chaque URL externe : `curl -s -o /dev/null -w '%{http_code}' <url>` → `200`.

### 3.2 La couverture

```bash
node scripts/couverture-article.mjs <slug> [--photo images/rituel.jpg] [--titre "…"]
```

- Lit le `h1` et la `date` du frontmatter ; couleurs du `@theme` ; Poppins/Inter.
- Fond : une photo **existante** de `public/images/` (`rituel.jpg`, `soin.jpg`,
  `cabinet.jpg`, `salon.jpg`, `dreamcatcher.webp`…) — varier d'un article à l'autre.
- Produit `public/images/blog/<slug>.webp` (1200×630, < 150 Ko) et `<slug>-600.webp`
  (vignette de l'index, utilisée automatiquement via `srcset`).
- Contrôler visuellement le rendu (titre lisible, rien de coupé). Jamais de photo inventée
  de personne ni d'image d'un CDN externe.

### 3.3 Ce qui se met à jour tout seul

- **Index** `/blog/` (`src/pages/blog/index.astro`), « Sur le blog » de `/ressources/`,
  « À lire aussi » des articles : lisent la collection.
- **Sitemap** : `@astrojs/sitemap` inclut l'article ; `astro.config.mjs` renseigne
  `<lastmod>` depuis `dateModified` (sinon `date`) pour l'article et pour `/blog/`.
- **SEO** (gabarit `src/pages/blog/[slug].astro` + `BaseLayout`) : canonical, robots,
  Open Graph `article` + `article:published_time`, Twitter card, JSON-LD `BlogPosting`
  (author = `SCHEMA_IDS.person`, publisher = `SCHEMA_IDS.business`), `FAQPage`,
  `BreadcrumbList` (Accueil › Blog › article).

### 3.4 Maillage retour (facultatif)

Si une page existante est très proche du sujet, y ajouter un lien vers l'article (via
`u('/blog/<slug>')` dans un `.astro`, ou dans `src/data/resources.ts`), sans surcharger.

## 4. Checklist SEO / GEO

- [ ] Mot-clé principal en tête du `title` (≤ 60 car.) ; description 140-155 car.
- [ ] Slug court avec le mot-clé ; barre oblique finale partout.
- [ ] Un seul h1 ; h2/h3 hiérarchisés ; plusieurs h2 en questions.
- [ ] « En bref » = réponse directe extractible (qui, quoi, quand, où).
- [ ] Définitions nettes, listes, étapes numérotées, tableau si utile.
- [ ] Entités nommées : Caroline Loire, énergéticienne / maître Reiki enseignante,
      Bagnères-de-Bigorre, Hautes-Pyrénées.
- [ ] Sources externes fiables citées en lien pour chaque fait vérifiable.
- [ ] FAQ 3-5 questions (frontmatter → visible + JSON-LD).
- [ ] 3-6 liens internes + 1-2 liens inter-sites vérifiés (200).
- [ ] Couverture 1200×630 < 150 Ko, `imageAlt` descriptif.
- [ ] 1 000 à 1 400 mots ; aucun fait métier inventé ; écriture au positif.

## 5. Vérifier

```bash
npm run build                                  # doit passer (le schéma valide le frontmatter)
grep -A1 "blog/<slug>" dist/sitemap-0.xml      # présent, avec <lastmod>
npm run preview -- --port 4329                 # puis contrôles ci-dessous
```

Contrôles (script Playwright, `require('playwright')`, global si besoin :
`NODE_PATH=$(npm root -g) node verif.cjs`) sur `/blog/`, `/blog/<slug>/`, `/ressources/` :
un seul `h1` ; chaque `script[type="application/ld+json"]` passe `JSON.parse`
(attendu : `BlogPosting`, `FAQPage`, `BreadcrumbList`) ; tous les liens internes
répondent 200 ; aucune image cassée ; aucune erreur console ; pas de défilement
horizontal à 390 px. Regarder une capture mobile et une capture ordinateur.

## 6. Publier (déploiement de CE site)

1. Commit sur la branche `claude/article-<slug>` (message en français).
2. Fusion dans `main` puis `git push origin main` (uniquement quand Julien l'a validé).
3. GitHub Actions (`.github/workflows/deploy.yml`) construit et pousse `dist/` sur la
   branche `hostinger` ; Hostinger (hPanel → Git, webhook) déploie dans `public_html`.
   Jamais de commit à la main sur `hostinger`, jamais de fichier modifié sur le serveur.
4. Après 2-5 minutes : `curl -s -o /dev/null -w '%{http_code}' https://carolineloire-energeticienne.fr/blog/<slug>/`
   → `200`, puis vérifier `/blog/`, la couverture et `https://carolineloire-energeticienne.fr/sitemap-0.xml`.
5. Facultatif : soumettre l'URL dans la Search Console / via IndexNow (clé dans `public/`).
6. Ajouter la ligne au journal ci-dessous (dans le même commit que l'article).

## 7. Journal — Articles publiés

| Date | Slug | Mot-clé principal | Liens inter-sites |
| --- | --- | --- | --- |
| 2026-12-11 | `solstice-hiver-se-ressourcer` | solstice d’hiver se ressourcer | tambouloup.fr/voyage-chamanique/ |
