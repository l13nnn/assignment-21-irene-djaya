"use client";

import React from 'react';
import { GlobalProvider } from './context/GlobalProvider';
import { useTheme } from './context/ThemeContext'; 
import { Header } from './components/Header';
import { Content } from './components/Content';
import { Footer } from './components/Footer';

const ThemedApp = () => {
  const { theme } = useTheme();

  const style = {
    backgroundColor: theme === 'light' ? 'white' : 'black',
    color: theme === 'light' ? 'black' : 'white',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    transition: 'background-color 0.3s, color 0.3s'
  };

  return (
    <div style={style}>
      <Header />
      <Content />
      <Footer />
    </div>
  );
};

function Page() {
  return (
    <GlobalProvider>
      <ThemedApp />
    </GlobalProvider>
  );
}

export default Page;