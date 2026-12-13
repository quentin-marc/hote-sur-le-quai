import { Link } from 'react-router';
import { ENTREPRISE } from '../../constants/entreprise';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import styles from './Logo.module.css';

// Logo « Sur le quai » (pont et Cité), lien vers l'accueil (en-tête et menu mobile).

interface LogoProps {
  onClick?: () => void;
}

export default function Logo({ onClick }: LogoProps) {
  return (
    <Link
      to={ROUTES.accueil}
      className={styles.lien}
      aria-label={`${ENTREPRISE.nom}, accueil`}
      onClick={onClick}
    >
      <img
        src={IMAGES.logo.src}
        width={IMAGES.logo.largeur}
        height={IMAGES.logo.hauteur}
        alt=""
        className={styles.logo}
      />
    </Link>
  );
}
