import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Factory,
  FileCheck2,
  FileSignature,
  HeartHandshake,
  Home,
  Landmark,
  MessageCircle,
  Scale,
  ScrollText,
  Sparkles,
  Stamp,
} from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import AnimatedHeading from './AnimatedHeading';
import AmbientGlow from './AmbientGlow';
import MagneticButton from './MagneticButton';
import {
  ADDITIONAL_TAMIL_SERVICES,
  BANK_LOAN_STATEMENT,
  DOCUMENTATION_SUBCATEGORIES,
  REAL_ESTATE_DIVISIONS,
  SERVICE_CATEGORIES,
} from '../data/services';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

interface ServicesProps {
  language: Language;
  t: Translations['services'];
  onPlaySound?: (effect: SoundEffect) => void;
}

const DOC_ICON_MAP = {
  ScrollText,
  FileCheck2,
  Briefcase,
  Stamp,
};

const RE_ICON_MAP = {
  Home,
  Factory,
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

    const duration = 1200;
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

function buildWhatsappUrl(message: string) {
  return `https://wa.me/${BUSINESS_CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
    message
  )}`;
}

/**
 * Services section strictly ordered as:
 * 01. Documentation Works (First & most prominent — 4 expandable subcategories + Bank Loan Facilities banner)
 * 02. Real Estate Services (Second — A. Domestic Real Estate & B. Commercial Real Estate)
 * 03. 100+ Legal Works (Preserved existing highlighted category)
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

  // All subcategories expanded by default so every service name is immediately visible
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    DOCUMENTATION_SUBCATEGORIES.map((sub) => sub.id)
  );

  const allExpanded = expandedIds.length === DOCUMENTATION_SUBCATEGORIES.length;

  const toggleSubcategory = (id: string) => {
    onPlaySound?.('card');
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAllSubcategories = () => {
    onPlaySound?.('click');
    setExpandedIds(
      allExpanded ? [] : DOCUMENTATION_SUBCATEGORIES.map((sub) => sub.id)
    );
  };

  const documentationCategory = SERVICE_CATEGORIES[0];
  const realEstateCategory = SERVICE_CATEGORIES[1];
  const legalWorksCategory = SERVICE_CATEGORIES[2];

  return (
    <motion.section
      ref={sectionRef}
      id="services"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.1 }}
      className="section-white relative overflow-hidden border-b border-[#F4C542]/30 py-14 sm:py-16 lg:py-20"
    >
      {/* Subtle decorative cream radial backdrop & gentle atmospheric depth */}
      <AmbientGlow position="top-right" slow />
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[480px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,249,237,0.85)_0%,rgba(255,255,255,0)_72%)]"
        aria-hidden="true"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbTopY }}
        className="pointer-events-none absolute -left-24 top-20 h-60 w-60 rounded-full border border-[#F4C542]/20"
        aria-hidden="true"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbBottomY }}
        className="pointer-events-none absolute -right-24 bottom-16 h-60 w-60 rounded-full border border-[#B5123A]/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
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

        <div className="mt-11 space-y-10 lg:space-y-12">
          {/* =================================================================
              01. DOCUMENTATION WORKS — FIRST & MOST PROMINENT
             ================================================================= */}
          <motion.article
            id={documentationCategory.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-3xl border-2 border-[#F4C542]/80 bg-[#FFFDF8] shadow-[0_18px_48px_rgba(121,13,38,0.1)]"
          >
            {/* Prominent Deep Maroon Header Band */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#790D26] via-[#680A20] to-[#4B0516] px-6 py-7 text-[#FFFFFF] sm:px-9 sm:py-8">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F4C542]/70 via-[#F4C542] to-[#F4C542]/70"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F4C542]/10 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFFFFF]/10 text-[#F4C542] ring-1 ring-[#F4C542]/70">
                    <FileSignature className="icon-float h-7 w-7 stroke-[1.7]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-heading text-lg font-bold text-[#F4C542]/90">
                        {documentationCategory.orderLabel}
                      </span>
                      <span className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#F4C542]/70 bg-[#F4C542]/15 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F4C542]">
                        <Award className="h-3 w-3" />
                        {t.primaryFocusBadge}
                      </span>
                    </div>
                    <h3 className="font-heading mt-1.5 text-2xl font-bold leading-snug text-[#FFFFFF] sm:text-3xl lg:text-[2rem]">
                      {documentationCategory.title[language]}
                    </h3>
                    {documentationCategory.description && (
                      <p className="mt-2 max-w-3xl text-sm leading-[1.7] text-[#FFF9ED]/90 sm:text-[15px]">
                        {documentationCategory.description[language]}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleAllSubcategories}
                    className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#F4C542]/60 bg-[#FFFFFF]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#FFF9ED] transition-colors hover:bg-[#F4C542] hover:text-[#4B0516]"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        allExpanded ? 'rotate-180' : ''
                      }`}
                    />
                    <span>{allExpanded ? t.collapseAll : t.expandAll}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Expandable Documentation Subcategories: REGISTRATION SERVICES FIRST (full-width featured), then remaining 2 side-by-side */}
            <div className="p-5 sm:p-8">
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-5">
                {DOCUMENTATION_SUBCATEGORIES.map((sub, subIdx) => {
                  const SubIcon = DOC_ICON_MAP[sub.icon];
                  const isOpen = expandedIds.includes(sub.id);
                  const isFeatured = Boolean(sub.featured);
                  const panelId = `doc-sub-panel-${sub.id}`;

                  return (
                    <motion.div
                      key={sub.id}
                      id={sub.id}
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.45,
                        delay: subIdx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                        isFeatured
                          ? 'border-[#C99214] bg-[#FFFFFF] shadow-[0_12px_32px_rgba(121,13,38,0.1)] md:col-span-2'
                          : isOpen
                            ? 'border-[#F4C542]/80 bg-[#FFFFFF] shadow-[0_8px_24px_rgba(121,13,38,0.06)]'
                            : 'border-[#F4C542]/45 bg-[#FFF9ED]/65 hover:border-[#F4C542]'
                      }`}
                    >
                      {isFeatured && (
                        <div
                          className="h-1 w-full bg-gradient-to-r from-[#790D26] via-[#C99214] to-[#790D26]"
                          aria-hidden="true"
                        />
                      )}

                      <button
                        type="button"
                        onClick={() => toggleSubcategory(sub.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className={`group flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors ${
                          isFeatured
                            ? 'bg-gradient-to-r from-[#FFF8E6] via-[#FFFDF8] to-[#FFF8E6] hover:from-[#FFF3D1] hover:to-[#FFF3D1] sm:px-6 sm:py-5'
                            : 'hover:bg-[#FFF9ED]/70'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <div
                            className={`flex shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                              isFeatured
                                ? 'h-12 w-12 bg-[#790D26] text-[#F4C542] shadow-sm'
                                : 'h-10 w-10 bg-[#FFF9ED] text-[#B5123A] ring-1 ring-[#F4C542]/70'
                            }`}
                          >
                            <SubIcon className={isFeatured ? 'h-6 w-6 stroke-[1.8]' : 'h-5 w-5 stroke-[1.8]'} />
                          </div>
                          <div className="min-w-0">
                            <h4
                              className={`font-heading font-bold leading-snug text-[#790D26] ${
                                isFeatured
                                  ? 'text-xl tracking-wide sm:text-[1.4rem]'
                                  : 'text-[17px] sm:text-lg'
                              }`}
                            >
                              {sub.title[language]}
                            </h4>
                            <p className="font-ui mt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#790D26]/75">
                              {sub.items.length} {t.servicesCountSuffix}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F4C542]/70 bg-[#FFFDF8] text-[#790D26] transition-transform duration-300 ${
                            isOpen ? 'rotate-180 bg-[#FFF9ED]' : ''
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={
                              prefersReducedMotion
                                ? { opacity: 1 }
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul
                              className={
                                isFeatured
                                  ? 'grid grid-cols-1 gap-x-6 border-t border-[#F4C542]/45 px-5 py-3 sm:grid-cols-2 sm:px-6'
                                  : 'divide-y divide-[#F4C542]/28 border-t border-[#F4C542]/35 px-5 pb-2 pt-1'
                              }
                            >
                              {sub.items.map((item, itemIdx) => (
                                <li
                                  key={item.en}
                                  className={`flex items-start gap-3 py-2.5 text-[14.5px] leading-relaxed text-[#282323]/92 sm:text-[15px] ${
                                    isFeatured
                                      ? 'border-b border-[#F4C542]/28 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0'
                                      : ''
                                  }`}
                                >
                                  {isFeatured ? (
                                    <span className="font-ui mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF6DC] text-[11px] font-bold text-[#790D26] ring-1 ring-[#F4C542]/70">
                                      {itemIdx + 1}
                                    </span>
                                  ) : (
                                    <Check className="mt-1 h-4 w-4 shrink-0 stroke-[2.5] text-[#B5123A]" />
                                  )}
                                  <span className={isFeatured ? 'font-semibold text-[#282323]' : 'font-medium'}>
                                    {item[language]}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>

              {/* Additional Services — exact approved bilingual names (separate entries under Documentation Works) */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="mt-5 rounded-2xl border border-[#F4C542]/65 bg-[#FFF9ED]/85 p-5 sm:p-6"
              >
                <p className="font-ui text-[11px] font-bold uppercase tracking-[0.16em] text-[#790D26]">
                  {t.additionalServicesLabel}
                </p>
                <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {ADDITIONAL_TAMIL_SERVICES.map((service, idx) => {
                    const ServiceIcon = idx === 0 ? Sparkles : HeartHandshake;
                    return (
                      <a
                        key={service.id}
                        href={buildWhatsappUrl(service.whatsappPrompt[language])}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onPlaySound?.('whatsapp')}
                        onMouseEnter={() => onPlaySound?.('hover')}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-[#F4C542]/70 bg-[#FFFFFF] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B5123A]/55 hover:shadow-[0_8px_20px_rgba(121,13,38,0.08)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF9ED] text-[#B5123A] ring-1 ring-[#F4C542]/70 transition-transform duration-200 group-hover:scale-105">
                            <ServiceIcon className="h-5 w-5 stroke-[1.8]" />
                          </span>
                          <span
                            lang={language}
                            className={`text-[15.5px] font-bold leading-snug text-[#790D26] transition-colors group-hover:text-[#B5123A] sm:text-[16.5px] ${
                              language === 'ta' ? 'font-ta' : 'font-ui'
                            }`}
                          >
                            {service.label[language]}
                          </span>
                        </div>
                        <MessageCircle className="h-4 w-4 shrink-0 text-[#B5123A]/75 transition-transform duration-200 group-hover:scale-110 group-hover:text-[#B5123A]" />
                      </a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Prominent Visiting-Card Bank Loan Facilities Banner */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: 0.12 }}
                className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#F4C542] bg-gradient-to-r from-[#FFF6DC] via-[#FFF9ED] to-[#FFF6DC] px-5 py-5 shadow-[0_6px_22px_rgba(201,146,20,0.14)] sm:flex-row sm:items-center sm:px-7"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#790D26] text-[#F4C542] shadow-sm">
                    <Landmark className="icon-sway h-6 w-6 stroke-[1.8]" />
                  </div>
                  <div>
                    <p className="font-ui text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#B5123A]">
                      {t.bankLoanLabel}
                    </p>
                    <p className="font-heading mt-0.5 text-lg font-bold leading-snug text-[#790D26] sm:text-xl">
                      {BANK_LOAN_STATEMENT.title[language]}
                    </p>
                  </div>
                </div>

                <MagneticButton
                  href={buildWhatsappUrl(BANK_LOAN_STATEMENT.whatsappPrompt[language])}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onPlaySound?.('whatsapp')}
                  strength={0.1}
                  className="font-ui inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#790D26] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#B5123A] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-[#F4C542]" />
                  <span>{t.enquireLoanBtn}</span>
                </MagneticButton>
              </motion.div>

              {/* Documentation Works Primary CTA Footer */}
              <div className="mt-6 flex flex-col items-stretch justify-between gap-4 border-t border-[#F4C542]/40 pt-5 sm:flex-row sm:items-center">
                <p className="font-ui text-xs font-medium text-[#790D26]/85 sm:text-sm">
                  {language === 'ta'
                    ? 'முத்திரைத்தாள், பத்திரப்பதிவு, சான்றிதழ்கள் மற்றும் நிறுவனப் பதிவுகளுக்கு நேரடியாகத் தொடர்பு கொள்ளவும்.'
                    : 'Direct assistance for stamp paper, registrations, certificates, and statutory filings across Tamil Nadu.'}
                </p>

                <MagneticButton
                  href={buildWhatsappUrl(
                    documentationCategory.whatsappPrompt[language]
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onPlaySound?.('whatsapp')}
                  strength={0.12}
                  className="font-ui inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#B5123A] px-6 py-3 text-sm font-semibold tracking-wide text-[#FFFFFF] shadow-soft transition-colors hover:bg-[#790D26]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F4C542]" />
                  <span>{t.enquireDocumentationBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </motion.article>

          {/* =================================================================
              02. REAL ESTATE SERVICES — SECOND (A. Domestic & B. Commercial)
             ================================================================= */}
          <motion.article
            id={realEstateCategory.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-[#F4C542]/65 bg-[#FFFDF8] shadow-[0_12px_36px_rgba(40,35,35,0.06)]"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#790D26] via-[#B5123A] to-[#F4C542]"
              aria-hidden="true"
            />

            <div className="p-6 sm:p-8 lg:p-9">
              {/* Real Estate Category Header */}
              <div className="flex flex-col gap-5 border-b border-[#F4C542]/40 pb-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF9ED] text-[#B5123A] ring-1 ring-[#F4C542]/75 sm:h-14 sm:w-14">
                    <Building2 className="icon-float h-6 w-6 stroke-[1.75] sm:h-7 sm:w-7" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-heading text-lg font-bold text-[#790D26]/45">
                      {realEstateCategory.orderLabel}
                    </span>
                    <h3 className="font-heading mt-0.5 text-2xl font-bold leading-snug text-[#790D26] sm:text-3xl">
                      {realEstateCategory.title[language]}
                    </h3>
                    {realEstateCategory.description && (
                      <p className="mt-2 max-w-3xl text-sm leading-[1.75] text-[#282323]/82 sm:text-[15px]">
                        {realEstateCategory.description[language]}
                      </p>
                    )}
                  </div>
                </div>

                <MagneticButton
                  href={buildWhatsappUrl(realEstateCategory.whatsappPrompt[language])}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onPlaySound?.('whatsapp')}
                  strength={0.1}
                  className="font-ui inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#B5123A] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#B5123A] transition-colors hover:bg-[#B5123A] hover:text-[#FFFFFF] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.enquireRealEstateBtn}</span>
                </MagneticButton>
              </div>

              {/* Two Distinct Divisions: A. Domestic Real Estate & B. Commercial Real Estate */}
              <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
                {REAL_ESTATE_DIVISIONS.map((division, divIdx) => {
                  const DivIcon = RE_ICON_MAP[division.icon];
                  const isDomestic = division.id === 'domestic';

                  return (
                    <motion.div
                      key={division.id}
                      id={`${division.id}-real-estate`}
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.14 }}
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      transition={{
                        duration: 0.5,
                        delay: divIdx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => onPlaySound?.('hover')}
                      className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-[box-shadow,border-color] duration-300 sm:p-7 ${
                        isDomestic
                          ? 'border-[#F4C542]/65 bg-[#FFFFFF] hover:border-[#F4C542] hover:shadow-[0_14px_32px_rgba(121,13,38,0.08)]'
                          : 'border-[#790D26]/22 bg-[#FFF8EB] hover:border-[#C99214] hover:shadow-[0_14px_32px_rgba(121,13,38,0.1)]'
                      }`}
                    >
                      <div>
                        {/* Division Header */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5">
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                                isDomestic
                                  ? 'bg-[#FFF9ED] text-[#B5123A] ring-1 ring-[#F4C542]/75'
                                  : 'bg-[#790D26] text-[#F4C542]'
                              }`}
                            >
                              <DivIcon className="h-5 w-5 stroke-[1.8]" />
                            </div>
                            <div className="min-w-0">
                              <span
                                className={`font-ui inline-block text-[10.5px] font-bold uppercase tracking-[0.16em] ${
                                  isDomestic ? 'text-[#B5123A]' : 'text-[#790D26]'
                                }`}
                              >
                                {t.divisionPrefix} {division.code}
                              </span>
                              <h4 className="font-heading mt-0.5 text-xl font-bold leading-snug text-[#790D26] sm:text-[1.4rem]">
                                {division.title[language]}
                              </h4>
                            </div>
                          </div>

                          <span
                            className={`font-heading flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                              isDomestic
                                ? 'border-[#F4C542]/70 bg-[#FFF9ED] text-[#790D26]'
                                : 'border-[#C99214]/60 bg-[#FFFFFF] text-[#790D26]'
                            }`}
                            aria-hidden="true"
                          >
                            {division.code}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-[1.65] text-[#282323]/78">
                          {division.subtitle[language]}
                        </p>

                        <div
                          className={`mt-4 h-[2px] w-12 rounded-full transition-all duration-300 group-hover:w-20 ${
                            isDomestic ? 'bg-[#C99214]' : 'bg-[#790D26]'
                          }`}
                        />

                        {/* Subdivisions List */}
                        <ul className="mt-4 divide-y divide-[#F4C542]/30">
                          {division.items.map((item) => (
                            <li
                              key={item.en}
                              className="flex items-start gap-3 py-2.5 text-[14.5px] leading-relaxed text-[#282323]/92 sm:text-[15px]"
                            >
                              <Check
                                className={`mt-1 h-4 w-4 shrink-0 stroke-[2.5] ${
                                  isDomestic ? 'text-[#B5123A]' : 'text-[#790D26]'
                                }`}
                              />
                              <span className="font-medium">{item[language]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-[#F4C542]/35 pt-4">
                        <a
                          href={buildWhatsappUrl(division.whatsappPrompt[language])}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => onPlaySound?.('whatsapp')}
                          className={`font-ui inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                            isDomestic
                              ? 'bg-[#B5123A] text-[#FFFFFF] hover:bg-[#790D26]'
                              : 'bg-[#790D26] text-[#FFFFFF] hover:bg-[#B5123A]'
                          }`}
                        >
                          <MessageCircle className="h-4 w-4 text-[#F4C542]" />
                          <span>{t.enquireDivisionBtn}</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.article>

          {/* =================================================================
              03. 100+ LEGAL WORKS — PRESERVED HIGHLIGHTED CATEGORY
             ================================================================= */}
          <motion.article
            id={legalWorksCategory.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => onPlaySound?.('hover')}
            className="group relative overflow-hidden rounded-3xl border border-[#F4C542]/85 bg-gradient-to-br from-[#790D26] via-[#66091F] to-[#4B0516] px-6 py-7 text-[#FFFFFF] shadow-[0_18px_42px_rgba(121,13,38,0.2)] sm:px-9 sm:py-8"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F4C542]/60 via-[#F4C542] to-[#F4C542]/60"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFFFFF]/10 text-[#F4C542] ring-1 ring-[#F4C542]/60">
                  <Scale className="icon-sway h-7 w-7 stroke-[1.7]" />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-heading text-base font-bold text-[#F4C542]/75">
                      {legalWorksCategory.orderLabel}
                    </span>
                    <span className="font-ui inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4C542]">
                      <Award className="h-3.5 w-3.5" />
                      {t.highlightedBadge}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-heading text-3xl font-extrabold leading-none text-[#F4C542] sm:text-4xl">
                      <AnimatedLegalCounter target={100} />
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-[#FFFFFF] sm:text-[1.75rem]">
                      {t.countLabel}
                    </h3>
                  </div>
                  {legalWorksCategory.description && (
                    <p className="mt-2 max-w-2xl text-sm leading-[1.75] text-[#FFF9ED]/92 sm:text-[15px]">
                      {legalWorksCategory.description[language]}
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0">
                <MagneticButton
                  href={buildWhatsappUrl(legalWorksCategory.whatsappPrompt[language])}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onPlaySound?.('whatsapp')}
                  strength={0.12}
                  className="font-ui inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4C542] px-6 py-3 text-sm font-semibold tracking-wide text-[#4B0516] transition-colors hover:bg-[#FFE07D] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#790D26]" />
                  <span>{t.enquireBtn}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticButton>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </motion.section>
  );
}
