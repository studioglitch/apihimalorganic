'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/ProductCard';
import { ProductCategory } from '@/types/product';
import { 
  MdSearch, 
  MdClose, 
  MdSort 
} from 'react-icons/md';

function ProductsContent() {
  const { lang, t } = useLanguage();
  const { products, isLoading } = useProducts();
  const searchParams = useSearchParams();

  const initialCat = (searchParams.get('category') as ProductCategory) || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const categories = [
    { id: 'all', nameNe: 'सबै उत्पादनहरू', nameEn: 'All Products' },
    { id: 'fruits', nameNe: 'ताजा फलफूल', nameEn: 'Fresh Fruits' },
    { id: 'vegetables', nameNe: 'ताजा तरकारी', nameEn: 'Fresh Vegetables' },
    { id: 'himalayan', nameNe: 'हिमाली उत्पादनहरू', nameEn: 'Himalayan Products' },
    { id: 'organic_foods', nameNe: 'प्राकृतिक खाद्यवस्तु', nameEn: 'Organic & Natural Foods' },
    { id: 'pulses_grains', nameNe: 'दाल तथा रैथाने अन्न', nameEn: 'Pulses & Lentils' },
    { id: 'herbs_spices', nameNe: 'जडीबुटी तथा मसला', nameEn: 'Herbs & Spices' },
    { id: 'ayurvedic', nameNe: 'आयुर्वेदिक तथा परम्परागत', nameEn: 'Ayurvedic & Traditional' },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Category filter
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }

        // Search query filter (matches Nepali name, English name, origin, or category)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchNe = product.nameNe.toLowerCase().includes(q);
          const matchEn = product.nameEn.toLowerCase().includes(q);
          const matchOrigin =
            product.originNe.toLowerCase().includes(q) ||
            product.originEn.toLowerCase().includes(q);
          const matchCat =
            product.categoryNameNe.toLowerCase().includes(q) ||
            product.categoryNameEn.toLowerCase().includes(q);
          if (!matchNe && !matchEn && !matchOrigin && !matchCat) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        // Default: featured first
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="py-8 sm:py-12 bg-[#F7F8F3] min-h-[70vh]">
      <div className="himal-container">
        {/* Page Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#63845A]">
            <span>अपि हिमाल अर्गानिक भण्डार</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#244C38] font-heading mt-1">
            {t('nav_products')}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-xl">
            {lang === 'ne'
              ? 'ताजा फलफूल, स्थानीय तरकारी, भीर मह, रैथाने दाल र हिमाली जडीबुटीहरू।'
              : 'Fresh fruits, farm vegetables, mountain honey, pulses, and traditional Himalayan herbs.'}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-6 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between rounded-2xl bg-white p-3.5 sm:p-4 border border-stone-200/80 shadow-xs">
          {/* Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={t('search_placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 pl-10 text-xs sm:text-sm text-[#303630] outline-none transition-colors focus:border-[#244C38] focus:bg-white"
            />
            <MdSearch className="absolute left-3.5 top-3 text-stone-400 text-lg" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-stone-400 hover:text-stone-700"
              >
                <MdClose size={16} />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
              <MdSort size={18} className="text-[#244C38]" />
              <span>{t('sort_by')}:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-[#303630] outline-none focus:border-[#244C38]"
            >
              <option value="featured">{t('sort_featured')}</option>
              <option value="price-asc">{t('sort_price_low')}</option>
              <option value="price-desc">{t('sort_price_high')}</option>
            </select>
          </div>
        </div>

        {/* Category Pills (Horizontal scrollable on mobile) */}
        <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? 'bg-[#244C38] text-white shadow-sm'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                }`}
              >
                {lang === 'ne' ? cat.nameNe : cat.nameEn}
              </button>
            );
          })}
        </div>

        {/* Results Counter & Active Filter Indicators */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
          <div>
            {lang === 'ne'
              ? `कुल ${filteredProducts.length} वटा उत्पादनहरू उपलब्ध`
              : `Showing ${filteredProducts.length} products`}
          </div>

          {(selectedCategory !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="flex items-center gap-1 text-xs font-bold text-[#8A1E2D] hover:underline"
            >
              <MdClose size={14} />
              <span>{lang === 'ne' ? 'फिल्टर हटाउनुहोस्' : 'Reset Filters'}</span>
            </button>
          )}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="py-20 text-center text-sm font-medium text-stone-500">
            उत्पादनहरू लोड हुँदैछ...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
            <p className="text-sm font-semibold text-stone-600">
              {t('no_products_found')}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[#244C38] px-5 py-2 text-xs font-bold text-white hover:bg-[#1a3829]"
            >
              सबै उत्पादनहरू हेर्नुहोस्
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">लोड हुँदैछ...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
