import ListeAvis from '../../components/avis/ListeAvis';
import NoteGoogle from '../../components/noteGoogle/NoteGoogle';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { AVIS } from '../../constants/avis';
import styles from './AvisClients.module.css';

// Note Google à côté du titre, puis six avis.

export default function AvisClients() {
  return (
    <Section>
      <div className={styles.entete}>
        <TitreSection titre="Ce qu’en disent nos hôtes" espace={false} />
        <NoteGoogle variante="grande" />
      </div>
      <ListeAvis avis={AVIS} />
    </Section>
  );
}
