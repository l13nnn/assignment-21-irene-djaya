"use client";

import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export const Footer = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <footer style={{ padding: '10px', borderTop: '1px solid gray', textAlign: 'center' }}>
      Current Theme: {theme.toUpperCase()} | Current Language: {language.toUpperCase()}
    </footer>
  );
};