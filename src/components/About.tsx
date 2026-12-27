import { motion } from 'framer-motion';
import { Calendar, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';
import GoldenDivider from './GoldenDivider';
import SectionBeam from './SectionBeam';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';

interface AboutProps {
  t: Translations['about'];
}

/**
 * About Us section — presents the founder credentials and practice philosophy
 * without repeating the hero portrait or duplicating the service catalog.
 */
export default function About({ t }: AboutProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#F4C542]/40 bg-[#FFF9ED] py-24 lg:py-28"
    >
      <SectionBeam subtle delay="1s" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-[#F4C542]/30"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Concise Founder Credentials Card (No duplicate entries) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-sheen relative mx-auto max-w-md overflow-hidden rounded-2xl border-2 border-[#F4C542] bg-[#FFFFFF] p-8 shadow-soft transition-shadow duration-300 hover:shadow-goldGlow sm:p-9">
              <div className="flex flex-col items-center text-center">
                <div className="service-float-2 flex items-center justify-center rounded-xl border border-[#F4C542]/60 bg-[#FFFFFF] px-4 py-3 shadow-sm">
                  <Logo className="h-16 w-auto sm:h-20" />
                </div>

                <p className="font-ui mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-[#790D26]">
                  {t.founderLabel}
                </p>
                <h3 className="font-heading mt-1.5 text-2xl font-bold text-[#B5123A]">
                  {t.founderName}
                </h3>
                <p className="font-ui mt-2 text-sm font-medium tracking-wide text-[#282323]/80">
                  {BUSINESS_CONTACT.qualifications}
                </p>

                <div className="my-6 h-0.5 w-20 rounded-full bg-[#F4C542]" />

                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F4C542]/70 bg-[#FFF9ED] px-5 py-2.5">
                  <Calendar className="icon-float h-4 w-4 shrink-0 text-[#B5123A]" />
                  <span className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                    {t.establishedLabel}:
                  </span>
                  <span className="font-ui text-sm font-bold text-[#B5123A]">
                    {t.establishedValue}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Practice Story & Official Designations */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-[#790D26]">
              {t.eyebrow}
            </p>
            <h2 className="font-heading section-heading mt-2.5 text-[#B5123A]">
              {t.heading}
            </h2>
            <GoldenDivider align="left" className="mt-4" />

            <div className="mt-7 space-y-5 text-[15px] leading-[1.8] text-[#282323]/90 sm:text-base">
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

            <div className="mt-9 rounded-xl border border-[#F4C542]/70 bg-[#FFFFFF] p-6 shadow-soft">
              <p className="font-ui text-[11px] font-bold uppercase tracking-[0.15em] text-[#790D26]">
                {t.designationsLabel}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.designations.map((role, idx) => (
                  <motion.div
                    key={role}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: 0.15 + idx * 0.05 }}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#282323]"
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
