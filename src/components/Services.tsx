import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import ServiceCard from './ServiceCard';
import GoldenDivider from './GoldenDivider';
import SectionBeam from './SectionBeam';
import FloatingParticles from './FloatingParticles';
import AnimatedHeading from './AnimatedHeading';
import AmbientGlow from './AmbientGlow';
import { SERVICE_CATEGORIES } from '../data/services';
import type { Translations } from '../data/translations';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

interface ServicesProps {
  language: Language;
  t: Translations['services'];
  onPlaySound?: (effect: SoundEffect) => void;
}

/**
 * Redesigned Services section showcasing exclusively the three approved categories:
 * 1. Real Estate Services
 * 2. Documentation Works
 * 3. 100+ Legal Works (highlighted category — no extra cards or listings)
 */
export default function Services({ language, t, onPlaySound }: ServicesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbTopY = useTransform(scrollYProgress, [0, 1], [-24, 34]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [28, -32]);

  return (
    <motion.section
      ref={sectionRef}
      id="services"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.2 }}
      className="relative overflow-hidden border-b border-[#F4C542]/40 bg-[#FFFFFF] py-12 sm:py-14 lg:py-16"
    >
      {/* Subtle decorative cream radial backdrop, golden light beam & gentle floating particles */}
      <SectionBeam delay="2s" />
      <FloatingParticles />
      <AmbientGlow position="top-right" />
      <AmbientGlow position="bottom-left" slow />
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[480px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,249,237,0.9)_0%,rgba(255,255,255,0)_72%)]"
        aria-hidden="true"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbTopY }}
        className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full border border-[#F4C542]/25"
        aria-hidden="true"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbBottomY }}
        className="pointer-events-none absolute -right-24 bottom-16 h-64 w-64 rounded-full border border-[#B5123A]/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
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

        {/* Exactly Three Premium Animated Service Category Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SERVICE_CATEGORIES.map((category, index) => (
            <div
              key={category.id}
              className={
                index === 2
                  ? 'md:col-span-2 lg:col-span-1'
                  : undefined
              }
            >
              <ServiceCard
                category={category}
                language={language}
                index={index}
                enquireLabel={t.enquireBtn}
                highlightedBadge={t.highlightedBadge}
                countLabel={t.countLabel}
                onPlaySound={onPlaySound}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
