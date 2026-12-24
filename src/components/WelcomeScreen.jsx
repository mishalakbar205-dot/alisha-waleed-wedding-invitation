import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { FloralCorner, GoldPetals } from './Ornaments';

/**
 * Welcome / Opening Screen — Mirrors Reference Screenshot 1:
 * Ornate framed dark card, corner floral sprays, iconic arched double doors
 * with diagonal slats & circular monogram seal that swings open in 3D when
 * "OPEN YOUR INVITATION" is clicked.
 */
export function WelcomeScreen({ isOpening, onOpen }) {
  const { welcome, bride, groom, monogram } = weddingData;
  const [groomLineOne, ...groomRest] = groom.name.split(' ');
  const groomLineTwo = groomRest.join(' ');

  return (
    <motion.section
      key="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.02,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 30,
        pointerEvents: 'none',
      }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-[#14090D] px-5 py-8 sm:py-9"
    >
      {/* Subtle gold inner border framing the opening card */}
      <div className="pointer-events-none absolute inset-2.5 border border-[#C6A15B]/35 sm:inset-3" />
      <div className="pointer-events-none absolute inset-3.5 border border-[#C6A15B]/15 sm:inset-4" />

      {/* Ambient pattern & floating sparkles */}
      <div className="mughal-pattern-subtle pointer-events-none absolute inset-0 opacity-60" />
      <GoldPetals />

      {/* Corner florals inside the card (scaled down on narrow mobile to avoid overlapping text) */}
      <FloralCorner
        position="top-left"
        className="absolute -top-3 -left-3 h-24 w-24 opacity-70 min-[375px]:h-28 min-[375px]:w-28 sm:h-36 sm:w-36 sm:opacity-85 md:h-40 md:w-40"
      />
      <FloralCorner
        position="bottom-right"
        className="absolute -right-3 -bottom-3 h-24 w-24 opacity-70 min-[375px]:h-28 min-[375px]:w-28 sm:h-36 sm:w-36 sm:opacity-85 md:h-40 md:w-40"
      />

      <div className="relative z-10 flex w-full max-w-[396px] flex-col items-center text-center">
        {/* Eyebrow & Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-sans text-[clamp(0.56rem,2.3vw,0.65rem)] font-medium tracking-[0.26em] text-[#C6A15B] uppercase sm:tracking-[0.28em]"
        >
          {welcome.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mt-2 font-serif text-[clamp(1.32rem,5.6vw,1.75rem)] font-medium tracking-[0.04em] text-[#F4EEE5]"
        >
          {welcome.subtitle}
        </motion.h1>

        {/* Iconic Arched Double Doors with Circular Monogram Seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.4 }}
          className="relative my-[clamp(1rem,2.8svh,1.75rem)] h-[clamp(168px,26svh,240px)] w-[clamp(124px,19svh,174px)]"
          style={{ perspective: '900px' }}
        >
          {/* Warm inner glow revealed as doors swing open */}
          <div className="arch-top absolute inset-2 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(230,213,181,0.42)_0%,rgba(74,13,31,0.58)_52%,rgba(16,12,13,0.95)_100%)]">
            <motion.span
              animate={{ opacity: isOpening ? 1 : 0, scale: isOpening ? 1 : 0.85 }}
              transition={{ duration: 0.35, delay: isOpening ? 0.1 : 0 }}
              className="font-script text-3xl text-[#F4EEE5]"
            >
              {monogram}
            </motion.span>
          </div>

          {/* Outer gold arch casing */}
          <div className="arch-top pointer-events-none absolute inset-0 border-[1.5px] border-[#C6A15B]/80 shadow-[0_0_28px_rgba(198,161,91,0.16)]" />
          <div className="arch-top pointer-events-none absolute inset-[5px] border border-[#C6A15B]/45" />

          {/* Clipped inner swinging doors */}
          <div className="arch-top absolute inset-[7px] overflow-hidden">
            {/* Left Door */}
            <motion.div
              animate={isOpening ? { rotateY: -108 } : { rotateY: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
              className={`door-panel-left absolute top-0 left-0 h-full w-1/2 border-r border-[#C6A15B]/65 ${
                isOpening ? 'will-change-transform' : ''
              }`}
            >
              <div className="absolute top-1/2 right-2.5 h-3 w-3 -translate-y-1/2 rounded-full border border-[#C6A15B]/55" />
            </motion.div>

            {/* Right Door */}
            <motion.div
              animate={isOpening ? { rotateY: 108 } : { rotateY: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
              className={`door-panel-right absolute top-0 right-0 h-full w-1/2 border-l border-[#C6A15B]/65 ${
                isOpening ? 'will-change-transform' : ''
              }`}
            >
              <div className="absolute top-1/2 left-2.5 h-3 w-3 -translate-y-1/2 rounded-full border border-[#C6A15B]/55" />
            </motion.div>
          </div>

          {/* Centered Circular Monogram Medallion */}
          <motion.div
            animate={
              isOpening
                ? { scale: 0.72, opacity: 0, rotate: -10 }
                : { scale: 1, opacity: 1, rotate: 0 }
            }
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className={`absolute top-1/2 left-1/2 z-20 flex h-[clamp(3.25rem,8svh,4rem)] w-[clamp(3.25rem,8svh,4rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C6A15B] bg-[#1C080E] shadow-[0_6px_20px_rgba(0,0,0,0.65)] ${
              isOpening ? 'will-change-transform' : ''
            }`}
          >
            <span className="font-display text-[clamp(0.65rem,2.6vw,0.75rem)] font-medium tracking-[0.14em] text-[#E6D5B5]">
              {monogram}
            </span>
          </motion.div>
        </motion.div>

        {/* Couple Names in luxurious script */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex w-full flex-col items-center text-center"
        >
          <p className="whitespace-nowrap font-script text-[clamp(1.78rem,8.2vw,2.5rem)] leading-[1.16] tracking-[0.01em] text-[#E6D5B5]">
            {bride.name}
          </p>

          <p className="my-1.5 font-serif text-[clamp(0.85rem,3vw,0.95rem)] leading-none tracking-[0.25em] text-[#C6A15B] uppercase sm:my-2">
            &amp;
          </p>

          <p className="flex flex-col items-center font-script text-[clamp(1.68rem,7.4vw,2.25rem)] leading-[1.16] tracking-[0.02em] text-[#F4EEE5]">
            <span className="whitespace-nowrap">{groomLineOne}</span>
            <span className="whitespace-nowrap">{groomLineTwo}</span>
          </p>
        </motion.div>

        {/* Reference-style Horizontal Split Date Rule */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.68 }}
          className="mt-[clamp(1rem,2.6svh,1.5rem)] flex w-full max-w-[300px] items-center justify-center gap-2 sm:gap-3"
        >
          <div className="flex-1 whitespace-nowrap border-y border-[#C6A15B]/45 py-1.5 text-center font-serif text-[clamp(0.74rem,3.2vw,0.84rem)] tracking-wide text-[#E6D5B5]">
            {welcome.splitDate.left}
          </div>
          <div className="shrink-0 whitespace-nowrap px-0.5 font-display text-[clamp(1.2rem,5.4vw,1.5rem)] font-medium text-[#C6A15B] sm:px-1">
            {welcome.splitDate.center}
          </div>
          <div className="flex-1 whitespace-nowrap border-y border-[#C6A15B]/45 py-1.5 text-center font-serif text-[clamp(0.74rem,3.2vw,0.84rem)] tracking-wide text-[#E6D5B5]">
            {welcome.splitDate.right}
          </div>
        </motion.div>

        {/* Primary CTA Button */}
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-[clamp(1.1rem,2.8svh,1.75rem)] min-h-[46px] w-full max-w-[270px] cursor-pointer border border-[#C6A15B] bg-[#4A0D1F] px-5 py-3 font-sans text-[clamp(0.62rem,2.7vw,0.69rem)] font-medium tracking-[0.22em] text-[#F4EEE5] uppercase shadow-[0_10px_28px_rgba(74,13,31,0.55)] transition-all duration-300 hover:bg-[#5E1228] hover:shadow-[0_12px_32px_rgba(198,161,91,0.25)] disabled:cursor-default disabled:opacity-80 sm:px-6 sm:tracking-[0.24em]"
        >
          {welcome.ctaLabel}
        </motion.button>
      </div>
    </motion.section>
  );
}
