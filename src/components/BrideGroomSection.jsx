import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { Reveal } from './Ornaments';

/**
 * Arched Portrait Frame with double gold border and smooth image framing.
 * Uses `photoPosition` from `weddingData.js` so each portrait centers cleanly
 * inside the arched frame without clipping faces or dupatta/sherwani details.
 */
function PortraitArch({ person, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center"
      data-photo-slot={person.role.toLowerCase()}
    >
      <div className="arch-top relative aspect-[4/5] w-full overflow-hidden border-[1.5px] border-[#C6A15B]/75 bg-gradient-to-b from-[#2B0914] via-[#19070D] to-[#11080B] p-[5px] shadow-[0_14px_32px_rgba(0,0,0,0.55)]">
        <div className="arch-top relative flex h-full w-full flex-col items-center justify-center overflow-hidden border border-[#C6A15B]/45">
          {person.photoUrl ? (
            <>
              <img
                src={person.photoUrl}
                alt={person.name}
                loading="eager"
                decoding="async"
                style={{ objectPosition: person.photoPosition || 'center top' }}
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              {/* Subtle warm vignette so portraits blend seamlessly into the dark gold arch */}
              <div
                className="arch-top pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_rgba(16,12,13,0.45)]"
                aria-hidden="true"
              />
            </>
          ) : (
            /* Elegant ornamental monogram placeholder */
            <div className="relative flex h-full w-full flex-col items-center justify-center px-2 text-center">
              <div className="mughal-pattern-subtle pointer-events-none absolute inset-0 opacity-65" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(198,161,91,0.18),transparent_68%)]" />

              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A15B]/65 bg-[#300713]/85 shadow-[0_0_24px_rgba(198,161,91,0.18)]">
                <span className="font-script text-[36px] leading-none text-[#E6D5B5]">
                  {person.initials}
                </span>
              </div>

              <span className="relative z-10 mt-4 font-sans text-[8px] font-medium tracking-[0.26em] text-[#C6A15B] uppercase">
                {person.role}
              </span>
              <span className="relative z-10 mt-1.5 font-serif text-[11px] italic text-[#E6D5B5]/60">
                Portrait Coming Soon
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Cursive Name under Arch */}
      <h3 className="mt-3.5 text-balance font-script text-[clamp(1.38rem,6.2vw,1.9rem)] leading-[1.2] text-[#E6D5B5] sm:mt-4">
        {person.name}
      </h3>
    </motion.div>
  );
}

/**
 * Section 3: The Bride & Groom — Mirrors Reference Screenshot 8:
 * Centered heading, circular `&` emblem between two arched portrait frames,
 * script names below, and Quranic blessing quote underneath.
 */
export function BrideGroomSection() {
  const { bride, groom, coupleQuote } = weddingData;

  return (
    <section className="band-maroon relative overflow-hidden border-t border-[#C6A15B]/20 px-4 py-14 text-center sm:px-5 sm:py-16">
      <div className="mughal-pattern-subtle pointer-events-none absolute inset-0 opacity-28" />

      <div className="relative z-10 mx-auto max-w-[376px] md:max-w-[408px]">
        <Reveal>
          <h2 className="font-serif text-[clamp(1.72rem,7.6vw,2.05rem)] font-medium tracking-wide text-[#F4EEE5]">
            {coupleQuote.heading}
          </h2>
          <div className="mx-auto mt-3 h-px w-10 bg-[#C6A15B]" />

          {/* Small circular '&' badge matching reference Screenshot 8 */}
          <div className="mx-auto mt-5 mb-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A15B]/65 bg-[#1B080E] font-serif text-[13px] italic text-[#E6D5B5]">
            &amp;
          </div>
        </Reveal>

        {/* Two Side-by-Side Arched Portrait Frames */}
        <div className="mt-3 grid grid-cols-2 items-start gap-3 min-[375px]:gap-4 sm:gap-5">
          <PortraitArch person={bride} delay={0.1} />
          <PortraitArch person={groom} delay={0.22} />
        </div>

        {/* Romantic Quranic Verse Quote */}
        <Reveal delay={0.28} className="mt-8 sm:mt-9">
          <p className="font-serif text-[clamp(1rem,4.4vw,1.15rem)] italic text-[#E6D5B5]">
            {coupleQuote.verse}
          </p>
          <p className="mx-auto mt-2 max-w-[290px] text-balance font-serif text-[clamp(0.9rem,3.8vw,0.98rem)] leading-relaxed italic text-[#F4EEE5]/78">
            {coupleQuote.blessing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
