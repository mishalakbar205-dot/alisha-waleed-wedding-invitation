import React from 'react';
import { VolumeX } from 'lucide-react';

/**
 * Floating circular equalizer button pinned to the top-right edge inside the
 * invitation card column across scroll positions on both mobile and desktop
 * (matching reference screenshots 2–13).
 */
export function MusicController({ isPlaying, onToggle }) {
  return (
    <div className="pointer-events-none sticky top-0 z-50 h-0 w-full overflow-visible">
      <div className="flex justify-end p-3 sm:p-4">
        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          title={isPlaying ? 'Pause Music' : 'Play Music'}
          className="group pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C6A15B]/65 bg-[#1B090E]/95 text-[#E6D5B5] shadow-[0_6px_20px_rgba(0,0,0,0.6)] transition-transform duration-200 hover:scale-105 hover:border-[#E6D5B5] hover:bg-[#300713]"
        >
          {isPlaying ? (
            <span className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
              {[0, 0.2, 0.4, 0.15].map((delay, i) => (
                <span
                  key={i}
                  className="eq-bar w-[2.5px] rounded-full bg-[#E6D5B5]"
                  style={{
                    height: i === 1 ? '14px' : i === 2 ? '11px' : '8px',
                    animationDelay: `${delay}s`,
                  }}
                />
              ))}
            </span>
          ) : (
            <VolumeX className="h-4 w-4 text-[#C6A15B] transition-colors group-hover:text-[#E6D5B5]" />
          )}
        </button>
      </div>
    </div>
  );
}
