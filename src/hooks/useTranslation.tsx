import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Language, TranslationKeys } from '../types';
import { translationsEn } from '../data/translations/en';
import { translationsId } from '../data/translations/id';

type TranslationContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationKeys;
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const translations: Record<Language, TranslationKeys> = {
  en: translationsEn,
  id: translationsId,
};

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('th-language') as Language) || 'en';
    }
    return 'en';
  });

  const t = translations[language];

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('th-language', lang);
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}