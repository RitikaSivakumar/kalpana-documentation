import { MotionConfig } from 'framer-motion';
import IntroAnimation from './components/IntroAnimation';
import Home from './pages/Home';
import { useLanguage } from './hooks/useLanguage';
import { useSound } from './hooks/useSound';
import { translations } from './data/translations';

export default function App() {
  const { language, setLanguage } = useLanguage();
  const { soundEnabled, ambientEnabled, toggleSound, toggleAmbient, playSound } = useSound();
  const t = translations[language];

  return (
    <MotionConfig reducedMotion="user">
      <IntroAnimation
        t={t.intro}
        language={language}
        soundEnabled={soundEnabled}
        ambientEnabled={ambientEnabled}
        onToggleSound={toggleSound}
        onToggleAmbient={toggleAmbient}
        onPlaySound={playSound}
      />
      <Home
        language={language}
        onLanguageChange={setLanguage}
        soundEnabled={soundEnabled}
        ambientEnabled={ambientEnabled}
        onToggleSound={toggleSound}
        onToggleAmbient={toggleAmbient}
        onPlaySound={playSound}
        t={t}
      />
    </MotionConfig>
  );
}
