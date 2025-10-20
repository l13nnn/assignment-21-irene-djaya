"use client";

import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const translations = {
  en: { title: "My App", toggleTheme: "Toggle Theme", changeLang: "Change Language" },
  id: { title: "Aplikasi Saya", toggleTheme: "Ubah Tema", changeLang: "Ubah Bahasa" },
};

export const Header = () => {
  const { toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];

  return (
    <header style={{ padding: '10px', borderBottom: '1px solid gray', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1>{t.title}</h1>
      <div>
        <button onClick={toggleTheme} style={{ marginRight: '10px', backgroundColor: 'blue', color: 'white', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>
          {t.toggleTheme}
        </button>
        <button onClick={toggleLanguage} style={{ marginRight: '10px', backgroundColor: 'green', color: 'white', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>
          {t.changeLang} ({language === 'en' ? 'ID' : 'EN'})
        </button>
      </div>
    </header>
  );
};