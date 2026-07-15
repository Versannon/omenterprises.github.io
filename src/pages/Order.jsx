import React, { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Send, ArrowLeft, MessageSquare, CheckCircle, FileUp, Paperclip } from "lucide-react";

export default function Order({ onNavigate, prefilledParams }) {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    order: "",
    service: "",
    tshirtType: "",
    customColor: "",
  });

  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState("idle"); // idle, success

  // Pre-populate fields based on props from customizer
  useEffect(() => {
    if (prefilledParams) {
      if (prefilledParams.service) {
        setFormData((prev) => ({ ...prev, service: prefilledParams.service }));
      }
      if (prefilledParams.color) {
        setFormData((prev) => ({ ...prev, customColor: prefilledParams.color }));
      }
    }
  }, [prefilledParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      const arr = Array.from(e.target.files);
      // Limit to 5 files
      setFiles(arr.slice(0, 5));
    }
  };

  const generateWhatsAppLink = () => {
    const baseUrl = "https://wa.me/919420067525";
    const colorName = formData.customColor ? ` (Color: ${formData.customColor})` : "";
    const text = `Hello OM Enterprises, I would like to place an order.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Address: ${formData.address}
Service: ${formData.service} ${formData.service === "Customized T-Shirts" ? `(${formData.tshirtType})` : ""}${colorName}
Order Details: ${formData.order}
Attached Files: [We will send files in this chat]`;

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
            <h1>{t("order-title")}</h1>
            <p>{t("order-desc")}</p>
          </div>
        </div>

        {status === "success" ? (
          <div className="form-success-alert">
            <div className="success-circle-badge">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="success-headline">Order Pre-filled!</h3>
            <p className="success-desc">
              Your order details are compiled. We opened WhatsApp in a new tab. If it did not load, click the button below to confirm.
            </p>
            
            <div className="action-buttons-group">
              <a 
                href={generateWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="whatsapp-action-btn"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm Order on WhatsApp</span>
              </a>
              <button 
                onClick={() => {
                  setStatus("idle");
                  setFiles([]);
                  setFormData({ name: "", email: "", phone: "", address: "", order: "", service: "", tshirtType: "", customColor: "" });
                }}
                className="reset-action-btn"
              >
                Write another order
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

            {/* Address */}
            <div className="form-input-group">
              <label htmlFor="address" className="form-input-label">
                {t("form-address-label")}
              </label>
              <textarea
                id="address"
                name="address"
                required
                rows={2}
                value={formData.address}
                onChange={handleChange}
                placeholder={t("form-address-placeholder")}
                className="input-field textarea-field"
              />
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

            {/* Color Display from Customizer parameters */}
            {formData.customColor && (
              <div className="prefilled-color-badge animate-fadeIn">
                <span>Fabric Customizer Color:</span>
                <div className="color-dot-indicator" style={{ backgroundColor: formData.customColor }} />
                <span className="color-hex-label">{formData.customColor}</span>
              </div>
            )}

            {/* Order Details */}
            <div className="form-input-group">
              <label htmlFor="order" className="form-input-label">
                {t("form-order-label")}
              </label>
              <textarea
                id="order"
                name="order"
                required
                rows={3}
                value={formData.order}
                onChange={handleChange}
                placeholder={t("form-order-placeholder")}
                className="input-field textarea-field"
              />
            </div>

            {/* File Attachments */}
            <div className="form-input-group">
              <label htmlFor="attachments" className="form-input-label">
                {t("form-upload-label")}
              </label>
              <label className="decal-file-uploader-label">
                <FileUp className="w-5 h-5 flex-shrink-0" />
                <span style={{ fontSize: "12px", fontWeight: "600" }}>{t("form-upload-hint")}</span>
                <input
                  type="file"
                  id="attachments"
                  name="attachments"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
              </label>
              
              {files.length > 0 && (
                <div className="file-preview-list">
                  {files.map((file, idx) => (
                    <div key={idx} className="file-preview-item">
                      <Paperclip className="w-3.5 h-3.5" />
                      <span style={{ textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", flex: 1 }}>{file.name}</span>
                      <span className="file-size-badge">({(file.size / 1024).toFixed(1)} KB)</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Buttons */}
            <div className="form-actions-row">
              <button
                type="submit"
                className="form-submit-btn"
              >
                <Send className="w-4 h-4" />
                <span>{t("form-submit-order")}</span>
              </button>
              
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="form-whatsapp-btn"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Details</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
