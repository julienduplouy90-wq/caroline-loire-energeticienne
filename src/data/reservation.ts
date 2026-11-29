import { PRICES } from './site';

/* ------------------------------------------------------------------
   Réservation en ligne — TidyCal
   ------------------------------------------------------------------
   Octobre 2026 : la page /reservation embarque les calendriers TidyCal de
   Caroline (compte `caroloire`) à la place des calendriers GoHighLevel.
   Les séances adultes sont séparées entre cabinet et distance, pour que
   chaque calendrier ne propose que les bons horaires. Le règlement se fait
   ensuite directement avec Caroline.
   ------------------------------------------------------------------ */

/** Script d'intégration TidyCal : il remplit chaque `.tidycal-embed`. */
export const TIDYCAL_EMBED_SCRIPT = 'https://asset-tidycal.b-cdn.net/js/embed.js';

const { soin, chamanisme, soinEnfant } = PRICES;

/**
 * Séances réservables, dans l'ordre du menu déroulant. `path` est le chemin
 * TidyCal du calendrier ; la première séance est affichée d'emblée.
 */
export const SEANCES_EN_LIGNE = [
  {
    id: 'energetique-cabinet',
    label: `Séance énergétique - au cabinet (${soin.duration} - ${soin.full} € / ${soin.solidaire} € solidaire)`,
    path: 'caroloire/seance-energetique-cabinet',
  },
  {
    id: 'energetique-distance',
    label: `Séance énergétique - à distance (${soin.duration} - ${soin.full} € / ${soin.solidaire} € solidaire)`,
    path: 'caroloire/soin-energetique',
  },
  {
    id: 'chamanisme-cabinet',
    label: `Chamanisme et énergies - au cabinet (${chamanisme.duration} - ${chamanisme.full} € / ${chamanisme.solidaire} € solidaire)`,
    path: 'caroloire/chamanisme-energies-cabinet',
  },
  {
    id: 'chamanisme-distance',
    label: `Chamanisme et énergies - à distance (${soin.duration} - ${soin.full} € / ${soin.solidaire} € solidaire)`,
    path: 'caroloire/chamanisme-energies',
  },
  {
    id: 'enfant',
    label: `Séance enfant - énergie ou chamanisme (${soinEnfant.full} €)`,
    path: 'caroloire/seance-enfant',
  },
];

/**
 * Ordre des calendriers dans la page (celui de la version en ligne) ; il
 * n'a pas d'effet visible, un seul calendrier étant affiché à la fois.
 */
export const ORDRE_CALENDRIERS = [
  'energetique-cabinet',
  'chamanisme-cabinet',
  'chamanisme-distance',
  'energetique-distance',
  'enfant',
];
