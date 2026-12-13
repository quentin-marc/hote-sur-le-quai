import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Clock, Euro, Mail, MapPin, Phone } from 'lucide-react';
import LienFleche from '../lienFleche/LienFleche';
import { ENTREPRISE } from '../../constants/entreprise';
import styles from './ListeInfos.module.css';

// Coordonnées et horaires d'arrivée : en lignes à filets (page Contact) ou en colonnes (bandeau
// de l'accueil, qui repasse en lignes sur mobile).

interface InfoProps {
  icone: LucideIcon;
  libelle: string;
  children: ReactNode;
}

function Info({ icone: Icone, libelle, children }: InfoProps) {
  return (
    <li className={styles.info}>
      <span className={styles.icone}>
        <Icone size={22} aria-hidden="true" />
      </span>
      <div className={styles.details}>
        <span className={styles.libelle}>{libelle}</span>
        {children}
      </div>
    </li>
  );
}

interface ListeInfosProps {
  disposition?: 'colonnes' | 'lignes';
  avecTarifs?: boolean;
}

export default function ListeInfos({
  disposition = 'lignes',
  avecTarifs = false,
}: ListeInfosProps) {
  return (
    <ul className={`${styles.liste} ${styles[disposition]}`}>
      <Info icone={MapPin} libelle="Adresse">
        <span className={styles.valeur}>{ENTREPRISE.adresse}</span>
        <LienFleche vers={ENTREPRISE.itineraire}>Itinéraire</LienFleche>
      </Info>
      <Info icone={Phone} libelle="Téléphone">
        <a href={ENTREPRISE.telephoneLien} className={`${styles.valeur} ${styles.lien}`}>
          {ENTREPRISE.telephone}
        </a>
      </Info>
      <Info icone={Mail} libelle="E-mail">
        <a href={ENTREPRISE.emailLien} className={`${styles.valeur} ${styles.lien}`}>
          {ENTREPRISE.email}
        </a>
      </Info>
      <Info icone={Clock} libelle="Arrivée et départ">
        <span className={styles.valeur}>{ENTREPRISE.arriveeDepart}</span>
      </Info>
      {avecTarifs && (
        <Info icone={Euro} libelle="Nos tarifs">
          <span className={styles.valeur}>{ENTREPRISE.tarifs}</span>
        </Info>
      )}
    </ul>
  );
}
