import { motion } from 'framer-motion';
import { Calendar, CheckCircle2 } from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import SectionBeam from './SectionBeam';
import type { Translations } from '../data/translations';

interface AboutProps {
  t: Translations['about'];
}

/**
 * About Us section — focused on practice story and official designations.
 * Does NOT duplicate Prof. C. Kalpana's portrait, qualifications, or logo.
 */
export default function About({ t }: AboutProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-[#F4C542]/40 bg-[#FFF9ED] py-20 lg:py-24"
    >
      <SectionBeam subtle delay="1s" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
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
            <h2 className="font-heading section-heading mt-2.5 text-[#B5123A]">
              {t.heading}
            </h2>
            <GoldenDivider align="left" className="mt-4" />

            <div className="mt-6 space-y-5 text-[15px] leading-[1.8] text-[#282323]/90 sm:text-base">
              {t.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#F4C542]/80 bg-[#FFFFFF] px-5 py-2.5 shadow-sm">
              <Calendar className="icon-float h-4 w-4 shrink-0 text-[#B5123A]" />
              <span className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                {t.establishedLabel}:
              </span>
              <span className="font-ui text-sm font-bold text-[#B5123A]">
                {t.establishedValue}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Official Designations Panel (clean, no duplicate photo/qualifications/logo) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="glass-sheen rounded-2xl border-2 border-[#F4C542] bg-[#FFFFFF] p-7 shadow-soft transition-shadow duration-300 hover:shadow-goldGlow sm:p-8">
              <p className="font-ui text-[11px] font-bold uppercase tracking-[0.16em] text-[#790D26]">
                {t.designationsLabel}
              </p>
              <div className="mt-3 h-0.5 w-14 rounded-full bg-[#F4C542]" />

              <div className="mt-6 space-y-4">
                {t.designations.map((role, idx) => (
                  <motion.div
                    key={role}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: 0.14 + idx * 0.06 }}
                    className="flex items-center gap-3 rounded-xl border border-[#F4C542]/50 bg-[#FFF9ED]/70 px-4 py-3 text-sm font-semibold text-[#282323]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B5123A]" />
                    <span>{role}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
