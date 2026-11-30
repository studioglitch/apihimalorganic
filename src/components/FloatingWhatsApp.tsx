'use client';

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '@/context/LanguageContext';

export default function FloatingWhatsApp() {
  const { lang } = useLanguage();

  return (
    <aside
      aria-label={lang === 'ne' ? 'ह्वाट्सएप सम्पर्क' : 'WhatsApp Support'}
      className="fixed bottom-6 right-5 z-40 flex items-center group pointer-events-auto"
    >
      {/* Tooltip on hover/focus */}
      <div className="hidden sm:block mr-2.5 rounded-full bg-[#244C38] px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg border border-[#C9A45C]/40 opacity-90 transition-all group-hover:opacity-100 group-hover:scale-105">
        <span className="text-[#C9A45C]">● </span>
        {lang === 'ne' ? 'ह्वाट्सएपमा कुरा गर्नुहोस्' : 'Chat on WhatsApp'}
      </div>

      <a
        href="https://wa.me/9779865874683?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%20%E0%A4%85%E0%A4%AA%E0%A4%BF%20%E0%A4%B9%E0%A4%BF%E0%A4%AE%E0%A4%BE%E0%A4%B2%20%E0%A4%85%E0%A4%B0%E0%A5%8D%E0%A4%97%E0%A4%BE%E0%A4%A8%E0%A4%BF%E0%A4%95!%20%E0%A4%AE%20%E0%A4%89%E0%A4%A4%E0%A5%8D%E0%A4%AA%E0%A4%BE%E0%A4%A6%E0%A4%A8%E0%A4%B9%E0%A4%B0%E0%A5%82%E0%A4%AC%E0%A4%BE%E0%A4%B0%E0%A5%87%20%E0%A4%AC%E0%A5%81%E0%A4%9D%E0%A5%8D%E0%A4%A8%20%E0%A4%9A%E0%A4%BE%E0%A4%B9%E0%A4%A8%E0%A5%8D%E0%A4%9B%E0%A5%81%E0%A5%A4"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#1EBE5D] hover:scale-110 active:scale-95 transition-all duration-300 ring-4 ring-[#25D366]/20"
        aria-label="Chat with Api Himal Organic on WhatsApp"
      >
        <FaWhatsapp className="text-2xl sm:text-3xl" />
      </a>
    </aside>
  );
}
