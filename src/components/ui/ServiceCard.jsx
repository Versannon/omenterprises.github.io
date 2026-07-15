import React from "react";
import { Droplets, Shield, Paintbrush, Shirt, ShoppingBag, Plus } from "lucide-react";

export default function ServiceCard({ 
  id, 
  title, 
  description, 
  iconType, 
  onAction 
}) {
  const getIcon = () => {
    switch (iconType) {
      case "waterproofing":
        return <Droplets className="w-7 h-7 text-cyan-500" />;
      case "birdnet":
        return <Shield className="w-7 h-7 text-emerald-500" />;
      case "painting":
        return <Paintbrush className="w-7 h-7 text-pink-500" />;
      case "printing":
        return <Shirt className="w-7 h-7 text-purple-500" />;
      case "tote-bags":
        return <ShoppingBag className="w-7 h-7 text-amber-500" />;
      default:
        return <Plus className="w-7 h-7 text-slate-500" />;
    }
  };

  const hasAction = typeof onAction === "function";

  return (
    <div className="glass-card service-card">
      <div className="service-card-glow-bg" />

      <div>
        <div className="service-icon-wrapper">
          {getIcon()}
        </div>
        <h3 className="service-card-title">
          {title}
        </h3>
        <p className="service-card-desc">
          {description}
        </p>
      </div>

      {hasAction ? (
        <button
          onClick={onAction}
          className="service-card-btn"
        >
          {id === "printing" || id === "tote-bags" ? "Open Customizer Lab" : "Inquire Now"}
        </button>
      ) : (
        <span className="service-card-soon">
          Coming Soon
        </span>
      )}
    </div>
  );
}
