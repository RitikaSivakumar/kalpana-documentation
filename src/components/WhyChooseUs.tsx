import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ClipboardCheck,
  Lock,
  Languages,
  GitBranch,
  MessageSquareQuote,
  Users,
} from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import AnimatedHeading from './AnimatedHeading';
import type { Translations } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

interface WhyChooseUsProps {
  t: Translations['whyUs'];
  onPlaySound?: (effect: SoundEffect) => void;
}

const FEATURE_ICONS = [
  ClipboardCheck,
  Lock,
  Languages,
  GitBranch,
  MessageSquareQuote,
  Users,
];

export default function WhyChooseUs({ t, onPlaySound }: WhyChooseUsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const ringY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <motion.section
      ref={sectionRef}
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.2 }}
      className="section-cream relative overflow-hidden border-b border-[#F4C542]/30 py-14 sm:py-16 lg:py-20"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y: ringY }}
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-[#F4C542]/20"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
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
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-[15px] leading-[1.75] text-[#282323]/80 sm:text-base"
          >
            {t.subtitle}
          </motion.p>
        </motion.div>

        {/* Open Architectural Grid — clean top gold hairlines, zero boxy card clutter */}
        <div className="mt-11 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-10">
          {t.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
            return (
              <motion.div
                key={feature.title}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                onMouseEnter={() => onPlaySound?.('hover')}
                className="group border-t border-[#F4C542]/55 pt-6 transition-colors duration-300 hover:border-[#B5123A]/55"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#B5123A] ring-1 ring-[#F4C542]/65 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                    <Icon
                      className={`${
                        index % 2 === 0 ? 'icon-float' : 'icon-sway'
                      } h-5 w-5 stroke-[1.75]`}
                    />
                  </div>
                  <h3 className="font-ui text-[15.5px] font-bold leading-snug text-[#790D26] transition-colors group-hover:text-[#B5123A]">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-3.5 text-sm leading-[1.75] text-[#282323]/80">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
