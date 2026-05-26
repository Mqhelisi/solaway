import React from "react";
import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useSettings, whatsappLink } from "../context/SettingsContext";
import { CONTACT } from "../content/solaway";

const PREFILLED = {
  "/sizing": "Hi, I used the sizing tool and would like to chat about my quote.",
  "/order": "Hi, I'm looking at your products and have a few questions.",
  "/services": "Hi, I'd like to ask about your installation services.",
  "/portfolio": "Hi, I saw your portfolio and I'd like to discuss a similar project.",
  default: "Hi, I'd like to talk about a solar system.",
};

export default function WhatsAppFAB() {
  const settings = useSettings();
  const { pathname } = useLocation();

  // Hide on admin routes
  if (pathname.startsWith("/admin")) return null;

  const prefilled =
    Object.entries(PREFILLED).find(([k]) => pathname.startsWith(k) && k !== "default")?.[1] ??
    PREFILLED.default;

  // Prefer the canonical content-file number — direct chat, not catalogue.
  const number = CONTACT.whatsappNumber || settings.notification_whatsapp;

  return (
    <a
      href={whatsappLink(number, prefilled)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 group"
      aria-label="Chat on WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-success animate-ping opacity-30" />
      <span className="relative flex items-center gap-2 bg-success text-white py-3 px-4 rounded-full shadow-card-lg hover:scale-105 transition">
        <MessageCircle size={20} />
        <span className="text-sm font-semibold hidden sm:inline">WhatsApp us</span>
      </span>
    </a>
  );
}
