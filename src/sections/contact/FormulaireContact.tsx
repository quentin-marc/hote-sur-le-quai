import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useSnackbar } from 'notistack';
import { ENTREPRISE } from '../../constants/entreprise';
import styles from './FormulaireContact.module.css';

// Formulaire « Vous avez des questions ? ». Le site n'a pas de serveur : une fois les champs
// validés, le message s'ouvre, déjà rédigé, dans la messagerie du visiteur, adressé aux hôtes.

type Champ = 'nom' | 'prenom' | 'email' | 'message';

const FORMAT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Renvoie, pour chaque champ invalide, le message à afficher au visiteur.
function valider(donnees: Record<Champ, string>): Partial<Record<Champ, string>> {
  const erreurs: Partial<Record<Champ, string>> = {};
  if (donnees.nom.trim() === '') {
    erreurs.nom = 'Indiquez votre nom.';
  }
  if (!FORMAT_EMAIL.test(donnees.email.trim())) {
    erreurs.email = 'Indiquez une adresse e-mail valide.';
  }
  if (donnees.message.trim() === '') {
    erreurs.message = 'Écrivez votre message.';
  }
  return erreurs;
}

export default function FormulaireContact() {
  const { enqueueSnackbar } = useSnackbar();
  const formulaire = useRef<HTMLFormElement>(null);
  const [erreurs, setErreurs] = useState<Partial<Record<Champ, string>>>({});

  function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const champs = new FormData(evenement.currentTarget);
    const lire = (nom: string) => String(champs.get(nom) ?? '');
    const donnees = {
      nom: lire('nom'),
      prenom: lire('prenom'),
      email: lire('email'),
      message: lire('message'),
    };
    const nouvellesErreurs = valider(donnees);
    setErreurs(nouvellesErreurs);

    const premierChamp = Object.keys(nouvellesErreurs)[0];
    if (premierChamp) {
      formulaire.current?.querySelector<HTMLElement>(`[name="${premierChamp}"]`)?.focus();
      enqueueSnackbar(Object.values(nouvellesErreurs).join(' '), { variant: 'error' });
      return;
    }

    const auteur = `${donnees.prenom} ${donnees.nom}`.trim();
    const corps = [
      `Nom\u00a0: ${auteur}`,
      `E-mail\u00a0: ${donnees.email}`,
      '',
      donnees.message,
    ].join('\n');
    window.location.href = `${ENTREPRISE.emailLien}?subject=${encodeURIComponent(
      `Question de ${auteur}`,
    )}&body=${encodeURIComponent(corps)}`;
    enqueueSnackbar('Votre messagerie s’ouvre avec votre message : il ne reste qu’à l’envoyer.', {
      variant: 'success',
    });
  }

  return (
    <form ref={formulaire} className={styles.formulaire} onSubmit={envoyer} noValidate>
      <h3 className={styles.titre}>Vous avez des questions&nbsp;?</h3>
      <div className={styles.ligne}>
        <label className={styles.champ}>
          Nom
          <input
            type="text"
            name="nom"
            autoComplete="family-name"
            required
            aria-invalid={erreurs.nom ? true : undefined}
            className={styles.saisie}
          />
        </label>
        <label className={styles.champ}>
          Prénom
          <input type="text" name="prenom" autoComplete="given-name" className={styles.saisie} />
        </label>
      </div>
      <label className={styles.champ}>
        E-mail
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          aria-invalid={erreurs.email ? true : undefined}
          className={styles.saisie}
        />
      </label>
      <label className={styles.champ}>
        Message
        <textarea
          name="message"
          rows={5}
          required
          aria-invalid={erreurs.message ? true : undefined}
          className={`${styles.saisie} ${styles.message}`}
        />
      </label>
      <button type="submit" className={styles.envoyer}>
        Envoyer
      </button>
    </form>
  );
}
