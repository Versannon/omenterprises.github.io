import React, { useState, useRef } from "react";
import Navbar from "./components/ui/Navbar";
import Footer from "./components/ui/Footer";
import ServiceCard from "./components/ui/ServiceCard";
import Gallery from "./components/ui/Gallery";
import HouseModel from "./components/canvas/HouseModel";
import ProductCustomizer from "./components/canvas/ProductCustomizer";
import Inquiry from "./pages/Inquiry";
import Order from "./pages/Order";
import { useLanguage } from "./context/LanguageContext";
import { ArrowRight, CheckCircle, Upload, ShoppingCart, MessageCircle } from "lucide-react";

export default function App() {
  const { t } = useLanguage();
  const [view, setView] = useState("home"); // 'home' | 'inquiry' | 'order'
  const [prefilledParams, setPrefilledParams] = useState(null);

  // Product Customizer States
  const [customizerProduct, setCustomizerProduct] = useState("tshirt");
  const [customizerColor, setCustomizerColor] = useState("#ffffff");
  const [customLogoUrl, setCustomLogoUrl] = useState(null);

  const hero3DRef = useRef(null);
  const customizerRef = useRef(null);

  const onNavigate = (targetView, params = null) => {
    setView(targetView);
    setPrefilledParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomLogoUrl(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const fabricColors = [
    { hex: "#ffffff", name: "Crisp White" },
    { hex: "#1e1b4b", name: "Midnight Navy" },
    { hex: "#0f172a", name: "Charcoal Black" },
    { hex: "#dc2626", name: "Crimson Red" },
    { hex: "#16a34a", name: "Forest Green" },
    { hex: "#d97706", name: "Solar Amber" },
  ];

  const services = [
    {
      id: "waterproofing",
      title: t("service-waterproofing"),
      description: t("desc-waterproofing"),
      iconType: "waterproofing",
      onAction: () => onNavigate("inquiry", { service: "Waterproofing" }),
    },
    {
      id: "birdnet",
      title: t("service-birdnet"),
      description: t("desc-birdnet"),
      iconType: "birdnet",
      onAction: () => onNavigate("inquiry", { service: "Bird Net Installation" }),
    },
    {
      id: "painting",
      title: t("service-painting"),
      description: t("desc-painting"),
      iconType: "painting",
      onAction: () => onNavigate("inquiry", { service: "Painting & Renovation" }),
    },
    {
      id: "printing",
      title: t("service-printing"),
      description: t("desc-printing"),
      iconType: "printing",
      onAction: () => {
        customizerRef.current?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "tote-bags",
      title: t("service-tote-bags"),
      description: t("desc-tote-bags"),
      iconType: "tote-bags",
      onAction: () => {
        setCustomizerProduct("totebag");
        customizerRef.current?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "more",
      title: t("service-more"),
      description: t("desc-more"),
      iconType: "more",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#ffffff] text-[#0f0f1c]">
      <Navbar currentView={view} onNavigate={onNavigate} />

      {view === "home" && (
        <>
          {/* Hero Section */}
          <section ref={hero3DRef} className="container hero-section">
            {/* Left Side Info */}
            <div className="hero-info">
              <div className="hero-tag">
                Premium Solutions
              </div>
              
              <h1 className="hero-headline">
                {t("hero-title")}
              </h1>
              
              <p className="hero-subheadline">
                {t("hero-by")}
              </p>

              <p className="hero-description">
                {t("hero-desc")}
              </p>

              {/* CTAs */}
              <div className="hero-ctas">
                <button 
                  onClick={() => onNavigate("inquiry")}
                  className="hero-btn-primary"
                >
                  <span>{t("hero-cta")}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                
                <a 
                  href="https://wa.me/919420067525" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hero-btn-secondary"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Right Side Canvas */}
            <div className="hero-canvas-container">
              <HouseModel />
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="about-section">
            <div className="container">
              <div className="about-panel glass-panel">
                <div className="about-panel-decorator" />
                <h2 className="about-headline">
                  {t("about-title")}
                </h2>
                <p className="about-text">
                  {t("about-desc")}
                </p>

                <div className="about-stats-grid">
                  <div className="stat-card">
                    <span className="stat-number stat-number-gold">100%</span>
                    <span className="stat-label">Quality Satisfaction</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-number stat-number-violet">Reliable</span>
                    <span className="stat-label">Multi-Service Team</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-number stat-number-blue">Sameer Kane</span>
                    <span className="stat-label">Owner & Project Director</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="services-section container">
            <h2 className="section-title">{t("services-title")}</h2>
            <div className="services-grid">
              {services.map((svc) => (
                <ServiceCard
                  key={svc.id}
                  id={svc.id}
                  title={svc.title}
                  description={svc.description}
                  iconType={svc.iconType}
                  onAction={svc.onAction}
                />
              ))}
            </div>
          </section>

          {/* 3D Product Customizer Section */}
          <section ref={customizerRef} id="customizer-lab" className="customizer-section">
            <div className="container">
              <div className="customizer-header-group">
                <span className="customizer-tag">
                  Merchandise Lab
                </span>
                <h2 className="customizer-headline">
                  Interactive 3D Customizer
                </h2>
                <p className="customizer-subtext">
                  Select items, pick custom colors, upload your graphic logo, and inspect the product in 3D.
                </p>
              </div>

              <div className="customizer-grid">
                {/* 3D Customizer Viewport */}
                <div className="customizer-canvas-container">
                  <ProductCustomizer
                    productType={customizerProduct}
                    customColor={customizerColor}
                    uploadedLogoUrl={customLogoUrl}
                  />
                </div>

                {/* Customizer Controls Panel */}
                <div className="customizer-controls-panel glass-panel">
                  <div>
                    <h3 className="customizer-panel-title">
                      Configure Settings
                    </h3>

                    {/* Product Selection */}
                    <div className="customizer-control-group">
                      <span className="control-label">Choose Product</span>
                      <div className="product-selector-grid">
                        <button
                          onClick={() => setCustomizerProduct("tshirt")}
                          className={`product-select-btn ${customizerProduct === "tshirt" ? "active" : ""}`}
                        >
                          Custom T-Shirt
                        </button>
                        <button
                          onClick={() => setCustomizerProduct("totebag")}
                          className={`product-select-btn ${customizerProduct === "totebag" ? "active" : ""}`}
                        >
                          Canvas Tote Bag
                        </button>
                      </div>
                    </div>

                    {/* Fabric Colors preset */}
                    <div className="customizer-control-group">
                      <span className="control-label">
                        Select Fabric Color: <span>{fabricColors.find(c => c.hex === customizerColor)?.name || ""}</span>
                      </span>
                      <div className="color-swatches">
                        {fabricColors.map((col) => (
                          <button
                            key={col.hex}
                            onClick={() => setCustomizerColor(col.hex)}
                            className={`color-swatch-circle ${customizerColor === col.hex ? "selected" : ""}`}
                            style={{ backgroundColor: col.hex }}
                            title={col.name}
                            aria-label={`Select fabric color ${col.name}`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* File Uploader Decal */}
                    <div className="customizer-control-group">
                      <span className="control-label">Upload Custom Graphic / Logo</span>
                      <label className="decal-uploader-label">
                        <Upload className="w-5 h-5 mb-2" />
                        <span className="decal-uploader-title">Click to upload file</span>
                        <span className="decal-uploader-hint">PNG, JPG recommended</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoUpload}
                          style={{ display: "none" }}
                        />
                      </label>
                      {customLogoUrl && (
                        <div className="upload-success-badge">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            <span>Logo Uploaded & Mapped</span>
                          </div>
                          <button 
                            onClick={() => setCustomLogoUrl(null)}
                            className="remove-upload-btn"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pre-fill query details and route to Order page */}
                  <button
                    onClick={() => onNavigate("order", {
                      service: customizerProduct === "tshirt" ? "Customized T-Shirts" : "Tote Bags",
                      color: customizerColor,
                    })}
                    className="customizer-order-btn"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Order Custom Design</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Portfolio Gallery */}
          <Gallery />
        </>
      )}

      {view === "inquiry" && <Inquiry onNavigate={onNavigate} prefilledParams={prefilledParams} />}

      {view === "order" && <Order onNavigate={onNavigate} prefilledParams={prefilledParams} />}

      <Footer />
    </div>
  );
}
