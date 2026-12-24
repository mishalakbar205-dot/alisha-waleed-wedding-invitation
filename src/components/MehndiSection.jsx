import React from 'react';
import { Users, Sparkles, Utensils } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { FloralGarland, Reveal } from './Ornaments';

const iconMap = {
  users: Users,
  sparkles: Sparkles,
  utensils: Utensils,
};

/**
 * Section 4: Mehndi / Rasm-e-Hina Event Card
 * Placed inside "The Celebration" band using the reference tall arched event
 * card layout (Screenshots 4–6), visually differentiated from Barat with
 * warm antique gold & plum-tinted ornamental styling.
 */
export function MehndiSection() {
  const { celebration, events, venue } = weddingData;
  const mehndi = events.mehndi;

  return (
    <section className="band-maroon relative overflow-hidden px-4 pt-12 pb-8 text-center sm:px-5 sm:pt-14 sm:pb-10">
      <div className="mughal-pattern-subtle pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-[356px] md:max-w-[392px]">
        {/* "The Celebration" Header (matches reference Screenshot 3 & 4) */}
        <Reveal>
          <h2 className="font-serif text-[clamp(1.85rem,8vw,2.15rem)] font-medium tracking-wide text-[#F4EEE5]">
            {celebration.heading}
          </h2>
          <div className="mx-auto my-3 h-px w-12 bg-[#C6A15B]" />
          <p className="mx-auto max-w-[285px] text-balance font-serif text-[clamp(0.95rem,4vw,1.02rem)] leading-relaxed text-[#E6D5B5]/85">
            {celebration.subtitle}
          </p>
        </Reveal>

        {/* Tall Arched Mehndi Event Card */}
        <Reveal delay={0.14} className="mt-9 sm:mt-10">
          <div className="arch-top relative overflow-hidden border border-[#C6A15B]/55 bg-gradient-to-b from-[#2E131D] via-[#1B0B11] to-[#13080C] px-4 pt-11 pb-7 shadow-[0_18px_45px_rgba(0,0,0,0.55)] sm:px-5 sm:pt-12 sm:pb-8">
            <div className="arch-top pointer-events-none absolute inset-[5px] border border-[#C6A15B]/20" />

            <div className="relative z-10">
              <FloralGarland className="mb-3 max-w-[200px] sm:max-w-[215px]" />

              <h3 className="font-script text-[clamp(1.95rem,8.4vw,2.4rem)] leading-tight text-[#E6D5B5]">
                {mehndi.title}
              </h3>
              <p className="mt-1 font-serif text-[clamp(0.84rem,3.5vw,0.9rem)] italic tracking-wide text-[#C6A15B]">
                {mehndi.badge}
              </p>

              {/* Reference-style Framed Venue Photograph */}
              <div className="mx-auto my-5 w-full border border-[#C6A15B]/55 bg-[#12070B] p-[4px] shadow-[0_10px_28px_rgba(0,0,0,0.5)] sm:my-6">
                <div className="relative overflow-hidden border border-[#C6A15B]/25">
                  <img
                    src={venue.photoUrl}
                    alt={`${venue.name} — Lahore`}
                    loading="eager"
                    decoding="async"
                    className="block h-auto w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_0_20px_rgba(16,12,13,0.35)]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Split Horizontal Date Bar (reference Screenshot 6 pattern) */}
              <div className="mx-auto mt-5 flex w-full max-w-[290px] items-center justify-center gap-2 sm:gap-3">
                <div className="flex-1 whitespace-nowrap border-y border-[#C6A15B]/45 py-1.5 font-serif text-[clamp(0.74rem,3.3vw,0.84rem)] text-[#E6D5B5]">
                  {mehndi.dayLabel}
                </div>
                <div className="shrink-0 px-0.5 font-display text-[clamp(1.4rem,6vw,1.65rem)] font-medium text-[#C6A15B] sm:px-1">
                  {mehndi.dayNumber}
                </div>
                <div className="flex-1 whitespace-nowrap border-y border-[#C6A15B]/45 py-1.5 font-serif text-[clamp(0.74rem,3.3vw,0.84rem)] text-[#E6D5B5]">
                  {mehndi.monthYear}
                </div>
              </div>

              {/* Schedule Timeline */}
              <div className="relative mx-auto mt-6 w-full max-w-[308px] space-y-2.5 text-left sm:mt-7 sm:space-y-3">
                {mehndi.schedule.map((item, idx) => {
                  const Icon = iconMap[item.icon] || Sparkles;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-2 border border-[#C6A15B]/25 bg-[#240D15]/70 px-2.5 py-2.5 transition-colors duration-300 hover:border-[#C6A15B]/55 sm:gap-3 sm:px-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/50 bg-[#3A1120] text-[#E6D5B5]">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="min-w-0 font-serif text-[clamp(0.92rem,4vw,1.02rem)] leading-snug text-[#F4EEE5]">
                          {item.label}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 whitespace-nowrap font-sans text-[clamp(0.64rem,2.6vw,0.7rem)] font-medium tracking-[0.06em] sm:tracking-[0.08em] ${idx === mehndi.schedule.length - 1
                          ? 'text-[#E6D5B5]'
                          : 'text-[#C6A15B]'
                          }`}
                      >
                        {item.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
