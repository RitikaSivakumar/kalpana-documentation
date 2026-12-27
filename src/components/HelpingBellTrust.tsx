import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type PanInfo,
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

// Subtle 3D page-turn + horizontal slide variants for the digital booklet window
const pageVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '42%' : '-42%',
    opacity: 0,
    scale: 0.96,
    rotateY: direction > 0 ? -16 : 16,
  }),
  center: {
    x: '0%',
    opacity: 1,
    scale: 1,
    rotateY: 0,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-42%' : '42%',
    opacity: 0,
    scale: 0.96,
    rotateY: direction > 0 ? 16 : -16,
  }),
};

interface HelpingBellTrustProps {
  t: Translations['trust'];
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function HelpingBellTrust({ t, onPlaySound }: HelpingBellTrustProps) {
  const prefersReducedMotion = useReducedMotion();
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const isGalleryInView = useInView(galleryRef, { amount: 0.25 });

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = TRUST_GALLERY_PHOTOS.length;
  const prevIndex = (current - 1 + total) % total;
  const nextIndex = (current + 1) % total;

  const goTo = useCallback(
    (index: number, dir?: number, userTriggered = true) => {
      const normalized = (index + total) % total;
      const resolvedDir =
        dir !== undefined ? dir : normalized > current || (current === total - 1 && normalized === 0) ? 1 : -1;
      setDirection(resolvedDir);
      setCurrent(normalized);
      if (userTriggered) {
        setIsPaused(true);
        onPlaySound?.('gallery');
      }
    },
    [current, total, onPlaySound]
  );

  const goPrev = useCallback(
    (userTriggered = true) => goTo(current - 1, -1, userTriggered),
    [current, goTo]
  );

  const goNext = useCallback(
    (userTriggered = true) => goTo(current + 1, 1, userTriggered),
    [current, goTo]
  );

  // Gentle automatic slideshow — pauses on hover, user interaction, lightbox, or reduced motion
  useEffect(() => {
    if (prefersReducedMotion || isPaused || isHovered || lightboxOpen || !isGalleryInView) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % total);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isHovered, lightboxOpen, isGalleryInView, total]);

  // Keyboard navigation when lightbox is open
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

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x <= -48 || info.velocity.x < -380) {
      goNext(true);
    } else if (info.offset.x >= 48 || info.velocity.x > 380) {
      goPrev(true);
    }
  };

  const activePhoto = TRUST_GALLERY_PHOTOS[current];
  const prevPhoto = TRUST_GALLERY_PHOTOS[prevIndex];
  const nextPhoto = TRUST_GALLERY_PHOTOS[nextIndex];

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

        {/* Interactive Digital Photo Booklet Gallery — Directly Below Helping Bell Trust */}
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

          {/* Booklet Stage: Side Peek Pages (Desktop) + Center Animated Sliding Photo Window */}
          <div className="relative mt-7 flex items-center justify-center gap-4 lg:gap-6">
            {/* Subtle Left Peek Page (Desktop only) */}
            <motion.button
              type="button"
              onClick={() => goPrev(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, opacity: 0.78 }}
              aria-label="Previous booklet page"
              className="hidden h-[290px] w-[180px] shrink-0 overflow-hidden rounded-xl bg-[#FFF9ED] opacity-45 shadow-soft transition-all duration-300 lg:block xl:h-[320px] xl:w-[205px]"
            >
              <img
                src={prevPhoto.src}
                alt={prevPhoto.alt}
                width={prevPhoto.width}
                height={prevPhoto.height}
                draggable={false}
                style={{ imageOrientation: 'from-image' }}
                className="h-full w-full object-cover object-top"
              />
            </motion.button>

            {/* Main Horizontal Digital Booklet Window */}
            <div
              className="relative w-full max-w-[660px] flex-1"
              style={{ perspective: '1400px' }}
            >
              {/* Soft Left/Right Navigation Arrows */}
              <motion.button
                type="button"
                onClick={() => goPrev(true)}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                aria-label="Previous photograph"
                className="absolute left-2.5 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#790D26]/90 text-[#F4C542] shadow-elevated backdrop-blur-sm transition-colors hover:bg-[#B5123A] sm:left-3.5 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => goNext(true)}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                aria-label="Next photograph"
                className="absolute right-2.5 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#790D26]/90 text-[#F4C542] shadow-elevated backdrop-blur-sm transition-colors hover:bg-[#B5123A] sm:right-3.5 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>

              {/* Main Rounded Booklet Photo Window — Swipeable + Subtle 3D Page-Turn */}
              <div className="relative h-[390px] w-full overflow-hidden rounded-2xl bg-[#FFF9ED] shadow-[0_22px_52px_rgba(121,13,38,0.16)] sm:h-[440px] md:h-[480px]">
                {/* Ambient warm blurred backdrop so upright portrait sits uncropped inside a wide horizontal booklet */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={`bg-${activePhoto.src}`}
                    src={activePhoto.src}
                    alt=""
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.24 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
                  />
                </AnimatePresence>

                {/* Subtle central booklet spine shadow */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#790D26]/10 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#790D26]/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Golden light reflection gliding subtly across the album */}
                {!prefersReducedMotion && (
                  <div
                    className="portrait-light-sweep pointer-events-none absolute -inset-y-10 left-0 z-20 w-[30%]"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(255,248,214,0.34) 48%, rgba(244,197,66,0.14) 56%, transparent 100%)',
                    }}
                    aria-hidden="true"
                  />
                )}

                {/* Animated Sliding + 3D Page-Turn Main Photograph (100% Uncropped Original Ratio) */}
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div
                    key={activePhoto.src}
                    custom={direction}
                    variants={prefersReducedMotion ? undefined : pageVariants}
                    initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
                    animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                    exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                    transition={{
                      duration: 0.56,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    drag={prefersReducedMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handleDragEnd}
                    onClick={() => {
                      setIsPaused(true);
                      onPlaySound?.('gallery');
                      setLightboxOpen(true);
                    }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative z-10 flex h-full w-full cursor-pointer items-center justify-center p-2.5 sm:p-4"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsPaused(true);
                        onPlaySound?.('gallery');
                        setLightboxOpen(true);
                      }
                    }}
                    aria-label={`View larger: ${activePhoto.alt}`}
                  >
                    <motion.img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      width={activePhoto.width}
                      height={activePhoto.height}
                      draggable={false}
                      initial={prefersReducedMotion ? undefined : { scale: 1.03 }}
                      animate={prefersReducedMotion ? undefined : { scale: 1 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      style={{ imageOrientation: 'from-image' }}
                      className="h-full max-h-full w-auto max-w-full select-none rounded-xl object-contain shadow-[0_10px_28px_rgba(40,35,35,0.18)]"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Expand-to-Fullscreen button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    onPlaySound?.('gallery');
                    setLightboxOpen(true);
                  }}
                  aria-label="Open photograph in larger view"
                  className="absolute bottom-3 right-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#790D26]/85 text-[#F4C542] shadow-md backdrop-blur-sm transition-transform hover:scale-105 hover:bg-[#B5123A]"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Subtle Right Peek Page (Desktop only) */}
            <motion.button
              type="button"
              onClick={() => goNext(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, opacity: 0.78 }}
              aria-label="Next booklet page"
              className="hidden h-[290px] w-[180px] shrink-0 overflow-hidden rounded-xl bg-[#FFF9ED] opacity-45 shadow-soft transition-all duration-300 lg:block xl:h-[320px] xl:w-[205px]"
            >
              <img
                src={nextPhoto.src}
                alt={nextPhoto.alt}
                width={nextPhoto.width}
                height={nextPhoto.height}
                draggable={false}
                style={{ imageOrientation: 'from-image' }}
                className="h-full w-full object-cover object-top"
              />
            </motion.button>
          </div>

          {/* Animated Page Indicators, Counter & Subtle Pause/Play Slideshow Control */}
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
