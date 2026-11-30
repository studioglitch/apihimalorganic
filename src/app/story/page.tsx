'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { 
  MdShield, 
  MdArrowForward 
} from 'react-icons/md';
import { FaMountain } from 'react-icons/fa6';

export default function StoryPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="py-10 sm:py-16 bg-[#F7F8F3]">
      <div className="himal-container">
        {/* Story Hero Banner */}
        <div className="relative mb-12 sm:mb-16 overflow-hidden rounded-3xl bg-[#244C38] text-white p-8 sm:p-14 shadow-xl">
          <div className="absolute inset-0 z-0 opacity-20">
            <Image
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80"
              alt="Himalayan Mountain Range"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/50 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#C9A45C] backdrop-blur-xs">
              <FaMountain className="text-sm" />
              <span>अपि हिमाल अर्गानिकको उत्पत्ति</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading leading-tight">
              {t('story_title')}
            </h1>

            <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-normal">
              {t('story_subtitle')}
            </p>
          </div>
        </div>

        {/* Story Narrative Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-stone-700 leading-relaxed">
            <div className="rounded-2xl border border-stone-200/80 bg-white p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#244C38] font-heading">
                {lang === 'ne'
                  ? 'अपि हिमाल: हाम्रो नाम, हाम्रो प्रेरणा'
                  : 'Api Himal: Our Name, Our Inspiration'}
              </h2>
              <p>
                {lang === 'ne'
                  ? "नेपालको सुदूरपश्चिममा अवस्थित अपि हिमाल (७,१३२ मिटर) प्राकृतिक सौन्दर्य, शुद्धता र कठोर हिमाली जीवनशैलीको प्रतीक हो। त्यहाँका उच्च पाटन, वनजङ्गल र पहाडी खोलानालाहरूको विशिष्ट वातावरणमा उब्जने जडीबुटी, जंगली भीर मह र रैथाने अन्नको गुणस्तर अद्वितीय छ।"
                  : "Located in the untouched frontiers of Far-Western Nepal, Mount Api (7,132m) represents serene beauty, pristine mountain purity, and resilience. The herbal flora, cliff honey, and hardy heirloom crops nourished by its pure alpine waters carry unmatched vitality."}
              </p>
              <p>
                {lang === 'ne'
                  ? "हामीले 'अपि हिमाल अर्गानिक' नाम त्यसै पावन हिमालको काखबाट प्रेरित भएर राखेका हौं। हाम्रो उद्देश्य हिमाल र पहाडको यो मौलिक शक्तिलाई सहरका भान्साहरूसम्म सुरक्षित र ताजा रूपमा पुर्याउनु हो।"
                  : "We chose the name 'Api Himal Organic' in reverence to this sacred peak. Our objective is to bring this authentic Himalayan vitality directly into modern city kitchens."}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200/80 bg-white p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#244C38] font-heading">
                {lang === 'ne'
                  ? 'किसानसँगको प्रत्यक्ष सम्बन्ध'
                  : 'Direct Connection with Local Farmers'}
              </h2>
              <p>
                {lang === 'ne'
                  ? "नेपालका गाउँघरमा उत्पादन हुने अग्र्यानिक तथा प्राकृतिक फलफूल र अन्नहरू अक्सर बजारसम्म नपुगी खेर जाने वा बिचौलियाका कारण किसानले उचित मूल्य नपाउने समस्या वर्षौंदेखि छ। अपि हिमाल अर्गानिकले सिधै मुस्ताङका स्याउ उत्पादक, जुम्लाका टिमुर संकलक, सिन्धुपाल्चोक मुडेका आलु किसान र पहाडी मौरीपालकहरूसँग सहकार्य गर्दछ।"
                  : "Traditional farmers often lack direct market access or lose their margins to multi-tiered middlemen. Api Himal Organic partners directly with apple growers in Mustang, Sichuan pepper gatherers in Jumla, potato farmers in Mude, and wild beekeepers across high ridges."}
              </p>
              <p>
                {lang === 'ne'
                  ? "यसबाट एकातिर किसानले आफ्नो पसिनाको न्यायोचित मूल्य पाउँछन् भने अर्कोतिर ग्राहकले ताजा, पारदर्शी र गुणस्तरीय उत्पादन उचित मूल्यमा प्राप्त गर्छन्।"
                  : "This guarantees fair compensation for rural farming families while ensuring our valley customers receive untainted produce at honest prices."}
              </p>
            </div>
          </div>

          {/* Right Sidebar: Values & Strict Transparency Pledge */}
          <div className="lg:col-span-5 space-y-6">
            {/* Visual Box */}
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border-2 border-stone-200 shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80"
                alt="Wild Himalayan Herbs & Spices"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-semibold text-[#C9A45C]">
                  स्थानीय स्रोतबाट संकलित
                </p>
                <p className="text-sm font-bold">
                  जुम्ली टिमुर, पहाडी मह र रैथाने अन्न
                </p>
              </div>
            </div>

            {/* Strict Transparency Pledge Box */}
            <div className="rounded-3xl border-2 border-[#63845A]/40 bg-[#244C38]/5 p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#244C38] font-bold text-sm">
                <MdShield className="text-xl text-[#63845A]" />
                <span>
                  {lang === 'ne'
                    ? 'हाम्रो विश्वसनीयता र शुद्धताको प्रतिज्ञा'
                    : 'Our Transparency & Authenticity Pledge'}
                </span>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed">
                {lang === 'ne'
                  ? "हामी कुनै पनि 'जादुमय उपचार' वा '१००% केमिकल-मुक्त' भनी नक्कली दाबी गर्दैनौं। हामी जे उत्पादन दिन्छौं, त्यसको स्रोत, उत्पत्ति र गुणस्तरबारे शतप्रतिशत पारदर्शी रहन्छौं। हाम्रो आधार इमानदार सेवा, स्थानीय किसानको हित र विशुद्ध नेपाली पहिचान हो।"
                  : "We do not manufacture fake claims or promise impossible miracle cures. Instead, we stand strictly for genuine provenance, honest natural farming, local Nepali sourcing, and transparent pricing."}
              </p>

              <div className="space-y-2 pt-2 text-xs text-[#244C38] font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-[#C9A45C]">●</span>
                  <span>प्राकृतिक (Natural)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#C9A45C]">●</span>
                  <span>स्थानीय स्रोत (Locally Sourced)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#C9A45C]">●</span>
                  <span>हिमाली उत्पत्ति (Himalayan Origin)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#C9A45C]">●</span>
                  <span>ताजा र परम्परागत (Fresh & Traditional)</span>
                </div>
              </div>
            </div>

            {/* Visit Store card */}
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
              <h4 className="text-xs font-bold text-[#244C38] uppercase mb-1">
                {lang === 'ne' ? 'हाम्रो मुख्य पसलमा स्वागत छ' : 'Visit Our Main Store'}
              </h4>
              <p className="text-xs text-stone-600 mb-3">
                {t('main_store')} (चाबहिल चोक नजिक)
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#244C38] hover:text-[#63845A]"
              >
                <span>स्थान र सम्पर्क हेर्नुहोस्</span>
                <MdArrowForward size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-[#244C38] p-8 text-white text-center space-y-4">
          <h3 className="text-2xl font-bold font-heading">
            {lang === 'ne'
              ? 'हिमाली शुद्धता आफ्नो भान्सासम्म पुर्याउनुहोस्'
              : 'Bring Pure Mountain Produce To Your Kitchen'}
          </h3>
          <p className="text-xs sm:text-sm text-stone-200 max-w-lg mx-auto">
            {lang === 'ne'
              ? 'हाम्रा ताजा मौसमी फलफूल, मुडेको आलु र शुद्ध हिमाली मह आजै अर्डर गर्नुहोस्।'
              : 'Browse our full catalog of fresh farm harvest, mountain honey, and indigenous pulses.'}
          </p>
          <div className="pt-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] hover:bg-[#b89148] px-7 py-3 text-xs sm:text-sm font-bold text-[#244C38] shadow-md transition-all"
            >
              <span>{t('hero_btn_products')}</span>
              <MdArrowForward size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
