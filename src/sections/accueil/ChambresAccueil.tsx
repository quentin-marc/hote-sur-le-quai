import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { ENTREPRISE } from '../../constants/entreprise';
import type { ImageSite } from '../../constants/images';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import styles from './ChambresAccueil.module.css';

// Les deux chambres en cartes cliquables, vers la page « Les chambres ».

interface Chambre {
  nom: string;
  texte: string;
  image: ImageSite;
}

const CHAMBRES: readonly Chambre[] = [
  {
    nom: 'Chambre Côté Sud',
    texte:
      'Une chambre de 28 m² en pleine lumière, accès direct à la terrasse avec vue panoramique sur la Cité de Carcassonne.',
    image: IMAGES.sudChambre,
  },
  {
    nom: 'Chambre Côté Ouest',
    texte:
      'Une chambre de 28 m² ambiance cosy, accès direct à la terrasse avec vue panoramique sur la Cité de Carcassonne.',
    image: IMAGES.ouestChambre,
  },
];

export default function ChambresAccueil() {
  return (
    <Section fond="gris">
      <div className={styles.entete}>
        <TitreSection titre="Deux grandes chambres" espace={false} />
        <span className={styles.tarifs}>{ENTREPRISE.tarifs}</span>
      </div>
      <ul className={styles.grille}>
        {CHAMBRES.map((chambre) => (
          <li key={chambre.nom}>
            <Link to={ROUTES.chambres} className={styles.carte}>
              <img
                src={chambre.image.src}
                width={chambre.image.largeur}
                height={chambre.image.hauteur}
                alt=""
                loading="lazy"
                decoding="async"
                className={styles.photo}
              />
              <div className={styles.corps}>
                <h3 className={styles.nom}>{chambre.nom}</h3>
                <p className={styles.texte}>{chambre.texte}</p>
                <span className={styles.voir}>
                  Voir la chambre
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
