/* ------------------------------------------------------------------
   GoHighLevel / LeadConnector — configuration centralisée
   ------------------------------------------------------------------
   Ces identifiants venaient du sous-compte GoHighLevel de Caroline.
   Ils étaient en ligne sur purple-raven-386267.hostingersite.com mais
   n'existaient nulle part dans ce dépôt : la version déployée avait été
   envoyée dans public_html en dehors du flux Git. Ils sont récupérés ici
   depuis le HTML qui était servi, pour que le déploiement automatique
   (main → branche hostinger → hPanel) ne les efface plus jamais.

   Mettre une valeur à '' désactive proprement l'élément correspondant.
   ------------------------------------------------------------------ */

export const GHL = {
  /**
   * Widget de discussion (bulle en bas à droite). Retiré du site en ligne
   * (octobre 2026) : vide, la bulle n'est plus chargée sur aucune page.
   */
  chatWidgetId: '',
  /**
   * Page du site où l'on choisit sa séance avant de voir un calendrier.
   * C'est la destination de tous les CTA « Prendre rendez-vous ». Depuis
   * octobre 2026, les calendriers de cette page sont ceux de TidyCal
   * (src/data/reservation.ts) ; les calendriers et le formulaire
   * GoHighLevel ont été retirés du site.
   */
  bookingPage: '/reservation',
};
