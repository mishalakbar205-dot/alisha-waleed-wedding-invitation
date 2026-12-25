import React from 'react';
import { Crown, Utensils, Heart } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { FloralGarland, Reveal } from './Ornaments';

const iconMap = {
  crown: Crown,
  utensils: Utensils,
  heart: Heart,
};

/**
 * Section 5: Barat Ceremony Event Card
 * Visually distinct royal burgundy & gold arched event card featuring the
 * custom Mughal dome & Rukhsati doli illustration.
 */
export function BaratSection() {
  const { celebration, events, venue } = weddingData;
  const barat = events.barat;

  return (
    <section className="band-maroon relative overflow-hidden px-4 pt-12 pb-14 text-center sm:px-5 sm:pt-14 sm:pb-16">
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

        <Reveal delay={0.14} className="mt-9 sm:mt-10">
          <div className="arch-top relative overflow-hidden border border-[#C6A15B]/70 bg-gradient-to-b from-[#420B1C] via-[#260711] to-[#12070B] px-4 pt-11 pb-7 shadow-[0_20px_55px_rgba(0,0,0,0.62)] sm:px-5 sm:pt-12 sm:pb-8">
            <div className="arch-top pointer-events-none absolute inset-[5px] border border-[#E6D5B5]/24" />

            <div className="relative z-10">
              <FloralGarland className="mb-3 max-w-[205px] sm:max-w-[225px]" />

              <h3 className="font-script text-[clamp(2.5rem,11vw,3rem)] leading-none text-[#F4EEE5]">
                {barat.title}
              </h3>
              <p className="mt-2 font-sans text-[clamp(0.56rem,2.4vw,0.65rem)] font-medium tracking-[0.24em] text-[#E6D5B5] uppercase sm:tracking-[0.26em]">
                {barat.badge}
              </p>
              <p className="mt-1 font-serif text-[clamp(0.84rem,3.5vw,0.9rem)] italic text-[#C6A15B]">
                {barat.subBadge}
              </p>

              {/* Reference-style Framed Venue Photograph */}
              <div className="mx-auto my-5 w-full border border-[#C6A15B]/65 bg-[#12070B] p-[4px] shadow-[0_12px_30px_rgba(0,0,0,0.58)] sm:my-6">
                <div className="relative overflow-hidden border border-[#E6D5B5]/25">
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

              {/* Split Horizontal Date Bar */}
              <div className="mx-auto mt-5 flex w-full max-w-[290px] items-center justify-center gap-2 sm:gap-3">
                <div className="flex-1 whitespace-nowrap border-y border-[#C6A15B]/55 py-1.5 font-serif text-[clamp(0.74rem,3.3vw,0.84rem)] text-[#F4EEE5]">
                  {barat.dayLabel}
                </div>
                <div className="shrink-0 px-0.5 font-display text-[clamp(1.45rem,6.2vw,1.75rem)] font-medium text-[#E6D5B5] sm:px-1">
                  {barat.dayNumber}
                </div>
                <div className="flex-1 whitespace-nowrap border-y border-[#C6A15B]/55 py-1.5 font-serif text-[clamp(0.74rem,3.3vw,0.84rem)] text-[#F4EEE5]">
                  {barat.monthYear}
                </div>
              </div>

              {/* Schedule Timeline */}
              <div className="relative mx-auto mt-6 w-full max-w-[308px] space-y-2.5 text-left sm:mt-7 sm:space-y-3">
                {barat.schedule.map((item) => {
                  const Icon = iconMap[item.icon] || Crown;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-2 border border-[#C6A15B]/35 bg-[#360917]/75 px-2.5 py-2.5 transition-colors duration-300 hover:border-[#E6D5B5]/65 sm:gap-3 sm:px-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/60 bg-[#4A0D1F] text-[#E6D5B5]">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="min-w-0 font-serif text-[clamp(0.92rem,4vw,1.02rem)] leading-snug text-[#F4EEE5]">
                          {item.label}
                        </span>
                      </div>
                      <span className="shrink-0 whitespace-nowrap font-sans text-[clamp(0.64rem,2.6vw,0.7rem)] font-medium tracking-[0.06em] text-[#E6D5B5] sm:tracking-[0.08em]">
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
