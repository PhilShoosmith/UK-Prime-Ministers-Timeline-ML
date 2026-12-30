/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, translations } from '../translations';
import { applySeoForLanguage, SUPPORTED_LANGUAGES } from '../services/seoService';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations['en']) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function isSupportedLanguage(value: string | null | undefined): value is Language {
  return !!value && SUPPORTED_LANGUAGES.includes(value as Language);
}

function getInitialLanguage(): Language {
  try {
    // 1. Explicit URL query parameter (?lang=fr) takes highest priority for SEO & deep links
    if (typeof window !== 'undefined' && window.location?.search) {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang')?.toLowerCase().split('-')[0];
      if (isSupportedLanguage(urlLang)) {
        return urlLang;
      }
    }

    // 2. Saved user preference
    const saved = localStorage.getItem('ukpm_language');
    if (isSupportedLanguage(saved)) {
      return saved;
    }

    // 3. Browser preferred language prefix
    if (typeof navigator !== 'undefined' && navigator.language) {
      const browserPrefix = navigator.language.toLowerCase().split('-')[0];
      if (isSupportedLanguage(browserPrefix)) {
        return browserPrefix;
      }
    }
  } catch {
    // ignore
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('ukpm_language', lang);
    } catch {
      // ignore
    }
    try {
      if (typeof window !== 'undefined' && window.history?.replaceState) {
        const url = new URL(window.location.href);
        if (lang === 'en') {
          url.searchParams.delete('lang');
        } else {
          url.searchParams.set('lang', lang);
        }
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    applySeoForLanguage(language);
  }, [language]);

  const t = (key: keyof typeof translations['en']) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
