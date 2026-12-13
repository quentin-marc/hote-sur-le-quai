import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './MotDesHotes.module.css';

// Le mot de Denise et Lulu qui introduit leur sélection.

export default function MotDesHotes() {
  return (
    <Section>
      <div className={styles.bloc}>
        <TitreSection titre="Notre sélection" espace={false} />
        <figure className={styles.citation}>
          <blockquote className={styles.phrase}>
            « En mode détente, balade, culture ou sport, notre choix d’activités pour découvrir et
            profiter de notre magnifique région. Vous y trouverez toujours le meilleur accueil.
            Réservez de notre part et régalez-vous ! »
          </blockquote>
          <figcaption className={styles.auteurs}>Denise et Lulu</figcaption>
        </figure>
      </div>
    </Section>
  );
}
