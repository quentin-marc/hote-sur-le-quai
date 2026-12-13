import HeroPage from '../../components/heroPage/HeroPage';
import { IMAGES } from '../../constants/images';
import { usePageMeta } from '../../hooks/usePageMeta';
import ADecouvrir from '../../sections/activites/ADecouvrir';
import BonnesTables from '../../sections/activites/BonnesTables';
import MotDesHotes from '../../sections/activites/MotDesHotes';

// Page « Activités et restaurants », dans l'ordre de la maquette.

export default function Activites() {
  usePageMeta(
    'Activités et restaurants — Sur le quai, Carcassonne',
    'Que faire autour de la Cité de Carcassonne : Cité médiévale, canal du Midi, berges de l’Aude, lac de la Cavayère, châteaux cathares, et nos bonnes tables.',
  );

  return (
    <>
      <HeroPage
        titre="Activités et restaurants"
        texte="Quelques activités à Carcassonne et notre sélection de bonnes tables."
        image={IMAGES.citePontVieux}
        alt="La Cité de Carcassonne depuis le Pont Vieux"
      />
      <MotDesHotes />
      <ADecouvrir />
      <BonnesTables />
    </>
  );
}
