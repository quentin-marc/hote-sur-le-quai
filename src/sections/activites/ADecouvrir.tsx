import Bouton from '../../components/bouton/Bouton';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import type { ImageSite } from '../../constants/images';
import { IMAGES } from '../../constants/images';
import styles from './ADecouvrir.module.css';

// Les visites incontournables autour de la Cité, puis lien vers l'office de tourisme.

interface Visite {
  titre: string;
  texte: string;
  image: ImageSite;
}

const VISITES: readonly Visite[] = [
  {
    titre: 'La Cité, le château, la basilique',
    texte:
      'Située sur la rive droite de l’Aude, la Cité médiévale encore habitée compte 52 tours et deux enceintes concentriques qui totalisent 3 km de remparts. À voir absolument : le château comtal, la basilique Saint-Nazaire, les lices.',
    image: IMAGES.citeAerienne,
  },
  {
    titre: 'Le canal du Midi',
    texte:
      'Plus de deux cent quarante kilomètres de long, une soixantaine d’écluses… Un havre de paix à découvrir à vélo ou en bateau. Départs toute la journée, depuis le port de Carcassonne.',
    image: IMAGES.canalDuMidi,
  },
  {
    titre: 'Les berges de l’Aude',
    texte:
      'Entre la Cité médiévale et la Bastide Saint-Louis, les berges de l’Aude séduiront promeneurs en quête de tranquillité et de fraîcheur. 4 boucles et plusieurs variantes sont fléchées.',
    image: IMAGES.bergesAude,
  },
  {
    titre: 'Le lac de la Cavayère',
    texte:
      'À proximité de la Cité médiévale, en milieu naturel : pique-nique, pédalos, mini-golf, téléski nautique, paddle, beach-volley ainsi qu’un parc acrobatique forestier.',
    image: IMAGES.lacCavayere,
  },
  {
    titre: 'Les châteaux cathares',
    texte:
      'À la fois aériens et massifs, les vestiges de ces forteresses, qui s’élevaient à plus de 700 mètres d’altitude, semblent suspendus en équilibre sur les pitons rocheux.',
    image: IMAGES.chateauCathare,
  },
];

export default function ADecouvrir() {
  return (
    <Section fond="gris">
      <TitreSection titre="À découvrir autour de la Cité" />
      <ul className={styles.grille}>
        {VISITES.map((visite) => (
          <li key={visite.titre} className={styles.carte}>
            <img
              src={visite.image.src}
              width={visite.image.largeur}
              height={visite.image.hauteur}
              alt={visite.titre}
              loading="lazy"
              decoding="async"
              className={styles.photo}
            />
            <div className={styles.corps}>
              <h3 className={styles.titre}>{visite.titre}</h3>
              <p className={styles.texte}>{visite.texte}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className={styles.action}>
        <Bouton vers="http://www.tourisme-carcassonne.fr" variante="contour">
          Office de tourisme de Carcassonne
        </Bouton>
      </div>
    </Section>
  );
}
