import React from "react";
import { motion } from "framer-motion";
import { Star, MessageCircle, ArrowRight } from "lucide-react";
import SectionEyebrow from "../components/SectionEyebrow";
import { TESTIMONIALS, CONTACT } from "../content/solaway";
import { useSettings, whatsappLink } from "../context/SettingsContext";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export default function Testimonials() {
  const settings = useSettings();
  const number = CONTACT.whatsappNumber || settings.notification_whatsapp;

  return (
    <div className="py-20 lg:py-28">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SectionEyebrow className="justify-center">Testimonials</SectionEyebrow>
          <h1 className="mt-3 font-display text-display-lg font-extrabold tracking-tightest leading-[1.02]">
            In our customers' words.
          </h1>
          <p className="mt-5 text-grey-600 text-lg leading-relaxed">
            We don't go knocking for reviews. These came from clients who
            wrote in — and we kept them on the wall.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              key={t.name}
              className="rounded-2xl border border-grey-200 p-7 bg-white relative"
            >
              <div className="absolute -top-3 left-7 bg-brand-orange text-white text-2xl font-display font-extrabold leading-none px-3 py-1.5 rounded-md">
                &ldquo;
              </div>
              <div className="flex gap-0.5 text-brand-orange mb-4 mt-2">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="text-grey-800 leading-relaxed text-lg">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-grey-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-black text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{t.name}</div>
                  <div className="text-xs text-grey-500">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Share your story CTA */}
        <div className="mt-16 rounded-3xl bg-brand-black text-white p-10 lg:p-14 relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-[420px] h-[420px] bg-sun-radial rounded-full blur-3xl opacity-40" />
          <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
            <div>
              <SectionEyebrow theme="dark">Your turn</SectionEyebrow>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl font-extrabold tracking-tightest leading-tight">
                Installed by Sol-A-Way?
              </h2>
              <p className="mt-4 text-grey-300 leading-relaxed max-w-xl">
                We'd love to hear how it's going. Drop us a few lines on
                WhatsApp and we'll feature it on this page (with your
                permission).
              </p>
            </div>
            <a
              href={whatsappLink(
                number,
                "Hi Sol-A-Way — I'd like to share a review of my installation."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-7 py-4 rounded-full transition"
            >
              <MessageCircle size={18} /> Share your story{" "}
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
