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
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import AnimatedHeading from './AnimatedHeading';
import AmbientGlow from './AmbientGlow';
import type { Translations } from '../data/translations';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

export interface TrustGalleryPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  objectPosition?: string;
}

/**
 * All 8 original photographs uploaded for Helping Bell Trust — preserved unmodified
 * with original quality, colours, and upright aspect ratios.
 * Arranged in a clean asymmetric editorial spread (1 large feature + 4 compact + 3 exact-ratio trio).
 */
const TRUST_GALLERY_PHOTOS: TrustGalleryPhoto[] = [
  {
    src: '/images/trust/trust-01.jpg',
    width: 960,
    height: 1280,
    alt: 'Helping Bell Trust food distribution serving community members outdoors',
    objectPosition: '50% 35%',
  },
  {
    src: '/images/trust/trust-02.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust volunteer handing freshly prepared meal to a senior woman',
    objectPosition: '50% 42%',
  },
  {
    src: '/images/trust/trust-03.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust volunteer offering meal service during community outreach in Pollachi',
    objectPosition: '50% 35%',
  },
  {
    src: '/images/trust/trust-04.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust community volunteers serving meals to elders and residents',
    objectPosition: '50% 45%',
  },
  {
    src: '/images/trust/trust-05.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust meal distribution drive assisting women and families',
    objectPosition: '50% 42%',
  },
  {
    src: '/images/trust/trust-06.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust volunteer serving food to senior citizens under tree shade',
    objectPosition: '50% 50%',
  },
  {
    src: '/images/trust/trust-07.jpg',
    width: 720,
    height: 1280,
    alt: 'Helping Bell Trust team preparing and serving food plates at Pollachi outreach point',
    objectPosition: '50% 45%',
  },
  {
    src: '/images/trust/trust-08.jpg',
    width: 960,
    height: 1280,
    alt: 'Helping Bell Trust volunteer handing meals to beneficiaries in line',
    objectPosition: '50% 40%',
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

interface HelpingBellTrustProps {
  language: Language;
  t: Translations['trust'];
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function HelpingBellTrust({
  language,
  t,
  onPlaySound,
}: HelpingBellTrustProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isTa = language === 'ta';

  // Gentle background-only parallax depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  const total = TRUST_GALLERY_PHOTOS.length;

  const openPhoto = useCallback(
    (idx: number, trigger?: HTMLButtonElement | null) => {
      if (trigger) triggerBtnRef.current = trigger;
      onPlaySound?.('gallery');
      setActiveIndex(idx);
    },
    [onPlaySound]
  );

  const closePhoto = useCallback(() => {
    onPlaySound?.('click');
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      triggerBtnRef.current?.focus();
    });
  }, [onPlaySound]);

  const showPrev = useCallback(() => {
    onPlaySound?.('gallery');
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total, onPlaySound]);

  const showNext = useCallback(() => {
    onPlaySound?.('gallery');
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total, onPlaySound]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePhoto();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, closePhoto, showPrev, showNext]);

  const activePhoto = activeIndex === null ? null : TRUST_GALLERY_PHOTOS[activeIndex];
  const featurePhoto = TRUST_GALLERY_PHOTOS[0];
  const upperGridPhotos = TRUST_GALLERY_PHOTOS.slice(1, 5);
  const lowerTrioPhotos = TRUST_GALLERY_PHOTOS.slice(5, 8);

  return (
    <motion.section
      ref={sectionRef}
      id="helping-bell-trust"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.15 }}
      className="section-white relative overflow-hidden border-b border-[#F4C542]/30 py-14 sm:py-16 lg:py-20"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF8 50%, #FFFFFF 100%)',
      }}
    >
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
                  <div className="mt-0.5 shrink-0 text-[#B5123A] transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
                    <Icon className={`${iconMotion} h-7 w-7 stroke-[1.6]`} />
                  </div>
                  <h3 className="font-heading text-xl font-bold leading-snug text-[#790D26] transition-colors duration-300 group-hover:text-[#B5123A] sm:text-[1.45rem]">
                    {initiative.title}
                  </h3>
                </div>

                <div className="md:col-span-7 md:pt-1">
                  <p className="text-[15px] leading-[1.85] text-[#282323]/90 sm:text-base">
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

        {/* Additional Services — name-only entries with icons, no links or buttons */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <div className="flex flex-col items-center text-center">
            <h3 className="font-heading text-xl font-bold text-[#790D26] sm:text-[1.4rem]">
              {t.additionalServicesHeading}
            </h3>
            <div className="mt-2 h-[2px] w-12 rounded-full bg-[#F4C542]" aria-hidden="true" />
          </div>

          <div className="mx-auto mt-5 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {t.additionalServices.map((service) => {
              const ServiceIcon =
                service.id === 'seer-sevaigal' ? Sparkles : HeartHandshake;
              return (
                <div
                  key={service.id}
                  className="flex items-center gap-3.5 rounded-xl border border-[#F4C542]/65 bg-[#FFF9ED]/85 px-5 py-4 shadow-[0_4px_16px_rgba(121,13,38,0.05)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFFFFF] text-[#B5123A] ring-1 ring-[#F4C542]/70">
                    <ServiceIcon className="h-5 w-5 stroke-[1.75]" />
                  </div>
                  <p
                    className={`text-[15.5px] font-semibold leading-snug text-[#790D26] sm:text-base ${
                      isTa ? 'font-ta' : 'font-ui'
                    }`}
                  >
                    {service.name}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Pure Editorial Asymmetric Photography Gallery — ZERO widgets, thumbnails, counters or page controls */}
        <div id="helping-bell-gallery" className="mt-12">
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

          {/* Band 1: Asymmetric Editorial Spread — 1 Large Feature (left half) + 2×2 Smaller Frames (right half) */}
          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-2 lg:gap-5">
            {/* Large Primary Feature Photograph (exact 3:4 upright, zero crop) */}
            <motion.button
              type="button"
              onClick={(e) => openPhoto(0, e.currentTarget)}
              onMouseEnter={() => onPlaySound?.('hover')}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`Open photograph: ${featurePhoto.alt}`}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#FFF9ED] shadow-[0_8px_28px_rgba(40,35,35,0.09)] transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(121,13,38,0.14),0_0_0_1px_rgba(244,197,66,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] lg:aspect-auto lg:h-full"
            >
              <img
                src={featurePhoto.src}
                alt={featurePhoto.alt}
                width={featurePhoto.width}
                height={featurePhoto.height}
                loading="lazy"
                decoding="async"
                style={{
                  imageOrientation: 'from-image',
                  objectPosition: featurePhoto.objectPosition ?? '50% 40%',
                }}
                className="h-full w-full cursor-zoom-in object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </motion.button>

            {/* Right 2×2 Compact Editorial Sub-Grid */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:gap-5">
              {upperGridPhotos.map((photo, localIdx) => {
                const realIdx = localIdx + 1;
                return (
                  <motion.button
                    key={photo.src}
                    type="button"
                    onClick={(e) => openPhoto(realIdx, e.currentTarget)}
                    onMouseEnter={() => onPlaySound?.('hover')}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + localIdx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    aria-label={`Open photograph: ${photo.alt}`}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#FFF9ED] shadow-[0_6px_22px_rgba(40,35,35,0.08)] transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(121,13,38,0.14),0_0_0_1px_rgba(244,197,66,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      style={{
                        imageOrientation: 'from-image',
                        objectPosition: photo.objectPosition ?? '50% 42%',
                      }}
                      className="h-full w-full cursor-zoom-in object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Band 2: Asymmetric Editorial Trio — Exact Natural Aspect Ratios (9:9:12 => zero crop on desktop) */}
          <div className="mt-3.5 grid grid-cols-2 gap-3.5 sm:mt-4 sm:gap-4 lg:mt-5 lg:grid-cols-[9fr_9fr_12fr] lg:gap-5">
            {lowerTrioPhotos.map((photo, localIdx) => {
              const realIdx = localIdx + 5;
              const isClosingFeature = localIdx === 2;
              return (
                <motion.button
                  key={photo.src}
                  type="button"
                  onClick={(e) => openPhoto(realIdx, e.currentTarget)}
                  onMouseEnter={() => onPlaySound?.('hover')}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.06 + localIdx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  aria-label={`Open photograph: ${photo.alt}`}
                  className={`group relative block w-full overflow-hidden rounded-xl bg-[#FFF9ED] shadow-[0_6px_24px_rgba(40,35,35,0.08)] transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(121,13,38,0.14),0_0_0_1px_rgba(244,197,66,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] ${
                    isClosingFeature ? 'col-span-2 aspect-[3/4] lg:col-span-1' : 'aspect-[9/16]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    style={{
                      imageOrientation: 'from-image',
                      objectPosition: photo.objectPosition ?? '50% 45%',
                    }}
                    className="h-full w-full cursor-zoom-in object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </motion.button>
              );
            })}
          </div>
        </div>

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

      {/* Minimal Full-Screen Lightbox (controls appear cleanly only inside the open lightbox) */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            key="trust-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closePhoto}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
              const delta = endX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (delta <= -45) showNext();
              else if (delta >= 45) showPrev();
            }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1E1718]/90 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={
              isTa
                ? 'ஹெல்பிங் பெல் அறக்கட்டளை புகைப்படம்'
                : 'Helping Bell Trust photograph'
            }
          >
            <motion.button
              ref={closeBtnRef}
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={closePhoto}
              aria-label={isTa ? 'புகைப்படத்தை மூட' : 'Close photograph'}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFF9ED] transition-colors hover:bg-[#F4C542] hover:text-[#282323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
            >
              <X className="h-5 w-5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08, x: -2 }}
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label={isTa ? 'முந்தைய புகைப்படம்' : 'Previous photograph'}
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFF9ED] transition-colors hover:bg-[#F4C542] hover:text-[#282323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] sm:left-6 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.alt}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                style={{ imageOrientation: 'from-image' }}
                className="max-h-[88vh] w-auto max-w-[92vw] rounded-lg object-contain shadow-2xl"
              />
            </AnimatePresence>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08, x: 2 }}
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label={isTa ? 'அடுத்த புகைப்படம்' : 'Next photograph'}
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFF9ED] transition-colors hover:bg-[#F4C542] hover:text-[#282323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] sm:right-6 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
