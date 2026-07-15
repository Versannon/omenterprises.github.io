import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  en: {
    // Navbar
    "nav-about": "About",
    "nav-services": "Services",
    "nav-gallery": "Gallery",
    "nav-inquiry": "Inquiry",
    "nav-order": "Order",
    
    // Hero
    "hero-title": "Reliable Multi-Service Solutions",
    "hero-by": "By Sameer Kane",
    "hero-desc": "Your one-stop shop for waterproofing, printing, painting, and more!",
    "hero-cta": "Get in Touch",
    
    // About
    "about-title": "About Us",
    "about-desc": "OM Enterprises, led by Sameer Kane, offers a wide range of services for homes and businesses. Our goal is to deliver quality, reliability, and satisfaction in every project.",
    
    // Services
    "services-title": "Our Services",
    "service-waterproofing": "Waterproofing",
    "service-birdnet": "Bird Net Installation",
    "service-painting": "Painting & Renovation",
    "service-printing": "Customized T-Shirt",
    "service-tote-bags": "Tote Bags",
    "service-more": "More Soon",
    
    "desc-waterproofing": "Keep your structures water-sealed and protected from leakages with our advanced treatment solutions.",
    "desc-birdnet": "Durable, high-tensile mesh installation to protect balconies and open spaces from bird nuisance.",
    "desc-painting": "Professional exterior and interior painting, texture design, and building renovation services.",
    "desc-printing": "High-quality custom printed T-shirts for corporate branding, sports teams, and events.",
    "desc-tote-bags": "Eco-friendly, stylish and durable custom branded canvas tote bags for retail and promotions.",
    "desc-more": "We are expanding our catalog of services to better serve your home care and merchandising needs.",
    
    // Gallery
    "gallery-title": "Portfolio Gallery",
    "gallery-all": "All Projects",
    "gallery-sports": "Sports T-Shirts",
    "gallery-casual": "Casual T-Shirts",
    
    // Forms (Common)
    "form-name-label": "Name",
    "form-name-placeholder": "Enter your name",
    "form-phone-label": "Phone Number",
    "form-phone-placeholder": "Enter your phone number",
    "form-email-label": "Email",
    "form-email-placeholder": "Enter your email",
    "form-address-label": "Address",
    "form-address-placeholder": "Enter your address",
    "form-service-label": "Service Required",
    "form-service-placeholder": "Select a service",
    "form-tshirt-type-label": "T-Shirt Type",
    "form-tshirt-type-placeholder": "Select type",
    "form-back": "Back to Home",
    "form-submit-inquiry": "Submit Inquiry",
    "form-submit-order": "Submit Order",
    
    // Forms (Specific)
    "inquiry-title": "Inquiry Form",
    "inquiry-desc": "Get a free quote or consult on our services.",
    "form-message-label": "Message / Inquiry details",
    "form-message-placeholder": "Type your inquiry details here...",
    
    "order-title": "Order Form",
    "order-desc": "Place an order for our merchandise or book a service.",
    "form-order-label": "Order details / Specifications",
    "form-order-placeholder": "Describe what you would like to order (quantity, sizing, etc.)...",
    "form-upload-label": "Upload Photos/Videos (Max 5 files)",
    "form-upload-hint": "Upload design mockups or site photos.",
    
    // Status/Feedback
    "status-sending": "Sending...",
    "status-success": "Form Sent successfully! We will get in touch with you soon.",
    "status-error": "There was an error sending your form. Please try again or WhatsApp us directly.",
    
    // Footer
    "footer-contact": "Contact: +91 9420067525 (WhatsApp & Phone) | Email: omenterprises12016@gmail.com",
    "footer-copyright": "© 2026 OM Enterprises. All rights reserved.",
  },
  mr: {
    // Navbar
    "nav-about": "आमच्याबद्दल",
    "nav-services": "सेवा",
    "nav-gallery": "गॅलरी",
    "nav-inquiry": "चौकशी",
    "nav-order": "ऑर्डर",
    
    // Hero
    "hero-title": "विश्वसनीय बहु-सेवा सोल्यूशन्स",
    "hero-by": "समीर काणे",
    "hero-desc": "वॉटरप्रूफिंग, प्रिंटिंग, पेंटिंग आणि इतर सर्व सेवांसाठी एकाच ठिकाणी!",
    "hero-cta": "संपर्क करा",
    
    // About
    "about-title": "आमच्याबद्दल",
    "about-desc": "समीर काणे यांच्या नेतृत्वाखालील ओम एंटरप्रायझेस, घरांसाठी आणि व्यवसायांसाठी विविध सेवा पुरवते. आमचे ध्येय प्रत्येक प्रकल्पात गुणवत्ता, विश्वासार्हता आणि समाधान देणे आहे.",
    
    // Services
    "services-title": "आमच्या सेवा",
    "service-waterproofing": "वॉटरप्रूफिंग",
    "service-birdnet": "पक्षी जाळी बसवणे",
    "service-painting": "पेंटिंग आणि नूतनीकरण",
    "service-printing": "कस्टम टी-शर्ट",
    "service-tote-bags": "टोट बॅग्स",
    "service-more": "लवकरच आणखी",
    
    "desc-waterproofing": "आमच्या प्रगत वॉटरप्रूफिंग उपचारांद्वारे तुमच्या वास्तूला गळती व ओल येणार नाही याची काळजी घ्या.",
    "desc-birdnet": "बाल्कनी आणि खिडक्यांचे पक्षांच्या त्रासापासून संरक्षण करण्यासाठी मजबूत व पारदर्शक जाळी बसवणे.",
    "desc-painting": "घरे व इमारतींचे बाहेरील व आतील व्यावसायिक रंगकाम, पोत (texture) आणि संपूर्ण नूतनीकरण.",
    "desc-printing": "क्रीडा संस्था, कॉर्पोरेट ब्रँडिंग आणि विशेष कार्यक्रमांसाठी उच्च दर्जाचे सानुकूल टी-शर्ट प्रिंटिंग.",
    "desc-tote-bags": "व्यावसायिक ब्रँडिंग आणि वैयक्तिक वापरासाठी पर्यावरणपूरक व दर्जेदार कापडी टोट बॅग्ज.",
    "desc-more": "आम्ही लवकरच आपल्या सोयीसाठी अधिक नवीन सेवा घेऊन येत आहोत.",
    
    // Gallery
    "gallery-title": "गॅलरी",
    "gallery-all": "सर्व प्रकल्प",
    "gallery-sports": "स्पोर्ट्स टी-शर्ट",
    "gallery-casual": "कॅज्युअल टी-शर्ट",
    
    // Forms (Common)
    "form-name-label": "नाव",
    "form-name-placeholder": "तुमचे नाव टाका",
    "form-phone-label": "फोन नंबर",
    "form-phone-placeholder": "तुमचा फोन नंबर टाका",
    "form-email-label": "ईमेल",
    "form-email-placeholder": "तुमचा ईमेल टाका",
    "form-address-label": "पत्ता",
    "form-address-placeholder": "तुमचा पत्ता टाका",
    "form-service-label": "आवश्यक सेवा",
    "form-service-placeholder": "सेवा निवडा",
    "form-tshirt-type-label": "टी-शर्ट प्रकार",
    "form-tshirt-type-placeholder": "प्रकार निवडा",
    "form-back": "मुख्यपृष्ठावर जा",
    "form-submit-inquiry": "चौकशी पाठवा",
    "form-submit-order": "ऑर्डर पाठवा",
    
    // Forms (Specific)
    "inquiry-title": "चौकशी फॉर्म",
    "inquiry-desc": "आमच्या सेवांसाठी विनामूल्य सल्ला आणि दरपत्रक मिळवा.",
    "form-message-label": "चौकशीचा तपशील",
    "form-message-placeholder": "तुमची चौकशी येथे सविस्तर लिहा...",
    
    "order-title": "ऑर्डर फॉर्म",
    "order-desc": "आमच्या उत्पादनांची ऑर्डर द्या किंवा सेवा बुक करा.",
    "form-order-label": "ऑर्डर तपशील / माहिती",
    "form-order-placeholder": "तुमची ऑर्डर सविस्तर लिहा (उदा. संख्या, साईज इ.)...",
    "form-upload-label": "फोटो किंवा व्हिडिओ अपलोड करा (कमाल ५ फाइल्स)",
    "form-upload-hint": "डिझाईनचे नमुने किंवा कामाच्या जागेचे फोटो अपलोड करा.",
    
    // Status/Feedback
    "status-sending": "पाठवत आहे...",
    "status-success": "फॉर्म यशस्वीरित्या पाठवला गेला! आम्ही लवकरच तुमच्याशी संपर्क साधू.",
    "status-error": "तुमचा फॉर्म पाठवण्यात अडचण आली. कृपया पुन्हा प्रयत्न करा किंवा थेट व्हॉट्सॲपवर संपर्क साधा.",
    
    // Footer
    "footer-contact": "संपर्क: +91 9420067525 (WhatsApp व फोन) | ईमेल: omenterprises12016@gmail.com",
    "footer-copyright": "© 2026 ओम एंटरप्रायझेस. सर्व हक्क राखीव.",
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLangState] = useState("en");

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved && (saved === "en" || saved === "mr")) {
      setLangState(saved);
    }
  }, []);

  const setLanguage = (lang) => {
    if (lang === "en" || lang === "mr") {
      setLangState(lang);
      localStorage.setItem("lang", lang);
    }
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
