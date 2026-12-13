import type { ReactNode } from 'react';
import styles from './Section.module.css';

// Bande de page pleine largeur, au contenu centré. Les fonds blanc, gris et noir alternent comme
// dans la maquette ; le fond noir passe les textes et les boutons à contour en clair (couleurs de ton).

interface SectionProps {
  fond?: 'blanc' | 'gris' | 'sombre';
  ariaLabel?: string;
  children: ReactNode;
}

export default function Section({ fond = 'blanc', ariaLabel, children }: SectionProps) {
  return (
    <section aria-label={ariaLabel} className={`${styles.section} ${styles[fond]}`}>
      <div className={styles.contenu}>{children}</div>
    </section>
  );
}
