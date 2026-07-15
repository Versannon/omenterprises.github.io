import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";

export default function Gallery() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Grouped gallery image structures
  const items = [
    // Waterproofing
    { src: "/images/Water-proofing/water-proofing (1).jpg", category: "waterproofing", title: "Slab Waterproofing" },
    { src: "/images/Water-proofing/water-proofing (2).jpg", category: "waterproofing", title: "Chemical Coating" },
    { src: "/images/Water-proofing/water-proofing (3).jpg", category: "waterproofing", title: "Wall Waterproofing" },
    { src: "/images/Water-proofing/water-proofing (4).jpg", category: "waterproofing", title: "Roof Waterproofing" },
    { src: "/images/Water-proofing/water-proofing (5).jpg", category: "waterproofing", title: "Basement Treatment" },
    { src: "/images/Water-proofing/water-proofing (6).jpg", category: "waterproofing", title: "Waterproofing Finish" },
    { src: "/images/Water-proofing/water-proofing (7).jpg", category: "waterproofing", title: "Leakage Sealing" },
    
    // Bird Net
    { src: "/images/Bird-net/bird net (1).jpg", category: "birdnet", title: "Balcony Netting" },
    { src: "/images/Bird-net/bird net (2).jpg", category: "birdnet", title: "Window Protective Grid" },
    
    // Renovation
    { src: "/images/Renovation/renovation (1).jpg", category: "painting", title: "Exterior Renovation" },
    { src: "/images/Renovation/renovation (2).jpg", category: "painting", title: "Exterior Paint Job" },
    
    // Tote Bags
    { src: "/images/Tote Bags/tote (1).jpg", category: "totebags", title: "Branded Tote Bag" },
    { src: "/images/Tote Bags/tote (2).jpg", category: "totebags", title: "Custom Canvas Tote" },
    { src: "/images/Tote Bags/tote (3).jpg", category: "totebags", title: "Tote Bag Printing" },
    { src: "/images/Tote Bags/tote (4).jpg", category: "totebags", title: "Tote Design Catalog" },
    
    // T-Shirts (Sports & Casual)
    { src: "/images/Customized T-Shirt/t-shirt (1).jpg", category: "tshirts", title: "Sports Club Jersey" },
    { src: "/images/Customized T-Shirt/t-shirt (2).jpg", category: "tshirts", title: "Sports Polo Print" },
    { src: "/images/Customized T-Shirt/t-shirt (3).jpg", category: "tshirts", title: "Team Jersey Set" },
    { src: "/images/Customized T-Shirt/t-shirt (4).jpg", category: "tshirts", title: "Active Wear T-Shirt" },
    { src: "/images/Customized T-Shirt/t-shirt (5).jpg", category: "tshirts", title: "Casual Graphic Print" },
    { src: "/images/Customized T-Shirt/t-shirt (6).jpg", category: "tshirts", title: "Casual Corporate Wear" },
    { src: "/images/Customized T-Shirt/t-shirt (7).jpg", category: "tshirts", title: "Printed Casual Tee" },
    { src: "/images/Customized T-Shirt/t-shirt (8).jpg", category: "tshirts", title: "Customized Graphic T-Shirt" },
  ];

  // Filtering tabs
  const categories = [
    { id: "all", label: t("gallery-all") },
    { id: "waterproofing", label: t("service-waterproofing") },
    { id: "birdnet", label: t("service-birdnet") },
    { id: "painting", label: t("service-painting") },
    { id: "tshirts", label: t("service-printing") },
    { id: "totebags", label: t("service-tote-bags") },
  ];

  // Filter items
  const filteredItems = filter === "all" 
    ? items 
    : items.filter(item => item.category === filter);

  // Navigate lightbox
  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prevIndex) => (prevIndex + 1) % filteredItems.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prevIndex) => (prevIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="container gallery-section">
      <h2 className="section-title">{t("gallery-title")}</h2>

      {/* Filter Tabs */}
      <div className="gallery-filter-tabs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`gallery-tab-btn ${filter === cat.id ? "active" : ""}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid Wall */}
      <div className="gallery-grid">
        {filteredItems.map((item, index) => (
          <div
            key={item.src}
            className="gallery-card glass-card"
            onClick={() => setLightboxIndex(index)}
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
            />
            {/* Overlay with magnifying glass */}
            <div className="gallery-overlay">
              <div className="gallery-eye-badge">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <span className="gallery-card-title">
                {item.title}
              </span>
              <span className="gallery-card-category">
                {t(`service-${item.category === 'tshirts' ? 'printing' : item.category === 'totebags' ? 'tote-bags' : item.category}`)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div 
          className="lightbox-backdrop"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close button */}
          <button 
            className="lightbox-close-btn"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Arrows */}
          <button
            className="lightbox-nav-btn lightbox-nav-left"
            onClick={prevImage}
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            className="lightbox-nav-btn lightbox-nav-right"
            onClick={nextImage}
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image & Title container */}
          <div className="lightbox-content-wrapper">
            <div className="lightbox-image-box">
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].title}
                className="lightbox-image"
              />
            </div>
            
            <div className="lightbox-caption-box">
              <h4 className="lightbox-title">
                {filteredItems[lightboxIndex].title}
              </h4>
              <p className="lightbox-index">
                {lightboxIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
