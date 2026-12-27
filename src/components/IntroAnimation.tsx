import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';
import FloatingParticles from './FloatingParticles';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

interface IntroAnimationProps {
  t: Translations['intro'];
  language: Language;
  soundEnabled: boolean;
  ambientEnabled: boolean;
  onToggleSound: () => void;
  onToggleAmbient: () => void;
  onPlaySound?: (effect: SoundEffect, force?: boolean) => void;
}

const SESSION_KEY = 'kalpana_doc_intro_shown';

// Crisp 4-point golden sparkles radiating softly as the main logo settles
const SPARKLES = [
  { x: -120, y: -58, s: 18, d: 0 },
  { x: 118, y: -64, s: 16, d: 0.06 },
  { x: -145, y: 12, s: 13, d: 0.1 },
  { x: 142, y: 18, s: 15, d: 0.08 },
  { x: -72, y: -88, s: 12, d: 0.14 },
  { x: 76, y: 84, s: 14, d: 0.12 },
  { x: -84, y: 78, s: 11, d: 0.16 },
  { x: 34, y: -92, s: 13, d: 0.05 },
];

function FourPointSparkle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
        fill="#F4C542"
      />
      <circle cx="12" cy="12" r="2.2" fill="#FFFDF5" />
    </svg>
  );
}

/**
 * 9-step cinematic dual-logo corporate opening:
 * 1. Cream/white stage with floating golden particles.
 * 2. Thin golden circular light trail draws across the center.
 * 3. Kalpana Documentation logo emerges from center with 3D swirling rotation to the RIGHT.
 * 4. Golden sparkle burst + gentle sparkle chime as it settles on the RIGHT.
 * 5. BNI logo fades & slides smoothly into position on the LEFT (never rotates/swirls).
 * 6. Golden light sweep glides behind both settled logos.
 * 7. Glowing horizontal line connects BNI (LEFT) and Kalpana Documentation (RIGHT).
 * 8. Cinematic letter-by-letter reveal of KALPANA DOCUMENTATION.
 * 9. Smooth zoom & fade exit transition into the homepage.
 */
export default function IntroAnimation({
  t,
  language,
  soundEnabled,
  ambientEnabled,
  onToggleSound,
  onToggleAmbient,
  onPlaySound,
}: IntroAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(dismiss, 950);
      return () => window.clearTimeout(quickTimer);
    }

    // Plays only if sound is already opted-in & AudioContext is unlocked
    onPlaySound?.('intro');
    const sparkleTimer = window.setTimeout(() => {
      onPlaySound?.('sparkle');
    }, 1520);

    const endTimer = window.setTimeout(dismiss, 4700);
    return () => {
      window.clearTimeout(sparkleTimer);
      window.clearTimeout(endTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, prefersReducedMotion]);

  const handleSoundToggle = () => {
    const turningOn = !soundEnabled;
    onToggleSound();
    if (turningOn) {
      window.setTimeout(() => onPlaySound?.('intro', true), 80);
    }
  };

  // Safe reveal units: letter-by-letter for English, word-by-word for Tamil conjunct safety
  const brandTokens = language === 'ta' ? t.brandName.split(' ') : Array.from(t.brandName);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="kalpana-intro"
          initial={{ opacity: 1, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.06 }
          }
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#FFF9ED] px-4 py-8 text-center sm:px-8"
          role="dialog"
          aria-modal="true"
          aria-label={t.ariaLabel}
        >
          {/* Soft cream-to-pure-white center stage so both original white-bg PNGs blend cleanly */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 58% at 50% 50%, #FFFFFF 46%, #FFF9ED 82%, #F6E9CE 100%)',
            }}
            aria-hidden="true"
          />

          {/* Step 1: Floating subtle golden particles */}
          <FloatingParticles />

          {/* Top & bottom shimmering burgundy-gold accent hairlines */}
          <div className="golden-bar-shimmer pointer-events-none absolute inset-x-0 top-0 h-1" aria-hidden="true" />
          <div className="golden-bar-shimmer pointer-events-none absolute inset-x-0 bottom-0 h-1" aria-hidden="true" />

          {/* Top-Left Sound ON/OFF + Optional Ambient Music Controls */}
          <div className="absolute left-4 top-5 z-20 flex flex-wrap items-center gap-2 sm:left-6 sm:top-6">
            <motion.button
              type="button"
              onClick={handleSoundToggle}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Turn sound off' : 'Turn sound on'}
              className={`font-ui inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors sm:px-3.5 sm:text-xs ${
                soundEnabled
                  ? 'border-[#B5123A] bg-[#B5123A] text-[#F4C542]'
                  : 'border-[#F4C542] bg-[#FFF9ED]/90 text-[#790D26] hover:bg-[#F4C542]/35'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">
                {language === 'ta'
                  ? soundEnabled
                    ? 'ஒலி: இயக்கம்'
                    : 'ஒலி: நிறுத்தம்'
                  : soundEnabled
                    ? 'Sound On'
                    : 'Sound Off'}
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onToggleAmbient}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              aria-pressed={ambientEnabled}
              aria-label={ambientEnabled ? 'Pause ambient music' : 'Play ambient music'}
              title={language === 'ta' ? 'மென்மையான பின்னணி இசை' : 'Optional ambient music'}
              className={`font-ui inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors sm:px-3.5 sm:text-xs ${
                ambientEnabled
                  ? 'border-[#790D26] bg-[#790D26] text-[#F4C542]'
                  : 'border-[#F4C542]/80 bg-[#FFF9ED]/90 text-[#790D26] hover:bg-[#F4C542]/35'
              }`}
            >
              <Music className="h-3.5 w-3.5" />
              <span className="hidden md:inline">
                {language === 'ta' ? 'இசை' : 'Ambient'}
              </span>
            </motion.button>
          </div>

          {/* Top-Right Skip Intro Control */}
          <motion.button
            type="button"
            onClick={dismiss}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="font-ui absolute right-4 top-5 z-20 rounded-full border border-[#F4C542] bg-[#FFF9ED]/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#790D26] transition-colors hover:bg-[#F4C542] hover:text-[#282323] sm:right-6 sm:top-6 sm:text-xs"
          >
            {t.skip}
          </motion.button>

          {/* Step 2: Thin golden circular light trail drawing across center */}
          <svg
            viewBox="0 0 420 420"
            fill="none"
            className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] md:h-[520px] md:w-[520px]"
            aria-hidden="true"
          >
            <motion.circle
              cx="210"
              cy="210"
              r="186"
              stroke="#F4C542"
              strokeWidth="1.6"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              style={{ filter: 'drop-shadow(0 0 8px rgba(244,197,66,0.55))' }}
              initial={
                prefersReducedMotion
                  ? { strokeDashoffset: 0, opacity: 0.2 }
                  : { strokeDashoffset: 100, opacity: 0, rotate: -90 }
              }
              animate={
                prefersReducedMotion
                  ? { strokeDashoffset: 0, opacity: 0.2 }
                  : { strokeDashoffset: 0, opacity: [0, 0.85, 0.22], rotate: 90 }
              }
              transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Step 6: Elegant golden light sweep gliding behind both settled logos */}
          {!prefersReducedMotion && (
            <motion.div
              initial={{ x: '-140%', opacity: 0 }}
              animate={{ x: '160%', opacity: [0, 0.75, 0] }}
              transition={{ duration: 1.35, delay: 2.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-[22%] left-0 z-[5] w-[38%] -skew-x-12"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(244,197,66,0.28) 48%, rgba(255,255,255,0.65) 54%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          )}

          {/* Logos Stage — Strictly BNI (LEFT) | Glowing Connecting Line | Kalpana Documentation (RIGHT) */}
          <div className="relative z-10 flex w-full max-w-4xl flex-row flex-nowrap items-center justify-center gap-3 sm:gap-7 md:gap-10">
            {/* Step 5: BNI Logo (LEFT) — smooth fade & slide ONLY (zero rotation, zero swirl) */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.85,
                delay: prefersReducedMotion ? 0 : 1.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex shrink-0 items-center justify-center"
            >
              <img
                src={BUSINESS_CONTACT.images.bniLogo}
                alt="BNI Logo"
                draggable={false}
                className="h-auto w-[82px] select-none object-contain sm:w-[126px] md:w-[152px] lg:w-[172px]"
              />
            </motion.div>

            {/* Step 7: Subtle glowing connecting line between the two logos */}
            <motion.div
              initial={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0 : 2.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex w-7 shrink-0 items-center justify-center sm:w-12 md:w-16"
              aria-hidden="true"
            >
              <div className="h-[2px] w-full rounded-full bg-gradient-to-r from-[#B5123A]/55 via-[#F4C542] to-[#B5123A]/55 shadow-[0_0_12px_rgba(244,197,66,0.9)]" />
              <span className="absolute h-2 w-2 rotate-45 bg-[#F4C542] shadow-[0_0_10px_rgba(244,197,66,1)]" />
            </motion.div>

            {/* Step 3 & 4: Kalpana Documentation Main Logo (RIGHT) — 3D swirling entrance from center + sparkles */}
            <div
              className="relative flex shrink-0 items-center justify-center"
              style={{ perspective: '1200px' }}
            >
              {/* Golden radial glow blooming behind the right main logo */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 0.5, scale: 1 } : { opacity: 0, scale: 0.5 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.5, scale: 1 }
                    : { opacity: [0, 0.9, 0.42], scale: [0.5, 1.2, 1] }
                }
                transition={{ duration: 1.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -inset-6 rounded-full sm:-inset-10"
                style={{
                  background:
                    'radial-gradient(circle, rgba(244,197,66,0.36) 0%, rgba(244,197,66,0.12) 48%, rgba(255,255,255,0) 74%)',
                }}
                aria-hidden="true"
              />

              {/* Step 4: Golden sparkle burst as the logo lands */}
              {!prefersReducedMotion &&
                SPARKLES.map((sp, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1.15, 0.3],
                      x: sp.x * 0.72,
                      y: sp.y * 0.72,
                      rotate: 90,
                    }}
                    transition={{
                      duration: 0.95,
                      delay: 1.48 + sp.d,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="pointer-events-none absolute z-20 hidden sm:block"
                    style={{ filter: 'drop-shadow(0 0 6px rgba(244,197,66,0.85))' }}
                    aria-hidden="true"
                  >
                    <FourPointSparkle size={sp.s} />
                  </motion.span>
                ))}

              {/* 3D swirling main logo — emerges from center toward final RIGHT position */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0, rotateY: 0, rotateZ: 0, scale: 1 }
                    : { opacity: 0, x: -95, rotateY: -540, rotateZ: -140, scale: 0.32 }
                }
                animate={{ opacity: 1, x: 0, rotateY: 0, rotateZ: 0, scale: 1 }}
                transition={{
                  duration: 1.6,
                  delay: prefersReducedMotion ? 0 : 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformStyle: 'preserve-3d', transformOrigin: 'center center' }}
                className="relative z-10 flex items-center justify-center rounded-xl bg-[#FFFFFF] px-1 py-1 sm:px-2"
              >
                <img
                  src={BUSINESS_CONTACT.images.logo}
                  alt="Kalpana Documentation Logo"
                  draggable={false}
                  className="h-auto w-[176px] select-none object-contain sm:w-[264px] md:w-[335px] lg:w-[395px]"
                />
              </motion.div>
            </div>
          </div>

          {/* Step 8: Cinematic letter-by-letter reveal of KALPANA DOCUMENTATION */}
          <div className="relative z-10 mt-9 flex flex-col items-center sm:mt-11">
            <motion.div
              initial={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 2.6, ease: 'easeOut' }}
              className="mb-4 h-[2px] w-24 origin-center rounded-full bg-gradient-to-r from-transparent via-[#F4C542] to-transparent sm:w-40"
            />

            <p
              className={`font-heading flex flex-wrap items-center justify-center font-bold text-[#B5123A] ${
                language === 'ta'
                  ? 'gap-x-2 text-lg sm:text-2xl'
                  : 'tracking-[0.14em] text-base sm:text-2xl md:text-[1.7rem]'
              }`}
              aria-label={t.brandName}
            >
              {brandTokens.map((token, idx) => (
                <motion.span
                  key={`${token}-${idx}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 12, filter: 'blur(4px)' }
                  }
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.36,
                    delay: prefersReducedMotion
                      ? 0
                      : 2.75 + idx * (language === 'ta' ? 0.16 : 0.042),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={token === ' ' ? 'w-2 sm:w-3' : 'inline-block'}
                >
                  {token === ' ' ? '\u00A0' : token}
                </motion.span>
              ))}
            </p>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : 3.55,
                ease: 'easeOut',
              }}
              className="font-ui mt-2 text-xs font-medium tracking-[0.14em] uppercase text-[#790D26]/85 sm:text-sm"
            >
              {t.tagline}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
