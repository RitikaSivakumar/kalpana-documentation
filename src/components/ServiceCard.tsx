import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  Building2,
  Check,
  FileSignature,
  Scale,
  Sparkles,
  MessageCircle,
  ArrowRight,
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
  const cardRef = useRef<HTMLElement | null>(null);
  const Icon = ICON_MAP[category.icon];
  const isHighlighted = Boolean(category.highlighted);
  const isCream = index === 0;

  // Interactive 3D hover tilt driven by smooth springs
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothRotateX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 260, damping: 24 });
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 9);
    tiltY.set((px - 0.5) * 9);
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const floatClass = prefersReducedMotion
    ? ''
    : index === 0
      ? 'service-float-1'
      : index === 1
        ? 'service-float-2'
        : 'service-float-3';

  const iconMotionClass = index === 2 ? 'icon-sway' : 'icon-float';

  const whatsappUrl = `https://wa.me/${BUSINESS_CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
    category.whatsappPrompt[language]
  )}`;

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 34, rotateX: 8, scale: 0.96 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.68,
        delay: index * 0.13,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: '1100px' }}
      className={`${floatClass} h-full`}
    >
      <motion.article
        ref={cardRef}
        id={category.id}
        onMouseEnter={() => onPlaySound?.('hover')}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReducedMotion ? undefined : { y: -5 }}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-2 p-6 transition-[box-shadow,border-color] duration-300 sm:p-7 ${
          isHighlighted
            ? 'border-travel-gold border-[#F4C542] bg-gradient-to-br from-[#790D26] via-[#6B0A21] to-[#4F0618] text-[#FFFFFF] shadow-elevated hover:shadow-[0_22px_50px_rgba(121,13,38,0.3),0_0_0_1px_rgba(244,197,66,0.9)]'
            : isCream
              ? 'border-[#F4C542]/85 bg-[#FFF9ED] text-[#282323] shadow-soft hover:border-[#F4C542] hover:shadow-[0_18px_36px_rgba(181,18,58,0.10),0_0_0_1px_rgba(244,197,66,0.65)]'
              : 'border-[#F4C542]/80 bg-[#FFFFFF] text-[#282323] shadow-soft hover:border-[#F4C542] hover:shadow-[0_18px_36px_rgba(181,18,58,0.10),0_0_0_1px_rgba(244,197,66,0.65)]'
        }`}
      >
        {/* Interactive glass-like golden spotlight following cursor */}
        {!prefersReducedMotion && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: isHighlighted
                ? `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(244,197,66,0.22), transparent 70%)`
                : `radial-gradient(260px circle at ${spotlight.x}% ${spotlight.y}%, rgba(244,197,66,0.18), transparent 70%)`,
            }}
            aria-hidden="true"
          />
        )}

        {/* Top Accent Shimmer Bar */}
        <div
          className={`absolute inset-x-0 top-0 h-1.5 ${
            isHighlighted
              ? 'bg-gradient-to-r from-[#F4C542] via-[#FFF3C4] to-[#F4C542]'
              : 'bg-gradient-to-r from-[#790D26] via-[#B5123A] to-[#F4C542]'
          }`}
          aria-hidden="true"
        />

        {/* Decorative subtle corner ring */}
        <div
          className={`pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full border-[14px] transition-transform duration-500 group-hover:scale-110 ${
            isHighlighted ? 'border-[#F4C542]/18' : 'border-[#F4C542]/20'
          }`}
          aria-hidden="true"
        />

        <div className="relative z-10">
          {/* Card Header: Animated Icon Emblem + Editorial Index */}
          <div className="flex items-start justify-between gap-4">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:rotate-3 ${
                isHighlighted
                  ? 'border-[#F4C542] bg-[#B5123A]/80 text-[#F4C542] shadow-[0_0_24px_rgba(244,197,66,0.28)]'
                  : 'border-[#F4C542] bg-[#FFFFFF] text-[#B5123A] shadow-sm'
              }`}
            >
              <Icon className={`${iconMotionClass} h-7 w-7 stroke-[1.75]`} />
            </div>

            <span
              className={`font-heading select-none text-3xl font-bold leading-none ${
                isHighlighted ? 'text-[#F4C542]/45' : 'text-[#790D26]/20'
              }`}
              aria-hidden="true"
            >
              {category.orderLabel}
            </span>
          </div>

          {isHighlighted && (
            <div className="font-ui mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#F4C542]/70 bg-[#B5123A]/70 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4C542]">
              <Sparkles className="icon-sway h-3.5 w-3.5" />
              <span>{highlightedBadge}</span>
            </div>
          )}

          <h3
            className={`font-heading font-bold leading-snug ${
              isHighlighted
                ? 'mt-4 text-3xl text-[#F4C542]'
                : 'mt-6 text-2xl text-[#B5123A] sm:text-[1.65rem]'
            }`}
          >
            {category.title[language]}
          </h3>

          <div className="mt-4 h-1 w-14 rounded-full bg-[#F4C542] transition-all duration-300 group-hover:w-24" />

          {category.items && category.items.length > 0 && (
            <ul className="mt-6 space-y-3.5">
              {category.items.map((item, i) => (
                <motion.li
                  key={item.en}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.36, delay: 0.14 + i * 0.055 }}
                  onClick={() => onPlaySound?.('card')}
                  onMouseEnter={() => onPlaySound?.('hover')}
                  className="flex cursor-pointer items-start gap-3 rounded-lg px-1.5 py-0.5 -mx-1.5 text-[15px] leading-relaxed transition-colors hover:bg-[#F4C542]/15"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#F4C542] bg-[#B5123A] text-[#F4C542]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span className="font-medium text-[#282323]/90">{item[language]}</span>
                </motion.li>
              ))}
            </ul>
          )}

          {isHighlighted && category.description && (
            <div className="mt-7">
              <div className="golden-glow-ring inline-flex items-baseline gap-3 rounded-2xl border border-[#F4C542]/80 bg-[#FFFFFF]/10 px-5 py-3.5 backdrop-blur-sm">
                <span className="font-heading text-5xl font-extrabold leading-none text-[#F4C542]">
                  <AnimatedLegalCounter target={100} />
                </span>
                <span className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-[#FFF9ED]">
                  {countLabel}
                </span>
              </div>

              <motion.p
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-base font-medium leading-[1.8] text-[#FFF9ED]/95 sm:text-[17px]"
              >
                {category.description[language]}
              </motion.p>
            </div>
          )}
        </div>

        {/* Magnetic WhatsApp Enquiry CTA */}
        <div className="relative z-10 mt-6 border-t border-current/10 pt-5">
          <MagneticButton
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onPlaySound?.('whatsapp')}
            strength={0.14}
            className={`font-ui inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold tracking-wide transition-colors ${
              isHighlighted
                ? 'bg-[#F4C542] text-[#4F0618] shadow-md hover:bg-[#FFE07D]'
                : 'bg-[#B5123A] text-[#FFFFFF] shadow-soft hover:bg-[#790D26]'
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
    </motion.div>
  );
}
