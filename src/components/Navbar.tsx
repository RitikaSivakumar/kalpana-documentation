import { useState, useEffect } from 'react';
import { Menu, X, Volume2, VolumeX, Music } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import type { Language } from '../hooks/useLanguage';
import type { Translations } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  soundEnabled: boolean;
  ambientEnabled: boolean;
  onToggleSound: () => void;
  onToggleAmbient: () => void;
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
  'locations',
  'contact',
];

export default function Navbar({
  language,
  onLanguageChange,
  soundEnabled,
  ambientEnabled,
  onToggleSound,
  onToggleAmbient,
  onPlaySound,
  t,
  brandName,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section via IntersectionObserver for smooth indicator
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

  const navLinks: {
    id: string;
    label: string;
    href: string;
    sectionMatch: string;
  }[] = [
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
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#F4C542]/70 shadow-soft'
          : 'bg-[#FFFFFF] border-b border-[#F4C542]/40'
      }`}
    >
      {/* Slim Animated Golden-Burgundy Top Brand Strip */}
      <div className="golden-bar-shimmer h-1 w-full" aria-hidden="true" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <motion.a
          href="#home"
          onClick={() => onPlaySound('nav')}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="flex min-w-0 items-center gap-3 focus:outline-none"
          aria-label={brandName}
        >
          <Logo className="h-10 w-auto sm:h-12" />
          <div className="hidden min-w-0 sm:block">
            <p className="font-ui truncate text-[11px] font-medium text-[#790D26]/85">
              {t.brandSubtitle}
            </p>
          </div>
        </motion.a>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.sectionMatch ||
              (link.id === 'contact' && activeSection === 'locations');

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className={`font-ui group relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#B5123A]'
                    : 'text-[#282323] hover:bg-[#FFF9ED] hover:text-[#B5123A]'
                }`}
              >
                <span>{link.label}</span>
                {/* Hover underline animation */}
                <span
                  className={`pointer-events-none absolute left-2.5 right-2.5 bottom-1 h-[2px] origin-left rounded-full bg-[#F4C542] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Sound Toggle + Ambient Music Toggle + Language Switcher + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <motion.button
            type="button"
            onClick={onToggleAmbient}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-pressed={ambientEnabled}
            aria-label={ambientEnabled ? 'Pause ambient music' : 'Play ambient music'}
            title={
              ambientEnabled
                ? language === 'ta'
                  ? 'பின்னணி இசையை நிறுத்த'
                  : 'Ambient music ON (click to pause)'
                : language === 'ta'
                  ? 'மென்மையான பின்னணி இசையை இயக்க'
                  : 'Ambient music OFF (optional)'
            }
            className={`hidden h-9 w-9 items-center justify-center rounded-full border transition-colors sm:inline-flex ${
              ambientEnabled
                ? 'border-[#790D26] bg-[#790D26] text-[#F4C542]'
                : 'border-[#F4C542]/80 bg-[#FFF9ED] text-[#790D26] hover:bg-[#F4C542]/30'
            }`}
          >
            <Music className="h-4 w-4" />
          </motion.button>

          <motion.button
            type="button"
            onClick={onToggleSound}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label={soundEnabled ? 'Mute UI sounds' : 'Enable UI sounds'}
            title={
              soundEnabled
                ? language === 'ta'
                  ? 'ஒலியை நிறுத்த'
                  : 'Sound ON (click to mute)'
                : language === 'ta'
                  ? 'மென்மையான ஒலியை இயக்க'
                  : 'Sound OFF (click to enable)'
            }
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              soundEnabled
                ? 'border-[#B5123A] bg-[#B5123A] text-[#F4C542]'
                : 'border-[#F4C542] bg-[#FFF9ED] text-[#790D26] hover:bg-[#F4C542]/30'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </motion.button>

          <div className="hidden sm:block">
            <LanguageSwitcher language={language} onChange={handleLangChange} />
          </div>
          <div className="sm:hidden">
            <LanguageSwitcher language={language} onChange={handleLangChange} compact />
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              onPlaySound('click');
              setMenuOpen((prev) => !prev);
            }}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#F4C542]/70 bg-[#FFF9ED] text-[#790D26] transition-colors hover:bg-[#F4C542]/25"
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
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            className="xl:hidden overflow-hidden border-t border-[#F4C542]/45 bg-[#FFFFFF]"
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
    </header>
  );
}
