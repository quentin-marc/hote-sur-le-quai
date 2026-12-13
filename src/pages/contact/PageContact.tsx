import HeroPage from '../../components/heroPage/HeroPage';
import ListeInfos from '../../components/listeInfos/ListeInfos';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';
import { usePageMeta } from '../../hooks/usePageMeta';
import FormulaireContact from '../../sections/contact/FormulaireContact';
import styles from './PageContact.module.css';

// Page « Contact » : coordonnées et formulaire côte à côte dès la tablette.

export default function PageContact() {
  usePageMeta(
    'Contact — Sur le quai, chambres d’hôtes à Carcassonne',
    'Contactez Sur le quai, 15 rue Bellevue à Carcassonne : +33 6 75 24 74 64, contact@sur-le-quai.com. Arrivée dès 15 h, départ avant 11 h.',
  );

  return (
    <>
      <HeroPage
        variante="court"
        titre="Contactez-nous directement"
        texte="Chambres d’hôtes « Sur le quai », 15 rue Bellevue à Carcassonne."
        image={IMAGES.petitDejeuner}
        alt="Petit déjeuner sur la terrasse"
      />
      <Section>
        <div className={styles.grille}>
          <div>
            <TitreSection titre="Nos coordonnées" />
            <ListeInfos avecTarifs />
          </div>
          <FormulaireContact />
        </div>
      </Section>
    </>
  );
}
