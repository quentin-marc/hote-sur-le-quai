import type { Avis } from '../../constants/avis';
import Etoiles from '../etoiles/Etoiles';
import styles from './ListeAvis.module.css';

// Cartes d'avis Google : cinq étoiles, citation (retours à la ligne conservés), auteur et date.

interface ListeAvisProps {
  avis: readonly Avis[];
}

export default function ListeAvis({ avis }: ListeAvisProps) {
  return (
    <div className={styles.grille}>
      {avis.map((unAvis) => (
        <figure key={unAvis.auteur} className={styles.carte}>
          <Etoiles taille={16} />
          <blockquote className={styles.citation}>{unAvis.texte}</blockquote>
          <figcaption className={styles.legende}>
            <span className={styles.auteur}>{unAvis.auteur}</span>
            <span>Avis Google · {unAvis.date}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
