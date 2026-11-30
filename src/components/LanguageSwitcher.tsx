'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="inline-flex items-center rounded-full bg-white/20 p-0.5 border border-white/30 text-xs font-medium backdrop-blur-sm">
      <button
        onClick={() => setLang('ne')}
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          lang === 'ne'
            ? 'bg-[#C9A45C] text-[#244C38] font-bold shadow-sm'
            : 'text-white/90 hover:text-white'
        }`}
        title="नेपाली"
      >
        नेपाली
      </button>
      <button
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          lang === 'en'
            ? 'bg-[#C9A45C] text-[#244C38] font-bold shadow-sm'
            : 'text-white/90 hover:text-white'
        }`}
        title="English"
      >
        EN
      </button>
    </div>
  );
}
