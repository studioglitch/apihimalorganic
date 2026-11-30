'use client';

import React, { useState } from 'react';
import ProductImage from './ProductImage';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { 
  MdClose, 
  MdDeleteOutline, 
  MdAdd, 
  MdRemove, 
  MdLocalShipping, 
  MdPhone,
  MdCheckCircle,
  MdShoppingBag
} from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa6';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    deliveryCharge,
    isFreeDelivery,
    amountNeededForFreeDelivery,
    total,
    generateWhatsAppOrderUrl,
  } = useCart();

  const { t, lang } = useLanguage();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [formError, setFormError] = useState('');

  if (!isCartOpen) return null;

  const handleWhatsAppCheckout = async () => {
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setShowCheckoutForm(true);
      setFormError(
        lang === 'ne'
          ? 'कृपया नाम, फोन नम्बर र डेलिभरी ठेगाना भर्नुहोस्।'
          : 'Please provide your Name, Phone Number, and Delivery Address.'
      );
      return;
    }

    setFormError('');
    const whatsappUrl = generateWhatsAppOrderUrl({
      name: customerName,
      phone: customerPhone,
      address: customerAddress,
      notes: customerNotes,
    });

    const whatsappWindow = window.open('about:blank', '_blank');
    if (whatsappWindow) whatsappWindow.opener = null;
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerAddress,
          customerNotes,
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({})) as { error?: string };
        console.error('Order could not be saved before WhatsApp checkout:', result.error || response.status);
      }
    } catch (error) {
      console.error('Order could not be saved before WhatsApp checkout:', error);
    }

    if (whatsappWindow) {
      whatsappWindow.location.href = whatsappUrl;
    } else {
      window.location.assign(whatsappUrl);
    }
  };

  const freeDeliveryProgress = Math.min(100, Math.round((subtotal / 3000) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F8F3] shadow-2xl transition-transform duration-300">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-stone-200 bg-[#244C38] px-4 py-3.5 text-white">
          <div className="flex items-center gap-2">
            <MdShoppingBag className="text-xl text-[#C9A45C]" />
            <h2 className="text-base font-bold font-heading">
              {t('cart_title')}
            </h2>
            <span className="rounded-full bg-[#C9A45C] px-2 py-0.5 text-xs font-bold text-[#244C38]">
              {items.length}
            </span>
          </div>
          <button
            onClick={closeCart}
            className="rounded-full p-1 text-stone-200 hover:bg-white/10 hover:text-white"
            aria-label="Close cart"
          >
            <MdClose size={22} />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        <div className="border-b border-stone-200 bg-white px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-medium">
            <MdLocalShipping className="text-base text-[#244C38]" />
            {isFreeDelivery ? (
              <span className="font-semibold text-emerald-700 flex items-center gap-1">
                <MdCheckCircle className="text-sm" />
                {t('cart_free_delivery_unlocked')}
              </span>
            ) : (
              <span className="text-[#303630]">
                {lang === 'ne'
                  ? `थप रु. ${amountNeededForFreeDelivery} को खरिदमा नि:शुल्क डेलिभरी!`
                  : `Add Rs. ${amountNeededForFreeDelivery} more for FREE delivery!`}
              </span>
            )}
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-100">
            <div
              className={`h-full transition-all duration-500 ${
                isFreeDelivery ? 'bg-emerald-600' : 'bg-[#C9A45C]'
              }`}
              style={{ width: `${freeDeliveryProgress}%` }}
            />
          </div>
          <p className="mt-1 text-[11px] text-stone-500">
            {t('cart_delivery_note')}
          </p>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 text-stone-400">
                <MdShoppingBag size={32} />
              </div>
              <p className="mt-3 text-sm font-medium text-stone-600">
                {t('cart_empty')}
              </p>
              <button
                onClick={closeCart}
                className="mt-4 rounded-full bg-[#244C38] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1a3829] transition-all"
              >
                {t('cart_start_shopping')}
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-3 shadow-xs"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-stone-50 border border-stone-100">
                  <ProductImage
                    product={item.product}
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="truncate text-sm font-bold text-[#303630]">
                    {lang === 'ne' ? item.product.nameNe : item.product.nameEn}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span>{item.product.weight}</span>
                    <span>•</span>
                    <span className="font-semibold text-[#244C38]">
                      रु. {item.product.price}
                    </span>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="p-1 text-stone-600 hover:text-[#244C38] hover:bg-stone-200 rounded-l-lg transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <MdRemove size={14} />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-[#303630]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="p-1 text-stone-600 hover:text-[#244C38] hover:bg-stone-200 rounded-r-lg transition-colors"
                        aria-label="Increase quantity"
                      >
                        <MdAdd size={14} />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold text-[#244C38]">
                        रु. {item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                  title="हटाउनुहोस् (Remove)"
                >
                  <MdDeleteOutline size={18} />
                </button>
              </div>
            ))
          )}

          {/* Customer Info Form (Required for WhatsApp Order) */}
          {items.length > 0 && (
            <div className="rounded-xl border border-[#63845A]/30 bg-white p-3.5 shadow-xs">
              <button
                type="button"
                onClick={() => setShowCheckoutForm(!showCheckoutForm)}
                className="flex w-full items-center justify-between text-left text-xs font-bold text-[#244C38]"
              >
                <span>📍 {t('cart_customer_info')}</span>
                <span className="text-stone-400">
                  {showCheckoutForm ? 'लुकाउनुहोस्' : 'भर्नुहोस्'}
                </span>
              </button>

              {(showCheckoutForm || formError) && (
                <div className="mt-3 space-y-2 text-xs">
                  {formError && (
                    <p className="rounded-md bg-red-50 p-2 text-[11px] text-red-600 border border-red-200">
                      {formError}
                    </p>
                  )}
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                      {t('cart_name')} *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. राम श्रेष्ठ / Sita Sharma"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 p-2 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                      {t('cart_phone')} *
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 98XXXXXXXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 p-2 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                      {t('cart_address')} *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. चाबहिल, काठमाडौं (नजिकको चोक)"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 p-2 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                      {t('cart_notes')}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. बिहान १० बजेपछि ल्याइदिनुहोला"
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 p-2 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Drawer Footer with Calculations & Checkout Buttons */}
        {items.length > 0 && (
          <div className="border-t border-stone-200 bg-white p-4 shadow-lg space-y-3">
            {/* Calculation rows */}
            <div className="space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>{t('cart_subtotal')}</span>
                <span className="font-semibold text-[#303630]">रु. {subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>{t('cart_delivery')}</span>
                <span>
                  {deliveryCharge === 0 ? (
                    <span className="font-bold text-emerald-700">
                      {t('cart_free_delivery')}
                    </span>
                  ) : (
                    <span className="font-semibold text-[#303630]">
                      रु. {deliveryCharge}
                    </span>
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-dashed border-stone-200 pt-2 text-sm font-bold text-[#244C38]">
                <span>{t('cart_total')}</span>
                <span className="text-base text-[#244C38]">रु. {total}</span>
              </div>
            </div>

            <p className="text-[11px] text-stone-500 text-center">
              💳 {t('cart_cod_note')}
            </p>
            {/* TODO: eSewa/Khalti here in checkout code. */}

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={handleWhatsAppCheckout}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] py-3 text-sm font-bold text-white shadow-md transition-all active:scale-98"
              >
                <FaWhatsapp className="text-lg" />
                <span>{t('cart_checkout')}</span>
              </button>

              <a
                href="tel:+9779865874683"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#244C38] py-2 text-xs font-bold text-[#244C38] hover:bg-[#244C38] hover:text-white transition-all text-center"
              >
                <MdPhone className="text-sm" />
                <span>{t('cart_call_to_order')}: +977 9865874683</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
