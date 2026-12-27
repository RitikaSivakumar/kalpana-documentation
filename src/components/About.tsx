import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, CheckCircle2 } from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import AnimatedHeading from './AnimatedHeading';
import AmbientGlow from './AmbientGlow';
import type { Translations } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

interface AboutProps {
  t: Translations['about'];
  onPlaySound?: (effect: SoundEffect) => void;
}

/**
 * About Us section — focused on practice story and official designations.
 * Does NOT duplicate Professor Kalpana C's portrait, qualifications, or logo.
 */
export default function About({ t, onPlaySound }: AboutProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.25 }}
      className="section-cream relative overflow-hidden border-b border-[#F4C542]/30 py-14 sm:py-16 lg:py-20"
    >
      <AmbientGlow position="top-right" slow />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Practice Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-[#790D26]">
              {t.eyebrow}
            </p>
            <AnimatedHeading
              text={t.heading}
              className="font-heading section-heading mt-2.5 text-[#B5123A]"
            />
            <GoldenDivider align="left" className="mt-4" />

            <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-[#282323]/90 sm:text-base">
              {t.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                  className={
                    idx === 0
                      ? 'font-heading text-lg font-bold leading-snug text-[#790D26] sm:text-xl'
                      : undefined
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
              transition={{ duration: 0.22 }}
              className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#F4C542]/80 bg-[#FFFFFF] px-5 py-2.5 shadow-sm transition-shadow duration-300 hover:border-[#F4C542] hover:shadow-[0_6px_18px_rgba(244,197,66,0.28)]"
            >
              <Calendar className="icon-float h-4 w-4 shrink-0 text-[#B5123A] transition-transform duration-200 group-hover:scale-110" />
              <span className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                {t.establishedLabel}:
              </span>
              <span className="font-ui text-sm font-bold text-[#B5123A]">
                {t.establishedValue}
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Clean Open Hairline-Ruled Official Designations Ledger (no bulky nested boxes) */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="lg:col-span-5 lg:border-l lg:border-[#F4C542]/45 lg:pl-10"
          >
            <p className="font-ui text-[11px] font-bold uppercase tracking-[0.2em] text-[#790D26]">
              {t.designationsLabel}
            </p>
            <div className="mt-2.5 h-[2px] w-12 rounded-full bg-[#C99214]" />

            <div className="mt-5 divide-y divide-[#F4C542]/40 border-y border-[#F4C542]/40">
              {t.designations.map((role, idx) => (
                <motion.div
                  key={role}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: 0.12 + idx * 0.06 }}
                  onMouseEnter={() => onPlaySound?.('hover')}
                  onClick={() => onPlaySound?.('click')}
                  className="group flex cursor-default items-center gap-3.5 py-3.5 text-[15px] font-semibold text-[#282323] transition-all duration-200 hover:translate-x-1 hover:text-[#790D26]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B5123A] transition-transform duration-200 group-hover:scale-110" />
                  <span>{role}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
