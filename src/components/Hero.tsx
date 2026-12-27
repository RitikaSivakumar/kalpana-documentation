import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, PhoneCall, Award, ShieldCheck, UserCheck } from 'lucide-react';
import FloatingParticles from './FloatingParticles';
import GoldenDivider from './GoldenDivider';
import MagneticButton from './MagneticButton';
import SectionBeam from './SectionBeam';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

interface HeroProps {
  language: Language;
  t: Translations['hero'];
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function Hero({ language, t, onPlaySound }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const curveY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);

  const headingWords = t.heading.split(' ');

  // Track cumulative char index for crisp letter-by-letter stagger in English
  let runningCharIdx = 0;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden border-b border-[#F4C542]/40 bg-[#FFFFFF]"
    >
      {/* Subtle warm ambient panel on the right */}
      <div
        className="warm-ambient-bg pointer-events-none absolute inset-y-0 right-0 hidden w-[40%] lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[40%] top-0 hidden h-full w-px bg-[#F4C542]/55 lg:block"
        aria-hidden="true"
      />

      {/* Moving golden light beam */}
      <SectionBeam delay="0.5s" />

      {/* Lightweight golden particle background */}
      <FloatingParticles />

      {/* Animated decorative golden SVG curves with scroll parallax */}
      <motion.svg
        style={prefersReducedMotion ? undefined : { y: curveY }}
        viewBox="0 0 1440 240"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 w-full opacity-45"
        aria-hidden="true"
      >
        <motion.path
          d="M0 190 C 320 90, 620 250, 980 140 C 1180 80, 1330 120, 1440 90"
          stroke="#F4C542"
          strokeWidth="2"
          pathLength={100}
          strokeDasharray="100"
          initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0 218 C 380 130, 740 240, 1140 165 C 1280 138, 1380 150, 1440 135"
          stroke="#B5123A"
          strokeWidth="1.2"
          strokeOpacity="0.22"
          pathLength={100}
          strokeDasharray="100"
          initial={prefersReducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2.1, ease: 'easeInOut', delay: 0.25 }}
        />
      </motion.svg>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-28">
        {/* Left Column — Letter-by-letter Heading, Upward Paragraph & Magnetic CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="font-ui inline-flex items-center gap-2 rounded-full border border-[#F4C542] bg-[#FFF9ED] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#790D26] shadow-soft"
          >
            <ShieldCheck className="icon-sway h-3.5 w-3.5 shrink-0 text-[#B5123A]" />
            <span>{t.eyebrow}</span>
          </motion.div>

          {/* Letter-by-letter reveal in English; word-safe reveal in Tamil so conjuncts never split */}
          <h1 key={t.heading} className="font-heading hero-heading mt-7 text-[#B5123A]">
            {language === 'en'
              ? headingWords.map((word, wIdx) => {
                  const chars = Array.from(word);
                  const wordStart = runningCharIdx;
                  runningCharIdx += chars.length + 1;
                  return (
                    <span
                      key={`${word}-${wIdx}`}
                      className="mr-[0.26em] inline-block whitespace-nowrap py-[0.04em] align-baseline last:mr-0"
                    >
                      {chars.map((char, cIdx) => (
                        <motion.span
                          key={`${wIdx}-${cIdx}`}
                          className="inline-block"
                          initial={
                            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.36,
                            delay: Math.min(0.08 + (wordStart + cIdx) * 0.018, 0.95),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                  );
                })
              : headingWords.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="mr-[0.26em] inline-block py-[0.04em] align-baseline last:mr-0"
                  >
                    <motion.span
                      className="inline-block"
                      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.48,
                        delay: 0.08 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
          </h1>

          <GoldenDivider align="left" immediate delay={0.38} className="mt-7" />

          <motion.p
            key={`desc-${t.description}`}
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-[1.75] text-[#282323]/85 sm:text-[17px]"
          >
            {t.description}
          </motion.p>

          {/* Magnetic CTA Buttons with subtle golden glow */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#services"
              onClick={() => onPlaySound?.('click')}
              className="font-ui group inline-flex items-center gap-2 rounded-lg bg-[#B5123A] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FFFFFF] shadow-soft transition-colors hover:bg-[#790D26]"
            >
              <span>{t.exploreBtn}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              onClick={() => onPlaySound?.('click')}
              className="font-ui inline-flex items-center gap-2 rounded-lg border-2 border-[#B5123A] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold tracking-wide text-[#B5123A] shadow-sm transition-colors hover:bg-[#FFF9ED]"
            >
              <PhoneCall className="icon-sway h-4 w-4" />
              <span>{t.contactBtn}</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column — Single Vertical 4:5 Portrait with Float + Slow Natural Scroll Parallax */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: portraitParallaxY }}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          className="flex flex-col items-center lg:col-span-5 lg:items-end"
        >
          <div className="portrait-float relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
            {/* Offset golden architectural accent frame */}
            <div
              className="pointer-events-none absolute -right-3 -top-3 bottom-3 left-3 rounded-xl border-2 border-[#F4C542]/80 shadow-[0_0_24px_rgba(244,197,66,0.22)]"
              aria-hidden="true"
            />

            <div className="glass-sheen relative select-none overflow-hidden rounded-xl border-2 border-[#F4C542] bg-[#FFFFFF] p-2 shadow-elevated">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#FFF9ED]">
                {!imgError ? (
                  <motion.img
                    style={prefersReducedMotion ? undefined : { scale: portraitScale }}
                    src={BUSINESS_CONTACT.images.profile}
                    alt={t.portraitAlt}
                    className="pointer-events-none h-full w-full object-cover object-[center_26%]"
                    draggable={false}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <UserCheck className="h-12 w-12 text-[#B5123A]/60" />
                    <p className="font-heading mt-3 text-base font-semibold text-[#790D26]">
                      {t.founderName}
                    </p>
                  </div>
                )}

                <div className="font-ui absolute left-3 top-3 rounded-md border border-[#F4C542] bg-[#B5123A]/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FFFFFF] shadow-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="icon-float h-3.5 w-3.5 text-[#F4C542]" />
                    {t.servingBadge}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-[#F4C542]/45 bg-[#FFF9ED] px-4 py-3">
                <div className="min-w-0">
                  <p className="font-heading truncate text-base font-bold text-[#B5123A]">
                    {t.founderName}
                  </p>
                  <p className="font-ui truncate text-[11px] font-semibold tracking-wide text-[#790D26]">
                    {t.roleBadge}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Ground shadow synced to floating portrait */}
          <div
            className="portrait-shadow mt-5 h-4 w-56 rounded-full bg-[#790D26]/25 blur-md sm:w-64 lg:mr-14"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
