import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import IntroAnimation from './components/IntroAnimation';
import Home from './pages/Home';
import { useLanguage } from './hooks/useLanguage';
import { useSound } from './hooks/useSound';
import { translations } from './data/translations';

export default function App() {
  const { language, setLanguage } = useLanguage();
  const { muted, toggleMuted, playSound } = useSound();
  const t = translations[language];

  // Always start at the very top Hero section on fresh open or refresh
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Screen-reader / keyboard-only accessible mute setting (no visible navbar icons) */}
      <button
        type="button"
        onClick={toggleMuted}
        aria-pressed={muted}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:border-2 focus:border-[#F4C542] focus:bg-[#790D26] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FFFFFF] focus:shadow-elevated"
      >
        {muted
          ? language === 'ta'
            ? 'இடைமுக ஒலிகளை இயக்க'
            : 'Enable interaction sounds'
          : language === 'ta'
            ? 'இடைமுக ஒலிகளை நிறுத்த'
            : 'Mute interaction sounds'}
      </button>

      <IntroAnimation t={t.intro} language={language} onPlaySound={playSound} />
      <Home
        language={language}
        onLanguageChange={setLanguage}
        onPlaySound={playSound}
        muted={muted}
        onToggleMuted={toggleMuted}
        t={t}
      />
    </MotionConfig>
  );
}
