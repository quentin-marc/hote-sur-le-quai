// Avis Google repris de la maquette (extraits, tels qu'affichés sur la fiche, orthographe
// d'origine comprise). Les retours à la ligne des auteurs sont conservés.

export interface Avis {
  auteur: string;
  date: string;
  texte: string;
}

export const AVIS: readonly Avis[] = [
  {
    auteur: 'Francoise S.',
    date: 'août 2026',
    texte:
      '« Petit séjour très agréable..!!!\nChambre d hôte très bien situé\nNous avons été chouchouter par Denise\nPetit déjeuner maison\nPiscine très appréciée vu la chaleur\n…\nOn ne peut que recommander ce petit cocon »',
  },
  {
    auteur: 'Stephane G.',
    date: '2025',
    texte:
      '« Nous avons passé mon frère et moi un EXTRAORDINAIRE séjour , Tout était vraiment parfait , l’emplacement face a la cité , les deux chambres sont spacieuses et bien équipées , le petit déjeuner royal et personnalisé , servi le matin par Denise . … Lulu a l’humour communicatif et convivial , produisant par ailleurs un excellent vin . »',
  },
  {
    auteur: 'Fabrice L.',
    date: '2025',
    texte:
      '« La meilleure chambre d’hôte jamais testée.\nAcceuil chaleureux, conseils de visites, chambre très confortable.\nEnvironnement magnifique à proximité immédiate de la cité.\nExcellent Petit déjeuner avec des produits maison. »',
  },
  {
    auteur: 'Lorène G.',
    date: '2024',
    texte:
      '« Coup de coeur pour ce magnifique bed & breakfast\nVenez apprécier la douceur de vivre chez Denise et Lulu, face a l’éblouissante cité médiévale de Carcassonne ! »',
  },
  {
    auteur: 'Edouard B.',
    date: 'septembre 2026',
    texte: '« Tout était parfait et le vin maison délicieux »',
  },
  {
    auteur: 'Mickaël G.',
    date: '2024',
    texte: '« Accueil, conseils,emplacement,chambre,petit déjeuner top, tout étaient parfait. »',
  },
];
