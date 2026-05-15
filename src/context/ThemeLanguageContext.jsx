import React, { createContext, useContext, useState, useEffect } from 'react';
import { getTranslation } from '../utils/translations';

const ThemeLanguageContext = createContext();

export const useThemeLanguage = () => useContext(ThemeLanguageContext);

export const useTranslation = () => {
  const { language } = useThemeLanguage();
  return {
    t: (key) => getTranslation(language, key),
    language
  };
};

export const ThemeLanguageProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');

  // Initialize language from local storage and force dark theme
  useEffect(() => {
    document.documentElement.classList.add('dark');
    localStorage.setItem('rythu_theme', 'dark');

    const storedLang = localStorage.getItem('rythu_lang');
    if (storedLang) {
      setLanguage(storedLang);
    }
  }, []);

  const toggleTheme = () => {
    // Disabled: App is now strictly Dark Mode
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('rythu_lang', lang);
  };

  return (
    <ThemeLanguageContext.Provider value={{ theme, toggleTheme, language, changeLanguage }}>
      {children}
    </ThemeLanguageContext.Provider>
  );
};
