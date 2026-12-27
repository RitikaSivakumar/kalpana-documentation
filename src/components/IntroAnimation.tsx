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

// Crisp 4-point golden sparkles radiating softly as the Kalpana logo settles
const SPARKLES = [
  { x: -150, y: -70, s: 18, d: 0 },
  { x: 148, y: -74, s: 17, d: 0.05 },
  { x: -175, y: 14, s: 14, d: 0.1 },
  { x: 172, y: 18, s: 15, d: 0.08 },
  { x: -88, y: -102, s: 13, d: 0.14 },
  { x: 92, y: 96, s: 15, d: 0.12 },
  { x: -96, y: 92, s: 12, d: 0.16 },
  { x: 46, y: -108, s: 14, d: 0.04 },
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
 * Opening animation showcasing EXCLUSIVELY the original Kalpana Documentation logo:
 * 1. Cream-to-white stage with floating golden particles.
 * 2. Thin golden circular light trail draws around the center.
 * 3. Only the Kalpana Documentation logo swirls smoothly in with 3D rotation.
 * 4. Golden sparkle burst + subtle sparkle chime as the logo settles.
 * 5. Elegant golden light sweep + letter-by-letter reveal of KALPANA DOCUMENTATION.
 * 6. Smooth zoom & fade exit transition into the homepage.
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
      const quickTimer = window.setTimeout(dismiss, 900);
      return () => window.clearTimeout(quickTimer);
    }

    onPlaySound?.('intro');
    const sparkleTimer = window.setTimeout(() => {
      onPlaySound?.('sparkle');
    }, 1480);

    const endTimer = window.setTimeout(dismiss, 3900);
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
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#FFF9ED] px-4 py-8 text-center sm:px-8"
          role="dialog"
          aria-modal="true"
          aria-label={t.ariaLabel}
        >
          {/* Warm cream & subtle golden radial stage visible directly through the transparent logo */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 66% 58% at 50% 48%, #FFFDF5 0%, #FFF9ED 54%, #F6E6C2 100%)',
            }}
            aria-hidden="true"
          />

          {/* Floating subtle golden particles */}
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

          {/* Thin golden circular light trail drawing around the center */}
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

          {/* Elegant golden light sweep gliding behind the logo */}
          {!prefersReducedMotion && (
            <motion.div
              initial={{ x: '-140%', opacity: 0 }}
              animate={{ x: '160%', opacity: [0, 0.75, 0] }}
              transition={{ duration: 1.3, delay: 1.75, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-[24%] left-0 z-[5] w-[36%] -skew-x-12"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(244,197,66,0.28) 48%, rgba(255,255,255,0.65) 54%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          )}

          {/* ONLY the original Kalpana Documentation logo swirling smoothly into position */}
          <div
            className="relative z-10 flex items-center justify-center"
            style={{ perspective: '1200px' }}
          >
            {/* Golden radial glow blooming behind the logo */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0.5, scale: 1 } : { opacity: 0, scale: 0.5 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.5, scale: 1 }
                  : { opacity: [0, 0.9, 0.42], scale: [0.5, 1.22, 1] }
              }
              transition={{ duration: 1.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute -inset-8 rounded-full sm:-inset-14"
              style={{
                background:
                  'radial-gradient(circle, rgba(244,197,66,0.36) 0%, rgba(244,197,66,0.12) 48%, rgba(255,255,255,0) 74%)',
              }}
              aria-hidden="true"
            />

            {/* Golden sparkle burst as the logo settles */}
            {!prefersReducedMotion &&
              SPARKLES.map((sp, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.15, 0.3],
                    x: sp.x * 0.78,
                    y: sp.y * 0.78,
                    rotate: 90,
                  }}
                  transition={{
                    duration: 0.95,
                    delay: 1.44 + sp.d,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute z-20"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(244,197,66,0.85))' }}
                  aria-hidden="true"
                >
                  <FourPointSparkle size={sp.s} />
                </motion.span>
              ))}

            {/* 3D swirling entrance of transparent Kalpana Documentation logo (zero white background/box) */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, rotateY: 0, rotateZ: 0, scale: 1 }
                  : { opacity: 0, rotateY: -540, rotateZ: -140, scale: 0.3 }
              }
              animate={{ opacity: 1, rotateY: 0, rotateZ: 0, scale: 1 }}
              transition={{
                duration: 1.6,
                delay: prefersReducedMotion ? 0 : 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: 'center center',
                filter: 'drop-shadow(0 8px 24px rgba(121, 13, 38, 0.10))',
              }}
              className="relative z-10 flex items-center justify-center bg-transparent"
            >
              <img
                src={BUSINESS_CONTACT.images.logo}
                alt="Kalpana Documentation Logo"
                width={400}
                height={247}
                draggable={false}
                className="h-auto w-[250px] select-none bg-transparent object-contain sm:w-[340px] md:w-[400px] lg:w-[440px]"
              />
            </motion.div>
          </div>

          {/* Cinematic letter-by-letter reveal of KALPANA DOCUMENTATION */}
          <div className="relative z-10 mt-9 flex flex-col items-center sm:mt-11">
            <motion.div
              initial={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 1.75, ease: 'easeOut' }}
              className="mb-4 h-[2px] w-24 origin-center rounded-full bg-gradient-to-r from-transparent via-[#F4C542] to-transparent sm:w-40"
            />

            <p
              className={`font-heading flex flex-wrap items-center justify-center font-bold text-[#B5123A] ${
                language === 'ta'
                  ? 'gap-x-2 text-lg sm:text-2xl'
                  : 'text-base tracking-[0.14em] sm:text-2xl md:text-[1.7rem]'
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
                      : 1.9 + idx * (language === 'ta' ? 0.14 : 0.042),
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
                delay: prefersReducedMotion ? 0 : 2.75,
                ease: 'easeOut',
              }}
              className="font-ui mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[#790D26]/85 sm:text-sm"
            >
              {t.tagline}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
