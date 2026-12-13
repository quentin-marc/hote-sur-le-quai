import { Star, StarHalf } from 'lucide-react';
import styles from './Etoiles.module.css';

// Rangée d'étoiles jaunes, arrondie à la demi-étoile (4,9 donne cinq étoiles pleines, 4,6 quatre
// et demie). L'ensemble porte la note exacte pour les lecteurs d'écran.

interface EtoilesProps {
  note?: number;
  taille?: number;
}

export default function Etoiles({ note = 5, taille = 18 }: EtoilesProps) {
  const arrondie = Math.round(note * 2) / 2;
  const pleines = Math.floor(arrondie);
  const demi = arrondie > pleines;

  return (
    <span
      className={styles.etoiles}
      role="img"
      aria-label={`${String(note).replace('.', ',')} étoiles sur 5`}
    >
      {Array.from({ length: pleines }, (_, rang) => (
        <Star key={rang} size={taille} fill="currentColor" aria-hidden="true" />
      ))}
      {demi && <StarHalf size={taille} fill="currentColor" aria-hidden="true" />}
    </span>
  );
}
