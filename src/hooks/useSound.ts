import { useCallback, useEffect, useRef, useState } from 'react';

const MUTE_STORAGE_KEY = 'kalpana_doc_sounds_muted';

export type SoundEffect =
  | 'intro'
  | 'sparkle'
  | 'nav'
  | 'click'
  | 'hover'
  | 'card'
  | 'menuOpen'
  | 'menuClose'
  | 'whatsapp'
  | 'lang'
  | 'reveal'
  | 'gallery'
  | 'success'
  | 'error';

const COOLDOWN_MS: Record<SoundEffect, number> = {
  intro: 2500,
  sparkle: 2000,
  nav: 120,
  click: 90,
  hover: 380,
  card: 260,
  menuOpen: 180,
  menuClose: 180,
  whatsapp: 260,
  lang: 220,
  reveal: 950,
  gallery: 360,
  success: 400,
  error: 320,
};

function getInitialMuted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Subtle Web Audio API UI micro-sound engine (no background music, no navbar icons).
 * Respects browser autoplay policies by unlocking only after first user interaction,
 * throttles effects against overlap, and exposes an accessible mute toggle.
 */
export function useSound() {
  const [muted, setMuted] = useState<boolean>(getInitialMuted);
  const ctxRef = useRef<AudioContext | null>(null);
  const unlockedRef = useRef(false);
  const mutedRef = useRef(muted);
  const lastPlayedRef = useRef<Partial<Record<SoundEffect, number>>>({});
  const lastGlobalRef = useRef(0);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const toggleMuted = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MUTE_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const ensureUnlockedContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined' || !unlockedRef.current || mutedRef.current) return null;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }
      return ctxRef.current.state === 'running' ? ctxRef.current : null;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const unlock = () => {
      if (unlockedRef.current) return;
      unlockedRef.current = true;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        if (!ctxRef.current) {
          ctxRef.current = new AudioCtx();
        }
        if (ctxRef.current.state === 'suspended') {
          ctxRef.current.resume().catch(() => {});
        }
      } catch {
        // Gracefully ignore restricted environments
      }
    };

    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const playTone = useCallback(
    (
      frequency: number,
      duration: number,
      volume: number,
      type: OscillatorType = 'sine',
      delay = 0,
      endFrequency?: number
    ) => {
      const ctx = ensureUnlockedContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, now);
        if (endFrequency) {
          osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
        }

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.03);
      } catch {
        // Never break UI
      }
    },
    [ensureUnlockedContext]
  );

  const playSound = useCallback(
    (effect: SoundEffect) => {
      if (!unlockedRef.current || mutedRef.current) return;

      const nowMs = Date.now();
      if (effect !== 'intro' && nowMs - lastGlobalRef.current < 75) return;

      const lastEffect = lastPlayedRef.current[effect] ?? 0;
      if (nowMs - lastEffect < COOLDOWN_MS[effect]) return;

      lastPlayedRef.current[effect] = nowMs;
      lastGlobalRef.current = nowMs;

      switch (effect) {
        case 'intro':
          playTone(261.63, 0.9, 0.014, 'sine', 0, 293.66);
          playTone(392.0, 0.85, 0.016, 'sine', 0.12);
          playTone(523.25, 0.95, 0.018, 'sine', 0.25);
          break;
        case 'sparkle':
          playTone(1046.5, 0.36, 0.012, 'sine', 0);
          playTone(1318.5, 0.42, 0.01, 'sine', 0.06);
          playTone(1567.98, 0.48, 0.009, 'triangle', 0.12);
          break;
        case 'nav':
          playTone(620, 0.06, 0.014, 'sine', 0, 740);
          break;
        case 'click':
          playTone(460, 0.05, 0.018, 'triangle', 0, 320);
          break;
        case 'hover':
          playTone(760, 0.04, 0.007, 'sine', 0, 820);
          break;
        case 'card':
          playTone(587.33, 0.15, 0.014, 'sine', 0);
          playTone(880, 0.2, 0.009, 'sine', 0.045);
          break;
        case 'menuOpen':
          playTone(440, 0.09, 0.013, 'sine', 0, 620);
          break;
        case 'menuClose':
          playTone(580, 0.085, 0.012, 'sine', 0, 390);
          break;
        case 'whatsapp':
          playTone(587.33, 0.12, 0.018, 'sine', 0);
          playTone(783.99, 0.19, 0.016, 'sine', 0.065);
          break;
        case 'lang':
          playTone(493.88, 0.095, 0.017, 'sine', 0);
          playTone(659.25, 0.14, 0.016, 'sine', 0.055);
          break;
        case 'reveal':
          playTone(523.25, 0.22, 0.007, 'sine', 0, 587.33);
          break;
        case 'gallery':
          playTone(659.25, 0.14, 0.011, 'sine', 0, 783.99);
          break;
        case 'success':
          playTone(523.25, 0.15, 0.02, 'sine', 0);
          playTone(659.25, 0.18, 0.018, 'sine', 0.08);
          playTone(1046.5, 0.28, 0.014, 'triangle', 0.16);
          break;
        case 'error':
          playTone(300, 0.11, 0.016, 'triangle', 0, 220);
          break;
      }
    },
    [playTone]
  );

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return { muted, toggleMuted, playSound };
}
