import { Link } from 'react-router';
import LienAction from '../lienAction/LienAction';
import { ENTREPRISE } from '../../constants/entreprise';
import { IMAGES } from '../../constants/images';
import { NAVIGATION_CONTACT, NAVIGATION_PRINCIPALE } from '../../constants/navigation';
import styles from './Footer.module.css';

// Pied de page noir : logo et accroche, coordonnées, plan du site, puis mentions légales.

export default function Footer() {
  return (
    <footer className={styles.pied}>
      <div className={styles.contenu}>
        <div className={styles.colonnes}>
          <div className={styles.marque}>
            <img
              src={IMAGES.logoBlanc.src}
              width={IMAGES.logoBlanc.largeur}
              height={IMAGES.logoBlanc.hauteur}
              alt={ENTREPRISE.nom}
              loading="lazy"
              className={styles.logo}
            />
            <p className={styles.accroche}>{ENTREPRISE.accroche}</p>
          </div>
          <div className={styles.coordonnees}>
            <span>{ENTREPRISE.adresse}</span>
            <a href={ENTREPRISE.telephoneLien} className={`${styles.lien} ${styles.fort}`}>
              {ENTREPRISE.telephone}
            </a>
            <a href={ENTREPRISE.emailLien} className={styles.lien}>
              {ENTREPRISE.email}
            </a>
          </div>
          <nav aria-label="Plan du site">
            <ul className={styles.plan}>
              {[...NAVIGATION_PRINCIPALE, { ...NAVIGATION_CONTACT, libelle: 'Contact' }].map(
                (lien) => (
                  <li key={lien.chemin}>
                    <Link to={lien.chemin} className={styles.lien}>
                      {lien.libelle}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
        <div className={styles.bas}>
          <span>
            © {new Date().getFullYear()} {ENTREPRISE.nom} – Carcassonne
          </span>
          <LienAction vers={ENTREPRISE.mentionsLegales} className={styles.lienDiscret}>
            Mentions légales
          </LienAction>
        </div>
      </div>
    </footer>
  );
}
