#!/usr/bin/env node
// Mise à jour des avis Google de Caroline Loire : note, nombre et nouveaux avis.
//
//   node scripts/avis-google.mjs
//
// Écrit dans src/data/contenu.json (avisGoogle.score / nombre) et src/data/avis.json
// (bandeau défilant AvisDefilants). Règle absolue (CLAUDE.md) : uniquement de VRAIS avis,
// recopiés depuis la fiche Google. Les avis de moins de 4 étoiles ne sont pas ajoutés
// automatiquement : ils sont signalés dans le rapport pour décision humaine.
// Sans compte Google, la fiche publique n'affiche qu'une partie des avis (les plus
// pertinents) : un nouvel avis peut donc n'apparaître qu'au relevé suivant.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { releverAvis } from './avis-google-core.mjs';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
const F_AVIS = join(RACINE, 'src/data/avis.json');
const F_CONTENU = join(RACINE, 'src/data/contenu.json');
const FICHE = { requete: 'Caroline LOIRE énergéticienne' };

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/gi, '').toLowerCase();

/** Extrait lisible dans une carte du bandeau ; « lire la suite sur Google » s'affiche ensuite. */
function extrait(texte, max = 230) {
  const t = texte.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return { texte: t, extrait: false };
  // Coupe de préférence à la fin d'une phrase, sinon à la fin d'un mot.
  const debut = t.slice(0, max);
  const fin = Math.max(debut.lastIndexOf('. '), debut.lastIndexOf('! '), debut.lastIndexOf('? '));
  const coupe = fin >= max * 0.5 ? debut.slice(0, fin + 1) : debut.slice(0, debut.lastIndexOf(' ')).replace(/[,;:\s]+$/, '');
  return { texte: coupe, extrait: true };
}

const avisJson = JSON.parse(readFileSync(F_AVIS, 'utf8'));
const contenu = JSON.parse(readFileSync(F_CONTENU, 'utf8'));
const g = await releverAvis(FICHE);

const rapport = {
  noteAvant: contenu.avisGoogle.score,
  nombreAvant: contenu.avisGoogle.nombre,
  noteApres: g.note,
  nombreApres: g.nombre,
  nouveaux: [],
  aVerifier: [],
};

contenu.avisGoogle.score = g.note;
contenu.avisGoogle.nombre = g.nombre;

const connus = new Set(avisJson.avis.flatMap((a) => [norm(a.auteur), norm(a.texte).slice(0, 60)]));
for (const a of [...g.avis].reverse()) {
  if (!a.texte || connus.has(norm(a.auteur)) || connus.has(norm(a.texte).slice(0, 60))) continue;
  if (a.note < 4) {
    rapport.aVerifier.push(`${a.auteur} (${a.note}★, ${a.date}) : ${a.texte.slice(0, 160)}`);
    continue;
  }
  const e = extrait(a.texte);
  avisJson.avis.unshift({ auteur: a.auteur, note: a.note, texte: e.texte, date: a.date, extrait: e.extrait });
  rapport.nouveaux.push(`${a.auteur} (${a.note}★, ${a.date})`);
}
if (g.avis.length === 0) rapport.aVerifier.push('Aucun avis lisible sur la fiche Google (affichage changé ?)');

writeFileSync(F_AVIS, JSON.stringify(avisJson, null, 2) + '\n');
writeFileSync(F_CONTENU, JSON.stringify(contenu, null, 2) + '\n');
console.log(JSON.stringify(rapport, null, 2));
