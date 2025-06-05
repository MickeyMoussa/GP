'use client';

import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

interface LanguageSwitcherProps {
  className?: string;
  mobile?: boolean;
}

export default function LanguageSwitcher({ className = '', mobile = false }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  if (mobile) {
    return (
      <div className={`flex items-center justify-center gap-2 mt-4 ${className}`}>
        <button
          onClick={() => setLanguage('ar')}
          className={`px-4 py-2 rounded-lg text-sm font-cairo transition-all duration-300 ${
            language === 'ar'
              ? 'bg-paradise text-white shadow-lg'
              : 'bg-gray-800/30 text-gray-300 hover:bg-gray-700/40'
          }`}
        >
          العربية
        </button>
        <button
          onClick={() => setLanguage('en')}
          className={`px-4 py-2 rounded-lg text-sm font-cairo transition-all duration-300 ${
            language === 'en'
              ? 'bg-paradise text-white shadow-lg'
              : 'bg-gray-800/30 text-gray-300 hover:bg-gray-700/40'
          }`}
        >
          English
        </button>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-1 bg-gray-800/30 rounded-full p-1 ${className}`}>
      <button
        onClick={() => setLanguage('ar')}
        className={`px-3 py-1.5 rounded-full text-sm font-cairo transition-all duration-300 ${
          language === 'ar'
            ? 'bg-paradise text-white shadow-lg'
            : 'text-gray-300 hover:text-white'
        }`}
      >
        ع
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 rounded-full text-sm font-cairo transition-all duration-300 ${
          language === 'en'
            ? 'bg-paradise text-white shadow-lg'
            : 'text-gray-300 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}