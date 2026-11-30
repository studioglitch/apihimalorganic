'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { 
  MdLocationOn, 
  MdPhone, 
  MdEmail, 
  MdAccessTime, 
  MdVerified
} from 'react-icons/md';
import { FaFacebook, FaWhatsapp } from 'react-icons/fa6';

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-stone-200 bg-[#1f4231] text-stone-200">
      {/* Upper Footer: Mountain Trust Badge Row */}
      <div className="border-b border-white/10 bg-[#173225] py-6">
        <div className="himal-container flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <MdVerified className="text-xl text-[#C9A45C]" />
            <span className="font-semibold text-white">
              {lang === 'ne'
                ? '१००% नेपाली कृषि उत्पादन र स्थानीय स्रोतलाई प्राथमिकता'
                : 'Prioritizing 100% Nepali Agriculture & Local Sourcing'}
            </span>
          </div>

          <div className="flex items-center gap-6 text-stone-300">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A45C]"></span>
              {lang === 'ne' ? 'काठमाडौं उपत्यका डेलिभरी' : 'Kathmandu Valley Delivery'}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A45C]"></span>
              {lang === 'ne' ? 'क्यास अन डेलिभरी' : 'Cash on Delivery'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="himal-container py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#C9A45C] bg-white p-0.5">
                <Image
                  src="/logo.png"
                  alt="Api Himal Organic Logo"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading">
                  {lang === 'ne' ? 'अपि हिमाल अर्गानिक' : 'Api Himal Organic'}
                </h3>
                <p className="text-[11px] text-[#C9A45C]">
                  {t('tagline')}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed">
              {t('brand_message')}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/apihimalorganic/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#1877F2] hover:text-white transition-colors"
                aria-label="Facebook Page"
              >
                <FaFacebook size={18} />
              </a>
              <a
                href="https://wa.me/9779865874683"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#25D366] hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              {t('footer_quick_links')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-[#C9A45C] transition-colors">
                  {t('nav_home')}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#C9A45C] transition-colors">
                  {t('nav_products')}
                </Link>
              </li>
              <li>
                <Link href="/wholesale" className="hover:text-[#C9A45C] transition-colors">
                  {t('nav_wholesale')}
                </Link>
              </li>
              <li>
                <Link href="/story" className="hover:text-[#C9A45C] transition-colors">
                  {t('nav_story')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C9A45C] transition-colors">
                  {t('nav_contact')}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#C9A45C] transition-colors">
                  {t('nav_admin')} (Store Manager)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              {lang === 'ne' ? 'उत्पादन वर्गहरू' : 'Categories'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/products?category=fruits" className="hover:text-[#C9A45C] transition-colors">
                  {t('cat_fruits')}
                </Link>
              </li>
              <li>
                <Link href="/products?category=vegetables" className="hover:text-[#C9A45C] transition-colors">
                  {t('cat_vegetables')}
                </Link>
              </li>
              <li>
                <Link href="/products?category=himalayan" className="hover:text-[#C9A45C] transition-colors">
                  {t('cat_himalayan')}
                </Link>
              </li>
              <li>
                <Link href="/products?category=pulses_grains" className="hover:text-[#C9A45C] transition-colors">
                  {t('cat_pulses_grains')}
                </Link>
              </li>
              <li>
                <Link href="/products?category=herbs_spices" className="hover:text-[#C9A45C] transition-colors">
                  {t('cat_herbs_spices')}
                </Link>
              </li>
              <li>
                <Link href="/products?category=ayurvedic" className="hover:text-[#C9A45C] transition-colors">
                  {t('cat_ayurvedic')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Store Location & Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              {t('footer_contact_info')}
            </h4>
            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <MdLocationOn className="shrink-0 text-base text-[#C9A45C] mt-0.5" />
                <span>{t('footer_store_loc')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MdPhone className="shrink-0 text-base text-[#C9A45C]" />
                <a href="tel:+9779865874683" className="hover:text-white font-medium">
                  +977 9865874683
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FaWhatsapp className="shrink-0 text-base text-[#25D366]" />
                <a
                  href="https://wa.me/9779865874683"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366]"
                >
                  +977 9865874683
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MdEmail className="shrink-0 text-base text-[#C9A45C]" />
                <a
                  href="mailto:apihimalorganicghar@gmail.com"
                  className="hover:text-white truncate"
                >
                  apihimalorganicghar@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <MdAccessTime className="shrink-0 text-base text-[#C9A45C] mt-0.5" />
                <span>{t('footer_opening_hours')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#162f22] py-4 text-xs text-stone-400">
        <div className="himal-container flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {lang === 'ne' ? 'अपि हिमाल अर्गानिक' : 'Api Himal Organic'}. {t('footer_rights')}
          </p>
          <div className="flex items-center gap-4 text-stone-400">
            <Link href="/privacy-policy" className="hover:text-[#C9A45C]">
              {t('footer_privacy')}
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-[#C9A45C]">
              {t('footer_terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
