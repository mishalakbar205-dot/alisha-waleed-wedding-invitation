import React from 'react';
import { weddingData } from '../data/weddingData';
import { FloralGarland, RoseDivider, Reveal } from './Ornaments';

/**
 * Section 2: Bismillah & Family Invitation + Arched Blessing Quote Card
 * Mirrors Reference Screenshots 2 & 3.
 */
export function InvitationSection() {
  const { bismillah, bride, groom } = weddingData;

  return (
    <section className="band-dark relative overflow-hidden px-4 pt-14 pb-12 text-center sm:px-6 sm:pt-16 sm:pb-14">
      <div className="mughal-pattern-subtle pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-[396px] md:max-w-[420px]">
        <div className="mx-auto max-w-[356px] md:max-w-[380px]">
          <Reveal>
            <FloralGarland className="mb-7 sm:mb-8" />
          </Reveal>

          {/* Arabic Bismillah Calligraphy */}
          <Reveal delay={0.08}>
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-[clamp(1.7rem,7.6vw,2.25rem)] leading-[1.85] text-[#E6D5B5]"
            >
              {bismillah.arabic}
            </p>
            <p className="mt-1.5 font-serif text-[clamp(0.88rem,3.6vw,0.98rem)] italic text-[#C6A15B]">
              {bismillah.translation}
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <RoseDivider className="my-6 sm:my-7" />
          </Reveal>

          {/* With Special Prayers For (Late Grandparents) */}
          <Reveal delay={0.18}>
            <p className="font-sans text-[clamp(0.56rem,2.4vw,0.65rem)] font-medium tracking-[0.22em] text-[#C6A15B] uppercase">
              {bismillah.prayersHeading}
            </p>
            <p className="mt-2 text-balance font-serif text-[clamp(1.08rem,4.6vw,1.28rem)] font-medium text-[#E6D5B5]">
              {bismillah.inMemoryOf}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mx-auto my-5 h-px w-16 bg-[#C6A15B]/35" />
            <p className="text-balance font-serif text-[clamp(1.2rem,5vw,1.4rem)] font-semibold tracking-wide text-[#F4EEE5]">
              {bismillah.hosts}
            </p>
            <p className="mx-auto mt-3 max-w-[305px] text-balance font-serif text-[clamp(0.98rem,4.2vw,1.08rem)] leading-relaxed text-[#F4EEE5]/85">
              {bismillah.inviteLine}
            </p>
          </Reveal>

          {/* Bride & Groom Script Display */}
          <Reveal delay={0.28} className="my-8 space-y-2 sm:my-9">
            <p className="font-sans text-[9px] tracking-[0.3em] text-[#C6A15B]/90 uppercase">
              {bride.role}
            </p>
            <h2 className="whitespace-nowrap font-script text-[clamp(1.85rem,8.4vw,2.85rem)] leading-[1.18] text-[#E6D5B5]">
              {bride.name}
            </h2>

            <div className="mx-auto my-3 flex w-32 items-center gap-3">
              <span className="h-px flex-1 bg-[#C6A15B]/45" />
              <span className="font-serif text-[15px] italic text-[#C6A15B]">with</span>
              <span className="h-px flex-1 bg-[#C6A15B]/45" />
            </div>

            <p className="font-sans text-[9px] tracking-[0.3em] text-[#C6A15B]/90 uppercase">
              {groom.role}
            </p>
            <h2 className="whitespace-nowrap font-script text-[clamp(1.8rem,8.1vw,2.8rem)] leading-[1.18] text-[#F4EEE5]">
              {groom.name}
            </h2>
          </Reveal>

        </div>

        {/* Arched Blessing Quote Card (mirrors reference Screenshot 3) */}
        <Reveal delay={0.34}>
          <div className="arch-top relative mx-auto mt-10 w-full max-w-[356px] border border-[#C6A15B]/55 bg-[#1E080F]/75 px-[clamp(1.75rem,8vw,2.75rem)] pt-[clamp(6.5rem,24vw,8.75rem)] pb-[clamp(2.75rem,10vw,3.75rem)] text-center shadow-[0_12px_36px_rgba(0,0,0,0.45)] sm:mt-12 md:max-w-[388px]">
            <div className="arch-top pointer-events-none absolute inset-[6px] border border-[#C6A15B]/22" />
            <div className="relative z-10 mx-auto flex max-w-[266px] flex-col items-center">
              <p className="text-balance font-serif text-[clamp(1rem,4.3vw,1.125rem)] leading-[1.9] italic text-[#F4EEE5]/90">
                {bismillah.quote}
              </p>
              <div className="mt-9 flex flex-col items-center text-center sm:mt-10">
                {(() => {
                  const [salutation, familyName] = bismillah.quoteSignature.split(', ');
                  const hostParts = familyName ? familyName.split('Faisal') : [];
                  return (
                    <>
                      <span className="font-script text-[clamp(1.5rem,6vw,1.8rem)] leading-[1.35] text-[#E6D5B5]/95">
                        {salutation},
                      </span>
                      <span className="mt-1 font-script text-[clamp(1.48rem,6.3vw,1.9rem)] leading-[1.42] tracking-[0.01em] text-[#E6D5B5]">
                        {hostParts.length === 2 ? (
                          <>
                            <span className="block whitespace-nowrap">{hostParts[0].trim()}</span>
                            <span className="block whitespace-nowrap">Faisal{hostParts[1]}</span>
                          </>
                        ) : (
                          familyName
                        )}
                      </span>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
