import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Facebook,
  Linkedin,
  Youtube,
} from "lucide-react";
import Logo from "./Logo";
import { useSettings, whatsappLink } from "../context/SettingsContext";
import { BRAND, CONTACT, SOCIAL } from "../content/solaway";

export default function Footer() {
  const settings = useSettings();
  // Prefer the content-file WhatsApp number; fall back to runtime settings.
  const waNumber = CONTACT.whatsappNumber || settings.notification_whatsapp;

  return (
    <footer className="bg-brand-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-30" />

      <div className="container-wide relative py-16 lg:py-24">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <Logo variant="full" tone="light" size="lg" linkTo={null} />
            <p className="mt-5 font-display text-2xl font-extrabold tracking-tightest text-brand-orange-light">
              {BRAND.tagline}
            </p>
            <p className="mt-5 text-grey-400 max-w-sm leading-relaxed">
              Independent power, sized and installed properly. Bulawayo-based,
              serving Matabeleland and beyond — since {BRAND.founded}.
            </p>
            <div className="mt-8 space-y-3 text-sm text-grey-300">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-orange shrink-0 mt-0.5" />
                <span>
                  {CONTACT.address.line1}<br />
                  {CONTACT.address.line2}<br />
                  {CONTACT.address.city}
                </span>
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                <Phone size={16} className="text-brand-orange" />
                <span>
                  {CONTACT.phonePrimary}
                  <span className="text-grey-500"> · </span>
                  {CONTACT.phoneSecondary}
                </span>
              </div>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 hover:text-brand-orange transition"
              >
                <Mail size={16} className="text-brand-orange" />
                {CONTACT.email}
              </a>
              <a
                href={whatsappLink(
                  waNumber,
                  "Hi, I'd like to talk about a solar system."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 hover:text-brand-orange transition"
              >
                <MessageCircle size={16} className="text-brand-orange" />
                Message on WhatsApp
              </a>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <SocialLink href={SOCIAL.facebook} label="Facebook"><Facebook size={16} /></SocialLink>
              <SocialLink href={SOCIAL.linkedin} label="LinkedIn"><Linkedin size={16} /></SocialLink>
              <SocialLink href={SOCIAL.youtube} label="YouTube"><Youtube size={16} /></SocialLink>
              <SocialLink href={SOCIAL.tiktok} label="TikTok"><TikTokIcon /></SocialLink>
            </div>
          </div>

          <FooterCol
            title="Explore"
            links={[
              ["Home", "/"],
              ["Services", "/services"],
              ["Products", "/products"],
              ["Portfolio", "/portfolio"],
            ]}
          />
          <FooterCol
            title="Tools"
            links={[
              ["Sizing tool", "/sizing"],
              ["Order", "/order"],
              ["Areas we serve", "/areas"],
              ["Testimonials", "/testimonials"],
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              ["About us", "/about"],
              ["Contact", "/contact"],
              ["Admin", "/admin/login"],
            ]}
          />
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between text-xs text-grey-500 gap-3">
          <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <span>Designed &amp; installed in Bulawayo, Zimbabwe.</span>
        </div>
      </div>

      {/* Decorative giant tagline */}
      <div className="container-wide overflow-hidden">
        <div className="font-display text-[clamp(3.5rem,15vw,14rem)] font-black tracking-tightest leading-none text-white/[0.035] select-none whitespace-nowrap">
          Solar&nbsp;is&nbsp;the&nbsp;only&nbsp;way&nbsp;!!
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <div className="eyebrow text-brand-orange-light mb-4">{title}</div>
      <ul className="space-y-2">
        {links.map(([label, to]) => (
          <li key={to}>
            <Link to={to} className="text-sm text-grey-300 hover:text-white transition">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-grey-300 hover:bg-brand-orange hover:border-brand-orange hover:text-white transition"
    >
      {children}
    </a>
  );
}

// lucide-react has no TikTok glyph
function TikTokIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.5 8.5a6.7 6.7 0 0 1-4.2-1.5v7.6a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v2.7a2.7 2.7 0 1 0 1.8 2.6V2h2.7a4 4 0 0 0 4.2 4z" />
    </svg>
  );
}
