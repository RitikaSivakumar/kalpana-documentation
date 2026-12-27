import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onPlaySound: (effect: SoundEffect) => void;
  t: Translations['nav'];
  brandName: string;
}

const SECTION_IDS = [
  'home',
  'about',
  'services',
  'real-estate',
  'documentation',
  'legal-works',
  'helping-bell-trust',
  'locations',
  'contact',
];

/**
 * Header / Navigation layout:
 * - LEFT:   Transparent BNI logo (secondary partner emblem)
 * - CENTER: Navigation links (desktop)
 * - RIGHT:  Audio/language controls + Primary transparent Kalpana Documentation logo
 */
export default function Navbar({
  language,
  onLanguageChange,
  onPlaySound,
  t,
  brandName,
}: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: 'home', label: t.home, href: '#home', sectionMatch: 'home' },
    { id: 'about', label: t.about, href: '#about', sectionMatch: 'about' },
    { id: 'services', label: t.services, href: '#services', sectionMatch: 'services' },
    {
      id: 'real-estate',
      label: t.realEstate,
      href: '#real-estate',
      sectionMatch: 'real-estate',
    },
    {
      id: 'documentation',
      label: t.documentation,
      href: '#documentation',
      sectionMatch: 'documentation',
    },
    {
      id: 'legal-works',
      label: t.legalWorks,
      href: '#legal-works',
      sectionMatch: 'legal-works',
    },
    {
      id: 'helping-bell-trust',
      label: t.trust,
      href: '#helping-bell-trust',
      sectionMatch: 'helping-bell-trust',
    },
    { id: 'contact', label: t.contact, href: '#contact', sectionMatch: 'contact' },
  ];

  const handleLinkClick = () => {
    onPlaySound('nav');
    setMenuOpen(false);
  };

  const handleLangChange = (lang: Language) => {
    if (lang !== language) {
      onPlaySound('lang');
      onLanguageChange(lang);
    }
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F4C542]/75 bg-[#FFFFFF]/95 shadow-[0_6px_24px_rgba(121,13,38,0.08)] backdrop-blur-md'
          : 'border-b border-[#F4C542]/40 bg-[#FFFFFF]/98'
      }`}
    >
      {/* Slim Animated Golden-Burgundy Top Strip */}
      <div className="golden-bar-shimmer h-1 w-full" aria-hidden="true" />

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 transition-all duration-300 sm:gap-3 sm:px-6 lg:px-8 ${
          scrolled ? 'py-2' : 'py-2.5'
        }`}
      >
        {/* LEFT SIDE: Static Transparent BNI Logo */}
        <motion.a
          href="#home"
          onClick={() => onPlaySound('nav')}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -1 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="flex shrink-0 items-center rounded-md transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
          aria-label="BNI Member"
        >
          <img
            src={BUSINESS_CONTACT.images.bniLogo}
            alt="BNI Logo"
            width={435}
            height={177}
            draggable={false}
            className="h-5 w-auto select-none bg-transparent object-contain sm:h-6 md:h-7"
          />
        </motion.a>

        {/* CENTER: Staggered Desktop Navigation with Sliding Golden Active Underline */}
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary navigation">
          {navLinks.map((link, idx) => {
            const isActive =
              activeSection === link.sectionMatch ||
              (link.id === 'contact' && activeSection === 'locations');

            return (
              <motion.a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.36,
                  delay: 0.06 + idx * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                className={`font-ui group relative whitespace-nowrap rounded-md px-2 py-2 text-[12.5px] font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] ${
                  isActive
                    ? 'text-[#B5123A]'
                    : 'text-[#282323] hover:bg-[#FFF9ED] hover:text-[#B5123A]'
                }`}
              >
                <span>{link.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="pointer-events-none absolute bottom-1 left-2 right-2 h-[2px] rounded-full bg-[#F4C542]"
                  />
                ) : (
                  <span className="pointer-events-none absolute bottom-1 left-2 right-2 h-[2px] origin-left scale-x-0 rounded-full bg-[#F4C542]/80 transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </motion.a>
            );
          })}
        </nav>

        {/* RIGHT SIDE: Language Switcher + Primary Transparent Kalpana Documentation Logo */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="hidden md:block">
            <LanguageSwitcher language={language} onChange={handleLangChange} />
          </div>
          <div className="md:hidden">
            <LanguageSwitcher language={language} onChange={handleLangChange} compact />
          </div>

          <span className="hidden h-7 w-px bg-[#F4C542]/55 sm:inline-block" aria-hidden="true" />

          {/* Primary Brand Logo — Kalpana Documentation (Transparent, Larger, Right Side) */}
          <motion.a
            href="#home"
            onClick={() => onPlaySound('nav')}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.035, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542]"
            aria-label={brandName}
          >
            <Logo className="h-9 w-auto bg-transparent sm:h-11 lg:h-12" />
          </motion.a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              onPlaySound(menuOpen ? 'menuClose' : 'menuOpen');
              setMenuOpen((prev) => !prev);
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F4C542]/70 bg-[#FFF9ED] text-[#790D26] transition-colors hover:bg-[#F4C542]/25 xl:hidden"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Animated Tablet / Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#F4C542]/45 bg-[#FFFFFF] xl:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-1 px-4 py-4 sm:grid-cols-2 sm:px-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.2 }}
                  onClick={handleLinkClick}
                  className="font-ui rounded-lg border border-transparent px-3.5 py-2.5 text-sm font-medium text-[#282323] transition-colors hover:border-[#F4C542]/60 hover:bg-[#FFF9ED] hover:text-[#B5123A]"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
