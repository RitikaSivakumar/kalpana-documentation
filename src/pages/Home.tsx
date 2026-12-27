import ScrollProgress from '../components/ScrollProgress';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import HelpingBellTrust from '../components/HelpingBellTrust';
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
  soundEnabled: boolean;
  ambientEnabled: boolean;
  onToggleSound: () => void;
  onToggleAmbient: () => void;
  onPlaySound: (effect: SoundEffect) => void;
  t: Translations;
}

export default function Home({
  language,
  onLanguageChange,
  soundEnabled,
  ambientEnabled,
  onToggleSound,
  onToggleAmbient,
  onPlaySound,
  t,
}: HomeProps) {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#282323]">
      <ScrollProgress />

      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        soundEnabled={soundEnabled}
        ambientEnabled={ambientEnabled}
        onToggleSound={onToggleSound}
        onToggleAmbient={onToggleAmbient}
        onPlaySound={onPlaySound}
        t={t.nav}
        brandName={t.intro.brandName}
      />

      {/* Subtle fade transition when switching English <-> Tamil */}
      <main>
        <Hero language={language} t={t.hero} onPlaySound={onPlaySound} />
        <About t={t.about} />
        <Services language={language} t={t.services} onPlaySound={onPlaySound} />
        <WhyChooseUs t={t.whyUs} />
        <HelpingBellTrust t={t.trust} />
        <Locations t={t.locations} onPlaySound={onPlaySound} />
        <Contact language={language} t={t.contact} onPlaySound={onPlaySound} />
      </main>

      <Footer
        language={language}
        brandName={t.intro.brandName}
        nav={t.nav}
        t={t.footer}
        whatsappGreeting={t.contact.whatsappGreeting}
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
