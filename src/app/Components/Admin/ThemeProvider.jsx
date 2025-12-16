'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
  theme: 'dark',
  changeTheme: () => {}
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);

  const applyTheme = (newTheme) => {
    if (typeof window === 'undefined') return;
    
    const root = document.documentElement;
    
    if (newTheme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      applyTheme(systemTheme);
      return;
    }

    if (newTheme === 'light') {
      root.style.setProperty('--admin-bg', '#ffffff');
      root.style.setProperty('--admin-bg-secondary', '#f5f5f5');
      root.style.setProperty('--admin-text', '#1a1a1a');
      root.style.setProperty('--admin-text-secondary', '#666666');
      root.style.setProperty('--admin-border', 'rgba(0, 0, 0, 0.1)');
    } else {
      root.style.setProperty('--admin-bg', '#101210');
      root.style.setProperty('--admin-bg-secondary', '#0F110F');
      root.style.setProperty('--admin-text', '#ffffff');
      root.style.setProperty('--admin-text-secondary', '#7b7b7b');
      root.style.setProperty('--admin-border', 'rgba(255, 255, 255, 0.1)');
    }
  };

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('admin-theme', newTheme);
    }
    applyTheme(newTheme);
  };

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('admin-theme') || 'dark';
      setTheme(savedTheme);
      applyTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (mounted && theme === 'system' && typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e) => {
        applyTheme(e.matches ? 'dark' : 'light');
      };
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [mounted, theme]);

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    // Fallback if context is not available
    return { theme: 'dark', changeTheme: () => {} };
  }
  return context;
};

