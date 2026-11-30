'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function PrivacyPolicyPage() {
  const { lang } = useLanguage();

  return (
    <div className="py-12 sm:py-16 bg-[#F7F8F3] min-h-[60vh]">
      <div className="himal-container max-w-3xl">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs space-y-5 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#244C38] font-heading">
            {lang === 'ne' ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy'}
          </h1>
          <p className="text-stone-500 text-xs">
            पछिल्लो अपडेट: {new Date().toLocaleDateString()}
          </p>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#244C38]">१. व्यक्तिगत विवरणको सुरक्षा</h2>
            <p>
              अपि हिमाल अर्गानिक (Api Himal Organic) ग्राहकहरूको व्यक्तिगत गोपनीयताको सम्मान गर्दछ। तपाईंले अर्डर गर्दा वा सोधपुछ गर्दा उपलब्ध गराउनुभएको नाम, फोन नम्बर र डेलिभरी ठेगाना केवल सामान डेलिभरी र ग्राहक सेवाका लागि मात्र प्रयोग गरिन्छ।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#244C38]">२. तेस्रो पक्षसँग साझेदारी</h2>
            <p>
              हामी तपाईंको व्यक्तिगत विवरणहरू कुनै पनि तेस्रो पक्ष वा विज्ञापनदाताहरूलाई बिक्री, भाडा वा हस्तान्तरण गर्दैनौं। डेलिभरी प्रतिनिधिको लागि आवश्यक डेलिभरी ठेगाना र सम्पर्क नम्बर बाहेक अन्य प्रयोजनमा विवरण दिइँदैन।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#244C38]">३. सम्पर्क</h2>
            <p>
              गोपनीयता नीतिसम्बन्धी कुनै जिज्ञासा भएमा हामीलाई{' '}
              <a href="mailto:apihimalorganicghar@gmail.com" className="text-[#244C38] font-semibold underline">
                apihimalorganicghar@gmail.com
              </a>{' '}
              वा फोन <span className="font-semibold">+977 9865874683</span> मा सम्पर्क गर्न सक्नुहुन्छ।
            </p>
          </section>

          <div className="pt-4 border-t border-stone-100">
            <Link href="/" className="text-xs font-bold text-[#244C38] hover:underline">
              ← गृहपृष्ठ फर्कनुहोस् (Back to Home)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
