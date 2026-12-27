import { motion, useReducedMotion } from 'framer-motion';
import ScrollProgress from '../components/ScrollProgress';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import HelpingBellTrust from '../components/HelpingBellTrust';
import BniGallery from '../components/BniGallery';
import Locations from '../components/Locations';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import BackToTopButton from '../components/BackToTopButton';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';
import type { Translations } from '../data/translations';

interface HomeProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  muted: boolean;
  onToggleMuted: () => void;
  onPlaySound: (effect: SoundEffect) => void;
  t: Translations;
}

export default function Home({
  language,
  onLanguageChange,
  muted,
  onToggleMuted,
  onPlaySound,
  t,
}: HomeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FFFFFF] text-[#282323]">
      <ScrollProgress />

      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        onPlaySound={onPlaySound}
        t={t.nav}
        brandName={t.intro.brandName}
      />

      <motion.main
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <Hero t={t.hero} onPlaySound={onPlaySound} />
        <About t={t.about} onPlaySound={onPlaySound} />
        <Services language={language} t={t.services} onPlaySound={onPlaySound} />
        <WhyChooseUs t={t.whyUs} onPlaySound={onPlaySound} />
        <HelpingBellTrust language={language} t={t.trust} onPlaySound={onPlaySound} />
        <BniGallery language={language} t={t.bniGallery} onPlaySound={onPlaySound} />
        <Locations t={t.locations} onPlaySound={onPlaySound} />
        <Contact t={t.contact} onPlaySound={onPlaySound} />
      </motion.main>

      <Footer
        language={language}
        brandName={t.intro.brandName}
        nav={t.nav}
        t={t.footer}
        whatsappGreeting={t.contact.whatsappGreeting}
        muted={muted}
        onToggleMuted={onToggleMuted}
        onPlaySound={onPlaySound}
      />

      <BackToTopButton label={t.footer.backToTop} onPlaySound={onPlaySound} />
      <WhatsAppButton
        message={t.contact.whatsappGreeting}
        tooltip={t.contact.whatsappTooltip}
        onPlaySound={onPlaySound}
      />
    </div>
  );
}
