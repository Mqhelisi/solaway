import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import cx from "clsx";
import Button from "./Button";
import SectionEyebrow from "./SectionEyebrow";
import { CONTACT } from "../content/solaway";

/**
 * Three-slide rotating hero with install-photo backgrounds.
 *
 * Mirrors the structure of the live sola-way.com homepage carousel —
 * one full-bleed photo per slide, large headline, single CTA, plus
 * the "Call us 24/7" phone strip in the corner that's on every live slide.
 *
 * Auto-advances every 7s; user-driven dot nav resets the timer.
 * Photos use a fallback warm gradient when files are missing.
 */
export default function HeroCarousel({ slides }) {
  const [index, setIndex] = useState(0);
  const [photoStatus, setPhotoStatus] = useState({}); // i -> ok / failed
  const slide = slides[index];

  useEffect(() => {
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearTimeout(t);
  }, [index, slides.length]);

  const goTo = (i) => setIndex(i);
  const photoOk = photoStatus[index] !== false;

  return (
    <section className="relative isolate overflow-hidden text-white min-h-[640px] sm:min-h-[720px] lg:min-h-[780px]">
      {/* Photo layer — one <img> per slide, kept mounted so fades cross over */}
      <div className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <PhotoLayer
            key={i}
            slide={s}
            active={i === index}
            onError={() =>
              setPhotoStatus((ps) => ({ ...ps, [i]: false }))
            }
          />
        ))}
        {!photoOk && (
          <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay pointer-events-none" />
        )}
        {/* Dark veil — heavier on the left where the headline sits */}
        <div className="absolute inset-0 bg-photo-veil-left" />
        {/* Bottom fade — eases the transition into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-black to-transparent" />
      </div>

      {/* Top-right phone strip — always visible, matches live site */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-8 z-10 hidden md:flex items-center gap-3 bg-black/30 backdrop-blur-sm rounded-full pl-3 pr-4 py-2 border border-white/15">
        <span className="w-7 h-7 rounded-full bg-brand-orange flex items-center justify-center shrink-0">
          <Phone size={13} className="text-white" />
        </span>
        <div className="text-xs leading-tight">
          <div className="uppercase tracking-wider text-white/70 text-[10px] font-bold">
            {CONTACT.hours}
          </div>
          <div className="font-semibold tabular-nums">
            {CONTACT.phonePrimary} · {CONTACT.phoneSecondary}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-wide relative h-full min-h-[640px] sm:min-h-[720px] lg:min-h-[780px] flex items-end pb-16 sm:pb-20 lg:pb-28">
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <SectionEyebrow theme="dark" className="mb-5">
                {slide.eyebrow}
              </SectionEyebrow>
              <h1
                className={cx(
                  "font-display font-extrabold tracking-tightest text-white",
                  // First slide uses the signature tagline — render slightly oversized
                  index === 0
                    ? "text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95]"
                    : "text-[clamp(2.25rem,6vw,5rem)] leading-[1.02]"
                )}
              >
                {/*
                  Slide 1 needs special treatment for the "!!" — it's the
                  signature element. Render the body in white, the "!!" in
                  brand orange so it pops.
                */}
                {index === 0 ? (
                  <SignatureTagline />
                ) : (
                  slide.headline
                )}
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg text-white/85 leading-relaxed">
                {slide.subhead}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button to={slide.ctaTo} variant="primary" size="lg">
                  {slide.ctaLabel} <ArrowRight size={18} />
                </Button>
                {/* Calculator differentiator — present on every slide */}
                {slide.ctaTo !== "/sizing" && (
                  <Button to="/sizing" variant="outline-light" size="lg">
                    <Sparkles size={16} /> Try the sizing tool
                  </Button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Dot nav */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cx(
              "h-1.5 rounded-full transition-all",
              i === index
                ? "w-8 bg-brand-orange"
                : "w-1.5 bg-white/40 hover:bg-white/70"
            )}
          />
        ))}
      </div>
    </section>
  );
}

function PhotoLayer({ slide, active, onError }) {
  const [ok, setOk] = useState(true);
  return (
    <motion.div
      initial={false}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 1.05 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0"
    >
      {ok ? (
        <img
          src={slide.image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => {
            setOk(false);
            onError && onError();
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-warm-fallback" />
      )}
    </motion.div>
  );
}

/**
 * The signature "Solar is the only way !!" — orange double exclamation.
 * Hyphen-stable across all viewports.
 */
function SignatureTagline() {
  return (
    <>
      <span className="block">Solar is</span>
      <span className="block">
        the only way<span className="text-brand-orange">&nbsp;!!</span>
      </span>
    </>
  );
}
