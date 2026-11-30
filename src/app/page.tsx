'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/ProductCard';
import { 
  MdArrowForward, 
  MdVerified, 
  MdLocalShipping, 
  MdAgriculture, 
  MdStorefront, 
  MdSpa, 
  MdPhone 
} from 'react-icons/md';
import { 
  FaWhatsapp, 
  FaLeaf, 
  FaMountain, 
  FaHandHoldingHeart, 
  FaAppleWhole, 
  FaCarrot
} from 'react-icons/fa6';
import { GiGrain } from 'react-icons/gi';

export default function HomePage() {
  const { lang, t } = useLanguage();
  const { products } = useProducts();

  // 8 Featured products for homepage grid
  const featuredProducts = products
    .filter((p) => p.featured)
    .slice(0, 8);
  const displayFeatured = featuredProducts.length === 8 ? featuredProducts : products.slice(0, 8);

  // Category list items with icons & photos
  const categoryList = [
    {
      id: 'fruits',
      titleNe: 'ताजा फलफूल',
      titleEn: 'Fresh Fruits',
      descNe: 'स्याउ, केरा, सुन्तला, किवी र मौसमी फलफूल',
      descEn: 'Apples, Bananas, Oranges, Kiwis & More',
      icon: FaAppleWhole,
      image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'vegetables',
      titleNe: 'ताजा तरकारी',
      titleEn: 'Fresh Vegetables',
      descNe: 'मुडेको आलु, रायोको साग, काउली र गोलभेँडा',
      descEn: 'Highland Potatoes, Greens, Cauliflower & Tomatoes',
      icon: FaCarrot,
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'himalayan',
      titleNe: 'हिमाली उत्पादनहरू',
      titleEn: 'Himalayan Products',
      descNe: 'शुद्ध भीर मह, प्राकृतिक शिलाजीत र गाईको अर्क',
      descEn: 'Wild Cliff Honey, Shilajit & Himalayan Ark',
      icon: FaMountain,
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'organic_foods',
      titleNe: 'प्राकृतिक खाद्यवस्तु',
      titleEn: 'Organic & Natural Foods',
      descNe: 'परम्परागत रूपमा तयार पारिएका प्राकृतिक आहार',
      descEn: 'Traditional Whole Foods & Country Goods',
      icon: FaLeaf,
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'ayurvedic',
      titleNe: 'आयुर्वेदिक तथा परम्परागत',
      titleEn: 'Ayurvedic & Traditional',
      descNe: 'अश्वगन्धा, गुर्जो, त्रिफला र पाचक ओखती',
      descEn: 'Ashwagandha, Gurjo, Triphala & Wellness',
      icon: MdSpa,
      image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'pulses_grains',
      titleNe: 'दाल तथा रैथाने अन्न',
      titleEn: 'Pulses & Lentils',
      descNe: 'मुसुरो दाल, चना दाल, कोदो र फापरको पिठो',
      descEn: 'Heirloom Lentils, Millet & Buckwheat',
      icon: GiGrain,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'herbs_spices',
      titleNe: 'जडीबुटी तथा मसला',
      titleEn: 'Herbs & Spices',
      descNe: 'जुम्ली टिमुर, इलामको सुकुमेल, ल्वाङ, बेसार र अदुवा',
      descEn: 'Jumla Timur, Cardamom, Cloves, Turmeric & Ginger',
      icon: FaLeaf,
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center bg-[#244C38] overflow-hidden">
        {/* Background photo + overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80"
            alt="Api Himal Range and Fresh Farm"
            fill
            priority
            className="object-cover object-center opacity-30 mix-blend-luminosity scale-105"
          />
          {/* Subtle gradient layers with Himalayan Forest Green */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#244C38] via-[#244C38]/90 to-[#244C38]/70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/40" />
        </div>

        {/* Subtle mountain silhouette graphic at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none opacity-20">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-14 sm:h-20 object-cover text-[#F7F8F3]">
            <path
              d="M0,64L60,69.3C120,75,240,85,360,80C480,75,600,53,720,48C840,43,960,53,1080,58.7C1200,64,1320,64,1380,64L1440,64L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="himal-container relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl text-white space-y-6">
            {/* Pill tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/40 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#F7F8F3] backdrop-blur-xs">
              <FaLeaf className="text-[#C9A45C] text-xs" />
              <span>{t('tagline')}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight sm:leading-snug text-white font-heading">
              {t('hero_headline')}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-stone-200 leading-relaxed max-w-xl font-normal">
              {t('hero_subheadline')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A45C] hover:bg-[#b89148] px-7 py-3.5 text-sm font-bold text-[#244C38] shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
              >
                <span>{t('hero_btn_products')}</span>
                <MdArrowForward size={18} />
              </Link>

              <a
                href="https://wa.me/9779865874683?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%20%E0%A4%85%E0%A4%AA%E0%A4%BF%20%E0%A4%B9%E0%A4%BF%E0%A4%AE%E0%A4%BE%E0%A4%B2%20%E0%A4%85%E0%A4%B0%E0%A5%8D%E0%A4%97%E0%A4%BE%E0%A4%A8%E0%A4%BF%E0%A4%95!%20%E0%A4%AE%20%E0%A4%85%E0%A4%B0%E0%A5%8D%E0%A4%A1%E0%A4%B0%20%E0%A4%97%E0%A4%B0%E0%A5%8D%E0%A4%A8%20%E0%A4%B8%E0%A4%AE%E0%A5%8D%E0%A4%AA%E0%A4%B0%E0%A5%8D%E0%A4%95%20%E0%A4%97%E0%A4%B0%E0%A5%8D%E0%A4%A6%E0%A5%88%E0%A4%9B%E0%A5%81%E0%A5%A4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 bg-white/10 hover:bg-white hover:text-[#244C38] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-all duration-200 active:scale-95"
              >
                <FaWhatsapp className="text-base text-[#25D366]" />
                <span>{t('hero_btn_contact')}</span>
              </a>
            </div>

            {/* Quick highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-white/15 text-xs text-stone-200">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C9A45C]/20 text-[#C9A45C]">✓</span>
                <span>नेपाली मौलिक उत्पादन</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C9A45C]/20 text-[#C9A45C]">✓</span>
                <span>काठमाडौं उपत्यका डेलिभरी</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C9A45C]/20 text-[#C9A45C]">✓</span>
                <span>रु. ३,००० मा नि:शुल्क डेलिभरी</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRO: "हामी को हौँ?" */}
      <section className="py-14 sm:py-20 bg-[#F7F8F3]">
        <div className="himal-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Box */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto aspect-4/3 w-full max-w-md overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
                  alt="Nepali Terraces and Farmers"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="rounded-full bg-[#244C38] px-3 py-1 text-xs font-semibold text-[#C9A45C]">
                    चाबहिल, काठमाडौं
                  </span>
                  <p className="mt-2 text-xs font-medium text-stone-200">
                    स्थानीय किसान र नेपाली उत्पादनको संरक्षण।
                  </p>
                </div>
              </div>

              {/* Floating decorative card */}
              <div className="absolute -bottom-5 -right-2 sm:right-4 rounded-2xl bg-white p-3.5 shadow-lg border border-stone-200/80 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#63845A]/20 text-[#244C38]">
                  <FaHandHoldingHeart size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#244C38]">
                    {lang === 'ne' ? 'इमानदार सेवा' : 'Honest Quality'}
                  </h4>
                  <p className="text-[10px] text-stone-500">
                    {lang === 'ne' ? 'कुनै नक्कली दाबी छैन' : 'No Exaggerated Claims'}
                  </p>
                </div>
              </div>
            </div>

            {/* Intro Prose */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#63845A]">
                <FaLeaf className="text-sm" />
                <span>{lang === 'ne' ? 'हाम्रो उद्देश्य र पहिचान' : 'Our Mission & Identity'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#244C38] font-heading leading-snug">
                {t('intro_title')}
              </h2>

              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {t('intro_desc_1')}
              </p>

              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {t('intro_desc_2')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                <div className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-3.5">
                  <MdAgriculture className="shrink-0 text-2xl text-[#244C38] mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-[#303630]">
                      {lang === 'ne' ? 'किसानलाई प्रत्यक्ष लाभ' : 'Direct Farmer Benefit'}
                    </h4>
                    <p className="text-[11px] text-stone-500">
                      {lang === 'ne' ? 'बिचौलिया बिना किसानबाट सिधै संकलन।' : 'Fair local sourcing without middlemen.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-3.5">
                  <MdVerified className="shrink-0 text-2xl text-[#63845A] mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-[#303630]">
                      {lang === 'ne' ? 'पारदर्शी र मौलिक' : 'Authentic & Transparent'}
                    </h4>
                    <p className="text-[11px] text-stone-500">
                      {lang === 'ne' ? 'उत्पत्ति र गुणस्तर स्पष्ट जानकारी।' : 'Clear provenance from Mustang, Jumla & beyond.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES */}
      <section className="py-14 sm:py-20 bg-white border-y border-stone-200/80">
        <div className="himal-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#63845A]">
                <FaMountain className="text-sm" />
                <span>{lang === 'ne' ? 'नेपाली उत्पादन संकलन' : 'Nepali Harvest'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#244C38] font-heading mt-1">
                {t('categories_title')}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                {t('categories_subtitle')}
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#244C38] hover:text-[#63845A] transition-colors"
            >
              <span>{t('view_all_products')}</span>
              <MdArrowForward size={16} />
            </Link>
          </div>

          {/* Grid of categories */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {categoryList.map((cat) => {
              const IconComp = cat.icon;
              return (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.id}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-[#F7F8F3] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-[#63845A]"
                >
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-stone-200">
                    <Image
                      src={cat.image}
                      alt={cat.titleEn}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-2.5 left-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#244C38] shadow-sm">
                      <IconComp size={16} />
                    </div>
                  </div>

                  <div className="p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-bold text-[#303630] group-hover:text-[#244C38] transition-colors">
                      {lang === 'ne' ? cat.titleNe : cat.titleEn}
                    </h3>
                    <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                      {lang === 'ne' ? cat.descNe : cat.descEn}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS (8 Products Grid) */}
      <section className="py-14 sm:py-20 bg-[#F7F8F3]">
        <div className="himal-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C9A45C]">
                <span className="h-2 w-2 rounded-full bg-[#C9A45C]" />
                <span>{lang === 'ne' ? 'हाम्रा मुख्य छनोटहरू' : 'Curated Fresh'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#244C38] font-heading mt-1">
                {t('featured_title')}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                {t('featured_subtitle')}
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#244C38] px-4 py-2 text-xs font-bold text-[#244C38] hover:bg-[#244C38] hover:text-white transition-all"
            >
              <span>{t('view_all_products')}</span>
              <MdArrowForward size={16} />
            </Link>
          </div>

          {/* 8 Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayFeatured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#244C38] px-8 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#1a3829] transition-all"
            >
              <span>{t('view_all_products')} (२४+ उत्पादनहरू)</span>
              <MdArrowForward size={18} className="text-[#C9A45C]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-14 sm:py-20 bg-white border-t border-stone-200/80">
        <div className="himal-container">
          <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#63845A]">
              <MdVerified className="text-sm" />
              <span>{lang === 'ne' ? 'हाम्रा विशेषताहरू' : 'Our Foundations'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#244C38] font-heading mt-1">
              {t('why_title')}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              {t('why_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* 1 */}
            <div className="flex flex-col items-center text-center rounded-2xl border border-stone-200/80 bg-[#F7F8F3] p-5 transition-transform hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#244C38] text-[#C9A45C] mb-4">
                <MdAgriculture size={24} />
              </div>
              <h3 className="text-sm font-bold text-[#303630] mb-1.5">
                {t('why_1_title')}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {t('why_1_desc')}
              </p>
            </div>

            {/* 2 */}
            <div className="flex flex-col items-center text-center rounded-2xl border border-stone-200/80 bg-[#F7F8F3] p-5 transition-transform hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#63845A] text-white mb-4">
                <FaHandHoldingHeart size={20} />
              </div>
              <h3 className="text-sm font-bold text-[#303630] mb-1.5">
                {t('why_2_title')}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {t('why_2_desc')}
              </p>
            </div>

            {/* 3 */}
            <div className="flex flex-col items-center text-center rounded-2xl border border-stone-200/80 bg-[#F7F8F3] p-5 transition-transform hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#806044] text-white mb-4">
                <FaLeaf size={20} />
              </div>
              <h3 className="text-sm font-bold text-[#303630] mb-1.5">
                {t('why_3_title')}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {t('why_3_desc')}
              </p>
            </div>

            {/* 4 */}
            <div className="flex flex-col items-center text-center rounded-2xl border border-stone-200/80 bg-[#F7F8F3] p-5 transition-transform hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A45C] text-[#244C38] mb-4">
                <MdVerified size={24} />
              </div>
              <h3 className="text-sm font-bold text-[#303630] mb-1.5">
                {t('why_4_title')}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {t('why_4_desc')}
              </p>
            </div>

            {/* 5 */}
            <div className="flex flex-col items-center text-center rounded-2xl border border-stone-200/80 bg-[#F7F8F3] p-5 transition-transform hover:-translate-y-1 col-span-1 md:col-span-3 lg:col-span-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#244C38] text-white mb-4">
                <MdLocalShipping size={24} className="text-[#C9A45C]" />
              </div>
              <h3 className="text-sm font-bold text-[#303630] mb-1.5">
                {t('why_5_title')}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {t('why_5_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR STORY */}
      <section className="py-16 sm:py-24 bg-[#244C38] text-white relative overflow-hidden">
        {/* Subtle mountain graphic overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80"
            alt="Api Himal Peak"
            fill
            className="object-cover"
          />
        </div>

        <div className="himal-container relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/40 bg-white/10 px-4 py-1 text-xs font-semibold text-[#C9A45C] backdrop-blur-xs">
              <FaMountain className="text-sm" />
              <span>{lang === 'ne' ? 'अपि हिमालको काखदेखि' : 'From the Sacred Peaks of Api'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-heading">
              {t('story_title')}
            </h2>

            <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
              {t('story_p1')}
            </p>

            <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
              {t('story_p2')}
            </p>

            <div className="pt-2">
              <Link
                href="/story"
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] hover:bg-[#b89148] px-6 py-2.5 text-xs font-bold text-[#244C38] transition-all"
              >
                <span>{lang === 'ne' ? 'हाम्रो पूरा कथा पढ्नुहोस्' : 'Read Our Full Story'}</span>
                <MdArrowForward size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHOLESALE CTA: FOR SHOPS */}
      <section className="py-14 sm:py-20 bg-[#F7F8F3]">
        <div className="himal-container">
          <div className="rounded-3xl border border-[#63845A]/30 bg-white p-6 sm:p-10 shadow-sm relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#244C38]/10 px-3 py-1 text-xs font-bold text-[#244C38]">
                  <MdStorefront className="text-base text-[#63845A]" />
                  <span>{lang === 'ne' ? 'पसल, मार्ट र रेस्टुरेन्टका लागि' : 'B2B & Retail Wholesale'}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#244C38] font-heading">
                  {t('wholesale_cta_title')}
                </h3>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-xl">
                  {t('wholesale_cta_desc')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-stone-700 pt-2">
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="text-emerald-700">✓</span>
                    <span>थोक दर (Wholesale Rates)</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="text-emerald-700">✓</span>
                    <span>नियमित आपूर्ति (Bulk Supply)</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="text-emerald-700">✓</span>
                    <span>समयमै डेलिभरी (Timely Delivery)</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <Link
                  href="/wholesale"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#244C38] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#1a3829] transition-all"
                >
                  <MdStorefront size={18} className="text-[#C9A45C]" />
                  <span>{t('wholesale_cta_btn')}</span>
                </Link>

                <a
                  href="https://wa.me/9779865874683?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87!%20%E0%A4%AE%20%E0%A4%AA%E0%A4%B8%E0%A4%B2%2F%E0%A4%B9%E0%A5%8B%E0%A4%B2%E0%A4%B8%E0%A5%87%E0%A4%B2%20%E0%A4%86%E0%A4%AA%E0%A5%82%E0%A4%B0%E0%A5%8D%E0%A4%A4%E0%A4%BF%E0%A4%95%E0%A4%BE%20%E0%A4%B2%E0%A4%BE%E0%A4%97%E0%A4%BF%20%E0%A4%AC%E0%A5%81%E0%A4%9D%E0%A5%8D%E0%A4%A8%20%E0%A4%9A%E0%A4%BE%E0%A4%B9%E0%A4%A8%E0%A5%8D%E0%A4%9B%E0%A5%81%E0%A5%A4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] px-6 py-3 text-xs font-bold text-white transition-all"
                >
                  <FaWhatsapp size={16} />
                  <span>ह्वाट्सएपमा सोधपुछ गर्नुहोस्</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <section className="py-12 sm:py-16 bg-[#1f4231] text-white">
        <div className="himal-container text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading">
            {t('cta_banner_title')}
          </h2>
          <p className="text-xs sm:text-sm text-stone-200 max-w-lg mx-auto">
            {t('cta_banner_subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A45C] hover:bg-[#b89148] px-7 py-3 text-sm font-bold text-[#244C38] shadow-md transition-all"
            >
              <MdPhone size={18} />
              <span>{t('cta_contact_btn')}</span>
            </Link>

            <a
              href="https://wa.me/9779865874683?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%20%E0%A4%85%E0%A4%AA%E0%A4%BF%20%E0%A4%B9%E0%A4%BF%E0%A4%AE%E0%A4%BE%E0%A4%B2%20%E0%A4%85%E0%A4%B0%E0%A5%8D%E0%A4%97%E0%A4%BE%E0%A4%A8%E0%A4%BF%E0%A4%95!%20%E0%A4%AE%20%E0%A4%A4%E0%A4%BE%E0%A4%9C%E0%A4%BE%20%E0%A4%89%E0%A4%A4%E0%A5%8D%E0%A4%AA%E0%A4%BE%E0%A4%A6%E0%A4%A8%20%E0%A4%85%E0%A4%B0%E0%A5%8D%E0%A4%A1%E0%A4%B0%20%E0%A4%97%E0%A4%B0%E0%A5%8D%E0%A4%A8%20%E0%A4%9A%E0%A4%BE%E0%A4%B9%E0%A4%A8%E0%A5%8D%E0%A4%9B%E0%A5%81%E0%A5%A4"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] px-7 py-3 text-sm font-bold text-white shadow-md transition-all"
            >
              <FaWhatsapp size={18} />
              <span>{t('cta_whatsapp_btn')}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
