import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { IMAGES } from '../../constants/images';
import styles from './Presentation.module.css';

// Présentation de la maison face à la Cité, et citation de Gustave Nadaud.

export default function Presentation() {
  return (
    <Section>
      <div className={styles.bloc}>
        <img
          src={IMAGES.vueTerrasse.src}
          width={IMAGES.vueTerrasse.largeur}
          height={IMAGES.vueTerrasse.hauteur}
          alt="Vue sur la Cité depuis la terrasse"
          loading="lazy"
          decoding="async"
          className={styles.photo}
        />
        <div className={styles.texte}>
          <TitreSection titre="Face à la Cité, au calme" espace={false}>
            <p>
              À 10 minutes à pied de la cité médiévale et 5 du centre-ville, 2 grandes chambres
              d’hôtes donnant sur une terrasse avec une vue panoramique sur la Cité de Carcassonne
              et sur un jardin avec piscine vous permettant de vous rafraîchir au retour de vos
              balades.
            </p>
          </TitreSection>
          <figure className={styles.citation}>
            <blockquote className={styles.phrase}>
              « Rester c’est exister&nbsp;: mais voyager, c’est vivre. »
            </blockquote>
            <figcaption className={styles.auteur}>Gustave Nadaud</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}
