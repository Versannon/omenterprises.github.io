import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { Menu, X, Globe } from "lucide-react";

export default function Navbar({ currentView, onNavigate }) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "mr" : "en");
  };

  const handleLinkClick = (e, view, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(view);
    
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navLinks = [
    { view: "home", sectionId: "about", label: t("nav-about") },
    { view: "home", sectionId: "services", label: t("nav-services") },
    { view: "home", sectionId: "gallery", label: t("nav-gallery") },
    { view: "inquiry", label: t("nav-inquiry"), isButton: true, style: "secondary" },
    { view: "order", label: t("nav-order"), isButton: true, style: "primary" },
  ];

  return (
    <header className="header-nav">
      <div className="container">
        <div className="nav-bar glass-panel">
          {/* Logo & Brand Name */}
          <a 
            href="#" 
            onClick={(e) => handleLinkClick(e, "home")}
            className="nav-brand-logo"
          >
            <div className="nav-logo-box">
              <img
                src="/images/Business_logo.jpg"
                alt="OM Enterprises Logo"
              />
            </div>
            <span className="nav-brand-name">
              OM Enterprises
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="nav-links-list">
            {navLinks.map((link, idx) => (
              <React.Fragment key={idx}>
                {link.isButton ? (
                  <button
                    onClick={(e) => handleLinkClick(e, link.view)}
                    className={`nav-btn ${
                      link.style === "primary" ? "nav-btn-primary" : "nav-btn-secondary"
                    }`}
                  >
                    {link.label}
                  </button>
                ) : (
                  <a
                    href={`#${link.sectionId}`}
                    onClick={(e) => handleLinkClick(e, link.view, link.sectionId)}
                    className="nav-item-link"
                  >
                    {link.label}
                  </a>
                )}
              </React.Fragment>
            ))}

            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="nav-lang-switcher"
            >
              <Globe className="w-3.5 h-3.5" />
              {language === "en" ? "मराठी" : "English"}
            </button>
          </div>

          {/* Mobile Actions (Menu & Language Switcher) */}
          <div className="nav-mobile-controls">
            <button
              onClick={toggleLanguage}
              className="nav-lang-switcher"
            >
              <Globe className="w-3.5 h-3.5" />
              {language === "en" ? "MR" : "EN"}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="form-back-btn"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="nav-mobile-drawer glass-panel">
          <div className="nav-mobile-drawer-links">
            {navLinks.map((link, idx) => (
              <React.Fragment key={idx}>
                {link.isButton ? (
                  <button
                    onClick={(e) => handleLinkClick(e, link.view)}
                    className={`nav-mobile-link ${
                      link.style === "primary" ? "nav-mobile-btn-primary" : "nav-mobile-btn-secondary"
                    }`}
                  >
                    {link.label}
                  </button>
                ) : (
                  <button
                    onClick={(e) => handleLinkClick(e, link.view, link.sectionId)}
                    className="nav-mobile-link"
                  >
                    {link.label}
                  </button>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
