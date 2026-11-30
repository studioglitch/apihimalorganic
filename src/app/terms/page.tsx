'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function TermsPage() {
  const { lang } = useLanguage();

  return (
    <div className="py-12 sm:py-16 bg-[#F7F8F3] min-h-[60vh]">
      <div className="himal-container max-w-3xl">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs space-y-5 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#244C38] font-heading">
            {lang === 'ne' ? 'नियम र सर्तहरू (Terms & Conditions)' : 'Terms & Conditions'}
          </h1>
          <p className="text-stone-500 text-xs">
            पछिल्लो अपडेट: {new Date().toLocaleDateString()}
          </p>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#244C38]">१. उत्पादन र मूल्य नीति</h2>
            <p>
              अपि हिमाल अर्गानिकले प्रस्तुत गरेका सम्पूर्ण मूल्यहरू नेपाली रुपैयाँ (रु.) मा छन्। मौसमी फलफूल र तरकारीको मूल्य बजार तथा संकलनको अवस्था अनुसार समय-समयमा परिमार्जन हुन सक्छ।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#244C38]">२. डेलिभरी क्षेत्र र शुल्क</h2>
            <p>
              हाम्रो डेलिभरी सेवा काठमाडौं, ललितपुर र भक्तपुर उपत्यकाभित्र मात्र सीमित छ। रु. ३,००० वा सोभन्दा बढीको खरिदमा नि:शुल्क डेलिभरी उपलब्ध छ; अन्यथा न्यूनतम रु. १०० डेलिभरी शुल्क लाग्नेछ।
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#244C38]">३. भुक्तानी र फिर्ता नीति</h2>
            <p>
              भुक्तानी क्यास अन डेलिभरी (Cash on Delivery) वा सामान प्राप्त गर्दा अनलाइन क्यूआर मार्फत गर्न सकिनेछ। यदि प्राप्त सामानमा कुनै खराबी भेटिएमा सामान प्राप्त गरेको समयमै वा २४ घण्टाभित्र जानकारी गराएमा सट्टापट्टा वा फिर्ताको व्यवस्था गरिनेछ।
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
