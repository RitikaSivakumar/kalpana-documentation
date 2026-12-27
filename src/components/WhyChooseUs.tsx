import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  Lock,
  Languages,
  GitBranch,
  MessageSquareQuote,
  Users,
} from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import SectionBeam from './SectionBeam';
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
  return (
    <motion.section
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.2 }}
      className="relative overflow-hidden border-b border-[#F4C542]/40 soft-cream-drift py-12 sm:py-14 lg:py-16"
    >
      <SectionBeam subtle delay="3.5s" />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-[#F4C542]/30"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
          <h2 className="font-heading section-heading mt-2.5 text-[#B5123A]">
            {t.heading}
          </h2>
          <GoldenDivider align="center" className="mt-5" />
          <p className="mt-5 text-[15px] leading-relaxed text-[#282323]/80 sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
            const fromLeft = index % 2 === 0;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: fromLeft ? -18 : 18, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.52, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => onPlaySound?.('hover')}
                className="glass-sheen group flex flex-col rounded-2xl border border-[#F4C542]/65 bg-[#FFFFFF] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-goldGlow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F4C542] bg-[#FFF9ED] text-[#B5123A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6">
                  <Icon
                    className={`${
                      index % 2 === 0 ? 'icon-float' : 'icon-sway'
                    } h-6 w-6 stroke-[1.75]`}
                  />
                </div>
                <h3 className="font-ui mt-5 text-base font-bold text-[#790D26] transition-colors group-hover:text-[#B5123A]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#282323]/80">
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
