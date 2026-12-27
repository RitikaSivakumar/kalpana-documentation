import { MotionConfig } from 'framer-motion';
import IntroAnimation from './components/IntroAnimation';
import Home from './pages/Home';
import { useLanguage } from './hooks/useLanguage';
import { useSound } from './hooks/useSound';
import { translations } from './data/translations';

export default function App() {
  const { language, setLanguage } = useLanguage();
  const { playSound } = useSound();
  const t = translations[language];

  return (
    <MotionConfig reducedMotion="user">
      <IntroAnimation t={t.intro} language={language} onPlaySound={playSound} />
      <Home
        language={language}
        onLanguageChange={setLanguage}
        onPlaySound={playSound}
        t={t}
      />
    </MotionConfig>
  );
}
