// Coordonnées, horaires d'accueil, tarifs et note Google des chambres d'hôtes, repris de la
// maquette. Une seule source pour tout le site : accueil, pied de page et contact.

export const ENTREPRISE = {
  nom: 'Sur le quai',
  accroche: 'Chambres d’hôtes face à la Cité de Carcassonne.',
  adresse: '15 rue Bellevue, 11000 Carcassonne',
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=43.2092479,2.3552421',
  telephone: '+33 6 75 24 74 64',
  telephoneLien: 'tel:+33675247464',
  email: 'contact@sur-le-quai.com',
  emailLien: 'mailto:contact@sur-le-quai.com',
  arriveeDepart: 'Arrivée dès 15 h · départ avant 11 h',
  tarifs: 'De 110 à 145 €',
  mentionsLegales: 'https://www.sur-le-quai.com/fr/mentions-legales/',
} as const;

// Note affichée telle quelle dans la maquette (fiche Google des chambres d'hôtes).
export const AVIS_GOOGLE = {
  note: 4.9,
  noteAffichee: '4,9',
  nombre: 55,
  lien: 'https://www.google.com/maps/place/Sur+Le+Quai/@43.2092643,2.3557969,17z',
} as const;
