import React, { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Send, ArrowLeft, MessageSquare, CheckCircle } from "lucide-react";

export default function Inquiry({ onNavigate, prefilledParams }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "",
    tshirtType: "",
  });

  const [status, setStatus] = useState("idle"); // idle, success

  // Pre-populate service parameter if provided
  useEffect(() => {
    if (prefilledParams && prefilledParams.service) {
      setFormData((prev) => ({ ...prev, service: prefilledParams.service }));
    }
  }, [prefilledParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateWhatsAppLink = () => {
    const baseUrl = "https://wa.me/919420067525";
    const text = `Hello OM Enterprises, I would like to make an inquiry.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Service: ${formData.service} ${formData.service === "Customized T-Shirts" ? `(${formData.tshirtType})` : ""}
Inquiry Details: ${formData.message}`;

    return `${baseUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("success");
    // Open WhatsApp link in new tab directly
    window.open(generateWhatsAppLink(), "_blank");
  };

  return (
    <main className="form-section container">
      <div className="form-card glass-panel">
        <div className="form-card-decorator" />
        
        <div className="form-header-row">
          <button 
            onClick={() => onNavigate("home")} 
            className="form-back-btn"
            title={t("form-back")}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="form-title-group">
            <h1>{t("inquiry-title")}</h1>
            <p>{t("inquiry-desc")}</p>
          </div>
        </div>

        {status === "success" ? (
          <div className="form-success-alert">
            <div className="success-circle-badge">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="success-headline">Inquiry Compiled!</h3>
            <p className="success-desc">
              Your inquiry has been compiled. We opened WhatsApp in a new tab. If it did not open, click the button below to retry.
            </p>
            
            <div className="action-buttons-group">
              <a 
                href={generateWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="whatsapp-action-btn"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send to WhatsApp (Direct)</span>
              </a>
              <button 
                onClick={() => {
                  setStatus("idle");
                  setFormData({ name: "", email: "", phone: "", message: "", service: "", tshirtType: "" });
                }}
                className="reset-action-btn"
              >
                Write another inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form-fields-list">
            {/* Name */}
            <div className="form-input-group">
              <label htmlFor="name" className="form-input-label">
                {t("form-name-label")}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder={t("form-name-placeholder")}
                className="input-field"
              />
            </div>

            {/* Email & Phone */}
            <div className="grid-cols-2 gap-4" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
              <div className="form-input-group">
                <label htmlFor="email" className="form-input-label">
                  {t("form-email-label")}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("form-email-placeholder")}
                  className="input-field"
                />
              </div>

              <div className="form-input-group">
                <label htmlFor="phone" className="form-input-label">
                  {t("form-phone-label")}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t("form-phone-placeholder")}
                  className="input-field"
                />
              </div>
            </div>

            {/* Service Select */}
            <div className="form-input-group">
              <label htmlFor="service" className="form-input-label">
                {t("form-service-label")}
              </label>
              <div className="select-field-wrapper">
                <select
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="input-field select-field"
                >
                  <option value="" disabled>{t("form-service-placeholder")}</option>
                  <option value="Waterproofing">Waterproofing</option>
                  <option value="Bird Net Installation">Bird Net Installation</option>
                  <option value="Painting & Renovation">Painting & Renovation</option>
                  <option value="Tote Bags">Tote Bags</option>
                  <option value="Customized T-Shirts">Customized T-Shirts</option>
                </select>
                <div className="select-field-arrow">▼</div>
              </div>
            </div>

            {/* T-Shirt Subsection */}
            {formData.service === "Customized T-Shirts" && (
              <div className="form-input-group animate-fadeIn">
                <label htmlFor="tshirtType" className="form-input-label form-input-label-purple">
                  {t("form-tshirt-type-label")}
                </label>
                <div className="select-field-wrapper">
                  <select
                    id="tshirtType"
                    name="tshirtType"
                    required
                    value={formData.tshirtType}
                    onChange={handleChange}
                    className="input-field select-field"
                  >
                    <option value="" disabled>{t("form-tshirt-type-placeholder")}</option>
                    <option value="Sports">Sports</option>
                    <option value="Casual">Casual</option>
                  </select>
                  <div className="select-field-arrow">▼</div>
                </div>
              </div>
            )}

            {/* Message */}
            <div className="form-input-group">
              <label htmlFor="message" className="form-input-label">
                {t("form-message-label")}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder={t("form-message-placeholder")}
                className="input-field textarea-field"
              />
            </div>

            {/* Submit Buttons */}
            <div className="form-actions-row">
              <button
                type="submit"
                className="form-submit-btn"
              >
                <Send className="w-4 h-4" />
                <span>{t("form-submit-inquiry")}</span>
              </button>
              
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="form-whatsapp-btn"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
