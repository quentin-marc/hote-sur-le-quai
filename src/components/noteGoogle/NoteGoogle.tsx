import { AVIS_GOOGLE } from '../../constants/entreprise';
import Etoiles from '../etoiles/Etoiles';
import LienAction from '../lienAction/LienAction';
import styles from './NoteGoogle.module.css';

// Lien vers la fiche Google : étoiles, note et nombre d'avis, en ligne (ouverture de l'accueil)
// ou en grand chiffre à côté d'un titre (« Ce qu'en disent nos hôtes »).

interface NoteGoogleProps {
  variante?: 'ligne' | 'grande';
}

export default function NoteGoogle({ variante = 'ligne' }: NoteGoogleProps) {
  if (variante === 'grande') {
    return (
      <LienAction vers={AVIS_GOOGLE.lien} className={styles.grande}>
        <span className={styles.chiffre}>{AVIS_GOOGLE.noteAffichee}</span>
        <span className={styles.details}>
          <Etoiles note={AVIS_GOOGLE.note} taille={16} />
          <span>{AVIS_GOOGLE.nombre} avis Google</span>
        </span>
      </LienAction>
    );
  }

  return (
    <LienAction vers={AVIS_GOOGLE.lien} className={styles.ligne}>
      <Etoiles note={AVIS_GOOGLE.note} taille={16} />
      <span className={styles.valeur}>
        {AVIS_GOOGLE.noteAffichee} · {AVIS_GOOGLE.nombre} avis Google
      </span>
    </LienAction>
  );
}
