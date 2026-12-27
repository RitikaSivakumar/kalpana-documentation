import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from 'lucide-react';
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

/**
 * Adaptive BNI Gallery:
 * - Clean soft ivory/white background (no solid maroon panel behind photos).
 * - Automatically sizes tightly around each photograph's natural portrait,
 *   landscape, or square aspect ratio using object-fit: contain.
 * - Renders the active photograph directly from BNI_GALLERY_PHOTOS[safeIndex]
 *   with enter-only animation (no blocking exit queue / stale image reuse).
 * - Dynamically supports any number of photographs added to src/data/bniGallery.ts.
 */
export default function BniGallery({ language, t, onPlaySound }: BniGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const isTa = language === 'ta';
  const total = BNI_GALLERY_PHOTOS.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const hasMountedRef = useRef(false);

  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const activePhoto = total > 0 ? BNI_GALLERY_PHOTOS[safeIndex] : null;

  const selectIndex = useCallback(
    (index: number) => {
      if (total === 0) return;
      const wrapped = ((index % total) + total) % total;
      setDirection((prevDir) => {
        if (wrapped === safeIndex) return prevDir;
        return wrapped > safeIndex ? 1 : -1;
      });
      setActiveIndex(wrapped);
      onPlaySound?.('gallery');
    },
    [total, safeIndex, onPlaySound]
  );

  const showPrev = useCallback(() => {
    if (total === 0) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
    onPlaySound?.('gallery');
  }, [total, onPlaySound]);

  const showNext = useCallback(() => {
    if (total === 0) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
    onPlaySound?.('gallery');
  }, [total, onPlaySound]);

  // Preload adjacent photographs so switching via arrows or thumbnails is instant
  useEffect(() => {
    if (total <= 1 || typeof window === 'undefined') return;
    const indicesToPreload = [
      (safeIndex + 1) % total,
      (safeIndex + 2) % total,
      (safeIndex - 1 + total) % total,
    ];
    indicesToPreload.forEach((idx) => {
      const photo = BNI_GALLERY_PHOTOS[idx];
      if (!photo) return;
      const img = new window.Image();
      img.src = photo.src;
    });
  }, [safeIndex, total]);

  // Scroll only inside the horizontal thumbnail strip (never moves the main page)
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const strip = thumbStripRef.current;
    const thumb = thumbRefs.current[safeIndex];
    if (!strip || !thumb) return;
    const targetLeft = thumb.offsetLeft - strip.clientWidth / 2 + thumb.offsetWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [safeIndex, prefersReducedMotion]);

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

  return (
    <motion.section
      id="bni-gallery"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.12 }}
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

        {/* Empty-State Fallback */}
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
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9"
          >
            {/* Clean Aspect-Adaptive Stage — NO solid maroon background panel */}
            <div
              className="flex items-center justify-center gap-3 sm:gap-5 lg:gap-6"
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
              {/* Desktop/Tablet Left Arrow */}
              {total > 1 && (
                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  onClick={showPrev}
                  aria-label={t.prevLabel}
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#FFF9ED] text-[#790D26] shadow-sm transition-colors hover:border-[#B5123A] hover:bg-[#790D26] hover:text-[#FFFFFF] sm:flex lg:h-12 lg:w-12"
                >
                  <ChevronLeft className="h-5 w-5" />
                </motion.button>
              )}

              {/* Natural-Ratio Photograph Frame — enter-only keyed render ensures immediate swap */}
              <div className="flex min-w-0 flex-1 items-center justify-center">
                <motion.button
                  key={activePhoto.src}
                  type="button"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0.2, x: direction * 22 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    onPlaySound?.('gallery');
                    setLightboxOpen(true);
                  }}
                  aria-label={`${t.zoomHint}: ${activePhoto.alt}`}
                  className="group relative inline-flex max-w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl border border-[#F4C542]/80 bg-[#FFFDF8] shadow-[0_14px_38px_rgba(40,35,35,0.1)] transition-shadow duration-300 hover:shadow-[0_18px_46px_rgba(121,13,38,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] focus-visible:ring-offset-2"
                >
                  <img
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    width={activePhoto.width}
                    height={activePhoto.height}
                    loading="eager"
                    decoding="sync"
                    style={{ imageOrientation: 'from-image' }}
                    className="block h-auto max-h-[64vh] w-auto max-w-full object-contain sm:max-h-[70vh]"
                  />
                </motion.button>
              </div>

              {/* Desktop/Tablet Right Arrow */}
              {total > 1 && (
                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  onClick={showNext}
                  aria-label={t.nextLabel}
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#FFF9ED] text-[#790D26] shadow-sm transition-colors hover:border-[#B5123A] hover:bg-[#790D26] hover:text-[#FFFFFF] sm:flex lg:h-12 lg:w-12"
                >
                  <ChevronRight className="h-5 w-5" />
                </motion.button>
              )}
            </div>

            {/* Clean Controls & Image Counter Row */}
            <div className="mt-4 flex items-center justify-center gap-3">
              {total > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={t.prevLabel}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#FFF9ED] text-[#790D26] transition-colors hover:bg-[#790D26] hover:text-[#FFFFFF] sm:hidden"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}

              <span
                aria-live="polite"
                className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#F4C542]/70 bg-[#FFF9ED] px-3.5 py-1 text-xs font-bold tabular-nums tracking-wider text-[#790D26]"
              >
                {safeIndex + 1} / {total}
              </span>

              <button
                type="button"
                onClick={() => {
                  onPlaySound?.('gallery');
                  setLightboxOpen(true);
                }}
                aria-label={t.zoomHint}
                title={t.zoomHint}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F4C542]/65 bg-[#FFFFFF] text-[#790D26] transition-colors hover:border-[#B5123A] hover:bg-[#FFF9ED] hover:text-[#B5123A]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>

              {total > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label={t.nextLabel}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4C542]/80 bg-[#FFF9ED] text-[#790D26] transition-colors hover:bg-[#790D26] hover:text-[#FFFFFF] sm:hidden"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Horizontal Thumbnail Preview Strip */}
            {total > 1 && (
              <div
                ref={thumbStripRef}
                className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 sm:gap-3"
                aria-label={t.thumbnailsLabel}
              >
                {BNI_GALLERY_PHOTOS.map((photo, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={photo.src}
                      ref={(el) => {
                        thumbRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => selectIndex(idx)}
                      aria-label={`${isTa ? 'புகைப்படம்' : 'Photo'} ${idx + 1}: ${photo.alt}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group/thumb relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-[#FFF9ED] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] sm:h-[72px] sm:w-24 ${
                        isActive
                          ? 'scale-[1.03] border-[#B5123A] shadow-[0_6px_16px_rgba(121,13,38,0.18)] ring-2 ring-[#F4C542]'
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
            )}
          </motion.div>
        )}
      </div>

      {/* Full-Screen Lightbox — enter-only keyed image swap */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            key="bni-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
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
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1E1718]/90 p-4 backdrop-blur-sm sm:p-8"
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

            {total > 1 && (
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
            )}

            <motion.img
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.alt}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0.25, scale: 0.97 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              loading="eager"
              decoding="sync"
              style={{ imageOrientation: 'from-image' }}
              className="max-h-[88vh] w-auto max-w-[92vw] rounded-lg object-contain shadow-2xl"
            />

            {total > 1 && (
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
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
