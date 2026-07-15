import React, { createContext, useState, useContext } from 'react';
import { I18nManager } from 'react-native';
import { translations, Language } from '../utils/translations';

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.fr) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Par défaut, on commence en français
  const [language, setLanguageState] = useState<Language>('fr');

  const setLanguage = async (lang: Language) => {
    setLanguageState(lang);
    
    // Gérer l'affichage de droite à gauche (RTL) pour l'arabe
    const isRTL = lang === 'ar';
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.allowRTL(isRTL);
      I18nManager.forceRTL(isRTL);
    }
  };

  const t = (key: keyof typeof translations.fr) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage doit être utilisé avec LanguageProvider');
  }
  return context;
}
