import React from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { MehendiCeremonyCard } from './MehendiCeremonyCard';
import { MayeraCeremonyCard } from './MayeraCeremonyCard';
import { TilakCeremonyCard } from './TilakCeremonyCard';
import { SangeetCeremonyCard } from './SangeetCeremonyCard';
import { HaldiCeremonyCard } from './HaldiCeremonyCard';
import { BaraatCeremonyCard } from './BaraatCeremonyCard';
import { WeddingCeremonyCard } from './WeddingCeremonyCard';

const CEREMONY_COMPONENTS = {
  mehendi: MehendiCeremonyCard,
  mayera: MayeraCeremonyCard,
  tilak: TilakCeremonyCard,
  sangeet: SangeetCeremonyCard,
  haldi: HaldiCeremonyCard,
  baraat: BaraatCeremonyCard,
  wedding: WeddingCeremonyCard,
};

export const CeremoniesContainer = () => {
  const { ceremonies } = WEDDING_DATA;

  return (
    <div className="w-full">
      {/* Intro Banner before Ceremonies */}
      <div className="py-12 bg-[#4E0F17] text-center border-y-2 border-[#C6A15B]/40 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <span className="text-xs font-serif uppercase tracking-widest text-[#C6A15B]">
            शुभ विवाह कार्यक्रम विवरण
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#FFF4E5] mt-1 tracking-wide">
            Wedding Festivities & Celebrations
          </h2>
          <p className="text-xs md:text-sm font-serif text-[#E9B8AD] mt-2 max-w-xl mx-auto">
            Scroll down to discover each individual celebration in our wedding journey, from the sacred Tilak to the grand Saat Phere.
          </p>
        </div>
      </div>

      {/* 7 FULL-SCREEN DEDICATED CEREMONY SECTIONS */}
      {ceremonies.map((ceremony, index) => {
        const CardComponent = CEREMONY_COMPONENTS[ceremony.id];
        return CardComponent ? (
          <CardComponent key={ceremony.id} ceremony={ceremony} index={index} />
        ) : null;
      })}
    </div>
  );
};

export const Ceremonies = CeremoniesContainer;
export default CeremoniesContainer;
