'use client';

import React, { useState } from 'react';
import { Product } from '@/types/product';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { 
  MdClose, 
  MdOutlineShoppingBag, 
  MdLocationOn, 
  MdAdd, 
  MdRemove, 
  MdShield
} from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa6';
import ProductImage from './ProductImage';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { lang, t } = useLanguage();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `नमस्ते अपि हिमाल अर्गानिक!\nम वेबसाइटबाट यो उत्पादन अर्डर गर्न चाहन्छु:\n\n` +
      `📦 उत्पादन: ${product.nameNe} (${product.nameEn})\n` +
      `⚖️ परिमाण: ${product.weight} x ${qty}\n` +
      `💰 जम्मा रकम: रु. ${product.price * qty}\n` +
      `📍 स्रोत: ${product.originNe}\n\n` +
      `कृपया अर्डर प्रक्रिया अगाडि बढाइदिनुहोला। धन्यवाद!`
    );
    window.open(`https://wa.me/9779865874683?text=${text}`, '_blank');
  };

  const handleAddAndClose = () => {
    addToCart(product, qty);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col md:flex-row overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-stone-700 shadow-sm hover:bg-stone-100 hover:text-black transition-colors"
          aria-label="Close modal"
        >
          <MdClose size={20} />
        </button>

        {/* Product Image */}
        <div className="relative h-64 md:h-auto md:w-1/2 bg-stone-100">
          <ProductImage
            product={product}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute top-3 left-3">
            <span className="rounded-full bg-[#244C38] px-3 py-1 text-xs font-semibold text-white shadow-sm">
              {lang === 'ne' ? product.categoryNameNe : product.categoryNameEn}
            </span>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-1 flex-col p-6 md:w-1/2">
          {/* Origin & Badge */}
          <div className="flex items-center gap-1.5 text-xs text-[#806044] font-medium mb-1.5">
            <MdLocationOn className="text-sm" />
            <span>{t('origin_label')}: <strong>{lang === 'ne' ? product.originNe : product.originEn}</strong></span>
          </div>

          <h2 className="text-xl font-bold text-[#303630] font-heading">
            {lang === 'ne' ? product.nameNe : product.nameEn}
          </h2>
          <p className="text-xs text-stone-500 mb-3">
            {lang === 'ne' ? product.nameEn : product.nameNe}
          </p>

          {/* Price & Weight */}
          <div className="flex items-baseline gap-3 mb-4 rounded-xl bg-stone-50 p-3 border border-stone-200/60">
            <div>
              <span className="text-xs text-stone-500">{t('price_rs')} </span>
              <span className="text-2xl font-extrabold text-[#244C38]">
                {product.price}
              </span>
            </div>
            <span className="text-xs text-stone-500">
              / {product.weight}
            </span>
            <span className="ml-auto rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 border border-emerald-200">
              {product.availability}
            </span>
          </div>

          {/* Description */}
          <div className="mb-4 text-xs text-stone-700 leading-relaxed max-h-36 overflow-y-auto pr-1">
            <p className="font-medium text-stone-900 mb-1">
              {lang === 'ne' ? 'उत्पादन विशेषता:' : 'Product Highlights:'}
            </p>
            <p>{lang === 'ne' ? product.descriptionNe : product.descriptionEn}</p>
          </div>

          {/* Quality badge pledge */}
          <div className="mb-5 flex items-center gap-2 rounded-lg bg-[#244C38]/5 p-2 text-[11px] text-[#244C38]">
            <MdShield className="shrink-0 text-base text-[#63845A]" />
            <span>प्राकृतिक, स्थानीय स्रोतबाट संकलित र गुणस्तरीय।</span>
          </div>

          {/* Quantity selector */}
          <div className="mt-auto pt-2 border-t border-stone-100 flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-stone-700">
              {lang === 'ne' ? 'संख्या (Qty):' : 'Quantity:'}
            </span>
            <div className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="p-1.5 text-stone-600 hover:text-[#244C38] hover:bg-stone-200 rounded-l-lg transition-colors"
              >
                <MdRemove size={16} />
              </button>
              <span className="w-10 text-center text-sm font-bold text-[#303630]">
                {qty}
              </span>
              <button
                onClick={() => setQty(qty + 1)}
                className="p-1.5 text-stone-600 hover:text-[#244C38] hover:bg-stone-200 rounded-r-lg transition-colors"
              >
                <MdAdd size={16} />
              </button>
            </div>
          </div>

          {/* Buttons: Add to Cart + WhatsApp Order */}
          <div className="flex flex-col gap-2">
            <button
              onClick={handleAddAndClose}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#244C38] py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#1a3829] transition-all active:scale-98"
            >
              <MdOutlineShoppingBag className="text-base text-[#C9A45C]" />
              <span>{t('btn_add_to_cart')} (रु. {product.price * qty})</span>
            </button>

            <button
              onClick={handleWhatsAppOrder}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-all"
            >
              <FaWhatsapp className="text-base" />
              <span>{t('btn_order_whatsapp')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
