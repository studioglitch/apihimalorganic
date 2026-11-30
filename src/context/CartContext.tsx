'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product, CartItem } from '@/types/product';

interface CustomerCheckoutInfo {
  name: string;
  phone: string;
  address: string;
  notes: string;
}

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  deliveryCharge: number;
  isFreeDelivery: boolean;
  amountNeededForFreeDelivery: number;
  total: number;
  generateWhatsAppOrderUrl: (info: CustomerCheckoutInfo) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const FREE_DELIVERY_THRESHOLD = 3000;
const STANDARD_DELIVERY_CHARGE = 100;
const WHATSAPP_NUMBER = '9779865874683'; // Official Api Himal Organic WhatsApp

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('apihimal_cart');
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems(parsed as CartItem[]);
        }
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage', error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('apihimal_cart', JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save cart to localStorage', error);
    }
  }, [items]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const addToCart = (product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryCharge = items.length === 0 ? 0 : isFreeDelivery ? 0 : STANDARD_DELIVERY_CHARGE;
  const amountNeededForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const total = subtotal + deliveryCharge;

  const generateWhatsAppOrderUrl = (info: CustomerCheckoutInfo): string => {
    let message = `*नमस्ते अपि हिमाल अर्गानिक!*\nम वेबसाइट मार्फत निम्न उत्पादनहरू अर्डर गर्न चाहन्छु:\n\n`;
    message += `🛒 *अर्डर विवरण (Order Items):*\n`;

    items.forEach((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      message += `${index + 1}. *${item.product.nameNe}* (${item.product.nameEn})\n`;
      message += `   - परिमाण: ${item.product.weight} x ${item.quantity}\n`;
      message += `   - मूल्य: रु. ${item.product.price} x ${item.quantity} = *रु. ${itemTotal}*\n`;
    });

    message += `\n--------------------------------\n`;
    message += `*उप-रकम (Subtotal):* रु. ${subtotal}\n`;
    message += `*डेलिभरी शुल्क (Delivery):* ${deliveryCharge === 0 ? 'नि:शुल्क (FREE)' : `रु. ${deliveryCharge}`}\n`;
    message += `*कुल जम्मा (Total Amount):* *रु. ${total}*\n`;
    message += `--------------------------------\n\n`;

    message += `📍 *ग्राहक विवरण (Customer Details):*\n`;
    message += `👤 *नाम:* ${info.name || 'उपलब्ध छैन'}\n`;
    message += `📞 *फोन:* ${info.phone || 'उपलब्ध छैन'}\n`;
    message += `🏠 *डेलिभरी ठेगाना:* ${info.address || 'काठमाडौं उपत्यका'}\n`;
    if (info.notes && info.notes.trim()) {
      message += `📝 *कैफियत/नोट:* ${info.notes.trim()}\n`;
    }
    message += `💳 *भुक्तानी:* क्यास अन डेलिभरी (Cash on Delivery)\n\n`;
    message += `कृपया मेरो यो अर्डर पुष्टि गरिदिनुहोला। धन्यवाद!`;

    const encoded = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        subtotal,
        deliveryCharge,
        isFreeDelivery,
        amountNeededForFreeDelivery,
        total,
        generateWhatsAppOrderUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
