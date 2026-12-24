import React from 'react';
import { weddingData } from '../data/weddingData';
import { FloralGarland, Reveal } from './Ornaments';

/**
 * Section 9: Looking Forward
 * Mirrors Reference Screenshots 10 & 11 with script heading and elegant list
 * of all family members including U.K. relatives.
 */
export function LookingForwardSection() {
  const { lookingForward } = weddingData;

  return (
    <section className="band-dark relative overflow-hidden px-5 pt-8 pb-12 text-center sm:px-6">
      <div className="relative z-10 mx-auto max-w-[356px] md:max-w-[392px]">
        <Reveal>
          <FloralGarland className="mb-6" />
          <h2 className="font-script text-[clamp(2.2rem,9.5vw,2.7rem)] leading-tight text-[#E6D5B5]">
            {lookingForward.heading}
          </h2>
          <div className="mx-auto my-3 h-px w-10 bg-[#C6A15B]/75" />
        </Reveal>

        <Reveal delay={0.12} className="mt-5 space-y-2">
          {lookingForward.members.map((member) => (
            <p
              key={member}
              className={`text-balance font-serif text-[clamp(0.96rem,4.2vw,1.125rem)] leading-snug ${
                member.startsWith('&')
                  ? 'pt-1 font-medium italic text-[#E6D5B5]'
                  : 'text-[#F4EEE5]/90'
              }`}
            >
              {member}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
