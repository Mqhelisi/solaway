import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  ArrowRight,
  Facebook,
  Linkedin,
  Youtube,
} from "lucide-react";
import SectionEyebrow from "../components/SectionEyebrow";
import PhotoHero from "../components/PhotoHero";
import Button from "../components/Button";
import { CONTACT, SOCIAL } from "../content/solaway";
import { useSettings, whatsappLink } from "../context/SettingsContext";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export default function Contact() {
  const settings = useSettings();
  const number = CONTACT.whatsappNumber || settings.notification_whatsapp;

  return (
    <div>
      <PhotoHero
        src="/brand/hero/install-commercial-9434.webp"
        align="left"
        veil="left"
        height="medium"
      >
        <SectionEyebrow theme="dark">Contact</SectionEyebrow>
        <h1 className="mt-4 font-display text-display-lg font-extrabold tracking-tightest leading-[0.95]">
          Talk to a human.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/85 leading-relaxed">
          Two phone lines that we actually answer, an inbox we check daily,
          and a WhatsApp that you'll hear back on within the hour.
        </p>
      </PhotoHero>

      {/* Contact cards + form */}
      <section className="py-20 lg:py-28">
        <div className="container-wide grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
          {/* Cards */}
          <motion.div {...fadeUp} className="space-y-4">
            <SectionEyebrow>Get in touch</SectionEyebrow>
            <h2 className="font-display text-display-md font-extrabold tracking-tightest leading-[1.02]">
              Drop in, dial in, or message us.
            </h2>

            <div className="mt-8 space-y-3">
              <InfoCard
                icon={MapPin}
                label="Our shop"
                lines={[
                  CONTACT.address.line1,
                  CONTACT.address.line2,
                  CONTACT.address.city,
                ]}
              />
              <InfoCard
                icon={Phone}
                label="Phones"
                lines={[CONTACT.phonePrimary, CONTACT.phoneSecondary]}
                ctaLabel="Call now"
                ctaHref={`tel:${CONTACT.phonePrimary.replace(/\s/g, "")}`}
              />
              <InfoCard
                icon={Mail}
                label="Email"
                lines={[CONTACT.email]}
                ctaLabel="Send email"
                ctaHref={`mailto:${CONTACT.email}`}
              />
              <InfoCard
                icon={MessageCircle}
                label="WhatsApp"
                lines={["Direct chat — typically replies within the hour"]}
                ctaLabel="Open WhatsApp"
                ctaHref={whatsappLink(number, "Hi Sol-A-Way, I'd like to talk about a solar system.")}
                ctaExternal
              />
              <InfoCard
                icon={Clock}
                label="Hours"
                lines={[CONTACT.hours]}
              />
            </div>

            {/* Socials */}
            <div className="mt-8">
              <div className="text-[11px] uppercase tracking-[0.2em] text-brand-orange font-bold">
                Follow us
              </div>
              <div className="mt-4 flex items-center gap-3">
                <SocialPill href={SOCIAL.facebook}><Facebook size={16} /></SocialPill>
                <SocialPill href={SOCIAL.linkedin}><Linkedin size={16} /></SocialPill>
                <SocialPill href={SOCIAL.youtube}><Youtube size={16} /></SocialPill>
                <SocialPill href={SOCIAL.tiktok}><TikTokIcon /></SocialPill>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div {...fadeUp}>
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function InfoCard({ icon: Icon, label, lines, ctaLabel, ctaHref, ctaExternal }) {
  return (
    <div className="rounded-2xl border border-grey-200 bg-white p-5 sm:p-6 flex gap-4 items-start">
      <div className="w-11 h-11 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0">
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] uppercase tracking-[0.2em] text-grey-500 font-bold">
          {label}
        </div>
        <div className="mt-1.5 text-grey-800 text-sm sm:text-base leading-relaxed tabular-nums">
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
        {ctaHref && (
          <a
            href={ctaHref}
            target={ctaExternal ? "_blank" : undefined}
            rel={ctaExternal ? "noopener noreferrer" : undefined}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark transition"
          >
            {ctaLabel} <ArrowRight size={14} />
          </a>
        )}
      </div>
    </div>
  );
}

function SocialPill({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full border border-grey-200 text-grey-700 flex items-center justify-center hover:bg-brand-orange hover:text-white hover:border-brand-orange transition"
    >
      {children}
    </a>
  );
}

function TikTokIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.5 8.5a6.7 6.7 0 0 1-4.2-1.5v7.6a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v2.7a2.7 2.7 0 1 0 1.8 2.6V2h2.7a4 4 0 0 0 4.2 4z" />
    </svg>
  );
}

function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    setSubmitting(true);
    // Frontend-only form for the demo: open a prefilled mail composer.
    // Wire to a real /api/contact endpoint in a follow-up engagement.
    const body = `Name: ${form.name}\nPhone: ${form.phone}\n\n${form.message}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      `Sol-A-Way enquiry — ${form.name}`
    )}&body=${encodeURIComponent(body)}`;
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Your email client should be open — finish sending from there.");
    }, 600);
  };

  return (
    <div className="rounded-2xl bg-brand-black text-white p-7 lg:p-9 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-sun-radial rounded-full blur-3xl opacity-40" />
      <div className="relative">
        <SectionEyebrow theme="dark">Send a message</SectionEyebrow>
        <h3 className="mt-3 font-display text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight">
          Tell us what you need.
        </h3>
        <p className="mt-2 text-grey-300 text-sm leading-relaxed">
          We'll reply to your email — usually within one business day.
        </p>

        <form onSubmit={onSubmit} className="mt-6 grid gap-3">
          <Field
            label="Full name"
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Your name"
          />
          <div className="grid sm:grid-cols-2 gap-3">
            <Field
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
            />
            <Field
              label="Phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={onChange}
              placeholder="Optional"
            />
          </div>
          <Field
            label="Message"
            name="message"
            textarea
            value={form.message}
            onChange={onChange}
            placeholder="What are you looking to solve?"
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={submitting}
            className="w-full justify-center mt-2"
          >
            Send message <ArrowRight size={18} />
          </Button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, textarea, ...rest }) {
  const sharedClass =
    "w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-grey-500 focus:outline-none focus:border-brand-orange focus:bg-white/10 transition";
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.18em] text-grey-400 font-bold mb-1.5">
        {label}
      </span>
      {textarea ? (
        <textarea name={name} rows={5} className={sharedClass} {...rest} />
      ) : (
        <input name={name} className={sharedClass} {...rest} />
      )}
    </label>
  );
}
