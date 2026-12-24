import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { Reveal } from './Ornaments';

function calculateTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    completed: false,
  };
}

/**
 * Section 6: Live Wedding Countdown — Mirrors Reference Screenshot 7:
 * "Counting the Moments" tinted band with 4 tall arched double-bordered gold
 * countdown pills updating every second to Barat (21 Jan 2027, 6:30 PM PKT).
 */
export function CountdownTimer() {
  const { countdown } = weddingData;
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(countdown.targetIso));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(countdown.targetIso));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown.targetIso]);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section className="band-burgundy relative overflow-hidden border-y border-[#C6A15B]/25 px-4 py-14 text-center sm:px-5 sm:py-16">
      <div className="mughal-pattern-subtle pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto max-w-[356px] md:max-w-[392px]">
        <Reveal>
          <h2 className="font-serif text-[clamp(1.72rem,7.6vw,2.05rem)] font-medium tracking-wide text-[#F4EEE5]">
            {countdown.heading}
          </h2>
          <div className="mx-auto my-3 h-px w-10 bg-[#C6A15B]" />
          <p className="font-serif text-[clamp(0.9rem,3.8vw,0.98rem)] text-[#E6D5B5]/85">
            {countdown.subtitle}
          </p>
        </Reveal>

        {/* Four Arched Double-Bordered Gold Timer Pills */}
        <Reveal delay={0.14} className="mt-8 grid grid-cols-4 gap-1.5 min-[375px]:gap-2.5 sm:mt-9 sm:gap-3">
          {units.map((unit) => (
            <div key={unit.label} className="flex min-w-0 flex-col items-center">
              <div className="arch-top relative flex h-[76px] w-full items-center justify-center border border-[#C6A15B]/75 bg-[#19070D]/90 shadow-[inset_0_0_16px_rgba(198,161,91,0.12),0_8px_20px_rgba(0,0,0,0.45)] min-[375px]:h-[86px] sm:h-[96px]">
                <div className="arch-top pointer-events-none absolute inset-[3px] border border-[#C6A15B]/30" />
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={unit.value}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28 }}
                    className="font-serif text-[clamp(1.38rem,6.5vw,1.95rem)] font-medium tracking-tight text-[#E6D5B5] tabular-nums"
                  >
                    {unit.value}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="mt-2 whitespace-nowrap font-sans text-[clamp(0.48rem,2.1vw,0.625rem)] font-medium tracking-[0.09em] text-[#C6A15B] uppercase min-[375px]:tracking-[0.14em] sm:mt-2.5 sm:tracking-[0.16em]">
                {unit.label}
              </span>
            </div>
          ))}
        </Reveal>

        {timeLeft.completed ? (
          <Reveal delay={0.2}>
            <p className="mt-7 font-script text-[clamp(1.5rem,6.5vw,1.75rem)] text-[#E6D5B5]">
              The joyous celebration is here!
            </p>
          </Reveal>
        ) : (
          <Reveal delay={0.2}>
            <p className="mt-7 text-balance font-serif text-[clamp(0.84rem,3.4vw,0.92rem)] italic text-[#E6D5B5]/80">
              {countdown.caption}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
