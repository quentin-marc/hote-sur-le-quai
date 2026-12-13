// Photos du site, reprises de la maquette et converties en AVIF. Les dimensions réelles servent
// aux attributs width et height des <img>, qui évitent les décalages de mise en page.

export interface ImageSite {
  src: string;
  largeur: number;
  hauteur: number;
  // Variante plus légère, au format srcset (« fichier 720w, … ») : le navigateur choisit la plus
  // petite qui suffit à l'écran. Seules les photos d'ouverture en ont une.
  srcset?: string;
}

// BASE_URL suit l'option « base » de Vite : les chemins restent justes sous un sous-dossier.
function chemin(fichier: string): string {
  return `${import.meta.env.BASE_URL}images/${fichier}`;
}

function image(nom: string, largeur: number, hauteur: number): ImageSite {
  return { src: chemin(`${nom}.avif`), largeur, hauteur };
}

// Photo d'ouverture : la variante de 720 px sert les mobiles.
function imageHero(nom: string, largeur: number, hauteur: number): ImageSite {
  return {
    ...image(nom, largeur, hauteur),
    srcset: `${chemin(`${nom}-720.avif`)} 720w, ${chemin(`${nom}.avif`)} ${largeur}w`,
  };
}

export const IMAGES = {
  // Ouverture de l'accueil : aussi préchargée dans index.html, à garder en phase.
  terrasseCite: imageHero('terrasse-cite', 1470, 744),
  citePontVieux: imageHero('cite-pont-vieux', 1470, 744),
  ouestChambre: imageHero('ouest-chambre', 1116, 744),
  petitDejeuner: imageHero('petit-dejeuner', 1116, 744),
  piscineJardin: image('piscine-jardin', 1470, 744),
  vueTerrasse: image('vue-terrasse', 1116, 744),
  sudChambre: image('sud-chambre', 1116, 744),
  sudLit: image('sud-lit', 1116, 744),
  sudSalleDeBain: image('sud-salle-de-bain', 1116, 744),
  ouestVue: image('ouest-vue', 1116, 744),
  ouestLit: image('ouest-lit', 1116, 744),
  ouestDouche: image('ouest-douche', 1116, 744),
  citeAerienne: image('cite-aerienne', 490, 326),
  canalDuMidi: image('canal-du-midi', 490, 326),
  bergesAude: image('berges-aude', 490, 326),
  lacCavayere: image('lac-cavayere', 490, 326),
  chateauCathare: image('chateau-cathare', 490, 326),
  logo: image('logo', 704, 140),
  logoBlanc: image('logo-blanc', 704, 140),
} as const;
