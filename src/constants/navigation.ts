// Routes du site : 4 pages, d'après le plan du site de la maquette.

export const ROUTES = {
  accueil: '/',
  chambres: '/chambres',
  activites: '/activites-restaurants',
  contact: '/contact',
} as const;

export interface LienNavigation {
  libelle: string;
  // Libellé du menu mobile, où les liens s'affichent en très grand.
  libelleCourt?: string;
  chemin: string;
}

// Pages affichées dans l'en-tête PC (Contact y a son propre bouton « Nous contacter »).
export const NAVIGATION_PRINCIPALE: readonly LienNavigation[] = [
  { libelle: 'Accueil', chemin: ROUTES.accueil },
  { libelle: 'Les chambres', chemin: ROUTES.chambres },
  { libelle: 'Activités et restaurants', libelleCourt: 'Activités', chemin: ROUTES.activites },
];

export const NAVIGATION_CONTACT: LienNavigation = {
  libelle: 'Nous contacter',
  chemin: ROUTES.contact,
};
