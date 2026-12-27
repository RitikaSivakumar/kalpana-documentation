import { useCallback, useEffect, useRef, useState } from 'react';

const SOUND_STORAGE_KEY = 'kalpana_doc_sound_enabled';
const AMBIENT_STORAGE_KEY = 'kalpana_doc_ambient_enabled';

export type SoundEffect =
  | 'intro'
  | 'sparkle'
  | 'nav'
  | 'click'
  | 'card'
  | 'lang'
  | 'success';

function getStoredBool(key: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

/**
 * Synthesizes ultra-soft, original UI sounds and optional ambient pad music
 * via the Web Audio API. Strictly respects browser autoplay policies:
 * never initializes or plays audio without explicit user interaction / opt-in.
 */
export function useSound() {
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() =>
    getStoredBool(SOUND_STORAGE_KEY)
  );
  const [ambientEnabled, setAmbientEnabledState] = useState<boolean>(() =>
    getStoredBool(AMBIENT_STORAGE_KEY)
  );

  const ctxRef = useRef<AudioContext | null>(null);
  const ambientNodesRef = useRef<{
    gain: GainNode;
    oscs: OscillatorNode[];
    lfo: OscillatorNode;
  } | null>(null);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {
        // Browser blocked resume until direct gesture
      });
    }
    return ctxRef.current;
  }, []);

  const stopAmbientPad = useCallback(() => {
    const nodes = ambientNodesRef.current;
    const ctx = ctxRef.current;
    if (!nodes || !ctx) return;

    try {
      const now = ctx.currentTime;
      nodes.gain.gain.cancelScheduledValues(now);
      nodes.gain.gain.setValueAtTime(nodes.gain.gain.value, now);
      nodes.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      window.setTimeout(() => {
        try {
          nodes.oscs.forEach((o) => o.stop());
          nodes.lfo.stop();
          nodes.gain.disconnect();
        } catch {
          // Already stopped
        }
      }, 650);
    } catch {
      // Ignore teardown errors
    }
    ambientNodesRef.current = null;
  }, []);

  const startAmbientPad = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx || ambientNodesRef.current) return;

    try {
      const masterGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, ctx.currentTime);

      // Gentle breathing filter LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11, ctx.currentTime);
      lfoGain.gain.setValueAtTime(140, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      // Warm sustained C major add9 ambient drone (extremely quiet & refined)
      const freqs = [130.81, 196.0, 261.63, 293.66];
      const oscs = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        voiceGain.gain.setValueAtTime(i === 0 ? 0.28 : 0.14, ctx.currentTime);
        osc.connect(voiceGain);
        voiceGain.connect(filter);
        osc.start();
        return osc;
      });

      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.022, ctx.currentTime + 1.8);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);
      lfo.start();

      ambientNodesRef.current = { gain: masterGain, oscs, lfo };
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  }, [ensureContext]);

  const playTone = useCallback(
    (
      frequency: number,
      duration: number,
      volume: number,
      type: OscillatorType = 'sine',
      delay = 0,
      endFrequency?: number
    ) => {
      const ctx = ensureContext();
      if (!ctx || ctx.state !== 'running') return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now);
      if (endFrequency) {
        osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.03);
    },
    [ensureContext]
  );

  const playSound = useCallback(
    (effect: SoundEffect, force = false) => {
      if (!soundEnabled && !force) return;

      switch (effect) {
        case 'intro':
          // Soft warm cinematic opening swell & harmonic chord
          playTone(261.63, 1.1, 0.018, 'sine', 0, 293.66);
          playTone(392.0, 0.95, 0.02, 'sine', 0.12);
          playTone(523.25, 1.0, 0.024, 'sine', 0.26);
          playTone(659.25, 1.1, 0.02, 'triangle', 0.42);
          playTone(783.99, 1.2, 0.016, 'sine', 0.58);
          break;
        case 'sparkle':
          // Airy golden crystalline sparkle burst as logo lands
          playTone(1046.5, 0.42, 0.016, 'sine', 0);
          playTone(1318.5, 0.48, 0.014, 'sine', 0.06);
          playTone(1567.98, 0.55, 0.012, 'triangle', 0.12);
          playTone(2093.0, 0.65, 0.008, 'sine', 0.19);
          break;
        case 'nav':
          // Delicate soft transition tick
          playTone(620, 0.075, 0.02, 'sine', 0, 740);
          break;
        case 'click':
          // Muted crisp tactile tap
          playTone(460, 0.055, 0.024, 'triangle', 0, 320);
          break;
        case 'card':
          // Airy subtle bell chime
          playTone(587.33, 0.18, 0.02, 'sine', 0);
          playTone(880, 0.26, 0.012, 'sine', 0.045);
          break;
        case 'lang':
          // Smooth two-note switch chime
          playTone(493.88, 0.11, 0.024, 'sine', 0);
          playTone(659.25, 0.17, 0.022, 'sine', 0.06);
          break;
        case 'success':
          // Gentle ascending confirmation chime
          playTone(523.25, 0.18, 0.026, 'sine', 0);
          playTone(659.25, 0.2, 0.024, 'sine', 0.09);
          playTone(1046.5, 0.34, 0.02, 'triangle', 0.18);
          break;
      }
    },
    [soundEnabled, playTone]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (next) {
        const ctx = ensureContext();
        if (ctx) {
          window.setTimeout(() => playSound('lang', true), 45);
        }
      } else {
        stopAmbientPad();
        setAmbientEnabledState(false);
        try {
          window.localStorage.setItem(AMBIENT_STORAGE_KEY, 'false');
        } catch {
          // Ignore storage errors
        }
      }
      return next;
    });
  }, [ensureContext, playSound, stopAmbientPad]);

  const toggleAmbient = useCallback(() => {
    setAmbientEnabledState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(AMBIENT_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (next) {
        setSoundEnabledState(true);
        try {
          window.localStorage.setItem(SOUND_STORAGE_KEY, 'true');
        } catch {
          // Ignore storage errors
        }
        startAmbientPad();
      } else {
        stopAmbientPad();
      }
      return next;
    });
  }, [startAmbientPad, stopAmbientPad]);

  useEffect(() => {
    return () => {
      stopAmbientPad();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, [stopAmbientPad]);

  return { soundEnabled, ambientEnabled, toggleSound, toggleAmbient, playSound };
}
