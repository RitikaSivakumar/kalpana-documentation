import { motion } from 'framer-motion';
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from './Logo';
import MagneticButton from './MagneticButton';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';
import { SERVICE_CATEGORIES } from '../data/services';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

interface FooterProps {
  language: Language;
  brandName: string;
  nav: Translations['nav'];
  t: Translations['footer'];
  whatsappGreeting: string;
  muted: boolean;
  onToggleMuted: () => void;
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function Footer({
  language,
  brandName,
  nav,
  t,
  whatsappGreeting,
  muted,
  onToggleMuted,
  onPlaySound,
}: FooterProps) {
  const whatsappUrl = `https://wa.me/${BUSINESS_CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
    whatsappGreeting
  )}`;

  const scrollToTop = () => {
    onPlaySound?.('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55 }}
      className="bg-gradient-to-b from-[#790D26] to-[#5B081B] text-[#FFFFFF]"
    >
      <div className="golden-bar-shimmer h-[3px] w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0 }}
          >
            <div className="flex flex-col items-start gap-3">
              <Logo className="h-16 w-auto" inverted />
              <div className="min-w-0">
                <p className="font-heading sr-only">{brandName}</p>
                <p className="font-ui text-xs text-[#FFF9ED]/85">{t.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#FFF9ED]/85">{t.description}</p>
            <MagneticButton
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onPlaySound?.('whatsapp')}
              className="font-ui mt-5 inline-flex items-center gap-2 rounded-full border border-[#F4C542] bg-[#B5123A] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#F4C542] hover:text-[#282323]"
            >
              <MessageCircle className="icon-float h-4 w-4" />
              <span>{t.whatsappLabel}</span>
            </MagneticButton>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-[#F4C542]">
              {t.quickLinksTitle}
            </h3>
            <ul className="font-ui mt-4 space-y-2.5 text-sm text-[#FFF9ED]/90">
              <li>
                <a
                  href="#home"
                  onClick={() => onPlaySound?.('nav')}
                  className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F4C542]"
                >
                  {nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={() => onPlaySound?.('nav')}
                  className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F4C542]"
                >
                  {nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={() => onPlaySound?.('nav')}
                  className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F4C542]"
                >
                  {nav.services}
                </a>
              </li>
              <li>
                <a
                  href="#helping-bell-trust"
                  onClick={() => onPlaySound?.('nav')}
                  className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F4C542]"
                >
                  {nav.trust}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={() => onPlaySound?.('nav')}
                  className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F4C542]"
                >
                  {nav.contact}
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Service Sections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-[#F4C542]">
              {t.servicesTitle}
            </h3>
            <ul className="font-ui mt-4 space-y-2.5 text-sm text-[#FFF9ED]/90">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    onClick={() => onPlaySound?.('nav')}
                    className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F4C542]"
                  >
                    {cat.title[language]}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Contact Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-[#F4C542]">
              {t.contactTitle}
            </h3>
            <div className="font-ui mt-4 space-y-3 text-xs leading-relaxed text-[#FFF9ED]/90">
              <div className="group flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4C542] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110" />
                <span>{t.officeSummary}</span>
              </div>
              <div className="group flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F4C542] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
                <a
                  href={`tel:${BUSINESS_CONTACT.primaryMobileE164}`}
                  onClick={() => onPlaySound?.('click')}
                  className="transition-all duration-200 hover:translate-x-0.5 hover:text-[#F4C542]"
                >
                  +91 {BUSINESS_CONTACT.primaryMobileDisplay}
                </a>
              </div>
              {BUSINESS_CONTACT.additionalMobiles.map((m) => (
                <div key={m.tel} className="group flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#F4C542]/85 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
                  <a
                    href={`tel:${m.tel}`}
                    onClick={() => onPlaySound?.('click')}
                    className="transition-all duration-200 hover:translate-x-0.5 hover:text-[#F4C542]"
                  >
                    +91 {m.display}
                  </a>
                </div>
              ))}
              <div className="group flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F4C542] transition-transform duration-200 group-hover:scale-110" />
                <a
                  href={`mailto:${BUSINESS_CONTACT.email}`}
                  onClick={() => onPlaySound?.('click')}
                  className="break-all transition-all duration-200 hover:translate-x-0.5 hover:text-[#F4C542]"
                >
                  {BUSINESS_CONTACT.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright Row with discreet text-only Mute/Unmute setting (no sound/music icon) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="font-ui mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#F4C542]/30 pt-5 text-xs text-[#FFF9ED]/80 sm:flex-row"
        >
          <p className="text-center sm:text-left">{t.copyright}</p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleMuted}
              aria-pressed={muted}
              className="text-[11px] font-medium tracking-wide text-[#FFF9ED]/70 underline-offset-4 transition-colors hover:text-[#F4C542] hover:underline"
            >
              {language === 'ta'
                ? muted
                  ? 'ஒலி: நிறுத்தம்'
                  : 'ஒலி: இயக்கம்'
                : muted
                  ? 'UI Audio: Off'
                  : 'UI Audio: On'}
            </button>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#F4C542]/60 px-3.5 py-1.5 font-semibold text-[#F4C542] transition-colors hover:bg-[#F4C542] hover:text-[#282323]"
            >
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>{t.backToTop}</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
