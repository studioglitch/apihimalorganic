'use client';

import React, { useState } from 'react';
import { Product } from '@/types/product';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { MdOutlineShoppingBag, MdVisibility, MdLocationOn } from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa6';
import ProductModal from './ProductModal';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { lang, t } = useLanguage();
  const { addToCart } = useCart();
  const [modalOpen, setModalOpen] = useState(false);

  const getAvailabilityBadge = () => {
    switch (product.availability) {
      case 'In Stock':
        return (
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 border border-emerald-300">
            {t('badge_in_stock')}
          </span>
        );
      case 'Seasonal':
        return (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 border border-amber-300">
            {t('badge_seasonal')}
          </span>
        );
      case 'Pre-order':
        return (
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800 border border-blue-300">
            {t('badge_pre_order')}
          </span>
        );
      default:
        return null;
    }
  };

  const handleWhatsAppQuickOrder = () => {
    const text = encodeURIComponent(
      `नमस्ते अपि हिमाल अर्गानिक!\nम *${product.nameNe}* (${product.nameEn}) अर्डर गर्न चाहन्छु।\nपरिमाण: ${product.weight}\nमूल्य: रु. ${product.price}\n\nडेलिभरी र उपलब्धताबारे जानकारी पाउँ। धन्यवाद!`
    );
    window.open(`https://wa.me/9779865874683?text=${text}`, '_blank');
  };

  return (
    <>
      <div className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-xs transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        {/* Product Image Area */}
        <div className="relative aspect-4/3 w-full overflow-hidden bg-stone-100">
          <ProductImage
            product={product}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Availability Badge */}
          <div className="absolute top-2.5 left-2.5 z-10">
            {getAvailabilityBadge()}
          </div>

          {/* Quick View Button on Image */}
          <button
            onClick={() => setModalOpen(true)}
            className="absolute top-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#303630] shadow-sm backdrop-blur-xs transition-all hover:bg-[#244C38] hover:text-white"
            title={t('btn_view')}
            aria-label="View Product"
          >
            <MdVisibility size={16} />
          </button>
        </div>

        {/* Product Info */}
        <div className="flex flex-1 flex-col p-3.5 sm:p-4">
          {/* Origin & Category */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
            <span className="flex items-center gap-1 font-medium text-[#806044] truncate max-w-[65%]">
              <MdLocationOn className="shrink-0 text-xs" />
              <span className="truncate">
                {lang === 'ne' ? product.originNe : product.originEn}
              </span>
            </span>
            <span className="font-semibold text-stone-400 shrink-0">
              {product.weight}
            </span>
          </div>

          {/* Titles */}
          <h3
            onClick={() => setModalOpen(true)}
            className="cursor-pointer text-sm sm:text-base font-bold text-[#303630] group-hover:text-[#244C38] transition-colors line-clamp-1"
          >
            {lang === 'ne' ? product.nameNe : product.nameEn}
          </h3>
          <p className="text-[11px] text-stone-500 mb-2 truncate">
            {lang === 'ne' ? product.nameEn : product.nameNe}
          </p>

          {/* Short Description */}
          <p className="text-xs text-stone-600 line-clamp-2 mb-3 leading-relaxed">
            {lang === 'ne' ? product.descriptionNe : product.descriptionEn}
          </p>

          {/* Price */}
          <div className="mt-auto flex items-baseline justify-between border-t border-stone-100 pt-2.5 pb-3">
            <div>
              <span className="text-xs text-stone-500 font-medium">{t('price_rs')} </span>
              <span className="text-lg font-bold text-[#244C38]">
                {product.price}
              </span>
            </div>
            <span className="text-[11px] text-stone-400">
              प्रति {product.weight}
            </span>
          </div>

          {/* Action Buttons: [View] + [Add to Cart] + [Order on WhatsApp] */}
          <div className="space-y-1.5 pt-1">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => setModalOpen(true)}
                className="flex items-center justify-center gap-1 rounded-xl border border-stone-300 bg-stone-50 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 hover:border-stone-400 transition-colors"
              >
                <MdVisibility size={14} />
                <span>{t('btn_view')}</span>
              </button>

              <button
                onClick={() => addToCart(product, 1)}
                className="flex items-center justify-center gap-1 rounded-xl bg-[#244C38] py-2 text-xs font-bold text-white shadow-xs hover:bg-[#1a3829] transition-all active:scale-95"
              >
                <MdOutlineShoppingBag size={14} className="text-[#C9A45C]" />
                <span>{t('btn_add_to_cart')}</span>
              </button>
            </div>

            <button
              onClick={handleWhatsAppQuickOrder}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 py-2 text-xs font-bold text-emerald-800 transition-colors"
            >
              <FaWhatsapp className="text-sm text-[#25D366]" />
              <span>{t('btn_order_whatsapp')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {modalOpen && (
        <ProductModal product={product} onClose={() => setModalOpen(false)} />
      )}
    </>
  );
}
