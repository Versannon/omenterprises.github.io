import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { Phone, Mail, MessageSquare } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer-section">
      <div className="container py-8">
        <div className="footer-main-row">
          {/* Brand/Logo Info */}
          <div className="footer-brand-title">
            <span className="footer-brand-name">OM Enterprises</span>
            <span className="footer-vertical-line">|</span>
            <span className="footer-author-name">{t("hero-by")}</span>
          </div>

          {/* Quick Contact Links */}
          <div className="footer-links-group">
            <a 
              href="tel:+919420067525" 
              className="footer-contact-link footer-contact-link-tel"
            >
              <Phone className="w-4 h-4" />
              <span>+91 9420067525</span>
            </a>
            <a 
              href="https://wa.me/919420067525" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-contact-link footer-contact-link-whatsapp"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a 
              href="mailto:omenterprises12016@gmail.com" 
              className="footer-contact-link footer-contact-link-mail"
            >
              <Mail className="w-4 h-4" />
              <span>omenterprises12016@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Divider & Copyright */}
        <hr className="footer-divider" />
        
        <div className="footer-bottom-row">
          <p>{t("footer-copyright")}</p>
          <p>
            Powered by Vite & React Three Fiber
          </p>
        </div>
      </div>
    </footer>
  );
}
