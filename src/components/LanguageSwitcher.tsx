import { motion } from 'framer-motion';
import type { Language } from '../hooks/useLanguage';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (lang: Language) => void;
  compact?: boolean;
}

export default function LanguageSwitcher({
  language,
  onChange,
  compact = false,
}: LanguageSwitcherProps) {
  const layoutId = compact ? 'lang-active-pill-mobile' : 'lang-active-pill-desktop';

  return (
    <div
      className="relative inline-flex items-center rounded-full border border-[#F4C542] bg-[#FFF9ED] p-0.5 shadow-sm transition-shadow duration-300 hover:shadow-[0_0_14px_rgba(244,197,66,0.35)]"
      role="group"
      aria-label="Language switcher"
    >
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`relative z-10 rounded-full font-semibold tracking-wide transition-colors duration-200 ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
        } ${language === 'en' ? 'text-[#FFFFFF]' : 'text-[#790D26] hover:text-[#B5123A]'}`}
      >
        {language === 'en' && (
          <motion.span
            layoutId={layoutId}
            transition={{ type: 'spring', stiffness: 440, damping: 30 }}
            className="absolute inset-0 -z-10 rounded-full bg-[#B5123A] shadow-[0_2px_10px_rgba(181,18,58,0.3)]"
          />
        )}
        ENGLISH
      </motion.button>

      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => onChange('ta')}
        aria-pressed={language === 'ta'}
        className={`relative z-10 rounded-full font-semibold transition-colors duration-200 ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
        } ${language === 'ta' ? 'text-[#FFFFFF]' : 'text-[#790D26] hover:text-[#B5123A]'}`}
      >
        {language === 'ta' && (
          <motion.span
            layoutId={layoutId}
            transition={{ type: 'spring', stiffness: 440, damping: 30 }}
            className="absolute inset-0 -z-10 rounded-full bg-[#B5123A] shadow-[0_2px_10px_rgba(181,18,58,0.3)]"
          />
        )}
        தமிழ்
      </motion.button>
    </div>
  );
}
