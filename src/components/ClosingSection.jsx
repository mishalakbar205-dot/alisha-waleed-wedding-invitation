import React from 'react';
import { RotateCcw } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { FloralGarland, RoseDivider, GoldPetals, Reveal } from './Ornaments';

/**
 * Section 12: Closing Invitation — Mirrors Reference Screenshots 12 & 13:
 * Deep tinted closing gradient, top & bottom floral garlands, heartfelt
 * message, stacked couple names, wedding date, and "VIEW THE OPENING AGAIN".
 */
export function ClosingSection({ onRevisit }) {
  const { closing, bride, groom } = weddingData;
  const [groomLineOne, ...groomRest] = groom.name.split(' ');
  const groomLineTwo = groomRest.join(' ');

  return (
    <section className="band-closing relative overflow-hidden border-t border-[#C6A15B]/25 px-5 pt-14 pb-16 text-center sm:px-6 sm:pt-16 sm:pb-20">
      <div className="mughal-pattern-subtle pointer-events-none absolute inset-0 opacity-32" />
      <GoldPetals />

      <div className="relative z-10 mx-auto max-w-[356px] md:max-w-[392px]">
        <Reveal>
          <FloralGarland className="mb-7" />

          <h2 className="text-balance font-serif text-[clamp(1.38rem,6vw,1.75rem)] leading-[1.3] font-medium tracking-[0.06em] text-[#F4EEE5] uppercase">
            {closing.heading}
          </h2>

          <RoseDivider short className="my-5" />

          <p className="mx-auto max-w-[300px] text-balance font-serif text-[clamp(0.95rem,4.1vw,1.05rem)] leading-[1.75] text-[#F4EEE5]/82">
            {closing.message}
          </p>
        </Reveal>

        <Reveal delay={0.14} className="my-8 flex flex-col items-center space-y-1.5 sm:my-9">
          <p className="whitespace-nowrap font-script text-[clamp(1.85rem,8.4vw,2.75rem)] leading-[1.15] text-[#E6D5B5]">
            {bride.name}
          </p>
          <p className="py-1 font-serif text-[clamp(0.95rem,3.8vw,1.1rem)] italic text-[#C6A15B]">&amp;</p>
          <p className="flex flex-col items-center font-script text-[clamp(1.75rem,7.8vw,2.5rem)] leading-[1.15] tracking-[0.015em] text-[#F4EEE5]">
            <span className="whitespace-nowrap">{groomLineOne}</span>
            <span className="whitespace-nowrap">{groomLineTwo}</span>
          </p>
          <p className="pt-4 font-serif text-[clamp(0.94rem,3.8vw,1rem)] tracking-[0.12em] text-[#C6A15B]">
            {closing.date}
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <FloralGarland className="mb-9" />

          <button
            type="button"
            onClick={onRevisit}
            className="inline-flex min-h-[44px] w-full max-w-[270px] cursor-pointer items-center justify-center gap-2 border border-[#C6A15B]/75 bg-transparent px-5 py-3 font-sans text-[10px] font-medium tracking-[0.2em] text-[#E6D5B5] uppercase transition-all duration-300 hover:border-[#E6D5B5] hover:bg-[#4A0D1F] hover:text-[#F4EEE5]"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            <span>{closing.revisitLabel}</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
