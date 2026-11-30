import type { Metadata } from 'next';
import { ReactNode } from 'react';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export const metadata: Metadata = {
  metadataBase: new URL('https://apihimalorganic.com'),
  title: 'Api Himal Organic | Natural Foods & Himalayan Products Nepal',
  description:
    'Discover natural foods, fresh produce and Himalayan products from Api Himal Organic. Visit our main store in Chabahil, Kathmandu, Nepal.',
  keywords: [
    'Api Himal Organic',
    'अपि हिमाल अर्गानिक',
    'Organic food Nepal',
    'Himalayan Products Kathmandu',
    'Chabahil Kathmandu store',
    'Mustang Apple',
    'Pure Himalayan Honey',
    'Nepali Agriculture',
    'Wholesale grocery Nepal',
  ],
  authors: [{ name: 'Api Himal Organic' }],
  openGraph: {
    title: 'Api Himal Organic | Natural Foods & Himalayan Products Nepal',
    description:
      'Discover natural foods, fresh produce and Himalayan products from Api Himal Organic. Visit our main store in Chabahil, Kathmandu, Nepal.',
    url: 'https://apihimalorganic.com',
    siteName: 'Api Himal Organic',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 800,
        alt: 'Api Himal Organic Logo',
      },
    ],
    locale: 'ne_NP',
    type: 'website',
  },
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ne" data-lang="ne" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-[#F7F8F3] text-[#303630]">
        <LanguageProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <FloatingWhatsApp />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
