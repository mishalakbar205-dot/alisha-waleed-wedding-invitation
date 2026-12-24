import React, { useState, useCallback, useEffect, useRef } from 'react';
import { MotionConfig, AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { weddingData } from './data/weddingData';
import { ambientMusic } from './utils/ambientMusic';
import { FloralCorner } from './components/Ornaments';
import { MusicController } from './components/MusicController';
import { WelcomeScreen } from './components/WelcomeScreen';
import { InvitationSection } from './components/InvitationSection';
import { MehndiSection } from './components/MehndiSection';
import { BaratSection } from './components/BaratSection';
import { VenueSection } from './components/VenueSection';
import { CountdownTimer } from './components/CountdownTimer';
import { BrideGroomSection } from './components/BrideGroomSection';
import { RSVPSection } from './components/RSVPSection';
import { LookingForwardSection } from './components/LookingForwardSection';
import { AwaitingEyesSection } from './components/AwaitingEyesSection';
import { ClosingSection } from './components/ClosingSection';

export default function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const openingLockRef = useRef(false);
  const openTimerRef = useRef(null);
  const revisitTimerRef = useRef(null);

  // Preload audio, images, and fonts while guest views the opening screen
  useEffect(() => {
    ambientMusic.preload(weddingData.audio.customSrc);

    const imageUrls = [
      weddingData.venue.photoUrl,
      weddingData.bride.photoUrl,
      weddingData.groom.photoUrl,
    ].filter(Boolean);

    const preloaded = imageUrls.map((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
      return img;
    });

    return () => {
      clearTimeout(openTimerRef.current);
      clearTimeout(revisitTimerRef.current);
      ambientMusic.stop();
      void preloaded;
    };
  }, []);

  const handleOpenInvitation = useCallback(() => {
    if (openingLockRef.current || hasOpened) return;
    openingLockRef.current = true;
    setIsOpening(true);

    // Fire music synchronously inside click gesture without awaiting before UI transition
    ambientMusic.start(weddingData.audio.customSrc).then((started) => {
      if (started) setIsPlaying(true);
    });

    if (shouldReduceMotion) {
      setHasOpened(true);
      setIsOpening(false);
      openingLockRef.current = false;
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    // Swing the arched double doors immediately (~480ms), then crossfade straight into the invitation
    clearTimeout(openTimerRef.current);
    openTimerRef.current = setTimeout(() => {
      setHasOpened(true);
      setIsOpening(false);
      openingLockRef.current = false;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 480);
  }, [hasOpened, shouldReduceMotion]);

  const handleToggleMusic = useCallback(() => {
    if (isPlaying) {
      ambientMusic.stop();
      setIsPlaying(false);
    } else {
      ambientMusic.start(weddingData.audio.customSrc).then((started) => {
        setIsPlaying(started);
      });
    }
  }, [isPlaying]);

  const handleRevisitOpening = useCallback(() => {
    clearTimeout(openTimerRef.current);
    clearTimeout(revisitTimerRef.current);
    openingLockRef.current = false;

    const needsScroll = window.scrollY > 40;
    if (needsScroll && !shouldReduceMotion) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      revisitTimerRef.current = setTimeout(() => {
        setIsOpening(false);
        setHasOpened(false);
      }, 260);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setIsOpening(false);
      setHasOpened(false);
    }
  }, [shouldReduceMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="outer-canvas relative min-h-svh w-full overflow-x-clip">
        {/* Desktop & Tablet Outer Fixed Corner Florals (mirrors reference Screenshots 1–13) */}
        <div className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block">
          <FloralCorner
            position="top-left"
            className="absolute -top-6 -left-6 h-56 w-56 opacity-65 lg:h-72 lg:w-72 xl:h-80 xl:w-80 2xl:h-96 2xl:w-96"
          />
          <FloralCorner
            position="bottom-right"
            className="absolute -right-6 -bottom-6 h-56 w-56 opacity-65 lg:h-72 lg:w-72 xl:h-80 xl:w-80 2xl:h-96 2xl:w-96"
          />
        </div>

        {/* Centered Mobile-Proportioned Vertical Invitation Card */}
        <main className="invitation-card-shell relative z-10 mx-auto min-h-svh w-full max-w-[440px] md:max-w-[476px] xl:max-w-[496px]">
          <AnimatePresence initial={false}>
            {!hasOpened ? (
              <WelcomeScreen
                key="welcome"
                isOpening={isOpening}
                onOpen={handleOpenInvitation}
              />
            ) : (
              <motion.div
                key="invitation-content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  maxHeight: '100svh',
                  overflow: 'hidden',
                  pointerEvents: 'none',
                }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Floating Top-Right Music Equalizer Toggle */}
                <MusicController isPlaying={isPlaying} onToggle={handleToggleMusic} />

                <InvitationSection />
                <MehndiSection />
                <BaratSection />
                <VenueSection />
                <CountdownTimer />
                <BrideGroomSection />
                <RSVPSection />
                <LookingForwardSection />
                <AwaitingEyesSection />
                <ClosingSection onRevisit={handleRevisitOpening} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
