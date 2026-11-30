'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'ne' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ne: {
    // Brand
    brand_name: "अपि हिमाल अर्गानिक",
    brand_sub: "Api Himal Organic",
    tagline: "विशुद्ध प्राकृतिक । हिमाली उत्पादन । स्थानीय स्रोत ।",
    brand_message: "हिमाल र पहाडको प्राकृतिक पहिचान बोकेका खाद्यवस्तु तथा प्राकृतिक उत्पादनहरू, स्थानीय स्रोतबाट तपाईंको घरसम्म।",
    main_store: "चाबहिल, काठमाडौं, नेपाल",
    
    // Nav
    nav_home: "गृहपृष्ठ",
    nav_products: "हाम्रा उत्पादनहरू",
    nav_wholesale: "पसल / होलसेल (B2B)",
    nav_story: "हाम्रो कथा",
    nav_contact: "सम्पर्क",
    nav_admin: "एडमिन",
    
    // Cart
    cart_title: "तपाईंको सपिङ कार्ट",
    cart_empty: "तपाईंको कार्ट अहिले खाली छ।",
    cart_start_shopping: "उत्पादनहरू हेर्नुहोस्",
    cart_subtotal: "जम्मा उप-रकम (Subtotal)",
    cart_delivery: "डेलिभरी शुल्क",
    cart_free_delivery: "नि:शुल्क डेलिभरी (FREE)",
    cart_total: "कुल रकम (Total)",
    cart_free_delivery_progress: "रु. ३,००० वा माथिको अर्डरमा नि:शुल्क डेलिभरी!",
    cart_free_delivery_unlocked: "बधाई छ! तपाईंको अर्डरमा नि:शुल्क डेलिभरी लागू भयो।",
    cart_add_more: "थप रु. {amount} को खरिदमा नि:शुल्क डेलिभरी पाउनुहोस्।",
    cart_delivery_note: "डेलिभरी क्षेत्र: काठमाडौं, ललितपुर र भक्तपुर मात्र।",
    cart_checkout: "ह्वाट्सएपमा अर्डर पठाउनुहोस्",
    cart_call_to_order: "फोन गरेर अर्डर गर्नुहोस्",
    cart_cod_note: "भुक्तानी: क्यास अन डेलिभरी (Cash on Delivery) वा ह्वाट्सएप अर्डर।",
    cart_customer_info: "ग्राहक विवरण (Customer Info)",
    cart_name: "तपाईंको पूरा नाम",
    cart_phone: "फोन नम्बर / ह्वाट्सएप",
    cart_address: "डेलिभरी ठेगाना (काठमाडौं / ललितपुर / भक्तपुर)",
    cart_notes: "कुनै विशेष निर्देशन (वैकल्पिक)",
    cart_item_added: "कार्टमा थपियो!",
    
    // Hero
    hero_headline: "हिमालको प्राकृतिक पहिचान, तपाईंको घरसम्म।",
    hero_subheadline: "नेपालभर ताजा खाद्यवस्तु, प्राकृतिक उत्पादन तथा हिमाली उत्पादनहरू उपलब्ध गराउँदै।",
    hero_btn_products: "हाम्रा उत्पादनहरू हेर्नुहोस्",
    hero_btn_contact: "अर्डर गर्न सम्पर्क गर्नुहोस्",
    
    // Intro
    intro_title: "हामी को हौँ?",
    intro_desc_1: "अपि हिमाल अर्गानिक एक मौलिक नेपाली ब्रान्ड हो जसले हिमाल तथा पहाडी भेगका स्वच्छ, प्राकृतिक खाद्यवस्तु र जडीबुटीहरू सिधै स्थानीय किसान तथा स्रोतबाट संकलन गरी तपाईंको भान्सासम्म पुर्याउँछ।",
    intro_desc_2: "हाम्रो प्राथमिकता स्थानीय उत्पादन प्रवर्द्धन, किसानहरूको हित र नेपाली माटोको मौलिक पहिचानको संरक्षण गर्नु हो। हामी कुनै पनि कृत्रिम र अतिरञ्जित दाबी नगरी शुद्ध र गुणस्तरीय उत्पादन उपलब्ध गराउँछौं।",
    
    // Categories
    categories_title: "हाम्रा उत्पादन विधाहरू",
    categories_subtitle: "आफ्नो रोजाइ अनुसार प्राकृतिक उत्पादनहरू खोज्नुहोस्",
    cat_all: "सबै उत्पादनहरू",
    cat_fruits: "ताजा फलफूल",
    cat_vegetables: "ताजा तरकारी",
    cat_himalayan: "हिमाली उत्पादनहरू",
    cat_organic_foods: "प्राकृतिक खाद्यवस्तु",
    cat_ayurvedic: "आयुर्वेदिक तथा परम्परागत",
    cat_pulses_grains: "दाल तथा रैथाने अन्न",
    cat_herbs_spices: "जडीबुटी तथा मसला",

    // Featured Products
    featured_title: "विशेष सिफारिस उत्पादनहरू",
    featured_subtitle: "स्थानीय स्रोतबाट संकलित ताजा तथा गुणस्तरीय उत्पादनहरू",
    view_all_products: "सबै उत्पादनहरू हेर्नुहोस्",
    
    // Why Choose Us
    why_title: "किन अपि हिमाल अर्गानिक?",
    why_subtitle: "हाम्रो विश्वसनीयता र शुद्धताको आधार",
    why_1_title: "नेपाली कृषि उत्पादन",
    why_1_desc: "नेपालका हिमाली तथा पहाडी भेगका मेहनती किसानहरूबाट उत्पादित मौलिक उत्पादन।",
    why_2_title: "स्थानीय स्रोत (Local Sourcing)",
    why_2_desc: "बिचौलिया बिना सिधै किसान तथा स्थानीय संकलकहरूबाट उचित मूल्यमा संकलन।",
    why_3_title: "प्राकृतिक छनोट",
    why_3_desc: "कुनै हानिकारक केमिकल वा कृत्रिम चमक नभएको शुद्ध र मौलिक प्राकृतिक खाद्यवस्तु।",
    why_4_title: "विश्वसनीय ग्राहक सेवा",
    why_4_desc: "तपाईंको सन्तुष्टि नै हाम्रो पहिलो प्राथमिकता; इमानदार र सरल सेवा।",
    why_5_title: "उपत्यकाभित्र सहज डेलिभरी",
    why_5_desc: "काठमाडौं, ललितपुर र भक्तपुरमा तपाईंको घरदैलोमै सुरक्षित डेलिभरी सेवा।",

    // Our Story
    story_title: "हिमालसँग जोडिएको हाम्रो पहिचान।",
    story_subtitle: "अपि हिमालको काखदेखि तपाईंको घरसम्मको यात्रा",
    story_p1: "सुदूरपश्चिमको गरिमामय अपि हिमालको प्राकृतिक शुद्धता र सौन्दर्यबाट प्रेरित भएर 'अपि हिमाल अर्गानिक' को स्थापना गरिएको हो। नेपालको उच्च हिमाली तथा पहाडी भेगमा वर्षौंदेखि परम्परागत रूपमा उब्जाइने अन्न, ताजा फलफूल, ओखतीजन्य जडीबुटी र शुद्ध महको आफ्नै विशिष्ट महत्त्व छ।",
    story_p2: "हामी सहरको आधुनिक जीवनशैली र गाउँको मौलिक उत्पादनबिचको पुल बन्न चाहन्छौं। हामी कुनै पनि प्रकारको 'जादुमय' वा '१००% केमिकल-मुक्त' भनी नक्कली दाबी गर्दैनौं; बरु प्राकृतिक, स्थानीय रूपमा संकलित, पारदर्शी र इमानदार नेपाली उत्पादन ग्राहकसम्म पुर्याउन प्रतिबद्ध छौं।",

    // Wholesale B2B
    wholesale_cta_title: "पसल / होलसेलका लागि (Wholesale Supply)",
    wholesale_cta_desc: "होटल, रेस्टुरेन्ट, मार्ट तथा खुद्रा पसलहरूका लागि नियमित थोक आपूर्ति, प्रतिस्पर्धी मूल्य र भरपर्दो डेलिभरी।",
    wholesale_cta_btn: "होलसेल सोधपुछ (Enquiry)",
    
    // CTA
    cta_banner_title: "प्राकृतिक उत्पादन आफ्नो घरसम्म ल्याउनुहोस्।",
    cta_banner_subtitle: "आजै फोन वा ह्वाट्सएप मार्फत सिधै ताजा उत्पादन अर्डर गर्नुहोस्।",
    cta_contact_btn: "सम्पर्क गर्नुहोस्",
    cta_whatsapp_btn: "ह्वाट्सएपमा कुरा गर्नुहोस्",

    // Product Card / Actions
    btn_view: "विवरण हेर्नुहोस्",
    btn_add_to_cart: "कार्टमा थप्नुहोस्",
    btn_order_whatsapp: "ह्वाट्सएप अर्डर",
    badge_in_stock: "स्टकमा उपलब्ध",
    badge_seasonal: "मौसमी (Seasonal)",
    badge_pre_order: "अग्रिम अर्डर (Pre-order)",
    origin_label: "उत्पत्ति / स्रोत",
    weight_label: "परिमाण",
    price_rs: "रु.",
    search_placeholder: "फलफूल, तरकारी, मह वा जडीबुटी खोज्नुहोस्...",
    no_products_found: "कुनै उत्पादन फेला परेन।",
    filter_all: "सबै",
    sort_by: "क्रमबद्ध गर्नुहोस्",
    sort_featured: "विशेष",
    sort_price_low: "मूल्य: सस्तो देखि महँगो",
    sort_price_high: "मूल्य: महँगो देखि सस्तो",

    // Footer
    footer_about: "अपि हिमाल अर्गानिक - हिमाल र पहाडको प्राकृतिक उत्पादनहरू स्थानीय स्रोतबाट तपाईंको घरसम्म।",
    footer_quick_links: "द्रुत लिङ्कहरू",
    footer_contact_info: "सम्पर्क विवरण",
    footer_store_loc: "मुख्य पसल: चाबहिल, काठमाडौं, नेपाल",
    footer_opening_hours: "खुल्ने समय: बिहान ७ बजे देखि बेलुका ८ बजेसम्म (हरेक दिन)",
    footer_privacy: "गोपनीयता नीति (Privacy Policy)",
    footer_terms: "नियम र सर्तहरू (Terms & Conditions)",
    footer_rights: "सर्वाधिकार सुरक्षित।",
    trust_pledge: "प्राकृतिक । स्थानीय स्रोत । हिमाली पहिचान । इमानदार सेवा।",
  },
  en: {
    // Brand
    brand_name: "Api Himal Organic",
    brand_sub: "अपि हिमाल अर्गानिक",
    tagline: "Pure Natural. Himalayan Produce. Local Sourcing.",
    brand_message: "Bringing natural foods and Himalayan products carrying the true identity of mountains and hills directly from local sources to your home.",
    main_store: "Chabahil, Kathmandu, Nepal",

    // Nav
    nav_home: "Home",
    nav_products: "Products",
    nav_wholesale: "Wholesale (B2B)",
    nav_story: "Our Story",
    nav_contact: "Contact Us",
    nav_admin: "Admin",

    // Cart
    cart_title: "Your Shopping Cart",
    cart_empty: "Your cart is currently empty.",
    cart_start_shopping: "Browse Products",
    cart_subtotal: "Subtotal",
    cart_delivery: "Delivery Charge",
    cart_free_delivery: "FREE Delivery",
    cart_total: "Total Amount",
    cart_free_delivery_progress: "Free delivery on orders of Rs. 3,000 or more!",
    cart_free_delivery_unlocked: "Congratulations! You qualified for FREE delivery.",
    cart_add_more: "Add Rs. {amount} more to get FREE delivery.",
    cart_delivery_note: "Delivery Area: Kathmandu, Lalitpur, and Bhaktapur only.",
    cart_checkout: "Send Order on WhatsApp",
    cart_call_to_order: "Call to Order",
    cart_cod_note: "Payment: Cash on Delivery & WhatsApp confirmation.",
    cart_customer_info: "Customer Information",
    cart_name: "Your Full Name",
    cart_phone: "Phone / WhatsApp Number",
    cart_address: "Delivery Address (Kathmandu / Lalitpur / Bhaktapur)",
    cart_notes: "Special delivery instructions (Optional)",
    cart_item_added: "Added to Cart!",

    // Hero
    hero_headline: "Natural Identity of the Himalayas, Directly to Your Home.",
    hero_subheadline: "Supplying fresh produce, natural foods, and Himalayan specialties across Nepal.",
    hero_btn_products: "Explore Products",
    hero_btn_contact: "Contact to Order",

    // Intro
    intro_title: "Who We Are",
    intro_desc_1: "Api Himal Organic is an authentic Nepali brand bringing pure natural foods, fresh farm produce, and mountain herbal goods directly from local farmers and regional sources to your kitchen.",
    intro_desc_2: "We prioritize domestic agriculture, uplift local farming communities, and preserve Nepal's heritage. We do not make exaggerated claims—just honest, fresh, natural produce.",

    // Categories
    categories_title: "Product Categories",
    categories_subtitle: "Browse our handpicked natural selections",
    cat_all: "All Products",
    cat_fruits: "Fresh Fruits",
    cat_vegetables: "Fresh Vegetables",
    cat_himalayan: "Himalayan Products",
    cat_organic_foods: "Organic & Natural Foods",
    cat_ayurvedic: "Ayurvedic & Traditional",
    cat_pulses_grains: "Pulses & Lentils",
    cat_herbs_spices: "Herbs & Spices",

    // Featured Products
    featured_title: "Featured Selections",
    featured_subtitle: "Handpicked fresh harvest and mountain specialties",
    view_all_products: "View All Products",

    // Why Choose Us
    why_title: "Why Choose Api Himal Organic?",
    why_subtitle: "Built on authenticity, local roots, and transparent trust",
    why_1_title: "Nepali Agricultural Produce",
    why_1_desc: "Authentic produce cultivated by hardworking farmers across Nepal's mid-hills and Himalayas.",
    why_2_title: "Local Sourcing",
    why_2_desc: "Direct relationships with farmers and gatherers ensuring fair prices and fresh stock.",
    why_3_title: "Natural Product Selection",
    why_3_desc: "No artificial dyes, harmful ripening agents, or unnecessary processing.",
    why_4_title: "Customer-Focused Service",
    why_4_desc: "Friendly, responsive support dedicated to bringing real value to your kitchen.",
    why_5_title: "Kathmandu Valley Delivery",
    why_5_desc: "Prompt, safe doorstep delivery across Kathmandu, Lalitpur, and Bhaktapur.",

    // Our Story
    story_title: "Our Heritage Tied to the Sacred Himalayas.",
    story_subtitle: "From the serene peaks of Api Himal to your dining table",
    story_p1: "Api Himal Organic is inspired by the pristine sanctity of Mount Api (अपि हिमाल) in Far-Western Nepal. The unique climate of the Himalayas produces unmatched wild honey, aromatic herbs, hearty grains, and nutrient-dense farm harvest.",
    story_p2: "Our mission is to bridge urban homes with rural mountain wisdom. We do not promise 'miracle cures' or fake certifications; instead, we stand firmly for transparent sourcing, genuine mountain origin, and proud Nepali quality.",

    // Wholesale B2B
    wholesale_cta_title: "For Stores & Wholesale (B2B)",
    wholesale_cta_desc: "Reliable bulk supply, attractive wholesale rates, and dependable scheduled deliveries for marts, hotels, and grocery stores.",
    wholesale_cta_btn: "Wholesale Enquiry",

    // CTA
    cta_banner_title: "Bring Nature's Finest Into Your Home.",
    cta_banner_subtitle: "Order today via WhatsApp or phone call for fast valley-wide delivery.",
    cta_contact_btn: "Contact Us",
    cta_whatsapp_btn: "Chat on WhatsApp",

    // Product Card / Actions
    btn_view: "View Details",
    btn_add_to_cart: "Add to Cart",
    btn_order_whatsapp: "Order on WhatsApp",
    badge_in_stock: "In Stock",
    badge_seasonal: "Seasonal",
    badge_pre_order: "Pre-order",
    origin_label: "Origin",
    weight_label: "Size / Weight",
    price_rs: "Rs.",
    search_placeholder: "Search fruits, vegetables, honey, spices...",
    no_products_found: "No products found matching your search.",
    filter_all: "All",
    sort_by: "Sort By",
    sort_featured: "Featured",
    sort_price_low: "Price: Low to High",
    sort_price_high: "Price: High to Low",

    // Footer
    footer_about: "Api Himal Organic - Bringing natural foods and Himalayan heritage from local sources to your home.",
    footer_quick_links: "Quick Links",
    footer_contact_info: "Contact Information",
    footer_store_loc: "Main Store: Chabahil, Kathmandu, Nepal",
    footer_opening_hours: "Opening Hours: 7:00 AM - 8:00 PM (Everyday)",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms & Conditions",
    footer_rights: "All rights reserved.",
    trust_pledge: "Natural. Locally Sourced. Himalayan Roots. Honest Quality.",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('ne');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('apihimal_lang');
      if (saved === 'en' || saved === 'ne') {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLangState(saved);
      }
    } catch {
      // ignore
    }
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('apihimal_lang', newLang);
      document.documentElement.setAttribute('data-lang', newLang);
      document.documentElement.setAttribute('lang', newLang);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => {
    setLang(lang === 'ne' ? 'en' : 'ne');
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations['ne']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
