"use client";

import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const messages = {
  en: "Welcome to My App!",
  id: "Selamat Datang di Aplikasi Saya!",
};

export const Content = () => {
  const { language } = useLanguage();

  return (
    <main style={{ padding: '10px', flexGrow: 1 }}>
      <h2>{messages[language]}</h2>
    </main>
  );
};