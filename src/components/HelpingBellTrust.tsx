import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Maximize2,
  Pause,
  Play,
  Stethoscope,
  X,
} from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import SectionBeam from './SectionBeam';
import FloatingParticles from './FloatingParticles';
import AnimatedHeading from './AnimatedHeading';
import AmbientGlow from './AmbientGlow';
import type { Translations } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

export interface TrustGalleryPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * All 8 original photographs uploaded for Helping Bell Trust — preserved unmodified
 * with original quality, colours, and upright aspect ratios.
 * Kept strictly separate from Prof. C. Kalpana's Hero portrait.
 */
const TRUST_GALLERY_PHOTOS: TrustGalleryPhoto[] = [
  {
    src: '/images/trust/trust-01.jpg',
    width: 960,
    height: 1280,
    alt: 'Helping Bell Trust food distribution serving community members outdoors',
  },
  {
    src: '/images/trust/trust-02.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust volunteer handing freshly prepared meal to a senior woman',
  },
  {
    src: '/images/trust/trust-03.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust volunteer offering meal service during community outreach in Pollachi',
  },
  {
    src: '/images/trust/trust-04.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust community volunteers serving meals to elders and residents',
  },
  {
    src: '/images/trust/trust-05.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust meal distribution drive assisting women and families',
  },
  {
    src: '/images/trust/trust-06.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust volunteer serving food to senior citizens under tree shade',
  },
  {
    src: '/images/trust/trust-07.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust team preparing and serving food plates at Pollachi outreach point',
  },
  {
    src: '/images/trust/trust-08.jpg',
    width: 960,
    height: 1280,
    alt: 'Helping Bell Trust volunteer handing meals to beneficiaries in line',
  },
];

const INITIATIVE_ICONS = {
  elderly: HeartHandshake,
  medical: Stethoscope,
  education: GraduationCap,
  community: HandHeart,
};

const INITIATIVE_ICON_CLASS = {
  elderly: 'icon-heartbeat',
  medical: 'icon-lifeline',
  education: 'icon-uplift',
  community: 'icon-sway',
};

type BreakpointMode = 'mobile' | 'tablet' | 'desktop';

function useBookletBreakpoint(): BreakpointMode {
  const [bp, setBp] = useState<BreakpointMode>('desktop');

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setBp('mobile');
      else if (w < 1024) setBp('tablet');
      else setBp('desktop');
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return bp;
}

/** Shortest circular signed offset from `current` so exactly 5 unique photos fan symmetrically. */
function getSignedOffset(index: number, current: number, total: number): number {
  let diff = (index - current) % total;
  if (diff > total / 2) diff -= total;
  if (diff <= -total / 2) diff += total;
  return diff;
}

function getSlotStyle(offset: number, bp: BreakpointMode) {
  const cfg =
    bp === 'mobile'
      ? { x1: 68, x2: 118, s1: 0.72, s2: 0.52, r1: 4, r2: 7 }
      : bp === 'tablet'
        ? { x1: 118, x2: 206, s1: 0.76, s2: 0.56, r1: 4, r2: 7 }
        : { x1: 152, x2: 274, s1: 0.78, s2: 0.58, r1: 4, r2: 8 };

  if (offset === 0) {
    return { x: 0, scale: 1, opacity: 1, rotate: 0, zIndex: 30 };
  }
  if (offset === -1) {
    return { x: -cfg.x1, scale: cfg.s1, opacity: 0.66, rotate: -cfg.r1, zIndex: 20 };
  }
  if (offset === 1) {
    return { x: cfg.x1, scale: cfg.s1, opacity: 0.66, rotate: cfg.r1, zIndex: 20 };
  }
  if (offset === -2) {
    return { x: -cfg.x2, scale: cfg.s2, opacity: 0.36, rotate: -cfg.r2, zIndex: 10 };
  }
  if (offset === 2) {
    return { x: cfg.x2, scale: cfg.s2, opacity: 0.36, rotate: cfg.r2, zIndex: 10 };
  }
  // Hidden off-stage behind the fan so wrap-around glides seamlessly without flashes
  return {
    x: offset < 0 ? -cfg.x2 * 1.12 : cfg.x2 * 1.12,
    scale: 0.42,
    opacity: 0,
    rotate: offset < 0 ? -10 : 10,
    zIndex: 0,
  };
}

interface HelpingBellTrustProps {
  t: Translations['trust'];
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function HelpingBellTrust({ t, onPlaySound }: HelpingBellTrustProps) {
  const prefersReducedMotion = useReducedMotion();
  const bp = useBookletBreakpoint();
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const isGalleryInView = useInView(galleryRef, { amount: 0.2 });
  const touchStartXRef = useRef<number | null>(null);

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = TRUST_GALLERY_PHOTOS.length;

  const goTo = useCallback(
    (index: number, userTriggered = true) => {
      const normalized = (index + total) % total;
      setCurrent(normalized);
      if (userTriggered) {
        setIsPaused(true);
        onPlaySound?.('gallery');
      }
    },
    [total, onPlaySound]
  );

  const goPrev = useCallback(
    (userTriggered = true) => goTo(current - 1, userTriggered),
    [current, goTo]
  );

  const goNext = useCallback(
    (userTriggered = true) => goTo(current + 1, userTriggered),
    [current, goTo]
  );

  // Automatic gentle slideshow — pauses on hover, interaction, lightbox, or reduced motion
  useEffect(() => {
    if (prefersReducedMotion || isPaused || isHovered || lightboxOpen || !isGalleryInView) {
      return;
    }
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isHovered, lightboxOpen, isGalleryInView, total]);

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onPlaySound?.('click');
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        goPrev(true);
      } else if (e.key === 'ArrowRight') {
        goNext(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, goPrev, goNext, onPlaySound]);

  const activePhoto = TRUST_GALLERY_PHOTOS[current];

  return (
    <motion.section
      id="helping-bell-trust"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.15 }}
      className="relative overflow-hidden border-y border-[#F4C542]/55 bg-[#FFFFFF] py-12 sm:py-14 lg:py-16"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF7 48%, #FFFFFF 100%)',
      }}
    >
      <SectionBeam subtle delay="1.2s" />
      <FloatingParticles />
      <AmbientGlow position="center" slow />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#790D26]/65 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-ui text-xs font-bold uppercase tracking-[0.18em] text-[#790D26]">
            {t.eyebrow}
          </p>
          <AnimatedHeading
            text={t.heading}
            highlightFirst
            className="font-heading section-heading mt-3 text-[#790D26]"
          />
          <GoldenDivider align="center" className="mt-5" />
          <p className="mt-5 text-base leading-[1.8] text-[#282323]/85 sm:text-[17px]">
            {t.intro}
          </p>
        </motion.div>

        {/* Full-Width Open Editorial Initiatives List */}
        <div className="mt-9 border-t border-[#F4C542]/55">
          {t.initiatives.map((initiative, idx) => {
            const Icon = INITIATIVE_ICONS[initiative.id];
            const iconMotion = INITIATIVE_ICON_CLASS[initiative.id];
            return (
              <motion.div
                key={initiative.id}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => onPlaySound?.('hover')}
                className="group relative grid grid-cols-1 items-start gap-3 py-5 transition-colors duration-300 md:grid-cols-12 md:gap-8 md:py-6"
              >
                <div className="flex items-start gap-4 md:col-span-5">
                  <div className="mt-0.5 shrink-0 text-[#B5123A] transition-transform duration-300 group-hover:scale-110">
                    <Icon className={`${iconMotion} h-7 w-7 stroke-[1.6]`} />
                  </div>
                  <h3 className="font-heading text-xl font-bold leading-snug text-[#790D26] transition-colors duration-300 group-hover:text-[#B5123A] sm:text-[1.45rem]">
                    {initiative.title}
                  </h3>
                </div>

                <div className="md:col-span-7 md:pt-1">
                  <p className="text-[15px] leading-[1.85] text-[#282323]/88 sm:text-base">
                    {initiative.desc}
                  </p>
                </div>

                <motion.span
                  initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#F4C542]/55"
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>

        {/* 5-Image Symmetrical Layered Photo Booklet — Zero Background Panel */}
        <motion.div
          ref={galleryRef}
          id="helping-bell-gallery"
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="mt-10"
        >
          <div className="flex flex-col items-center text-center">
            <h3 className="font-heading text-2xl font-bold text-[#790D26] sm:text-[1.65rem]">
              {t.galleryHeading}
            </h3>
            <div className="mt-2.5 h-[2px] w-16 rounded-full bg-[#F4C542]" aria-hidden="true" />
          </div>

          {/* Transparent Layered 5-Photo Stage: Far Left -> Inner Left -> Centre -> Inner Right -> Far Right */}
          <div
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
              const delta = endX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (delta <= -40) goNext(true);
              else if (delta >= 40) goPrev(true);
            }}
            className="relative mx-auto mt-7 flex h-[320px] w-full max-w-[920px] items-center justify-center bg-transparent sm:h-[415px] lg:h-[470px]"
          >
            {/* Left & Right Navigation Arrows */}
            <motion.button
              type="button"
              onClick={() => goPrev(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              aria-label="Previous photograph"
              className="absolute left-0 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#790D26]/92 text-[#F4C542] shadow-elevated backdrop-blur-sm transition-colors hover:bg-[#B5123A] sm:left-2 sm:h-11 sm:w-11 lg:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => goNext(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              aria-label="Next photograph"
              className="absolute right-0 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#790D26]/92 text-[#F4C542] shadow-elevated backdrop-blur-sm transition-colors hover:bg-[#B5123A] sm:right-2 sm:h-11 sm:w-11 lg:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>

            {/* All 8 unique photos mounted; exact 5 (-2, -1, 0, +1, +2) visible simultaneously & smoothly glide on shift */}
            {TRUST_GALLERY_PHOTOS.map((photo, idx) => {
              const offset = getSignedOffset(idx, current, total);
              const isVisible = Math.abs(offset) <= 2;
              const isCenter = offset === 0;
              const slot = getSlotStyle(offset, bp);

              return (
                <motion.button
                  key={photo.src}
                  type="button"
                  onClick={() => {
                    if (isCenter) {
                      setIsPaused(true);
                      onPlaySound?.('gallery');
                      setLightboxOpen(true);
                    } else if (isVisible) {
                      goTo(idx, true);
                    }
                  }}
                  initial={false}
                  animate={{
                    x: slot.x,
                    scale: slot.scale,
                    opacity: slot.opacity,
                    rotate: prefersReducedMotion ? 0 : slot.rotate,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.62,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex: slot.zIndex,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  aria-label={
                    isCenter
                      ? `View larger: ${photo.alt}`
                      : `Show photograph ${idx + 1}: ${photo.alt}`
                  }
                  aria-hidden={!isVisible}
                  tabIndex={isVisible ? 0 : -1}
                  className={`absolute flex h-[295px] items-center justify-center overflow-hidden rounded-2xl bg-transparent focus:outline-none sm:h-[395px] lg:h-[455px] ${
                    isCenter
                      ? 'cursor-zoom-in shadow-[0_22px_50px_rgba(40,35,35,0.26)]'
                      : 'cursor-pointer shadow-[0_12px_28px_rgba(40,35,35,0.18)]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    draggable={false}
                    style={{ imageOrientation: 'from-image' }}
                    className="h-full max-h-full w-auto max-w-none select-none rounded-2xl object-contain"
                  />

                  {/* Subtle golden light reflection sweep exclusively on the foreground centre photo */}
                  {isCenter && !prefersReducedMotion && (
                    <div
                      className="portrait-light-sweep pointer-events-none absolute -inset-y-4 left-0 z-10 w-[30%]"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent 0%, rgba(255,248,214,0.3) 48%, rgba(244,197,66,0.14) 56%, transparent 100%)',
                      }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Subtle Expand button on centre photograph */}
                  {isCenter && (
                    <span
                      className="absolute bottom-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#790D26]/88 text-[#F4C542] shadow-md backdrop-blur-sm transition-transform hover:scale-105 hover:bg-[#B5123A] sm:h-9 sm:w-9"
                      aria-hidden="true"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Animated Page Indicators, Counter & Pause/Play Slideshow Control */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Booklet pages">
              {TRUST_GALLERY_PHOTOS.map((photo, idx) => {
                const active = idx === current;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Go to photograph ${idx + 1} of ${total}`}
                    onClick={() => goTo(idx)}
                    className="relative flex h-5 items-center justify-center px-0.5 focus:outline-none"
                  >
                    <motion.span
                      animate={{
                        width: active ? 26 : 8,
                        backgroundColor: active ? '#B5123A' : '#E7C86B',
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className="block h-2 rounded-full"
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="font-ui text-xs font-semibold tabular-nums text-[#790D26]">
                {current + 1} / {total}
              </span>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => {
                    onPlaySound?.('click');
                    setIsPaused((prev) => !prev);
                  }}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF9ED] text-[#790D26] shadow-sm transition-colors hover:bg-[#F4C542]/45 hover:text-[#B5123A]"
                >
                  {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quiet Charitable Separation Statement */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-ui mx-auto mt-8 max-w-2xl border-t border-[#F4C542]/40 pt-4 text-center text-xs leading-relaxed text-[#790D26]/85 sm:text-[13px]"
        >
          {t.separationNote}
        </motion.p>
      </div>

      {/* Full-Resolution Uncropped Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="trust-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => {
              onPlaySound?.('click');
              setLightboxOpen(false);
            }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#282323]/88 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Helping Bell Trust photograph preview"
          >
            <button
              type="button"
              onClick={() => {
                onPlaySound?.('click');
                setLightboxOpen(false);
              }}
              aria-label="Close photograph"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4C542] bg-[#790D26] text-[#F4C542] shadow-elevated transition-transform hover:scale-105 hover:bg-[#B5123A]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev(true);
              }}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#790D26]/90 text-[#F4C542] shadow-elevated transition-transform hover:scale-105 hover:bg-[#B5123A] sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.img
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.alt}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ imageOrientation: 'from-image' }}
              className="max-h-[88vh] w-auto max-w-[92vw] rounded-xl border-2 border-[#F4C542] object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext(true);
              }}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#790D26]/90 text-[#F4C542] shadow-elevated transition-transform hover:scale-105 hover:bg-[#B5123A] sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="font-ui pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-[#F4C542]/60 bg-[#790D26]/85 px-3.5 py-1 text-xs font-semibold text-[#FFF9ED]">
              {current + 1} / {total}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
