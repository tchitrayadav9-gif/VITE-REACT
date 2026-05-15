import React, { createContext, useState, useContext } from 'react';
import { useThemeLanguage } from './ThemeLanguageContext';
import { getTranslation } from '../utils/translations';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const { language } = useThemeLanguage();

  const addNotification = (keyOrText, type = "info") => {
    // If the key exists in our translation dict, translate it. Otherwise use the raw text.
    const translatedText = getTranslation(language, keyOrText) === keyOrText && !translations['en'][keyOrText] 
      ? keyOrText 
      : getTranslation(language, keyOrText);
      
    setNotifications(prev => [{ id: Date.now(), text: translatedText, type, read: false, time: new Date() }, ...prev]);
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, markAllRead, unreadCount }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);

// Need to import translations for the fallback check
import { translations } from '../utils/translations';
