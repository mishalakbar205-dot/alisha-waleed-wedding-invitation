/**
 * Wedding Background Music Controller
 * --------------------------------------------------------------------------
 * Preloads the MP3 during the welcome screen and starts playback synchronously
 * inside the user click gesture (never blocking navigation/UI transitions).
 * Never autoplays before user interaction.
 */

class AmbientMusicEngine {
  constructor() {
    this.audioEl = null;
    this.currentSrc = null;
    this.isPlaying = false;
  }

  preload(src) {
    if (!src || typeof Audio === 'undefined') return null;
    return this.ensureAudio(src);
  }

  ensureAudio(src) {
    if (!this.audioEl || this.currentSrc !== src) {
      if (this.audioEl) {
        this.audioEl.pause();
      }
      this.audioEl = new Audio(src);
      this.audioEl.loop = true;
      this.audioEl.preload = 'auto';
      this.audioEl.volume = 0.55;
      this.currentSrc = src;

      this.audioEl.addEventListener('pause', () => {
        if (this.audioEl && this.audioEl.paused) {
          this.isPlaying = false;
        }
      });
      this.audioEl.addEventListener('play', () => {
        this.isPlaying = true;
      });
    }
    return this.audioEl;
  }

  start(customSrc) {
    if (!customSrc) return Promise.resolve(false);
    const audio = this.ensureAudio(customSrc);

    try {
      // Initiate play synchronously inside the user gesture token
      const playPromise = audio.play();
      this.isPlaying = true;
      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise
          .then(() => true)
          .catch(() => {
            this.isPlaying = false;
            return false;
          });
      }
      return Promise.resolve(true);
    } catch {
      this.isPlaying = false;
      return Promise.resolve(false);
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }
}

export const ambientMusic = new AmbientMusicEngine();
