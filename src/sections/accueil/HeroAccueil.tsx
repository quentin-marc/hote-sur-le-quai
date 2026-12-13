import Bouton from '../../components/bouton/Bouton';
import GroupeBoutons from '../../components/groupeBoutons/GroupeBoutons';
import HeroPage from '../../components/heroPage/HeroPage';
import NoteGoogle from '../../components/noteGoogle/NoteGoogle';
import { IMAGES } from '../../constants/images';
import { NAVIGATION_CONTACT, ROUTES } from '../../constants/navigation';
import styles from './HeroAccueil.module.css';

// Ouverture de l'accueil : accroche, deux boutons, puis note Google et proximité de la Cité.

export default function HeroAccueil() {
  return (
    <HeroPage
      variante="accueil"
      titre="Chambres d’hôtes à Carcassonne"
      texte="Une vue panoramique sur la Cité de Carcassonne, un jardin et une piscine pour se détendre."
      image={IMAGES.terrasseCite}
      alt="Petit déjeuner sur la terrasse face à la Cité de Carcassonne"
    >
      <GroupeBoutons>
        <Bouton vers={NAVIGATION_CONTACT.chemin}>{NAVIGATION_CONTACT.libelle}</Bouton>
        <Bouton vers={ROUTES.chambres} variante="contour">
          Voir les chambres
        </Bouton>
      </GroupeBoutons>
      <div className={styles.pied}>
        <NoteGoogle />
        <span className={styles.proximite}>À 10 minutes à pied de la cité médiévale</span>
      </div>
    </HeroPage>
  );
}
