import type { LucideIcon } from 'lucide-react';
import Section from '../../components/section/Section';
import type { ImageSite } from '../../constants/images';
import styles from './Chambre.module.css';

// Une chambre : grande photo et deux vignettes, à côté de la description et de ses atouts.
// « photosADroite » alterne la mise en page d'une chambre à l'autre sur PC.

interface PhotoChambre {
  image: ImageSite;
  alt: string;
}

export interface Atout {
  icone: LucideIcon;
  libelle: string;
}

interface ChambreProps {
  nom: string;
  surface: string;
  texte: string;
  atouts: readonly Atout[];
  photo: PhotoChambre;
  vignettes: readonly [PhotoChambre, PhotoChambre];
  fond?: 'blanc' | 'gris';
  photosADroite?: boolean;
}

export default function Chambre({
  nom,
  surface,
  texte,
  atouts,
  photo,
  vignettes,
  fond = 'blanc',
  photosADroite = false,
}: ChambreProps) {
  return (
    <Section fond={fond}>
      <div className={`${styles.bloc} ${photosADroite ? styles.photosADroite : ''}`}>
        <div className={styles.photos}>
          <img
            src={photo.image.src}
            width={photo.image.largeur}
            height={photo.image.hauteur}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            className={styles.grande}
          />
          <div className={styles.vignettes}>
            {vignettes.map((vignette) => (
              <img
                key={vignette.image.src}
                src={vignette.image.src}
                width={vignette.image.largeur}
                height={vignette.image.hauteur}
                alt={vignette.alt}
                loading="lazy"
                decoding="async"
                className={styles.vignette}
              />
            ))}
          </div>
        </div>
        <div className={styles.texte}>
          <span className={styles.surface}>{surface}</span>
          <h2 className={styles.nom}>{nom}</h2>
          <p className={styles.description}>{texte}</p>
          <ul className={styles.atouts}>
            {atouts.map(({ icone: Icone, libelle }) => (
              <li key={libelle} className={styles.atout}>
                <Icone size={20} aria-hidden="true" className={styles.icone} />
                {libelle}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
