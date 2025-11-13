import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { LanguageCode } from '../lib/translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    try {
      const savedLang = localStorage.getItem('language');
      return (savedLang as LanguageCode) || 'uz';
    } catch {
      return 'uz';
    }
  });

  const setLanguage = (lang: LanguageCode) => {
    try {
      localStorage.setItem('language', lang);
      window.location.reload();
    } catch (e) {
      console.error("Could not save language to localStorage", e);
      // Fallback in case localStorage fails - update state for the current session.
      setLanguageState(lang);
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
