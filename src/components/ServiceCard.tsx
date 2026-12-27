import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  FileSignature,
  MessageCircle,
  Scale,
} from 'lucide-react';
import MagneticButton from './MagneticButton';
import type { ServiceCategory } from '../data/services';
import type { Language } from '../hooks/useLanguage';
import { BUSINESS_CONTACT } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

interface ServiceCardProps {
  category: ServiceCategory;
  language: Language;
  index: number;
  enquireLabel: string;
  highlightedBadge: string;
  countLabel: string;
  onPlaySound?: (effect: SoundEffect) => void;
}

const ICON_MAP = {
  Building2,
  FileSignature,
  Scale,
};

function AnimatedLegalCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    const duration = 1250;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}+
    </span>
  );
}

/**
 * Refined minimal architectural service presentation:
 * clean hairline dividers, open surfaces, subtle gold highlight & gentle lift on hover.
 * Strictly limited to the 3 approved categories (Real Estate, Documentation, 100+ Legal Works).
 */
export default function ServiceCard({
  category,
  language,
  index,
  enquireLabel,
  highlightedBadge,
  countLabel,
  onPlaySound,
}: ServiceCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = ICON_MAP[category.icon];
  const isHighlighted = Boolean(category.highlighted);

  const iconMotionClass = index === 2 ? 'icon-sway' : 'icon-float';

  const whatsappUrl = `https://wa.me/${BUSINESS_CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
    category.whatsappPrompt[language]
  )}`;

  return (
    <motion.article
      id={category.id}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{
        duration: 0.56,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => onPlaySound?.('hover')}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-[box-shadow,border-color,background-color] duration-300 sm:p-8 ${
        isHighlighted
          ? 'border-[#F4C542]/85 bg-gradient-to-br from-[#790D26] via-[#66091F] to-[#4B0516] text-[#FFFFFF] shadow-[0_18px_42px_rgba(121,13,38,0.22)] hover:border-[#F4C542] hover:shadow-[0_22px_48px_rgba(121,13,38,0.3)]'
          : 'border-[#F4C542]/45 bg-[#FFFDF8] text-[#282323] shadow-[0_4px_20px_rgba(40,35,35,0.04)] hover:border-[#F4C542] hover:bg-[#FFF9ED] hover:shadow-[0_16px_36px_rgba(181,18,58,0.08)]'
      }`}
    >
      {/* Clean single-pixel top accent line */}
      <div
        className={`absolute inset-x-0 top-0 h-[3px] ${
          isHighlighted
            ? 'bg-gradient-to-r from-[#F4C542]/60 via-[#F4C542] to-[#F4C542]/60'
            : 'bg-gradient-to-r from-[#790D26] via-[#B5123A] to-[#F4C542]'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Header: minimal icon & serif editorial index */}
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:rotate-3 ${
              isHighlighted
                ? 'bg-[#FFFFFF]/10 text-[#F4C542] ring-1 ring-[#F4C542]/60'
                : 'bg-[#FFF9ED] text-[#B5123A] ring-1 ring-[#F4C542]/65'
            }`}
          >
            <Icon className={`${iconMotionClass} h-6 w-6 stroke-[1.7]`} />
          </div>

          <span
            className={`font-heading select-none text-3xl font-bold leading-none ${
              isHighlighted ? 'text-[#F4C542]/50' : 'text-[#790D26]/20'
            }`}
            aria-hidden="true"
          >
            {category.orderLabel}
          </span>
        </div>

        {isHighlighted && (
          <div className="font-ui mt-6 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4C542]">
            <Award className="h-3.5 w-3.5" />
            <span>{highlightedBadge}</span>
          </div>
        )}

        <h3
          className={`font-heading font-bold leading-snug ${
            isHighlighted
              ? 'mt-2.5 text-[1.85rem] text-[#F4C542]'
              : 'mt-6 text-2xl text-[#790D26] sm:text-[1.6rem]'
          }`}
        >
          {category.title[language]}
        </h3>

        <div
          className={`mt-3.5 h-[2px] w-12 rounded-full transition-all duration-300 group-hover:w-20 ${
            isHighlighted ? 'bg-[#F4C542]' : 'bg-[#C99214]'
          }`}
        />

        {category.items && category.items.length > 0 && (
          <ul className="mt-6 divide-y divide-[#F4C542]/28">
            {category.items.map((item, i) => (
              <motion.li
                key={item.en}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.34, delay: 0.1 + i * 0.05 }}
                onClick={() => onPlaySound?.('card')}
                className="flex cursor-pointer items-center gap-3 py-2.5 text-[15px] leading-relaxed transition-colors hover:text-[#B5123A]"
              >
                <Check className="h-4 w-4 shrink-0 stroke-[2.6] text-[#B5123A]" />
                <span className="font-medium text-[#282323]/90">{item[language]}</span>
              </motion.li>
            ))}
          </ul>
        )}

        {isHighlighted && category.description && (
          <div className="mt-7">
            <div className="flex items-baseline gap-3 border-b border-[#F4C542]/35 pb-4">
              <span className="font-heading text-5xl font-extrabold leading-none text-[#F4C542] sm:text-[3.4rem]">
                <AnimatedLegalCounter target={100} />
              </span>
              <span className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-[#FFF9ED]/90">
                {countLabel}
              </span>
            </div>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[16px] font-medium leading-[1.85] text-[#FFF9ED]/95 sm:text-[17px]"
            >
              {category.description[language]}
            </motion.p>
          </div>
        )}
      </div>

      {/* Minimal refined WhatsApp CTA */}
      <div
        className={`relative z-10 mt-7 border-t pt-5 ${
          isHighlighted ? 'border-[#F4C542]/30' : 'border-[#F4C542]/35'
        }`}
      >
        <MagneticButton
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onPlaySound?.('whatsapp')}
          strength={0.12}
          className={`font-ui inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold tracking-wide transition-colors ${
            isHighlighted
              ? 'bg-[#F4C542] text-[#4B0516] hover:bg-[#FFE07D]'
              : 'bg-[#B5123A] text-[#FFFFFF] hover:bg-[#790D26]'
          }`}
        >
          <MessageCircle
            className={`h-4 w-4 ${isHighlighted ? 'text-[#790D26]' : 'text-[#F4C542]'}`}
          />
          <span>{enquireLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </MagneticButton>
      </div>
    </motion.article>
  );
}
