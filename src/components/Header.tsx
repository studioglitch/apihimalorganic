'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import LanguageSwitcher from './LanguageSwitcher';
import { 
  MdOutlineShoppingBag, 
  MdPhone, 
  MdLocationOn, 
  MdClose, 
  MdSearch,
  MdStorefront
} from 'react-icons/md';
import { FaWhatsapp, FaBars } from 'react-icons/fa6';

export default function Header() {
  const { t, lang } = useLanguage();
  const { openCart, totalItemsCount } = useCart();
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { href: '/', label: t('nav_home') },
    { href: '/products', label: t('nav_products') },
    { href: '/wholesale', label: t('nav_wholesale') },
    { href: '/story', label: t('nav_story') },
    { href: '/contact', label: t('nav_contact') },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#244C38] text-white shadow-md">
        {/* Top Announcement Bar */}
        <div className="border-b border-white/10 bg-[#1b3a2a] py-1.5 text-xs text-stone-200">
          <div className="himal-container flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-4 text-[11px] sm:text-xs">
              <a
                href="tel:+9779865874683"
                className="flex items-center gap-1.5 transition-colors hover:text-[#C9A45C]"
              >
                <MdPhone className="text-[#C9A45C] text-sm" />
                <span className="font-semibold">+977 9865874683</span>
              </a>
              <span className="hidden opacity-40 sm:inline">|</span>
              <a
                href="https://wa.me/9779865874683"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 text-[#25D366] transition-colors hover:underline sm:flex"
              >
                <FaWhatsapp className="text-sm" />
                <span>WhatsApp Order</span>
              </a>
              <span className="hidden opacity-40 md:inline">|</span>
              <div className="hidden items-center gap-1 text-stone-300 md:flex">
                <MdLocationOn className="text-[#C9A45C] text-sm" />
                <span>{t('main_store')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <span className="text-[11px] text-stone-300 hidden xs:inline">
                {lang === 'ne' ? 'भाषा छनोट:' : 'Language:'}
              </span>
              <LanguageSwitcher />
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="himal-container py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
              aria-label="Open menu"
            >
              <FaBars className="text-xl" />
            </button>

            {/* Brand Logo & Name */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
              <div className="relative h-11 w-11 sm:h-13 sm:w-13 overflow-hidden rounded-full border-2 border-[#C9A45C] bg-white p-0.5 shadow-sm transition-transform group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="Api Himal Organic"
                  fill
                  sizes="52px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-base sm:text-xl font-bold tracking-tight text-white font-heading">
                    {lang === 'ne' ? 'अपि हिमाल अर्गानिक' : 'Api Himal Organic'}
                  </span>
                </div>
                <span className="text-[10px] sm:text-xs text-[#C9A45C] font-medium tracking-wide">
                  {lang === 'ne' ? 'विशुद्ध प्राकृतिक । स्थानीय स्रोत' : 'Pure Natural • Local Sourcing'}
                </span>
              </div>
            </Link>

            {/* Desktop Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden lg:flex relative max-w-xs xl:max-w-md flex-1 items-center mx-4"
            >
              <input
                type="text"
                placeholder={t('search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full bg-white/10 px-4 py-2 pl-10 text-sm text-white placeholder-stone-300 outline-none border border-white/20 transition-all focus:bg-white focus:text-[#303630] focus:placeholder-stone-400 focus:border-[#C9A45C]"
              />
              <MdSearch className="absolute left-3.5 text-stone-300 text-lg pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-stone-300 hover:text-white"
                >
                  <MdClose size={16} />
                </button>
              )}
            </form>

            {/* Actions: Wholesale link & Cart Button */}
            <div className="flex items-center gap-2 sm:gap-4">
              <Link
                href="/wholesale"
                className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/60 bg-[#C9A45C]/10 px-3.5 py-1.5 text-xs font-semibold text-[#F7F8F3] hover:bg-[#C9A45C] hover:text-[#244C38] transition-all"
              >
                <MdStorefront className="text-base text-[#C9A45C] group-hover:text-[#244C38]" />
                <span>{lang === 'ne' ? 'होलसेल B2B' : 'Wholesale B2B'}</span>
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                onClick={openCart}
                className="relative flex items-center gap-2 rounded-full bg-[#63845A]/30 hover:bg-[#63845A]/50 border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2 transition-all active:scale-95"
                aria-label="Open Cart"
              >
                <MdOutlineShoppingBag className="text-xl sm:text-2xl text-[#C9A45C]" />
                <span className="hidden sm:inline text-xs font-semibold">
                  {lang === 'ne' ? 'कार्ट' : 'Cart'}
                </span>
                {totalItemsCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8A1E2D] text-[11px] font-bold text-white shadow">
                    {totalItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:block border-t border-white/10 bg-[#1f4231]">
          <div className="himal-container flex items-center justify-between py-2 text-sm">
            <div className="flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-md px-3.5 py-1.5 font-medium transition-all ${
                      active
                        ? 'bg-[#244C38] text-[#C9A45C] font-semibold shadow-inner'
                        : 'text-stone-100 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs text-stone-200">
              <Link
                href="/admin"
                className="text-stone-300 hover:text-[#C9A45C] transition-colors"
              >
                {t('nav_admin')}
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-out Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="relative z-10 flex w-[85%] max-w-sm flex-col bg-[#244C38] p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/logo.png"
                  alt="Api Himal Logo"
                  width={40}
                  height={40}
                  className="rounded-full bg-white p-0.5 border border-[#C9A45C]"
                />
                <div>
                  <h3 className="text-sm font-bold font-heading">
                    {lang === 'ne' ? 'अपि हिमाल अर्गानिक' : 'Api Himal Organic'}
                  </h3>
                  <p className="text-[10px] text-[#C9A45C]">
                    विशुद्ध प्राकृतिक । स्थानीय स्रोत
                  </p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full p-1.5 text-stone-300 hover:bg-white/10 hover:text-white"
              >
                <MdClose size={22} />
              </button>
            </div>

            {/* Mobile Search Input */}
            <form onSubmit={handleSearchSubmit} className="mt-4 relative">
              <input
                type="text"
                placeholder={t('search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl bg-white/10 px-4 py-2.5 pl-10 text-sm text-white placeholder-stone-300 outline-none border border-white/20 focus:bg-white focus:text-[#303630] focus:placeholder-stone-400"
              />
              <MdSearch className="absolute left-3 top-3 text-stone-300 text-lg pointer-events-none" />
            </form>

            {/* Nav links */}
            <div className="mt-6 flex flex-col gap-1.5 text-base">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3.5 py-2.5 font-medium transition-colors ${
                      active
                        ? 'bg-[#C9A45C] text-[#244C38] font-bold'
                        : 'text-stone-100 hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 rounded-lg border border-white/20 px-3.5 py-2 text-sm text-stone-200 hover:bg-white/10"
              >
                ⚙️ {t('nav_admin')} (Admin Panel)
              </Link>
            </div>

            {/* Mobile Quick Contact */}
            <div className="mt-auto border-t border-white/15 pt-5 text-xs text-stone-300 space-y-2.5">
              <div className="flex items-center gap-2">
                <MdLocationOn className="text-[#C9A45C] text-base" />
                <span>{t('main_store')}</span>
              </div>
              <a
                href="tel:+9779865874683"
                className="flex items-center gap-2 text-white font-medium"
              >
                <MdPhone className="text-[#C9A45C] text-base" />
                <span>+977 9865874683</span>
              </a>
              <a
                href="https://wa.me/9779865874683"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#25D366] font-medium"
              >
                <FaWhatsapp className="text-base" />
                <span>WhatsApp: +977 9865874683</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
