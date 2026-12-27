import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  PhoneCall,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import MagneticButton from './MagneticButton';
import AmbientGlow from './AmbientGlow';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

interface HeroProps {
  t: Translations['hero'];
  onPlaySound?: (effect: SoundEffect) => void;
}

function AnimatedCount({ target }: { target: number }) {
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

    const duration = 1400;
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

export default function Hero({ t, onPlaySound }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);

  // Subtle desktop cursor-reactive 3D perspective tilt on founder portrait
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 24, mass: 0.6 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 24, mass: 0.6 });

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !portraitWrapRef.current) return;
    const rect = portraitWrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 6);
    tiltY.set((px - 0.5) * 6);
  };

  const handlePortraitLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const headingContainerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FFFFFF]"
      style={{
        background:
          'radial-gradient(ellipse 62% 85% at 78% 42%, #FFF9ED 0%, #FFFBF4 48%, #FFFFFF 100%)',
      }}
    >
      {/* Subtle floating ambient glow strictly on the left editorial side (never behind the portrait) */}
      <AmbientGlow position="top-left" slow />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8 lg:pb-14 lg:pt-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Service Coverage Badge, Letter-by-letter Heading & CTAs */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="font-ui inline-flex items-center gap-2 rounded-full border border-[#F4C542] bg-[#FFF9ED] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#790D26] shadow-soft"
            >
              <ShieldCheck className="icon-sway h-3.5 w-3.5 shrink-0 text-[#B5123A]" />
              <span>{t.eyebrow}</span>
            </motion.div>

            {/* Bold, high-contrast stationary burgundy & antique gold Hero headline — staggered word reveal (no glitter/shimmer) */}
            <div ref={headingContainerRef} className="mt-6">
              <h1 key={t.heading} className="font-heading hero-heading py-[0.06em]">
                {t.heading.split(' ').map((word, idx, arr) => {
                  const isTamil = /[\u0B80-\u0BFF]/.test(t.heading);
                  const isGold = isTamil
                    ? idx === 1 || idx === 2 || idx >= arr.length - 2
                    : /^(Documentation,?|Legal|Works)$/i.test(word);
                  return (
                    <motion.span
                      key={`${word}-${idx}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 22 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.52,
                        delay: 0.1 + idx * 0.065,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`mr-[0.26em] inline-block last:mr-0 ${
                        isGold ? 'hero-tone-gold' : 'hero-tone-burgundy'
                      }`}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </h1>
            </div>

            <GoldenDivider align="left" immediate delay={0.44} className="mt-6" />

            <motion.p
              key={`desc-${t.description}`}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-[1.75] text-[#282323]/85 sm:text-[17px]"
            >
              {t.description}
            </motion.p>

            {/* Magnetic CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#services"
                onClick={() => onPlaySound?.('click')}
                className="font-ui group inline-flex items-center gap-2 rounded-lg bg-[#B5123A] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FFFFFF] shadow-soft transition-colors hover:bg-[#790D26]"
              >
                <span>{t.exploreBtn}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={() => onPlaySound?.('click')}
                className="font-ui inline-flex items-center gap-2 rounded-lg border-2 border-[#B5123A] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold tracking-wide text-[#B5123A] shadow-sm transition-colors hover:bg-[#FFF9ED]"
              >
                <PhoneCall className="icon-sway h-4 w-4" />
                <span>{t.contactBtn}</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column — Clean Large Upright Portrait with float, 3D cursor parallax & golden sweep */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
            style={{ perspective: '1200px' }}
            className="flex flex-col items-center lg:col-span-6 lg:items-end"
          >
            <div
              ref={portraitWrapRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="portrait-float w-full max-w-[350px] sm:max-w-[440px] lg:max-w-[490px] xl:max-w-[520px]"
            >
              {/* Direct gold-bordered non-clickable upright portrait frame — zero white box, zero lines, zero glitter */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX: smoothTiltX,
                        rotateY: smoothTiltY,
                        transformStyle: 'preserve-3d',
                      }
                }
                whileHover={prefersReducedMotion ? undefined : { scale: 1.012 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto relative overflow-hidden rounded-2xl border-2 border-[#F4C542] bg-[#FFF9ED] shadow-[0_18px_46px_rgba(121,13,38,0.12),0_0_0_1px_rgba(244,197,66,0.28)]"
              >
                {!imgError ? (
                  <img
                    src={BUSINESS_CONTACT.images.profile}
                    alt={t.portraitAlt}
                    width={1500}
                    height={2000}
                    decoding="async"
                    style={{ imageOrientation: 'from-image' }}
                    className="pointer-events-none block h-auto w-full select-none object-contain"
                    draggable={false}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full flex-col items-center justify-center px-6 text-center">
                    <UserCheck className="h-14 w-14 text-[#B5123A]/60" />
                  </div>
                )}
              </motion.div>

              {/* Founder Name, Qualifications & Designation neatly directly below the photo with staggered reveal */}
              <div className="mt-5 text-center">
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="font-heading text-2xl font-bold text-[#B5123A] sm:text-[1.75rem]"
                >
                  {t.founderName}
                </motion.p>

                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                  className="font-ui mt-1.5 text-sm font-bold tracking-[0.06em] text-[#790D26] sm:text-[15px]"
                >
                  {BUSINESS_CONTACT.qualifications}
                </motion.p>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
                >
                  <span className="font-ui text-xs font-semibold uppercase tracking-[0.12em] text-[#282323]/80">
                    {t.roleBadge}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#F4C542]" aria-hidden="true" />
                  <span className="font-ui group inline-flex items-center gap-1.5 rounded-full border border-[#F4C542] bg-[#B5123A] px-3 py-0.5 text-[11px] font-semibold tracking-wide text-[#FFFFFF] transition-transform duration-200 hover:scale-[1.03]">
                    <Award className="icon-float h-3 w-3 text-[#F4C542] transition-transform duration-200 group-hover:rotate-6" />
                    {t.servingBadge}
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievement Highlights — Open architectural hairline stat strip (no bulky widget boxes) */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#F4C542]/45 border-y border-[#F4C542]/45 sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {t.achievements.map((item, idx) => {
            const isCenter = item.id === 'rank';
            const Icon =
              item.id === 'completed'
                ? CheckCircle2
                : item.id === 'rank'
                  ? Award
                  : MapPin;

            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => onPlaySound?.('hover')}
                className={`group flex items-center gap-4 px-2 py-5 transition-colors duration-300 sm:justify-center sm:px-6 sm:py-6 ${
                  isCenter
                    ? 'bg-[#FFF9ED]/85 hover:bg-[#FFF6E0]'
                    : 'hover:bg-[#FFF9ED]/50'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                    isCenter
                      ? 'bg-[#790D26] text-[#F4C542]'
                      : 'bg-[#FFF9ED] text-[#B5123A] ring-1 ring-[#F4C542]/70'
                  }`}
                >
                  <Icon
                    className={`${
                      item.id === 'coverage' ? 'icon-pin-pulse' : 'icon-float'
                    } h-5 w-5 stroke-[1.85]`}
                  />
                </div>

                <div className="min-w-0">
                  <p
                    className={`font-heading text-2xl font-bold leading-tight sm:text-[1.75rem] ${
                      isCenter ? 'text-[#790D26]' : 'text-[#B5123A]'
                    }`}
                  >
                    {item.numeric ? <AnimatedCount target={item.numeric} /> : item.title}
                  </p>
                  <motion.p
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.42, delay: 0.12 + idx * 0.08 }}
                    className="font-ui mt-0.5 text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#790D26]/85 sm:text-xs"
                  >
                    {item.subtitle}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
