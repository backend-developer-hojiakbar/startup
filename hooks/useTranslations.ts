import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { translations, LanguageCode } from '../lib/translations';

// A simple 'get' function to avoid adding a new dependency like lodash.
const get = (obj: any, path: string, defaultValue?: any): string => {
  const keys = path.split('.');
  let result = obj;
  for (const key of keys) {
    result = result?.[key];
    if (result === undefined) {
      return defaultValue;
    }
  }
  return result ?? defaultValue;
};


export const useTranslations = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslations must be used within a LanguageProvider');
  }
  const { language, setLanguage } = context;

  const t = (key: string, replacements?: Record<string, string>): string => {
    const langTranslations = translations[language] || translations.uz;
    let value = get(langTranslations, key, key);

    if (value === key) {
      console.warn(`Translation key "${key}" not found for language "${language}"`);
      // Fallback to 'uz' if not found in the current language
      const fallbackValue = get(translations.uz, key, key);
      value = fallbackValue;
    }
    
    if (replacements) {
        Object.keys(replacements).forEach(placeholder => {
            value = value.replace(`{${placeholder}}`, replacements[placeholder]);
        });
    }

    return value;
  };

  return { t, language, setLanguage };
};
