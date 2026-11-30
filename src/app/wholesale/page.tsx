'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { 
  MdStorefront, 
  MdLocalShipping, 
  MdPriceCheck, 
  MdTrendingUp, 
  MdCheckCircle, 
  MdPhone 
} from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa6';

export default function WholesalePage() {
  const { lang } = useLanguage();

  const [shopName, setShopName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [location, setLocation] = useState('Kathmandu');
  const [phone, setPhone] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    'Fresh Fruits (फलफूल)',
    'Fresh Vegetables (तरकारी)',
  ]);
  const [monthlyQty, setMonthlyQty] = useState('100 - 300 kg');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const productOptions = [
    { id: 'fruits', labelNe: 'ताजा फलफूल (Fresh Fruits)', labelEn: 'Fresh Fruits' },
    { id: 'vegetables', labelNe: 'ताजा तरकारी (Fresh Vegetables)', labelEn: 'Fresh Vegetables' },
    { id: 'honey', labelNe: 'शुद्ध भीर मह (Pure Mountain Honey)', labelEn: 'Pure Mountain Honey' },
    { id: 'shilajit', labelNe: 'प्राकृतिक शिलाजीत (Himalayan Shilajit)', labelEn: 'Himalayan Shilajit' },
    { id: 'grains', labelNe: 'दाल तथा रैथाने अन्न (Pulses, Kodo, Fapar)', labelEn: 'Pulses & Heirloom Grains' },
    { id: 'spices', labelNe: 'जडीबुटी तथा मसला (Timur, Sukmel, Besaar)', labelEn: 'Herbs & Spices' },
    { id: 'ayurvedic', labelNe: 'आयुर्वेदिक चूर्ण (Ashwagandha, Triphala)', labelEn: 'Ayurvedic Wellness' },
  ];

  const handleCheckboxToggle = (productLabel: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productLabel)
        ? prev.filter((p) => p !== productLabel)
        : [...prev, productLabel]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName.trim() || !ownerName.trim() || !phone.trim()) {
      setError(
        lang === 'ne'
          ? 'कृपया पसलको नाम, प्रोप्राइटरको नाम र फोन नम्बर भर्नुहोस्।'
          : 'Please enter Shop Name, Owner Name, and Contact Number.'
      );
      return;
    }

    if (selectedProducts.length === 0) {
      setError(
        lang === 'ne'
          ? 'कृपया कम्तिमा एउटा उत्पादन वर्ग छनोट गर्नुहोस्।'
          : 'Please select at least one product category.'
      );
      return;
    }

    setError('');

    const message =
      `*पसल / होलसेल सोधपुछ (Wholesale Enquiry)*\n` +
      `🏢 *पसलको नाम:* ${shopName.trim()}\n` +
      `👤 *सञ्चालक/प्रोप्राइटर:* ${ownerName.trim()}\n` +
      `📍 *स्थान:* ${location}\n` +
      `📞 *फोन/ह्वाट्सएप:* ${phone.trim()}\n` +
      `📦 *चाहिने उत्पादनहरू:*\n${selectedProducts.map((p) => `  • ${p}`).join('\n')}\n` +
      `⚖️ *अनुमानित मासिक परिमाण:* ${monthlyQty}\n` +
      (notes.trim() ? `📝 *थप विवरण:* ${notes.trim()}\n\n` : `\n`) +
      `कृपया थोक दर रेट र आपूर्ति प्रकृयाबारे जानकारी पाउँ। धन्यवाद!`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/9779865874683?text=${encoded}`;
    const whatsappWindow = window.open('about:blank', '_blank');
    if (whatsappWindow) whatsappWindow.opener = null;
    try {
      const response = await fetch('/api/wholesale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shopName,
          ownerName,
          location,
          phone,
          categories: selectedProducts,
          monthlyVolume: monthlyQty,
          notes,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({})) as { error?: string };
        console.error('Wholesale enquiry could not be saved:', result.error || response.status);
      }
    } catch (requestError) {
      console.error('Wholesale enquiry could not be saved:', requestError);
    }

    setSubmitted(true);
    if (whatsappWindow) {
      whatsappWindow.location.href = whatsappUrl;
    } else {
      window.location.assign(whatsappUrl);
    }
  };

  return (
    <div className="py-10 sm:py-16 bg-[#F7F8F3]">
      <div className="himal-container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#244C38]/10 px-3.5 py-1 text-xs font-bold text-[#244C38]">
            <MdStorefront className="text-base text-[#63845A]" />
            <span>B2B & Wholesale Supply Nepal</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#244C38] font-heading">
            {lang === 'ne' ? 'पसल / होलसेलका लागि' : 'For Stores & Wholesale (B2B)'}
          </h1>

          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            {lang === 'ne'
              ? 'मार्ट, किराना पसल, फलफूल तथा तरकारी बिक्रेता, होटल र रेस्टुरेन्टहरूका लागि भरपर्दो थोक आपूर्ति।'
              : 'Reliable bulk supply, wholesale discounts, and timely valley delivery for marts, hotels, and retail outlets.'}
          </p>
        </div>

        {/* 4 Key Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#244C38] text-[#C9A45C] mb-3">
              <MdTrendingUp size={22} />
            </div>
            <h3 className="text-sm font-bold text-[#303630] mb-1">
              {lang === 'ne' ? 'नियमित थोक आपूर्ति' : 'Consistent Bulk Supply'}
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              {lang === 'ne'
                ? 'सिधै किसान र हिमाली संकलकबाट नियमित र स्थिर आपूर्ति व्यवस्था।'
                : 'Direct supply chain from farmers and collectors ensuring stock continuity.'}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#63845A] text-white mb-3">
              <MdPriceCheck size={22} />
            </div>
            <h3 className="text-sm font-bold text-[#303630] mb-1">
              {lang === 'ne' ? 'प्रतिस्पर्धी थोक मूल्य' : 'Competitive Wholesale Rates'}
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              {lang === 'ne'
                ? 'बिचौलिया रहित स्थानीय स्रोतका कारण बजारमै उत्तम होलसेल मार्जिन।'
                : 'High profit margins for stores by cutting unnecessary intermediaries.'}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#806044] text-white mb-3">
              <MdLocalShipping size={22} />
            </div>
            <h3 className="text-sm font-bold text-[#303630] mb-1">
              {lang === 'ne' ? 'भरपर्दो डेलिभरी' : 'Dependable Delivery'}
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              {lang === 'ne'
                ? 'काठमाडौं, ललितपुर र भक्तपुरका पसलहरूमा तालिका अनुसार समयमै आपूर्ति।'
                : 'Scheduled doorstep drops across Kathmandu, Lalitpur, and Bhaktapur.'}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9A45C] text-[#244C38] mb-3">
              <MdCheckCircle size={22} />
            </div>
            <h3 className="text-sm font-bold text-[#303630] mb-1">
              {lang === 'ne' ? 'मौसमी रेट लिस्ट र अपडेट' : 'Seasonal Rate List & Stock'}
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              {lang === 'ne'
                ? 'हरेक हप्ता ताजा उत्पादन, मौसमी फलफूल र स्टकको पारदर्शी जानकारी।'
                : 'Weekly transparent rate cards and seasonal availability forecasts.'}
            </p>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto rounded-3xl border border-[#63845A]/30 bg-white p-6 sm:p-8 shadow-md">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mx-auto">
                <MdCheckCircle size={36} />
              </div>
              <h3 className="text-xl font-bold text-[#244C38]">
                {lang === 'ne'
                  ? 'धन्यवाद! तपाईंको सोधपुछ प्राप्त भयो।'
                  : 'Thank you! Your enquiry has been sent.'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                {lang === 'ne'
                  ? 'हाम्रो होलसेल प्रतिनिधिले छिट्टै तपाईंको फोन वा ह्वाट्सएपमा सम्पर्क गरी रेट लिस्ट उपलब्ध गराउनेछ।'
                  : 'Our wholesale team will contact you soon on WhatsApp or phone with our latest wholesale rate list.'}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="rounded-full bg-[#244C38] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#1a3829]"
              >
                {lang === 'ne' ? 'अर्को फारम भर्नुहोस्' : 'Submit Another Enquiry'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-b border-stone-200 pb-3 mb-2">
                <h2 className="text-lg font-bold text-[#244C38]">
                  {lang === 'ne' ? 'थोक सोधपुछ फारम (Wholesale Form)' : 'Wholesale Enquiry Form'}
                </h2>
                <p className="text-xs text-stone-500">
                  {lang === 'ne'
                    ? 'फारम भरेर पठाउनुहोस्, विवरण सिधै हाम्रो ह्वाट्सएपमा पुग्नेछ।'
                    : 'Submit the form to send your enquiry directly to our WhatsApp.'}
                </p>
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 p-3 text-xs text-red-600 border border-red-200">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {lang === 'ne' ? 'पसल / मार्टको नाम *' : 'Shop / Mart Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ताजा फ्रुट्स एण्ड ग्रोसरी"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {lang === 'ne' ? 'सञ्चालक / प्रोप्राइटरको नाम *' : 'Owner / Manager Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. हरि प्रसाद शर्मा"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {lang === 'ne' ? 'स्थान (उपत्यका) *' : 'Location *'}
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                  >
                    <option value="Kathmandu (काठमाडौं)">काठमाडौं (Kathmandu)</option>
                    <option value="Lalitpur (ललितपुर)">ललितपुर (Lalitpur)</option>
                    <option value="Bhaktapur (भक्तपुर)">भक्तपुर (Bhaktapur)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {lang === 'ne' ? 'फोन / ह्वाट्सएप नम्बर *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 p-2.5 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                  />
                </div>
              </div>

              {/* Product Checkboxes */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  {lang === 'ne' ? 'तपाईंलाई चाहिने उत्पादनहरू (छनोट गर्नुहोस्):' : 'Products Needed:'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-xl bg-stone-50 p-3 border border-stone-200">
                  {productOptions.map((opt) => {
                    const checked = selectedProducts.includes(opt.labelNe);
                    return (
                      <label
                        key={opt.id}
                        className="flex items-center gap-2 cursor-pointer text-xs text-stone-700 select-none hover:text-[#244C38]"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleCheckboxToggle(opt.labelNe)}
                          className="h-4 w-4 rounded text-[#244C38] focus:ring-[#244C38]"
                        />
                        <span>{lang === 'ne' ? opt.labelNe : opt.labelEn}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Monthly Quantity */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  {lang === 'ne' ? 'अनुमानित मासिक परिमाण (Monthly Volume):' : 'Monthly Quantity:'}
                </label>
                <select
                  value={monthlyQty}
                  onChange={(e) => setMonthlyQty(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 p-2.5 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                >
                  <option value="50 - 100 kg">50 - 100 kg प्रति महिना</option>
                  <option value="100 - 300 kg">100 - 300 kg प्रति महिना</option>
                  <option value="300 - 500 kg">300 - 500 kg प्रति महिना</option>
                  <option value="500+ kg (बल्क आपूर्ति)">500+ kg (बल्क नियमित आपूर्ति)</option>
                </select>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  {lang === 'ne' ? 'थप कैफियत / विशेष आवश्यकता (वैकल्पिक):' : 'Additional Notes (Optional):'}
                </label>
                <textarea
                  rows={2}
                  placeholder="कुनै विशेष उत्पादन वा डेलिभरी समयबारे उल्लेख गर्नुहोस्..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 p-2.5 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all active:scale-98"
                >
                  <FaWhatsapp className="text-lg" />
                  <span>
                    {lang === 'ne'
                      ? 'ह्वाट्सएपमा सोधपुछ पठाउनुहोस्'
                      : 'Send Wholesale Enquiry on WhatsApp'}
                  </span>
                </button>

                <a
                  href="tel:+9779865874683"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#244C38] py-3 px-5 text-xs font-bold text-[#244C38] hover:bg-[#244C38] hover:text-white transition-all text-center"
                >
                  <MdPhone size={16} />
                  <span>सिधै फोन गर्नुहोस्</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
