import {
  AirVent,
  BedDouble,
  Droplets,
  ShowerHead,
  SquareParking,
  Toilet,
  Tv,
  Waves,
  Wifi,
  Wind,
} from 'lucide-react';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Equipements.module.css';

// Équipements communs aux deux chambres.

const EQUIPEMENTS = [
  { icone: BedDouble, libelle: 'Lit 160 x 200' },
  { icone: Waves, libelle: 'Piscine' },
  { icone: AirVent, libelle: 'Climatisation' },
  { icone: ShowerHead, libelle: 'Douche à l’italienne' },
  { icone: Tv, libelle: 'Télévision écran plat' },
  { icone: Wifi, libelle: 'Wi-Fi gratuit' },
  { icone: Toilet, libelle: 'WC séparés' },
  { icone: Wind, libelle: 'Sèche-cheveux' },
  { icone: SquareParking, libelle: 'Parking public gratuit' },
  { icone: Droplets, libelle: 'Produits de toilette' },
];

export default function Equipements() {
  return (
    <Section>
      <TitreSection titre="Dans chaque chambre" />
      <ul className={styles.liste}>
        {EQUIPEMENTS.map(({ icone: Icone, libelle }) => (
          <li key={libelle} className={styles.equipement}>
            <Icone size={22} aria-hidden="true" className={styles.icone} />
            {libelle}
          </li>
        ))}
      </ul>
    </Section>
  );
}
