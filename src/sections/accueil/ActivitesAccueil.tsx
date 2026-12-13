import Bouton from '../../components/bouton/Bouton';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import styles from './ActivitesAccueil.module.css';

// Aperçu de trois activités, puis renvoi vers la page « Activités et restaurants ».

const ACTIVITES = [
  { titre: 'La Cité, le château, la basilique', image: IMAGES.citeAerienne },
  { titre: 'Le canal du Midi', image: IMAGES.canalDuMidi },
  { titre: 'Le lac de la Cavayère', image: IMAGES.lacCavayere },
];

export default function ActivitesAccueil() {
  return (
    <Section fond="gris">
      <TitreSection titre="Activités et restaurants">
        <p>Quelques activités à Carcassonne et notre sélection de bonnes tables.</p>
      </TitreSection>
      <ul className={styles.grille}>
        {ACTIVITES.map(({ titre, image }) => (
          <li key={titre} className={styles.activite}>
            <img
              src={image.src}
              width={image.largeur}
              height={image.hauteur}
              alt=""
              loading="lazy"
              decoding="async"
              className={styles.photo}
            />
            <h3 className={styles.titre}>{titre}</h3>
          </li>
        ))}
      </ul>
      <div className={styles.action}>
        <Bouton vers={ROUTES.activites} variante="contour">
          Voir notre sélection
        </Bouton>
      </div>
    </Section>
  );
}
