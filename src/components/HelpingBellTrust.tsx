import { motion, useReducedMotion } from 'framer-motion';
import {
  Camera,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Stethoscope,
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
  alt: string;
  caption?: string;
}

/**
 * Add genuine Helping Bell Trust photographs placed in `public/images/trust/`.
 * Intentionally left empty until the owner provides authentic photographs —
 * no stock photos or AI-generated people are used.
 */
const TRUST_GALLERY_PHOTOS: TrustGalleryPhoto[] = [];

interface HelpingBellTrustProps {
  t: Translations['trust'];
  onPlaySound?: (effect: SoundEffect) => void;
}

const INITIATIVE_ICONS = {
  elderly: HeartHandshake,
  medical: Stethoscope,
  education: GraduationCap,
  community: HandHeart,
};

// Meaningful bespoke motion matching each charitable mission
const INITIATIVE_ICON_CLASS = {
  elderly: 'icon-heartbeat',
  medical: 'icon-lifeline',
  education: 'icon-uplift',
  community: 'icon-sway',
};

/**
 * Full-width editorial section for Helping Bell Trust — Social Welfare & Community Development.
 * Intentionally uses open typography and delicate golden hairlines (no cards or boxed containers)
 * to remain visually distinct from Kalpana Documentation's commercial services.
 */
export default function HelpingBellTrust({ t, onPlaySound }: HelpingBellTrustProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="helping-bell-trust"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.2 }}
      className="relative overflow-hidden border-y border-[#F4C542]/55 bg-[#FFFFFF] py-12 sm:py-14 lg:py-16"
      style={{
        background:
          'linear-gradient(180deg, #FFFFFF 0%, #FFFDF7 48%, #FFFFFF 100%)',
      }}
    >
      {/* Subtle warm golden ambient beam & delicate floating particles */}
      <SectionBeam subtle delay="1.2s" />
      <FloatingParticles />
      <AmbientGlow position="center" slow />

      {/* Top dignified thin burgundy-gold accent rule */}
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
          <p className="mt-6 text-base leading-[1.85] text-[#282323]/85 sm:text-[17px]">
            {t.intro}
          </p>
        </motion.div>

        {/* Full-Width Open Editorial Initiatives List — NO cards, NO boxes, NO bordered containers */}
        <div className="mt-9 border-t border-[#F4C542]/55">
          {t.initiatives.map((initiative, idx) => {
            const Icon = INITIATIVE_ICONS[initiative.id];
            const iconMotion = INITIATIVE_ICON_CLASS[initiative.id];
            return (
              <motion.div
                key={initiative.id}
                initial={
                  prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                }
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
                {/* Minimal Icon with meaningful motion + Initiative Heading (No card/box) */}
                <div className="flex items-start gap-4 md:col-span-5">
                  <div className="mt-0.5 shrink-0 text-[#B5123A] transition-transform duration-300 group-hover:scale-110">
                    <Icon className={`${iconMotion} h-7 w-7 stroke-[1.6]`} />
                  </div>
                  <h3 className="font-heading text-xl font-bold leading-snug text-[#790D26] transition-colors duration-300 group-hover:text-[#B5123A] sm:text-[1.45rem]">
                    {initiative.title}
                  </h3>
                </div>

                {/* Editorial Description */}
                <div className="md:col-span-7 md:pt-1">
                  <p className="text-[15px] leading-[1.85] text-[#282323]/88 sm:text-base">
                    {initiative.desc}
                  </p>
                </div>

                {/* Animated drawing golden hairline divider */}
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

        {/* Dedicated Responsive Image Gallery Area — Directly Under Helping Bell Trust */}
        <motion.div
          id="helping-bell-gallery"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <div className="flex flex-col items-center text-center">
            <h3 className="font-heading text-2xl font-bold text-[#790D26] sm:text-[1.65rem]">
              {t.galleryHeading}
            </h3>
            <div className="mt-3 h-[2px] w-16 rounded-full bg-[#F4C542]" aria-hidden="true" />
          </div>

          {TRUST_GALLERY_PHOTOS.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TRUST_GALLERY_PHOTOS.map((photo, idx) => (
                <motion.figure
                  key={photo.src}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.52,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => onPlaySound?.('gallery')}
                  className="group overflow-hidden"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FFF9ED]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  {photo.caption && (
                    <figcaption className="font-ui mt-3 border-b border-[#F4C542]/45 pb-2 text-xs font-medium text-[#790D26]">
                      {photo.caption}
                    </figcaption>
                  )}
                </motion.figure>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 max-w-2xl text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#F4C542]/20 text-[#790D26]">
                <Camera className="h-5 w-5 stroke-[1.6]" />
              </div>
              <p className="font-ui mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#790D26]">
                {t.galleryPlaceholderTitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#282323]/75 sm:text-[15px]">
                {t.galleryPlaceholderText}
              </p>
            </div>
          )}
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
    </motion.section>
  );
}
