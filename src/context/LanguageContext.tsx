import React, { createContext, useState, useContext, useEffect } from 'react';

type Language = 'en' | 'is';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Simple dictionary
const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.listings': 'Listings',
    'nav.sellers': 'Sellers',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.admin': 'Admin',
    'hero.title': 'Nordic Minimalism Meets Premium Real Estate',
    'hero.subtitle': 'Discover exclusive properties in the heart of Reykjavík with Luna Laugavegur.',
    'hero.cta': 'Work with Us',
    'hero.whatsapp': 'Spjallaðu við okkur',
    'contact.title': 'Contact Us',
    'footer.rights': 'All rights reserved.',
  },
  is: {
    'nav.home': 'Heim',
    'nav.listings': 'Eignir',
    'nav.sellers': 'Seljendur',
    'nav.about': 'Um okkur',
    'nav.contact': 'Hafa samband',
    'nav.admin': 'Kerfisstjórn',
    'hero.title': 'Norræn Lágmörkun Mætir Úrvals Fasteignum',
    'hero.subtitle': 'Uppgötvaðu einstakar eignir í hjarta Reykjavíkur með Luna Laugavegur.',
    'hero.cta': 'Hafa samband',
    'hero.whatsapp': 'Spjallaðu við okkur',
    'contact.title': 'Hafa samband',
    'footer.rights': 'Allur réttur áskilinn.',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Check path or local storage for lang
    const saved = localStorage.getItem('luna_lang') as Language;
    if (saved && (saved === 'en' || saved === 'is')) {
      setLanguage(saved);
    }
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => {
      const next = prev === 'en' ? 'is' : 'en';
      localStorage.setItem('luna_lang', next);
      return next;
    });
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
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
