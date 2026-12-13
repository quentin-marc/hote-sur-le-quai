import { usePageMeta } from '../../hooks/usePageMeta';
import ActivitesAccueil from '../../sections/accueil/ActivitesAccueil';
import AvisClients from '../../sections/accueil/AvisClients';
import ChambresAccueil from '../../sections/accueil/ChambresAccueil';
import HeroAccueil from '../../sections/accueil/HeroAccueil';
import InfosPratiques from '../../sections/accueil/InfosPratiques';
import Piscine from '../../sections/accueil/Piscine';
import Presentation from '../../sections/accueil/Presentation';

// Page d'accueil, dans l'ordre de la maquette.

export default function Accueil() {
  usePageMeta(
    'Sur le quai — Chambres d’hôtes à Carcassonne, face à la Cité',
    'Deux grandes chambres d’hôtes à Carcassonne avec terrasse et vue panoramique sur la Cité, jardin et piscine, à 10 minutes à pied de la cité médiévale. De 110 à 145 €.',
  );

  return (
    <>
      <HeroAccueil />
      <InfosPratiques />
      <Presentation />
      <ChambresAccueil />
      <Piscine />
      <AvisClients />
      <ActivitesAccueil />
    </>
  );
}
