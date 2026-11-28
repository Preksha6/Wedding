/**
 * Wedding Audio Manager with Direct HTML5 Audio & Mobile Chrome Support
 * Track: "Saathiya - Mangalyam" (A.R. Rahman)
 * File: /mangalyam.mp3
 */

class WeddingAudioManager {
  constructor() {
    this.audioElement = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 0.85;
    this.trackTitle = "Mangalyam • Saathiya (A.R. Rahman)";
    this.audioSrc = "/mangalyam.mp3";
    this.listeners = new Set();
    this.isInitialized = false;

    if (typeof window !== 'undefined') {
      this.initAudio();
    }
  }

  initAudio() {
    if (this.isInitialized || typeof window === 'undefined') return;
    this.isInitialized = true;

    try {
      this.audioElement = new Audio();
      this.audioElement.src = this.audioSrc;
      this.audioElement.loop = true;
      this.audioElement.volume = this.volume;
      this.audioElement.preload = 'auto';

      this.audioElement.addEventListener('play', () => {
        this.isPlaying = true;
        this.notify();
      });

      this.audioElement.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });

      this.audioElement.addEventListener('ended', () => {
        this.isPlaying = false;
        this.notify();
      });

      this.audioElement.addEventListener('error', (e) => {
        console.warn("Audio element error on src /mangalyam.mp3:", e);
      });
    } catch (e) {
      console.warn("Error initializing Audio element:", e);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener({
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      trackTitle: this.trackTitle,
      volume: this.volume,
    });
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) => {
      try {
        fn({
          isPlaying: this.isPlaying,
          isMuted: this.isMuted,
          trackTitle: this.trackTitle,
          volume: this.volume,
        });
      } catch (e) {}
    });
  }

  /**
   * Play the Mangalyam audio track.
   * Guarantees mobile Chrome & iOS Safari compatibility by attaching unlock listener if autoplay is restricted.
   */
  async play() {
    if (!this.audioElement) {
      this.initAudio();
    }

    if (!this.audioElement) return;

    try {
      this.audioElement.muted = this.isMuted;
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
      
      const playPromise = this.audioElement.play();
      if (playPromise !== undefined) {
        await playPromise;
        this.isPlaying = true;
        this.notify();
      }
    } catch (err) {
      console.warn("Audio play blocked by mobile policy, armed for first user gesture:", err);
      
      // Auto-unlock on first user tap/touch anywhere on mobile
      const unlockOnUserGesture = async () => {
        try {
          if (this.audioElement) {
            this.audioElement.muted = this.isMuted;
            this.audioElement.volume = this.isMuted ? 0 : this.volume;
            await this.audioElement.play();
            this.isPlaying = true;
            this.notify();
          }
        } catch (e) {}
        window.removeEventListener('click', unlockOnUserGesture);
        window.removeEventListener('touchstart', unlockOnUserGesture);
        window.removeEventListener('pointerdown', unlockOnUserGesture);
      };

      window.addEventListener('click', unlockOnUserGesture, { once: true, passive: true });
      window.addEventListener('touchstart', unlockOnUserGesture, { once: true, passive: true });
      window.addEventListener('pointerdown', unlockOnUserGesture, { once: true, passive: true });
    }
  }

  pause() {
    if (this.audioElement) {
      try {
        this.audioElement.pause();
      } catch (e) {}
    }
    this.isPlaying = false;
    this.notify();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audioElement) {
      this.audioElement.muted = this.isMuted;
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }
    this.notify();
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audioElement && !this.isMuted) {
      this.audioElement.volume = this.volume;
    }
    this.notify();
  }
}

export const weddingAudio = new WeddingAudioManager();
export default weddingAudio;
