import React from 'react';
import { weddingData } from '../data/weddingData';
import { RoseDivider, Reveal } from './Ornaments';

/**
 * Section 10: Awaiting Eyes
 * Presents all sisters & cousins in an elegant typography hierarchy.
 */
export function AwaitingEyesSection() {
  const { awaitingEyes } = weddingData;

  return (
    <section className="band-dark relative overflow-hidden px-5 pt-4 pb-14 text-center sm:px-6 sm:pb-16">
      <div className="relative z-10 mx-auto max-w-[356px] md:max-w-[392px]">
        <Reveal>
          <RoseDivider className="mb-8" />
          <h2 className="font-script text-[clamp(2.2rem,9.5vw,2.7rem)] leading-tight text-[#E6D5B5]">
            {awaitingEyes.heading}
          </h2>
          <div className="mx-auto my-3 h-px w-10 bg-[#C6A15B]/75" />
        </Reveal>

        <Reveal delay={0.12} className="mt-5 space-y-1.5">
          {awaitingEyes.members.map((member, idx) => (
            <p
              key={member}
              className={`text-balance font-serif leading-relaxed ${
                idx === awaitingEyes.members.length - 1
                  ? 'pt-2 text-[clamp(1rem,4.3vw,1.15rem)] italic text-[#E6D5B5]'
                  : 'text-[clamp(1.04rem,4.6vw,1.2rem)] tracking-wide text-[#F4EEE5]/92'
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
