import { Waves } from 'lucide-react';
import Section from '../../components/section/Section';
import { IMAGES } from '../../constants/images';
import styles from './Piscine.module.css';

// La piscine et le jardin, sur fond noir.

export default function Piscine() {
  return (
    <Section fond="sombre">
      <img
        src={IMAGES.piscineJardin.src}
        width={IMAGES.piscineJardin.largeur}
        height={IMAGES.piscineJardin.hauteur}
        alt="La piscine et le jardin, avec la Cité en arrière-plan"
        loading="lazy"
        decoding="async"
        className={styles.photo}
      />
      <div className={styles.texte}>
        <h2 className={styles.titre}>Un petit plouf en rentrant de balade</h2>
        <div className={styles.details}>
          <p className={styles.paragraphe}>
            Vous pouvez profiter de la piscine entre 10&nbsp;h et 18&nbsp;h. Des draps de bain sont
            à votre disposition pendant votre séjour.
          </p>
          <p className={styles.horaires}>
            <Waves size={22} aria-hidden="true" />
            Piscine ouverte de 10&nbsp;h à 18&nbsp;h
          </p>
        </div>
      </div>
    </Section>
  );
}
