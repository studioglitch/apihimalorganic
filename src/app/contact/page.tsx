'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { 
  MdLocationOn, 
  MdPhone, 
  MdEmail, 
  MdAccessTime, 
  MdDirections 
} from 'react-icons/md';
import { FaWhatsapp, FaFacebook } from 'react-icons/fa6';

export default function ContactPage() {
  const { lang, t } = useLanguage();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setFormError(
        lang === 'ne'
          ? 'कृपया नाम, फोन र सन्देश सबै भर्नुहोस्।'
          : 'Please enter your Name, Phone Number, and Message.'
      );
      return;
    }

    setFormError('');
    setFormSent(true);

    const waText =
      `*सम्पर्क सन्देश (Website Contact Form)*\n` +
      `👤 *नाम:* ${name.trim()}\n` +
      `📞 *फोन:* ${phone.trim()}\n` +
      `💬 *सन्देश:*\n${message.trim()}\n\n` +
      `कृपया सम्पर्क गरिदिनुहोला। धन्यवाद!`;

    window.open(
      `https://wa.me/9779865874683?text=${encodeURIComponent(waText)}`,
      '_blank'
    );
  };

  return (
    <div className="py-10 sm:py-16 bg-[#F7F8F3]">
      <div className="himal-container">
        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#63845A]">
            <span>{lang === 'ne' ? 'हामीसँग जोडिनुहोस्' : 'Get In Touch'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#244C38] font-heading">
            {t('nav_contact')}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600">
            {lang === 'ne'
              ? 'उत्पादन सोधपुछ, अर्डर वा पसल भ्रमणका लागि हामीलाई सिधै सम्पर्क गर्नुहोस्।'
              : 'Reach out to us directly for product enquiries, custom orders, or store visits.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Info & Store Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-stone-200/80 bg-white p-6 sm:p-7 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-[#244C38] border-b border-stone-100 pb-3">
                {lang === 'ne' ? 'मुख्य पसल तथा कार्यालय' : 'Main Store & Depot'}
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#244C38]/10 text-[#244C38]">
                    <MdLocationOn size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">
                      {lang === 'ne' ? 'ठेगाना:' : 'Address:'}
                    </h4>
                    <p className="text-stone-600">
                      चाबहिल, काठमाडौं, नेपाल (Chabahil, Kathmandu, Nepal)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#244C38]/10 text-[#244C38]">
                    <MdPhone size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">
                      {lang === 'ne' ? 'फोन / कल अर्डर:' : 'Phone Hotline:'}
                    </h4>
                    <a
                      href="tel:+9779865874683"
                      className="font-semibold text-[#244C38] hover:underline"
                    >
                      +977 9865874683
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366]/20 text-[#25D366]">
                    <FaWhatsapp size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">WhatsApp:</h4>
                    <a
                      href="https://wa.me/9779865874683"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-800 hover:underline"
                    >
                      +977 9865874683 (Instant Chat)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#244C38]/10 text-[#244C38]">
                    <MdEmail size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">
                      {lang === 'ne' ? 'इमेल:' : 'Email:'}
                    </h4>
                    <a
                      href="mailto:apihimalorganicghar@gmail.com"
                      className="text-stone-600 hover:text-[#244C38] break-all"
                    >
                      apihimalorganicghar@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1877F2]/10 text-[#1877F2]">
                    <FaFacebook size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">Facebook:</h4>
                    <a
                      href="https://www.facebook.com/apihimalorganic/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1877F2] font-medium hover:underline"
                    >
                      facebook.com/apihimalorganic
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-stone-100">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C9A45C]/20 text-[#806044]">
                    <MdAccessTime size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">
                      {lang === 'ne' ? 'खुल्ने समय:' : 'Store Hours:'}
                    </h4>
                    <p className="text-stone-600 font-medium">
                      बिहान ७:०० बजे देखि बेलुका ८:०० बजेसम्म (हरेक दिन)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Location Placeholder Box */}
            <div className="rounded-3xl border border-stone-200/80 bg-white p-5 shadow-xs overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[#244C38] flex items-center gap-1.5">
                  <MdDirections className="text-base text-[#63845A]" />
                  <span>{lang === 'ne' ? 'गुगल नक्सा (Location Map)' : 'Location Map'}</span>
                </span>
                <a
                  href="https://maps.google.com/?q=Chabahil,+Kathmandu,+Nepal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-[#244C38] hover:underline"
                >
                  नक्सामा खोल्नुहोस् ↗
                </a>
              </div>

              {/* Styled Map Container */}
              <div className="relative aspect-16/9 w-full rounded-2xl bg-stone-100 border border-stone-200 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                <div className="absolute inset-0 himal-pattern opacity-50" />
                <div className="relative z-10 space-y-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#244C38] text-[#C9A45C] mx-auto shadow-md">
                    <MdLocationOn size={22} />
                  </div>
                  <h4 className="text-xs font-bold text-stone-800">
                    Api Himal Organic Main Store
                  </h4>
                  <p className="text-[11px] text-stone-500">
                    Chabahil, Ring Road / Near Chabahil Chowk, Kathmandu
                  </p>
                  <a
                    href="https://maps.google.com/?q=Chabahil,+Kathmandu,+Nepal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 rounded-full bg-[#244C38] px-3.5 py-1 text-[10px] font-bold text-white hover:bg-[#1a3829]"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: WhatsApp Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#63845A]/30 bg-white p-6 sm:p-8 shadow-md">
              <div className="border-b border-stone-200 pb-3 mb-5">
                <h2 className="text-xl font-bold text-[#244C38] font-heading">
                  {lang === 'ne' ? 'हामीलाई सन्देश पठाउनुहोस्' : 'Send Us a Direct Message'}
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  {lang === 'ne'
                    ? 'तपाईंको प्रश्न, सुझाव वा विशेष माग सिधै हाम्रो ह्वाट्सएपमा पुग्नेछ।'
                    : 'Your enquiry or feedback will be routed directly to our WhatsApp support.'}
                </p>
              </div>

              {formSent ? (
                <div className="py-10 text-center space-y-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mx-auto">
                    <FaWhatsapp size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-[#244C38]">
                    {lang === 'ne' ? 'सन्देश ह्वाट्सएपमा पठाइयो!' : 'Message Dispatched to WhatsApp!'}
                  </h3>
                  <p className="text-xs text-stone-600 max-w-sm mx-auto">
                    {lang === 'ne'
                      ? 'हाम्रो ग्राहक सेवा प्रतिनिधिले तपाईंलाई तत्काल जवाफ दिनेछ।'
                      : 'Our representative will reply to you as soon as possible.'}
                  </p>
                  <button
                    onClick={() => {
                      setFormSent(false);
                      setMessage('');
                    }}
                    className="rounded-full bg-[#244C38] px-5 py-2 text-xs font-bold text-white"
                  >
                    अर्को सन्देश लेख्नुहोस्
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  {formError && (
                    <div className="rounded-xl bg-red-50 p-3 text-xs text-red-600 border border-red-200">
                      {formError}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {lang === 'ne' ? 'तपाईंको पूरा नाम *' : 'Your Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. सरोज केसी / Saroj KC"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 p-3 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {lang === 'ne' ? 'फोन नम्बर / ह्वाट्सएप *' : 'Phone / WhatsApp Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 p-3 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {lang === 'ne' ? 'सन्देश वा सोधपुछ *' : 'Message or Enquiry *'}
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="कुनै उत्पादन, मूल्य, डेलिभरी वा थोक सम्बन्धी आफ्नो जिज्ञासा यहाँ लेख्नुहोस्..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 p-3 text-xs text-[#303630] outline-none focus:border-[#244C38]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] py-3.5 text-xs sm:text-sm font-bold text-white shadow-md transition-all active:scale-98"
                    >
                      <FaWhatsapp className="text-lg" />
                      <span>
                        {lang === 'ne'
                          ? 'ह्वाट्सएपमा सन्देश पठाउनुहोस्'
                          : 'Send Message via WhatsApp'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
