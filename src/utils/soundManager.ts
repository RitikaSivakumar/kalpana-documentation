const MUTE_STORAGE_KEY = 'kalpana_doc_sounds_muted';

type SoundKey =
  | 'click'
  | 'hover'
  | 'success'
  | 'error'
  | 'transition'
  | 'whatsapp'
  | 'intro'
  | 'sparkle'
  | 'lang'
  | 'menuOpen'
  | 'menuClose';

const COOLDOWN_MS: Record<SoundKey, number> = {
  click: 85,
  hover: 240,
  success: 350,
  error: 280,
  transition: 140,
  whatsapp: 260,
  intro: 2000,
  sparkle: 1500,
  lang: 200,
  menuOpen: 160,
  menuClose: 160,
};

interface ToneSpec {
  freq: number;
  endFreq?: number;
  dur: number;
  vol: number;
  type?: OscillatorType;
  delay?: number;
  filterFreq?: number;
}

class SoundManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private unlocked = false;
  private muted = false;
  private lastPlayed: Partial<Record<SoundKey, number>> = {};
  private lastGlobal = 0;
  private listeners = new Set<(muted: boolean) => void>();
  private gestureAttached = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = window.localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
      } catch {
        this.muted = false;
      }
      this.attachUnlockListeners();
    }
  }

  private getAudioContextCtor(): typeof AudioContext | null {
    if (typeof window === 'undefined') return null;
    return (
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext ||
      null
    );
  }

  private ensureContext(): AudioContext | null {
    const AudioCtx = this.getAudioContextCtor();
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 1;
        this.masterGain.connect(this.ctx.destination);
      } catch {
        return null;
      }
    }

    return this.ctx;
  }

  /**
   * Unlocks Web Audio on Chrome, Edge, Android & iOS Safari strictly on user gesture.
   * Includes the 1-sample silent buffer prime required by iOS Safari.
   */
  public unlockAudio = (): void => {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.unlocked = true;

    try {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      // iOS Safari 1-sample silent buffer prime
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignore restricted browser errors
    }
  };

  private attachUnlockListeners(): void {
    if (this.gestureAttached || typeof window === 'undefined') return;
    this.gestureAttached = true;

    const handler = () => {
      this.unlockAudio();
      if (this.ctx && this.ctx.state === 'running') {
        window.removeEventListener('pointerdown', handler, true);
        window.removeEventListener('touchstart', handler, true);
        window.removeEventListener('click', handler, true);
        window.removeEventListener('keydown', handler, true);
      }
    };

    window.addEventListener('pointerdown', handler, { capture: true, passive: true });
    window.addEventListener('touchstart', handler, { capture: true, passive: true });
    window.addEventListener('click', handler, { capture: true, passive: true });
    window.addEventListener('keydown', handler, { capture: true, passive: true });
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(next ? 0 : 1, this.ctx.currentTime);
      } catch {
        // Ignore
      }
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(MUTE_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
    }
    this.listeners.forEach((fn) => fn(this.muted));
  }

  public toggleMute(): boolean {
    const next = !this.muted;
    this.setMuted(next);
    if (!next) {
      // Confirm unmute audibly inside this direct user click gesture
      this.playClick();
    }
    return next;
  }

  public subscribe(listener: (muted: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private scheduleTones(ctx: AudioContext, tones: ToneSpec[]): void {
    if (!this.masterGain || this.muted) return;
    const baseTime = ctx.currentTime + 0.004;

    for (const t of tones) {
      try {
        const start = baseTime + (t.delay ?? 0);
        const end = start + t.dur;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = t.type ?? 'sine';
        osc.frequency.setValueAtTime(t.freq, start);
        if (t.endFreq && t.endFreq > 0) {
          osc.frequency.exponentialRampToValueAtTime(t.endFreq, end);
        }

        // Smooth audible envelope (zero pop/click artifacts)
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(t.vol, start + Math.min(0.012, t.dur * 0.25));
        gain.gain.exponentialRampToValueAtTime(0.0001, end);

        if (t.filterFreq) {
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(t.filterFreq, start);
          osc.connect(filter);
          filter.connect(gain);
        } else {
          osc.connect(gain);
        }

        gain.connect(this.masterGain);
        osc.start(start);
        osc.stop(end + 0.025);
      } catch {
        // Safely skip individual oscillator errors
      }
    }
  }

  private play(key: SoundKey, tones: ToneSpec[], requireUnlock = true): void {
    if (typeof window === 'undefined' || this.muted) return;

    const nowMs = Date.now();
    // Guard against overlapping continuous audio spam
    if (key !== 'intro' && key !== 'sparkle' && nowMs - this.lastGlobal < 60) {
      return;
    }
    const prev = this.lastPlayed[key] ?? 0;
    if (nowMs - prev < COOLDOWN_MS[key]) {
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    // For passive events (hover / intro before interaction), respect autoplay policy strictly
    if (requireUnlock && !this.unlocked && ctx.state !== 'running') {
      return;
    }

    this.lastPlayed[key] = nowMs;
    this.lastGlobal = nowMs;

    if (ctx.state === 'running') {
      this.scheduleTones(ctx, tones);
      return;
    }

    // Critical fix: NEVER silently drop the sound during the first-click async resume!
    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          this.unlocked = true;
          this.scheduleTones(ctx, tones);
        })
        .catch(() => {
          // Browser blocked audio until direct gesture
        });
    }
  }

  /** Crisp, audible tactile UI click sound (direct user gesture -> bypasses pre-unlock gate). */
  public playClick(): void {
    this.unlocked = true;
    this.play(
      'click',
      [
        { freq: 520, endFreq: 340, dur: 0.075, vol: 0.16, type: 'triangle', filterFreq: 1800 },
        { freq: 1040, endFreq: 680, dur: 0.045, vol: 0.06, type: 'sine' },
      ],
      false
    );
  }

  /** Soft, refined hover tick for cards, highlights, and important interactive elements. */
  public playHover(): void {
    this.play(
      'hover',
      [{ freq: 780, endFreq: 860, dur: 0.055, vol: 0.065, type: 'sine', filterFreq: 2200 }],
      true
    );
  }

  /** Pleasant warm ascending confirmation chord. */
  public playSuccess(): void {
    this.unlocked = true;
    this.play(
      'success',
      [
        { freq: 523.25, dur: 0.16, vol: 0.13, type: 'sine' },
        { freq: 659.25, dur: 0.19, vol: 0.12, type: 'sine', delay: 0.075 },
        { freq: 783.99, dur: 0.24, vol: 0.11, type: 'triangle', delay: 0.15, filterFreq: 2400 },
      ],
      false
    );
  }

  /** Soft muted descending error cue. */
  public playError(): void {
    this.unlocked = true;
    this.play(
      'error',
      [
        { freq: 310, endFreq: 230, dur: 0.14, vol: 0.15, type: 'triangle', filterFreq: 950 },
        { freq: 220, endFreq: 185, dur: 0.16, vol: 0.12, type: 'sine', delay: 0.09 },
      ],
      false
    );
  }

  /** Smooth corporate transition sweep for nav links, language switch, and section reveals. */
  public playTransition(): void {
    this.unlocked = true;
    this.play(
      'transition',
      [
        { freq: 493.88, endFreq: 659.25, dur: 0.11, vol: 0.12, type: 'sine', filterFreq: 2000 },
        { freq: 740, dur: 0.12, vol: 0.075, type: 'sine', delay: 0.045 },
      ],
      false
    );
  }

  /** Friendly dual-tone ping for WhatsApp actions. */
  public playWhatsApp(): void {
    this.unlocked = true;
    this.play(
      'whatsapp',
      [
        { freq: 587.33, dur: 0.11, vol: 0.14, type: 'sine' },
        { freq: 880, dur: 0.18, vol: 0.13, type: 'sine', delay: 0.07 },
      ],
      false
    );
  }

  /** Opening menu / closing menu distinct subtle sweeps. */
  public playMenuOpen(): void {
    this.unlocked = true;
    this.play(
      'menuOpen',
      [{ freq: 420, endFreq: 660, dur: 0.1, vol: 0.12, type: 'sine', filterFreq: 1800 }],
      false
    );
  }

  public playMenuClose(): void {
    this.unlocked = true;
    this.play(
      'menuClose',
      [{ freq: 620, endFreq: 380, dur: 0.095, vol: 0.11, type: 'sine', filterFreq: 1600 }],
      false
    );
  }

  /** Opening logo chord (plays only if browser permits / already unlocked). */
  public playIntro(): void {
    this.play(
      'intro',
      [
        { freq: 261.63, endFreq: 293.66, dur: 0.75, vol: 0.1, type: 'sine' },
        { freq: 392.0, dur: 0.7, vol: 0.09, type: 'sine', delay: 0.12 },
        { freq: 523.25, dur: 0.85, vol: 0.1, type: 'sine', delay: 0.24 },
      ],
      true
    );
  }

  /** Delicate golden sparkle chime (plays only if unlocked). */
  public playSparkle(): void {
    this.play(
      'sparkle',
      [
        { freq: 1046.5, dur: 0.28, vol: 0.08, type: 'sine' },
        { freq: 1318.5, dur: 0.34, vol: 0.07, type: 'sine', delay: 0.06 },
        { freq: 1567.98, dur: 0.4, vol: 0.055, type: 'triangle', delay: 0.12, filterFreq: 3200 },
      ],
      true
    );
  }

  /** Passive subtle reveal tick (never bypasses autoplay lock). */
  public playReveal(): void {
    this.play(
      'hover',
      [{ freq: 587.33, endFreq: 659.25, dur: 0.09, vol: 0.04, type: 'sine', filterFreq: 1600 }],
      true
    );
  }
}

export const soundManager = new SoundManager();

export const playClick = () => soundManager.playClick();
export const playHover = () => soundManager.playHover();
export const playSuccess = () => soundManager.playSuccess();
export const playError = () => soundManager.playError();
export const playTransition = () => soundManager.playTransition();
