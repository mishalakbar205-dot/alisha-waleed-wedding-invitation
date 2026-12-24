import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { RoseDivider, Reveal } from './Ornaments';

/**
 * Section 7: Venue & Location
 * Displays Le Aura Marquee with complete address, decorative pin, and a
 * functional Google Maps search button (no fabricated coordinates).
 */
export function VenueSection() {
  const { venue } = weddingData;

  return (
    <section className="band-dark relative overflow-hidden px-4 py-14 text-center sm:px-5 sm:py-16">
      <div className="relative z-10 mx-auto max-w-[356px] md:max-w-[392px]">
        <Reveal>
          <p className="font-sans text-[10px] font-medium tracking-[0.26em] text-[#C6A15B] uppercase">
            {venue.heading}
          </p>
          <RoseDivider short className="my-4" />
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative mx-auto border border-[#C6A15B]/45 bg-gradient-to-b from-[#230911] to-[#13080C] px-5 py-8 shadow-[0_14px_40px_rgba(0,0,0,0.5)] sm:px-6 sm:py-9">
            <div className="pointer-events-none absolute inset-[5px] border border-[#C6A15B]/18" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Decorative Location Icon Medallion */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A15B]/65 bg-[#3B0C1B] text-[#E6D5B5] shadow-[0_0_24px_rgba(198,161,91,0.2)]">
                <MapPin className="h-5 w-5" />
              </div>

              <h3 className="mt-5 font-script text-[clamp(2.05rem,8.8vw,2.5rem)] leading-tight text-[#E6D5B5]">
                {venue.name}
              </h3>

              <address className="mt-3 space-y-0.5 font-serif text-[clamp(0.98rem,4.2vw,1.08rem)] leading-relaxed not-italic text-[#F4EEE5]/88">
                {venue.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>

              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[44px] w-full max-w-[225px] items-center justify-center gap-2 border border-[#C6A15B] bg-transparent px-5 py-3 font-sans text-[10px] font-medium tracking-[0.22em] text-[#E6D5B5] uppercase transition-all duration-300 hover:bg-[#4A0D1F] hover:text-[#F4EEE5]"
              >
                <span>{venue.buttonLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
