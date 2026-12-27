import { useState, useEffect, useCallback } from 'react';

export type Language = 'en' | 'ta';

const STORAGE_KEY = 'kalpana_doc_language';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ta') return saved;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'en';
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  }, [language, setLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.body.classList.remove('lang-en', 'lang-ta');
    document.body.classList.add(language === 'ta' ? 'lang-ta' : 'lang-en');
    document.title =
      language === 'ta'
        ? 'கல்பனா டாக்குமெண்டேஷன் | பொள்ளாச்சி ஆவணப் பணிகள், ரியல் எஸ்டேட் சேவைகள் & 100+ சட்டப் பணிகள்'
        : 'Kalpana Documentation | Documentation Works, Real Estate Services & 100+ Legal Works';
  }, [language]);

  return {
    language,
    setLanguage,
    toggleLanguage,
    isTamil: language === 'ta',
  };
}
