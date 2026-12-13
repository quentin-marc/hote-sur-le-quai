import Bouton from '../../components/bouton/Bouton';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { ENTREPRISE } from '../../constants/entreprise';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import styles from './Tarifs.module.css';

// Fourchette de tarifs et bouton de réservation (page Contact).

export default function Tarifs() {
  return (
    <Section fond="gris">
      <div className={styles.bloc}>
        <img
          src={IMAGES.petitDejeuner.src}
          width={IMAGES.petitDejeuner.largeur}
          height={IMAGES.petitDejeuner.hauteur}
          alt="Petit déjeuner sur la terrasse"
          loading="lazy"
          decoding="async"
          className={styles.photo}
        />
        <div className={styles.texte}>
          <TitreSection titre="Nos tarifs" espace={false} />
          <p className={styles.prix}>{ENTREPRISE.tarifs}</p>
          <div>
            <Bouton vers={ROUTES.contact}>Réservez votre séjour</Bouton>
          </div>
        </div>
      </div>
    </Section>
  );
}
