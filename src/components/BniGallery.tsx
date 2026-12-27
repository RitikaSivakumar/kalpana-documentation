import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import AnimatedHeading from './AnimatedHeading';
import AmbientGlow from './AmbientGlow';
import { BNI_GALLERY_PHOTOS } from '../data/bniGallery';
import type { Translations } from '../data/translations';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

interface BniGalleryProps {
  language: Language;
  t: Translations['bniGallery'];
  onPlaySound?: (effect: SoundEffect) => void;
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 56 : -56,
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -56 : 56,
    opacity: 0,
    scale: 0.985,
  }),
};

/**
 * Dedicated BNI Gallery section positioned immediately below Helping Bell Trust's
 * Initiative Photographs and kept strictly separate from charitable trust photos.
 */
export default function BniGallery({ language, t, onPlaySound }: BniGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const isTa = language === 'ta';
  const total = BNI_GALLERY_PHOTOS.length;

  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const hasMountedRef = useRef(false);

  const goTo = useCallback(
    (nextIndex: number, dir?: number) => {
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setSlide(([prev]) => {
        const computedDir = dir ?? (nextIndex >= prev ? 1 : -1);
        return [wrapped, computedDir];
      });
      onPlaySound?.('gallery');
    },
    [total, onPlaySound]
  );

  const showPrev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  const showNext = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  // Keep the active thumbnail centered ONLY inside the horizontal strip (never scrolls the page)
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const strip = thumbStripRef.current;
    const thumb = thumbRefs.current[activeIndex];
    if (!strip || !thumb) return;
    const targetLeft = thumb.offsetLeft - strip.clientWidth / 2 + thumb.offsetWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [activeIndex, prefersReducedMotion]);

  // Lightbox keyboard handling
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 30);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onPlaySound?.('click');
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      } else if (e.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxOpen, showPrev, showNext, onPlaySound]);

  const activePhoto = total > 0 ? BNI_GALLERY_PHOTOS[activeIndex] : null;

  return (
    <motion.section
      id="bni-gallery"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.15 }}
      className="section-white relative overflow-hidden border-b border-[#F4C542]/30 py-14 sm:py-16 lg:py-20"
    >
      <AmbientGlow position="top-left" slow />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-ui text-[11px] font-bold uppercase tracking-[0.2em] text-[#790D26]">
            {t.eyebrow}
          </p>
          <AnimatedHeading
            text={t.heading}
            className="font-heading section-heading mt-2.5 text-[#790D26]"
          />
          <GoldenDivider align="center" className="mt-4" />
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-4 text-[15px] leading-[1.75] text-[#282323]/80 sm:text-base"
          >
            {t.subtitle}
          </motion.p>
        </motion.div>

        {/* Empty-State Fallback (no broken images, no stock photos, no wasted blank space) */}
        {total === 0 || !activePhoto ? (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-9 flex max-w-2xl flex-col items-center justify-center rounded-2xl border border-dashed border-[#F4C542]/80 bg-[#FFF9ED]/70 px-6 py-10 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFFFFF] text-[#B5123A] ring-1 ring-[#F4C542]/70">
              <Images className="h-6 w-6 stroke-[1.7]" />
            </div>
            <h3 className="font-heading mt-4 text-xl font-bold text-[#790D26]">
              {t.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#282323]/75">
              {t.emptyText}
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            {/* Main Sliding Showcase Frame */}
            <div
              className="group relative overflow-hidden rounded-3xl border border-[#F4C542]/75 bg-gradient-to-b from-[#3A0613] via-[#2B040E] to-[#3A0613] shadow-[0_18px_46px_rgba(121,13,38,0.16)]"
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
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-[#790D26] via-[#F4C542] to-[#790D26]"
                aria-hidden="true"
              />

              {/* Aspect-preserving stage — works gracefully for both landscape & portrait photos */}
              <div className="relative flex h-[300px] items-center justify-center overflow-hidden px-12 py-4 sm:h-[420px] sm:px-16 md:h-[500px] lg:h-[540px]">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.button
                    key={activePhoto.src}
                    type="button"
                    custom={direction}
                    variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                    initial={prefersReducedMotion ? { opacity: 1 } : 'enter'}
                    animate="center"
                    exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => {
                      onPlaySound?.('gallery');
                      setLightboxOpen(true);
                    }}
                    aria-label={`${t.zoomHint}: ${activePhoto.alt}`}
                    className="flex h-full w-full cursor-zoom-in items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
                  >
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      width={activePhoto.width}
                      height={activePhoto.height}
                      decoding="async"
                      style={{ imageOrientation: 'from-image' }}
                      className="max-h-full max-w-full rounded-xl object-contain shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-[1.012]"
                    />
                  </motion.button>
                </AnimatePresence>

                {/* Prev Arrow */}
                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  onClick={showPrev}
                  aria-label={t.prevLabel}
                  className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#790D26]/85 text-[#FFF9ED] shadow-md backdrop-blur-sm transition-colors hover:bg-[#F4C542] hover:text-[#4B0516] sm:left-4 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" />
                </motion.button>

                {/* Next Arrow */}
                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  onClick={showNext}
                  aria-label={t.nextLabel}
                  className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#790D26]/85 text-[#FFF9ED] shadow-md backdrop-blur-sm transition-colors hover:bg-[#F4C542] hover:text-[#4B0516] sm:right-4 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" />
                </motion.button>

                {/* Slide Counter Pill */}
                <span className="font-ui pointer-events-none absolute bottom-3 right-3 z-20 rounded-full border border-[#F4C542]/70 bg-[#2B040E]/85 px-3 py-1 text-[11px] font-bold tabular-nums tracking-wider text-[#F4C542] backdrop-blur-sm sm:bottom-4 sm:right-4">
                  {activeIndex + 1} / {total}
                </span>
              </div>
            </div>

            {/* Horizontal Thumbnail Preview Strip */}
            <div
              ref={thumbStripRef}
              className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 sm:gap-3"
              aria-label={t.thumbnailsLabel}
            >
              {BNI_GALLERY_PHOTOS.map((photo, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={photo.src}
                    ref={(el) => {
                      thumbRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`${isTa ? 'புகைப்படம்' : 'Photo'} ${idx + 1}: ${photo.alt}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group/thumb relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-[#FFF9ED] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] sm:h-20 sm:w-24 ${
                      isActive
                        ? 'scale-[1.03] border-[#B5123A] shadow-[0_6px_18px_rgba(121,13,38,0.22)] ring-2 ring-[#F4C542]'
                        : 'border-[#F4C542]/45 opacity-75 hover:border-[#F4C542] hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      style={{ imageOrientation: 'from-image' }}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/thumb:scale-105"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            key="bni-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => {
              onPlaySound?.('click');
              setLightboxOpen(false);
            }}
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
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1E1718]/92 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={t.heading}
          >
            <motion.button
              ref={closeBtnRef}
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                onPlaySound?.('click');
                setLightboxOpen(false);
              }}
              aria-label={isTa ? 'புகைப்படத்தை மூட' : 'Close photograph'}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFF9ED] transition-colors hover:bg-[#F4C542] hover:text-[#282323]"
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
              aria-label={t.prevLabel}
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFF9ED] transition-colors hover:bg-[#F4C542] hover:text-[#282323] sm:left-6 sm:h-11 sm:w-11"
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
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
              aria-label={t.nextLabel}
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFF9ED] transition-colors hover:bg-[#F4C542] hover:text-[#282323] sm:right-6 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
