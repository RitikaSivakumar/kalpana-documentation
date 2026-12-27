import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Phone, ExternalLink, Building2 } from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import MagneticButton from './MagneticButton';
import SectionBeam from './SectionBeam';
import AnimatedHeading from './AnimatedHeading';
import AmbientGlow from './AmbientGlow';
import type { Translations } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

interface LocationsProps {
  t: Translations['locations'];
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function Locations({ t, onPlaySound }: LocationsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="locations"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.2 }}
      className="relative overflow-hidden border-b border-[#F4C542]/40 bg-[#FFFFFF] py-12 sm:py-14 lg:py-16"
    >
      <SectionBeam subtle delay="1.5s" />
      <AmbientGlow position="bottom-left" slow />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-[#790D26]">
            {t.eyebrow}
          </p>
          <AnimatedHeading
            text={t.heading}
            className="font-heading section-heading mt-2.5 text-[#B5123A]"
          />
          <GoldenDivider align="center" className="mt-5" />
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-[15px] leading-relaxed text-[#282323]/80 sm:text-base"
          >
            {t.subtitle}
          </motion.p>
        </motion.div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2" style={{ perspective: '1000px' }}>
          {t.offices.map((office, idx) => (
            <motion.div
              key={office.id}
              initial={{ opacity: 0, y: 28, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.62, delay: idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => onPlaySound?.('hover')}
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              className="glass-sheen group flex flex-col justify-between rounded-2xl border border-[#F4C542] bg-[#FFF9ED] p-6 shadow-soft transition-[box-shadow,border-color] duration-300 hover:shadow-goldGlow sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-ui inline-flex items-center gap-1.5 rounded-full bg-[#B5123A] px-3.5 py-1 text-xs font-semibold text-[#FFFFFF]">
                    <Building2 className="h-3.5 w-3.5 text-[#F4C542]" />
                    {office.badge}
                  </span>
                  <MapPin className="icon-pin-pulse h-5 w-5 text-[#B5123A]" />
                </div>

                <h3 className="font-heading mt-5 text-2xl font-bold text-[#790D26]">
                  {office.name}
                </h3>

                <address className="mt-3.5 space-y-1 text-sm not-italic leading-relaxed text-[#282323]/90">
                  {office.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>

                <div className="mt-6 rounded-xl border border-[#F4C542]/60 bg-[#FFFFFF] px-4 py-3.5">
                  <p className="font-ui text-[11px] font-semibold uppercase tracking-wider text-[#790D26]">
                    {t.phoneLabel}
                  </p>
                  <a
                    href={`tel:${office.phoneTel}`}
                    onClick={() => onPlaySound?.('click')}
                    onMouseEnter={() => onPlaySound?.('hover')}
                    className="font-ui group/phone mt-1 inline-flex items-center gap-2 text-base font-bold text-[#B5123A] transition-all duration-200 hover:translate-x-0.5 hover:text-[#790D26] hover:underline"
                  >
                    <Phone className="h-4 w-4 transition-transform duration-200 group-hover/phone:scale-110 group-hover/phone:-rotate-6" />
                    <span>{office.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onPlaySound?.('click')}
                  className="font-ui inline-flex items-center gap-2 rounded-lg bg-[#B5123A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#790D26]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{t.directionsBtn}</span>
                </MagneticButton>
                <MagneticButton
                  href={`tel:${office.phoneTel}`}
                  onClick={() => onPlaySound?.('click')}
                  className="font-ui inline-flex items-center gap-2 rounded-lg border border-[#B5123A] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#B5123A] transition-colors hover:bg-[#B5123A] hover:text-[#FFFFFF]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{t.callBtn}</span>
                </MagneticButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
