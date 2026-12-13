import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import LienAction from '../lienAction/LienAction';
import styles from './LienFleche.module.css';

// Lien secondaire en couleur d'accent, suivi d'une flèche : « Itinéraire → ».

interface LienFlecheProps {
  vers: string;
  children: ReactNode;
}

export default function LienFleche({ vers, children }: LienFlecheProps) {
  return (
    <LienAction vers={vers} className={styles.lien}>
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </LienAction>
  );
}
