import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, PhoneCall, Award, ShieldCheck, UserCheck } from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import MagneticButton from './MagneticButton';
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

  const headingWords = t.heading.split(' ');
  let runningCharIdx = 0;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FFFFFF]"
      style={{
        background:
          'radial-gradient(ellipse 62% 85% at 78% 50%, #FFF9ED 0%, #FFFBF4 48%, #FFFFFF 100%)',
      }}
    >
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Column — Letter-by-letter Heading, Upward Paragraph & Magnetic CTAs */}
        <div className="lg:col-span-6">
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
          <h1 key={t.heading} className="font-heading hero-heading mt-6 text-[#B5123A]">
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

          <GoldenDivider align="left" immediate delay={0.38} className="mt-6" />

          <motion.p
            key={`desc-${t.description}`}
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-[1.75] text-[#282323]/85 sm:text-[17px]"
          >
            {t.description}
          </motion.p>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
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

        {/* Right Column — Large, Unobstructed Upright Vertical Portrait (SINGLE instance site-wide) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
          className="flex flex-col items-center lg:col-span-6 lg:items-end"
        >
          <div className="portrait-float w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[520px] xl:max-w-[560px]">
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.012 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative select-none overflow-hidden rounded-2xl border-[3px] border-[#F4C542] bg-[#FFFFFF] p-2.5 shadow-[0_24px_60px_rgba(121,13,38,0.16),0_4px_20px_rgba(244,197,66,0.22)] transition-shadow duration-300 hover:shadow-[0_28px_72px_rgba(121,13,38,0.22),0_0_28px_rgba(244,197,66,0.38)] sm:p-3"
            >
              {/* Exact natural upright 3:4 portrait (1500x2000) — zero cropping, rotation, or overlay */}
              <div className="w-full overflow-hidden rounded-xl bg-[#FFF9ED]">
                {!imgError ? (
                  <img
                    src={BUSINESS_CONTACT.images.profile}
                    alt={t.portraitAlt}
                    width={1500}
                    height={2000}
                    decoding="async"
                    style={{ imageOrientation: 'from-image' }}
                    className="pointer-events-none block h-auto w-full object-contain"
                    draggable={false}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full flex-col items-center justify-center px-6 text-center">
                    <UserCheck className="h-14 w-14 text-[#B5123A]/60" />
                    <p className="font-heading mt-3 text-lg font-semibold text-[#790D26]">
                      {t.founderName}
                    </p>
                  </div>
                )}
              </div>

              {/* Clean Name, Designation & Established Badge Footer (below image — zero overlap) */}
              <div className="mt-3 flex flex-col items-center justify-between gap-2 rounded-xl border border-[#F4C542]/55 bg-[#FFF9ED] px-5 py-3.5 text-center sm:flex-row sm:px-6 sm:text-left">
                <div className="min-w-0">
                  <p className="font-heading text-xl font-bold text-[#B5123A] sm:text-2xl">
                    {t.founderName}
                  </p>
                  <p className="font-ui mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#790D26] sm:text-[13px]">
                    {t.roleBadge}
                  </p>
                </div>

                <span className="font-ui inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#F4C542] bg-[#B5123A] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FFFFFF]">
                  <Award className="icon-float h-3.5 w-3.5 text-[#F4C542]" />
                  {t.servingBadge}
                </span>
              </div>
            </motion.div>

            {/* Subtle Breathing Ground Shadow Synced to Vertical Float */}
            <div
              className="portrait-shadow mx-auto mt-5 h-4 w-[70%] rounded-full bg-[#790D26]/20 blur-md"
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
