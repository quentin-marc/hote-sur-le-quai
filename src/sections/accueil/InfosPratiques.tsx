import ListeInfos from '../../components/listeInfos/ListeInfos';
import styles from './InfosPratiques.module.css';

// Bandeau d'informations sous l'ouverture : adresse, téléphone, e-mail, arrivée et départ.

export default function InfosPratiques() {
  return (
    <section aria-label="Informations pratiques" className={styles.bandeau}>
      <div className={styles.contenu}>
        <ListeInfos disposition="colonnes" />
      </div>
    </section>
  );
}
