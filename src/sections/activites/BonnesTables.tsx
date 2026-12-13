import { MapPin, Phone } from 'lucide-react';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './BonnesTables.module.css';

// Les restaurants recommandés par Denise et Lulu.

interface Restaurant {
  nom: string;
  chef: string;
  texte: string;
  adresse: string;
  telephone: string;
  telephoneLien: string;
}

const RESTAURANTS: readonly Restaurant[] = [
  {
    nom: 'Le Bistrot d’Alice',
    chef: 'Chez Franck Massiera',
    texte:
      'Un lieu convivial à la déco vintage, à mi-chemin entre le bistrot parisien et le bouchon lyonnais.',
    adresse: '26 rue Chartran, Carcassonne',
    telephone: '04 68 47 25 51',
    telephoneLien: 'tel:+33468472551',
  },
  {
    nom: 'Le Bloc G',
    chef: 'Ambiance design',
    texte:
      'Une adresse design en plein centre-ville, où Sophie réveille vos papilles avec des saveurs insolites et de très bons vins régionaux.',
    adresse: '112 rue Barbacane, Carcassonne',
    telephone: '04 68 47 58 20',
    telephoneLien: 'tel:+33468475820',
  },
  {
    nom: 'La Brasserie à 4 Temps',
    chef: 'Chez Franck Putelat et Tony Béteille',
    texte:
      'Une cuisine bistronomique de qualité dans un lieu convivial situé aux portes de la Bastide Saint-Louis, avec une agréable terrasse ombragée.',
    adresse: '2 boulevard Barbès, Carcassonne',
    telephone: '04 68 11 44 44',
    telephoneLien: 'tel:+33468114444',
  },
  {
    nom: 'Le Café Saillan',
    chef: 'Chez Piche',
    texte:
      'Un lieu de rendez-vous incontournable pour l’apéro, le petit noir ou le déjeuner. Le point d’orgue reste le rendez-vous du samedi midi, à l’occasion du marché.',
    adresse: '31 rue Albert-Tomey, Carcassonne',
    telephone: '04 68 72 37 40',
    telephoneLien: 'tel:+33468723740',
  },
  {
    nom: 'Le Freaks',
    chef: 'Chez Betty et Hocine',
    texte:
      'Une cuisine qui suit les saisons et les produits frais. Le matin, des petits déjeuners avec le fameux granola maison de Betty.',
    adresse: '31 rue Albert-Tomey, Carcassonne',
    telephone: '04 30 18 95 36',
    telephoneLien: 'tel:+33430189536',
  },
];

export default function BonnesTables() {
  return (
    <Section>
      <TitreSection titre="Nos bonnes tables" />
      <ul className={styles.liste}>
        {RESTAURANTS.map((restaurant) => (
          <li key={restaurant.nom} className={styles.restaurant}>
            <div className={styles.entete}>
              <h3 className={styles.nom}>{restaurant.nom}</h3>
              <span className={styles.chef}>{restaurant.chef}</span>
            </div>
            <p className={styles.texte}>{restaurant.texte}</p>
            <div className={styles.contact}>
              <span className={styles.ligne}>
                <MapPin size={16} aria-hidden="true" />
                {restaurant.adresse}
              </span>
              <a href={restaurant.telephoneLien} className={`${styles.ligne} ${styles.telephone}`}>
                <Phone size={16} aria-hidden="true" />
                {restaurant.telephone}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
