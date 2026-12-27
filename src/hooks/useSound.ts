import { useCallback, useEffect, useState } from 'react';
import { soundManager } from '../utils/soundManager';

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

/**
 * React hook wrapping the reusable singleton `soundManager`.
 * Guarantees real, audible, autoplay-safe Web Audio UI sounds with zero overlap.
 */
export function useSound() {
  const [muted, setMuted] = useState<boolean>(() => soundManager.isMuted());

  useEffect(() => {
    return soundManager.subscribe(setMuted);
  }, []);

  const toggleMuted = useCallback(() => {
    soundManager.toggleMute();
  }, []);

  const playSound = useCallback((effect: SoundEffect) => {
    switch (effect) {
      case 'intro':
        soundManager.playIntro();
        break;
      case 'sparkle':
        soundManager.playSparkle();
        break;
      case 'nav':
      case 'lang':
        soundManager.playTransition();
        break;
      case 'click':
        soundManager.playClick();
        break;
      case 'hover':
      case 'gallery':
        soundManager.playHover();
        break;
      case 'card':
        soundManager.playSuccess();
        break;
      case 'menuOpen':
        soundManager.playMenuOpen();
        break;
      case 'menuClose':
        soundManager.playMenuClose();
        break;
      case 'whatsapp':
        soundManager.playWhatsApp();
        break;
      case 'reveal':
        soundManager.playReveal();
        break;
      case 'success':
        soundManager.playSuccess();
        break;
      case 'error':
        soundManager.playError();
        break;
    }
  }, []);

  return { muted, toggleMuted, playSound };
}
