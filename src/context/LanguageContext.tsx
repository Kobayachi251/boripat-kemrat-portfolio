import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'EN' | 'TH';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('portfolio_lang');
    return (stored === 'TH' || stored === 'EN') ? stored : 'TH'; // Default to TH as user requested Thai button
  });

  const toggleLanguage = () => {
    setLanguageState((prev) => {
      const next = prev === 'EN' ? 'TH' : 'EN';
      localStorage.setItem('portfolio_lang', next);
      return next;
    });
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('portfolio_lang', lang);
  };

  useEffect(() => {
    document.documentElement.className = language === 'TH' ? 'lang-th' : 'lang-en';
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
