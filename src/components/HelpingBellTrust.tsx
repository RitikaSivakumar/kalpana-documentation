import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Maximize2,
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

// Subtle directional horizontal slide + gentle scale + fade for the main album photo
const albumSlideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 34 : -34,
    opacity: 0,
    scale: 0.965,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -34 : 34,
    opacity: 0,
    scale: 0.965,
  }),
};

interface HelpingBellTrustProps {
  t: Translations['trust'];
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function HelpingBellTrust({ t, onPlaySound }: HelpingBellTrustProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);
  const hasInteractedRef = useRef(false);

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Subtle background-only parallax so photographs remain poised and crisp
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  const total = TRUST_GALLERY_PHOTOS.length;
  const activePhoto = TRUST_GALLERY_PHOTOS[current];

  const goTo = useCallback(
    (index: number, explicitDir?: number) => {
      hasInteractedRef.current = true;
      const normalized = (index + total) % total;
      const nextDir =
        explicitDir !== undefined
          ? explicitDir
          : normalized > current || (current === total - 1 && normalized === 0)
            ? 1
            : -1;
      setDirection(nextDir);
      setCurrent(normalized);
      onPlaySound?.('gallery');
    },
    [current, total, onPlaySound]
  );

  const goPrev = useCallback(() => goTo(current - 1, -1), [current, goTo]);
  const goNext = useCallback(() => goTo(current + 1, 1), [current, goTo]);

  // Horizontally center the active thumbnail ONLY inside its own strip (never scrolls the window)
  // and ONLY after an explicit visitor interaction (never on initial page mount).
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const strip = thumbStripRef.current;
    const activeBtn = thumbRefs.current[current];
    if (!strip || !activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.offsetWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [current, prefersReducedMotion]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onPlaySound?.('click');
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, goPrev, goNext, onPlaySound]);

  return (
    <motion.section
      ref={sectionRef}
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
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <AmbientGlow position="center" slow />
      </motion.div>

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
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base leading-[1.8] text-[#282323]/85 sm:text-[17px]"
          >
            {t.intro}
          </motion.p>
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

        {/* Clean, Enhanced Digital Photo Album (NO overlapping cards, NO play/pause button) */}
        <motion.div
          id="helping-bell-gallery"
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          {/* Refined Gallery Heading Fade-Up + Animated Gold Line */}
          <div className="flex flex-col items-center text-center">
            <motion.h3
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-2xl font-bold text-[#790D26] sm:text-[1.65rem]"
            >
              {t.galleryHeading}
            </motion.h3>
            <motion.div
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 h-[2px] w-16 origin-center rounded-full bg-[#F4C542]"
              aria-hidden="true"
            />
          </div>

          {/* Main Photograph Stage with Animated Previous / Next Arrows */}
          <div
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
              const delta = endX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (delta <= -40) goNext();
              else if (delta >= 40) goPrev();
            }}
            className="relative mx-auto mt-6 flex max-w-2xl items-center justify-center gap-3 sm:gap-5"
          >
            {/* Previous Arrow — Gentle Hover Lift & Gold Transition */}
            <motion.button
              type="button"
              onClick={goPrev}
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.07 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
              transition={{ duration: 0.2 }}
              aria-label="Previous photograph"
              className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#FFFFFF] text-[#790D26] shadow-sm transition-colors duration-250 hover:border-[#F4C542] hover:bg-[#790D26] hover:text-[#F4C542] hover:shadow-[0_6px_18px_rgba(244,197,66,0.35)] sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            </motion.button>

            {/* Centered Large Rectangular Photograph — Smooth Horizontal Slide + Scale + Fade */}
            <div className="relative flex h-[370px] flex-1 items-center justify-center overflow-hidden sm:h-[450px] md:h-[500px]">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.button
                  key={activePhoto.src}
                  type="button"
                  custom={direction}
                  variants={prefersReducedMotion ? undefined : albumSlideVariants}
                  initial={prefersReducedMotion ? { opacity: 1 } : 'enter'}
                  animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                  exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    onPlaySound?.('gallery');
                    setLightboxOpen(true);
                  }}
                  aria-label={`View larger: ${activePhoto.alt}`}
                  className="group relative flex h-full items-center justify-center focus:outline-none"
                >
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    width={activePhoto.width}
                    height={activePhoto.height}
                    draggable={false}
                    style={{ imageOrientation: 'from-image' }}
                    className="h-full max-h-full w-auto max-w-full cursor-zoom-in rounded-xl border border-[#F4C542]/75 object-contain shadow-[0_6px_22px_rgba(40,35,35,0.08)] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />

                  {/* Subtle expand indicator appearing smoothly on hover */}
                  <span
                    className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#790D26]/85 text-[#F4C542] opacity-80 shadow-sm backdrop-blur-sm transition-all duration-250 group-hover:scale-110 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Next Arrow — Gentle Hover Lift & Gold Transition */}
            <motion.button
              type="button"
              onClick={goNext}
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.07 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
              transition={{ duration: 0.2 }}
              aria-label="Next photograph"
              className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#FFFFFF] text-[#790D26] shadow-sm transition-colors duration-250 hover:border-[#F4C542] hover:bg-[#790D26] hover:text-[#F4C542] hover:shadow-[0_6px_18px_rgba(244,197,66,0.35)] sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.button>
          </div>

          {/* Slim Animated Thumbnail Row — Shared layoutId Highlight + Golden Shimmer + Hover Zoom */}
          <motion.div
            ref={thumbStripRef}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="no-scrollbar mx-auto mt-5 flex max-w-xl items-center justify-start gap-2.5 overflow-x-auto px-2 py-2 sm:justify-center sm:gap-3"
            role="tablist"
            aria-label="Album photographs"
          >
            {TRUST_GALLERY_PHOTOS.map((photo, idx) => {
              const isActive = idx === current;
              return (
                <motion.button
                  key={photo.src}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Photograph ${idx + 1} of ${total}`}
                  onClick={() => goTo(idx)}
                  onMouseEnter={() => onPlaySound?.('hover')}
                  animate={{
                    scale: isActive && !prefersReducedMotion ? 1.08 : 1,
                    opacity: isActive ? 1 : 0.62,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { opacity: 1, scale: isActive ? 1.08 : 1.05 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative h-[62px] w-[44px] shrink-0 rounded-md focus:outline-none sm:h-[74px] sm:w-[52px]"
                >
                  {/* Animated moving golden shimmer border ring */}
                  {isActive && (
                    <motion.span
                      layoutId="trust-active-thumb-ring"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="thumb-gold-shimmer pointer-events-none absolute -inset-[2px] rounded-[7px] border-2 border-[#B5123A]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="h-full w-full overflow-hidden rounded-md border border-[#F4C542]/45">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      style={{ imageOrientation: 'from-image' }}
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-110"
                    />
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Clean Page Counter with subtle change transition (No play/pause button) */}
          <div className="mt-2.5 flex justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={current}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="font-ui text-xs font-semibold tabular-nums text-[#790D26]/85"
              >
                {current + 1} / {total}
              </motion.p>
            </AnimatePresence>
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

      {/* Smooth Zoom Full-Resolution Uncropped Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="trust-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => {
              onPlaySound?.('click');
              setLightboxOpen(false);
            }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#282323]/88 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Helping Bell Trust photograph preview"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                onPlaySound?.('click');
                setLightboxOpen(false);
              }}
              aria-label="Close photograph"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4C542] bg-[#790D26] text-[#F4C542] transition-colors hover:bg-[#B5123A]"
            >
              <X className="h-5 w-5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#790D26]/90 text-[#F4C542] transition-colors hover:bg-[#B5123A] sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>

            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.alt}
                custom={direction}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.9, x: direction > 0 ? 24 : -24 }
                }
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.92, x: direction > 0 ? -24 : 24 }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                style={{ imageOrientation: 'from-image' }}
                className="max-h-[88vh] w-auto max-w-[92vw] rounded-xl border border-[#F4C542]/85 object-contain shadow-2xl"
              />
            </AnimatePresence>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#790D26]/90 text-[#F4C542] transition-colors hover:bg-[#B5123A] sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>

            <div className="font-ui pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-[#F4C542]/60 bg-[#790D26]/85 px-3.5 py-1 text-xs font-semibold tabular-nums text-[#FFF9ED]">
              {current + 1} / {total}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
