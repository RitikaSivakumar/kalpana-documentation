import { motion, useReducedMotion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import SectionBeam from './SectionBeam';
import AnimatedHeading from './AnimatedHeading';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

interface ContactProps {
  t: Translations['contact'];
  onPlaySound?: (effect: SoundEffect) => void;
}

/**
 * Compact Direct Contact section (Send an Enquiry form completely removed).
 * Auto-adjusts height tightly to its content with zero empty space.
 */
export default function Contact({ t, onPlaySound }: ContactProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="contact"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.2 }}
      className="relative overflow-hidden soft-cream-drift py-12 sm:py-14 lg:py-16"
    >
      <SectionBeam subtle delay="2.5s" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-[#790D26]">
            {t.eyebrow}
          </p>
          <AnimatedHeading
            text={t.heading}
            className="font-heading section-heading mt-2.5 text-[#B5123A]"
          />
          <GoldenDivider align="center" className="mt-4" />
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-[15px] leading-relaxed text-[#282323]/80 sm:text-base"
          >
            {t.subtitle}
          </motion.p>
        </motion.div>

        {/* Centered Compact Direct Contact Card — auto-height, zero extra space */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-xl"
        >
          <div className="border-travel-gold glass-sheen rounded-2xl border border-[#F4C542] bg-[#FFFFFF] p-6 shadow-soft transition-shadow duration-300 hover:shadow-goldGlow sm:p-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-heading text-2xl font-bold text-[#B5123A]">
                {t.directInfoTitle}
              </h3>
              <div className="mt-2 h-0.5 w-12 rounded-full bg-[#F4C542]" />
            </motion.div>

            <div className="mt-5 space-y-4 text-sm">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group -mx-2 flex items-start gap-3.5 rounded-xl p-2 transition-colors duration-300 hover:bg-[#FFF9ED]/70"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F4C542] bg-[#FFF9ED] text-[#B5123A] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:shadow-[0_0_16px_rgba(244,197,66,0.5)]">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                    {t.primaryPhoneLabel}
                  </p>
                  <a
                    href={`tel:${BUSINESS_CONTACT.primaryMobileE164}`}
                    onClick={() => onPlaySound?.('click')}
                    onMouseEnter={() => onPlaySound?.('hover')}
                    className="font-ui mt-0.5 inline-block text-lg font-bold text-[#B5123A] transition-all duration-200 hover:translate-x-0.5 hover:text-[#790D26] hover:underline"
                  >
                    +91 {BUSINESS_CONTACT.primaryMobileDisplay}
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="group -mx-2 flex items-start gap-3.5 rounded-xl p-2 transition-colors duration-300 hover:bg-[#FFF9ED]/70"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F4C542]/70 bg-[#FFF9ED] text-[#790D26] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:border-[#F4C542] group-hover:text-[#B5123A] group-hover:shadow-[0_0_16px_rgba(244,197,66,0.5)]">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                    {t.additionalPhonesLabel}
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {BUSINESS_CONTACT.additionalMobiles.map((m) => (
                      <a
                        key={m.tel}
                        href={`tel:${m.tel}`}
                        onClick={() => onPlaySound?.('click')}
                        onMouseEnter={() => onPlaySound?.('hover')}
                        className="font-ui inline-block w-fit font-semibold text-[#282323] transition-all duration-200 hover:translate-x-0.5 hover:text-[#B5123A]"
                      >
                        +91 {m.display}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="group -mx-2 flex items-start gap-3.5 rounded-xl p-2 transition-colors duration-300 hover:bg-[#FFF9ED]/70"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F4C542]/70 bg-[#FFF9ED] text-[#790D26] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:border-[#F4C542] group-hover:text-[#B5123A] group-hover:shadow-[0_0_16px_rgba(244,197,66,0.5)]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                    {t.emailLabel}
                  </p>
                  <a
                    href={`mailto:${BUSINESS_CONTACT.email}`}
                    onClick={() => onPlaySound?.('click')}
                    onMouseEnter={() => onPlaySound?.('hover')}
                    className="font-ui mt-1 inline-block break-all font-semibold text-[#282323] transition-all duration-200 hover:translate-x-0.5 hover:text-[#B5123A]"
                  >
                    {BUSINESS_CONTACT.email}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
