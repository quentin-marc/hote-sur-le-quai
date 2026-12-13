import type { ReactNode } from 'react';
import type { ImageSite } from '../../constants/images';
import styles from './HeroPage.module.css';

// Premier écran de chaque page : photo plein cadre assombrie, titre (h1), texte d'introduction,
// puis boutons et pied facultatifs. L'accueil est plus haut ; « court » sert la page Contact.

interface HeroPageProps {
  titre: string;
  texte: string;
  image: ImageSite;
  alt: string;
  variante?: 'accueil' | 'page' | 'court';
  children?: ReactNode;
}

export default function HeroPage({
  titre,
  texte,
  image,
  alt,
  variante = 'page',
  children,
}: HeroPageProps) {
  return (
    <section className={`${styles.hero} ${styles[variante]}`}>
      {/* Photo du premier écran : chargée tout de suite, en 720 px sur mobile. */}
      <img
        src={image.src}
        srcSet={image.srcset}
        sizes="100vw"
        width={image.largeur}
        height={image.hauteur}
        alt={alt}
        className={styles.photo}
      />
      <div className={styles.voile} aria-hidden="true" />
      <div className={styles.contenu}>
        <div className={styles.bloc}>
          <h1 className={styles.titre}>{titre}</h1>
          <p className={styles.texte}>{texte}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
