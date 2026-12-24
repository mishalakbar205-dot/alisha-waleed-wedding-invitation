import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { FloralGarland, Reveal } from './Ornaments';

/**
 * Sections 8 & 11: R.S.V.P. Invited Family Members & Contact Information
 * Mirrors Reference Screenshots 9 & 10:
 * Floral garland, R.S.V.P. heading, centered family list, then individual
 * contact cards with the exact outlined CALL | solid WHATSAPP button pair.
 */
export function RSVPSection() {
  const { rsvp, contacts } = weddingData;

  return (
    <section className="band-dark relative overflow-hidden px-5 pt-14 pb-10 text-center sm:px-6 sm:pt-16 sm:pb-12">
      <div className="relative z-10 mx-auto max-w-[356px] md:max-w-[392px]">
        <Reveal>
          <FloralGarland className="mb-6" />
          <h2 className="font-display text-[clamp(1.55rem,6.8vw,1.8rem)] font-medium tracking-[0.14em] text-[#F4EEE5]">
            {rsvp.heading}
          </h2>
          <div className="mx-auto my-3 h-px w-10 bg-[#C6A15B]" />
          <p className="font-serif text-[clamp(0.85rem,3.6vw,0.92rem)] tracking-wide text-[#C6A15B]">
            {rsvp.subtitle}
          </p>
        </Reveal>

        {/* Family Members List */}
        <Reveal delay={0.12} className="mt-7 space-y-1.5">
          {rsvp.members.map((member) => (
            <p
              key={member}
              className={`text-balance font-serif text-[clamp(1rem,4.4vw,1.15rem)] leading-snug ${
                member.startsWith('&')
                  ? 'pt-1 font-medium italic text-[#E6D5B5]'
                  : 'text-[#F4EEE5]/90'
              }`}
            >
              {member}
            </p>
          ))}
        </Reveal>

        {/* Contact Information Cards (mirrors reference Call / WhatsApp layout) */}
        <div className="mt-10 border-t border-[#C6A15B]/30 pt-2">
          {contacts.map((contact, idx) => (
            <Reveal
              key={contact.displayPhone}
              delay={0.08 * idx}
              className="border-b border-[#C6A15B]/25 py-6 last:border-b-0"
            >
              <p className="font-serif text-[clamp(1.12rem,4.8vw,1.28rem)] font-medium text-[#F4EEE5]">
                {contact.name}
              </p>
              <a
                href={contact.telHref}
                className="mt-1 inline-block py-1 font-sans text-[12px] tracking-[0.12em] text-[#C6A15B] transition-colors hover:text-[#E6D5B5]"
              >
                {contact.displayPhone}
              </a>

              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:gap-3">
                <a
                  href={contact.telHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#C6A15B]/75 bg-transparent px-2 py-2.5 font-sans text-[10px] font-medium tracking-[0.14em] text-[#E6D5B5] uppercase transition-all duration-300 hover:border-[#E6D5B5] hover:bg-[#240B13] sm:tracking-[0.2em]"
                >
                  <Phone className="h-3 w-3 shrink-0" />
                  <span>Call</span>
                </a>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#4A0D1F] bg-[#4A0D1F] px-2 py-2.5 font-sans text-[10px] font-medium tracking-[0.12em] text-[#F4EEE5] uppercase transition-all duration-300 hover:border-[#C6A15B] hover:bg-[#611229] sm:tracking-[0.18em]"
                >
                  <MessageCircle className="h-3 w-3 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
