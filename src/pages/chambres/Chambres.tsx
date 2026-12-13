import { Armchair, DoorOpen, Mountain, Sun } from 'lucide-react';
import HeroPage from '../../components/heroPage/HeroPage';
import { IMAGES } from '../../constants/images';
import { usePageMeta } from '../../hooks/usePageMeta';
import Chambre from '../../sections/chambres/Chambre';
import Equipements from '../../sections/chambres/Equipements';
import Tarifs from '../../sections/chambres/Tarifs';

// Page « Les chambres » : les deux chambres, leurs équipements et les tarifs.

const SURFACE = 'Grande chambre · 28 m²';

export default function Chambres() {
  usePageMeta(
    'Les chambres — Sur le quai, chambres d’hôtes à Carcassonne',
    'Chambres Côté Sud et Côté Ouest : 28 m², lit 160 x 200, climatisation, douche à l’italienne, accès direct à la terrasse face à la Cité. De 110 à 145 €.',
  );

  return (
    <>
      <HeroPage
        titre="Les chambres"
        texte="2 grandes chambres d’hôtes donnant sur une terrasse avec une vue panoramique sur la Cité de Carcassonne."
        image={IMAGES.ouestChambre}
        alt="Chambre Côté Ouest"
      />
      <Chambre
        nom="Chambre Côté Sud"
        surface={SURFACE}
        texte="Une chambre de 28 m² en pleine lumière, accès direct à la terrasse avec vue panoramique sur la Cité de Carcassonne."
        atouts={[
          { icone: Sun, libelle: 'En pleine lumière' },
          { icone: DoorOpen, libelle: 'Accès direct à la terrasse' },
          { icone: Mountain, libelle: 'Vue panoramique sur la Cité' },
        ]}
        photo={{ image: IMAGES.sudChambre, alt: 'Chambre Côté Sud' }}
        vignettes={[
          { image: IMAGES.sudLit, alt: 'Chambre Côté Sud, le lit' },
          { image: IMAGES.sudSalleDeBain, alt: 'Chambre Côté Sud, la salle de bain' },
        ]}
      />
      <Chambre
        nom="Chambre Côté Ouest"
        surface={SURFACE}
        texte="Une chambre de 28 m² ambiance cosy, accès direct à la terrasse avec vue panoramique sur la Cité de Carcassonne."
        atouts={[
          { icone: Armchair, libelle: 'Ambiance cosy' },
          { icone: DoorOpen, libelle: 'Accès direct à la terrasse' },
          { icone: Mountain, libelle: 'Vue panoramique sur la Cité' },
        ]}
        photo={{ image: IMAGES.ouestVue, alt: 'Chambre Côté Ouest' }}
        vignettes={[
          { image: IMAGES.ouestLit, alt: 'Chambre Côté Ouest, le lit' },
          { image: IMAGES.ouestDouche, alt: 'Chambre Côté Ouest, la salle de douche' },
        ]}
        fond="gris"
        photosADroite
      />
      <Equipements />
      <Tarifs />
    </>
  );
}
