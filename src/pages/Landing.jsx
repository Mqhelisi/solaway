import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Award,
  Building2,
  Home,
  Lightbulb,
  Droplets,
  Battery,
  ChevronRight,
  Star,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import Button from "../components/Button";
import SectionEyebrow from "../components/SectionEyebrow";
import HeroCarousel from "../components/HeroCarousel";
import StatCounter from "../components/StatCounter";
import PartnerStrip from "../components/PartnerStrip";
import {
  BRAND,
  CONTACT,
  HERO_SLIDES,
  SERVICES,
  PROCESS_STEPS,
  STATS,
  TESTIMONIALS,
  PARTNERS,
  PORTFOLIO_PROJECTS,
  AWARD,
} from "../content/solaway";
import { useSettings, whatsappLink } from "../context/SettingsContext";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

// Service-card icon mapping (sequence-stable with SERVICES order).
const SERVICE_ICONS = {
  "residential-installations": Home,
  "commercial-installations": Building2,
  "solar-panel-cleaning": Droplets,
  "solar-lighting": Lightbulb,
  "solar-gadgets": Battery,
};

export default function Landing() {
  return (
    <div className="overflow-x-hidden">
      {/* ============ HERO CAROUSEL ============ */}
      <HeroCarousel slides={HERO_SLIDES} />

      {/* ============ SERVICES (5 cards, numbered 01–05) ============ */}
      <section className="py-20 lg:py-28 relative">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16 items-end mb-14">
            <div>
              <SectionEyebrow>Services</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest">
                Our services.
              </h2>
            </div>
            <p className="text-grey-600 text-lg leading-relaxed lg:max-w-xl lg:ml-auto">
              Five ways we put the sun to work. Every install starts with a
              consultation, every panel ships from a name you'll recognise, and
              every job ends with a team that picks up when you call.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button to="/services" variant="outline" size="lg">
              See all services <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* ============ STATS BAND ============ */}
      <section className="bg-brand-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-25 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-sun-radial rounded-full blur-3xl opacity-40 pointer-events-none" />

        <div className="container-wide relative py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
            <div>
              <SectionEyebrow theme="dark">Track record</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest text-white">
                Excellence driven for getting unrivalled results.
              </h2>
              <p className="mt-5 text-grey-300 text-lg leading-relaxed max-w-xl">
                A small Bulawayo team punching well above its weight — and
                we've got the install photos to prove it. Watch our highlight
                reel on YouTube, or scroll on for testimonials.
              </p>
              <div className="mt-7">
                <a
                  href="https://youtube.com/@Sol-A-Way"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-brand-orange-light hover:text-brand-orange transition font-semibold"
                >
                  <PlayCircle size={20} /> Watch on YouTube
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
              {STATS.map((s) => (
                <StatCounter key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ CALCULATOR TEASER (no fake price) ============ */}
      <section className="bg-brand-bone py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp}>
              <SectionEyebrow>What's new on Sol-A-Way</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest">
                Size your system{" "}
                <span className="text-brand-orange">before</span> you pick up
                the phone.
              </h2>
              <p className="mt-5 text-grey-700 text-lg leading-relaxed max-w-xl">
                We've added a sizing tool to the site. Tell it what you want to
                keep running during loadshedding, and in under three minutes
                you'll see the inverter, battery bank and panels we'd spec for
                you — plus a branded PDF quote in your inbox.
              </p>
              <ul className="mt-7 space-y-2.5">
                {[
                  "Pre-built presets for common Bulawayo homes",
                  "Live readouts as you add or edit devices",
                  "Honest pricing — we don't oversize",
                  "WhatsApp our team the moment you're ready",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-grey-700">
                    <CheckCircle2
                      size={18}
                      className="text-brand-orange shrink-0 mt-0.5"
                    />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button to="/sizing" variant="primary" size="lg">
                  <Sparkles size={16} /> Try the sizing tool{" "}
                  <ArrowRight size={18} />
                </Button>
                <Button to="/services" variant="outline" size="lg">
                  Or browse services
                </Button>
              </div>
            </motion.div>

            {/* Visual stand-in card — explicitly framed as an "example", no fake $ total */}
            <motion.div {...fadeUp} className="relative">
              <div className="card-dark p-7 sm:p-9 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-56 h-56 bg-sun-radial rounded-full blur-3xl opacity-40" />
                <div className="flex items-center justify-between mb-5">
                  <SectionEyebrow theme="dark">
                    Sample preview · 3-bedroom home
                  </SectionEyebrow>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-grey-500 font-semibold">
                    Example
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["Inverter", "5 kW hybrid"],
                    ["Battery bank", "48 V · 200 Ah"],
                    ["Solar panels", "10 × 400 W"],
                    ["Daily yield", "~22 kWh"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10"
                    >
                      <div className="text-[10px] uppercase tracking-[0.2em] text-grey-400">
                        {k}
                      </div>
                      <div className="text-lg sm:text-xl font-bold mt-1 tabular-nums">
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-7 pt-7 border-t border-white/10">
                  <p className="text-sm text-grey-300 leading-relaxed">
                    This is what the sizing tool returns. Your actual numbers
                    depend on your loads, your backup needs, and the size of
                    your roof — start the tool to get yours.
                  </p>
                  <Link
                    to="/sizing"
                    className="mt-5 bg-brand-orange text-white text-sm font-semibold px-5 py-3 rounded-full hover:bg-brand-orange-dark transition inline-flex items-center gap-1.5"
                  >
                    Get my real number <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
              <p className="mt-3 text-xs text-grey-500 text-center">
                Pricing indicative. Final quote confirmed by our team.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ PORTFOLIO TEASER ============ */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <SectionEyebrow>Recent work</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest">
                Our latest projects.
              </h2>
            </div>
            <Button to="/portfolio" variant="outline">
              See all projects <ArrowRight size={16} />
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {PORTFOLIO_PROJECTS.map((p, i) => (
              <PortfolioCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="bg-brand-bone py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none" />
        <div className="container-wide relative">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow className="justify-center">
              Trusted by many
            </SectionEyebrow>
            <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest">
              Power people can rely on.
            </h2>
            <p className="mt-4 text-grey-600 text-lg">
              In the founders' own words — and in customers' too.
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
                <blockquote className="text-grey-800 leading-relaxed">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-grey-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-black text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{t.name}</div>
                    <div className="text-xs text-grey-500">{t.role}</div>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* "Share your story" CTA (per decision) */}
          <ShareYourStoryCta />
        </div>
      </section>

      {/* ============ AWARD CALLOUT ============ */}
      <section className="py-12 lg:py-16">
        <div className="container-wide">
          <Link
            to="/about"
            className="group block rounded-2xl bg-brand-black text-white relative overflow-hidden p-6 sm:p-8 lg:p-10 border border-white/5 hover:border-brand-orange transition"
          >
            <div className="absolute -right-8 -top-8 w-44 h-44 bg-sun-radial rounded-full blur-3xl opacity-50 pointer-events-none" />
            <div className="relative grid sm:grid-cols-[auto_1fr_auto] items-center gap-5 sm:gap-8">
              <div className="w-14 h-14 rounded-2xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center shrink-0">
                <Award size={26} className="text-brand-orange" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-brand-orange-light font-bold">
                  Recognised by the {AWARD.awardedBy}
                </div>
                <div className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                  {AWARD.recipient} — {AWARD.title}, {AWARD.year}
                </div>
              </div>
              <div className="text-sm text-grey-300 group-hover:text-brand-orange transition flex items-center gap-1 whitespace-nowrap">
                About us <ChevronRight size={16} />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ============ PARTNER BRANDS ============ */}
      <section className="py-10 lg:py-14 border-y border-grey-200 bg-white">
        <div className="container-wide mb-6">
          <SectionEyebrow>Brands we install</SectionEyebrow>
        </div>
        <PartnerStrip partners={PARTNERS} tone="light" />
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="rounded-3xl bg-sun-radial p-10 sm:p-14 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-dots opacity-40 mix-blend-overlay" />
            <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
            <div className="relative">
              <p className="font-display text-sm uppercase tracking-[0.25em] text-white/80 font-bold">
                {BRAND.tagline}
              </p>
              <h2 className="mt-5 font-display text-display-lg font-extrabold tracking-tightest text-white max-w-3xl mx-auto leading-[0.95]">
                Stop reacting to outages. Start running on sun.
              </h2>
              <p className="mt-5 text-white/90 max-w-xl mx-auto text-lg">
                Three minutes from here to a properly-spec'd quote — or a
                phone call if you'd rather just talk.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
                <Button to="/sizing" variant="dark" size="lg">
                  Size my system <ArrowRight size={18} />
                </Button>
                <Button to="/contact" variant="outline-light" size="lg">
                  Or call us {CONTACT.phonePrimary}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============ Sub-components ============ */

function ServiceCard({ service, index }) {
  const Icon = SERVICE_ICONS[service.slug] || ShieldCheck;
  return (
    <motion.div
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: index * 0.07 }}
    >
      <Link
        to={`/services/${service.slug}`}
        className="group block rounded-2xl border border-grey-200 bg-white overflow-hidden hover:border-brand-black transition relative"
      >
        {/* Photo header — falls back to warm gradient when missing */}
        <ServicePhoto src={service.hero} alt={service.title} />

        <div className="p-6 lg:p-7">
          <div className="flex items-start justify-between gap-3 mb-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-brand-orange font-bold">
              {service.number}
            </span>
            <div className="w-10 h-10 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition shrink-0">
              <Icon size={18} />
            </div>
          </div>
          <h3 className="font-display text-xl font-extrabold tracking-tight leading-tight">
            {service.title}
          </h3>
          <p className="mt-2 text-sm text-grey-600 leading-relaxed">
            {service.blurb}
          </p>
          <div className="mt-5 text-sm font-semibold text-brand-black flex items-center gap-1.5 group-hover:text-brand-orange transition">
            View service <ChevronRight size={16} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ServicePhoto({ src, alt }) {
  const [ok, setOk] = React.useState(true);
  return (
    <div className="aspect-[4/3] sm:aspect-[16/10] bg-warm-fallback relative overflow-hidden">
      {ok && (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => setOk(false)}
        />
      )}
      {!ok && (
        <>
          <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center text-white/80 text-xs uppercase tracking-[0.2em] font-bold">
            Sol-A-Way · Install
          </div>
        </>
      )}
    </div>
  );
}

function PortfolioCard({ project, index }) {
  const [ok, setOk] = React.useState(true);
  return (
    <motion.div
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: index * 0.1 }}
    >
      <Link
        to="/portfolio"
        className="group block rounded-2xl overflow-hidden relative bg-warm-fallback aspect-[4/3] sm:aspect-[3/2]"
      >
        {ok && (
          <img
            src={project.image}
            alt={project.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            onError={() => setOk(false)}
          />
        )}
        <div className="absolute inset-0 bg-photo-veil" />
        {!ok && (
          <div className="absolute inset-0 bg-grain opacity-25 mix-blend-overlay" />
        )}
        <div className="absolute inset-0 p-7 lg:p-9 flex flex-col justify-end text-white">
          <div className="text-[11px] uppercase tracking-[0.2em] text-brand-orange-light font-bold">
            {project.category}
          </div>
          <h3 className="mt-2 font-display text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight">
            {project.name}
          </h3>
          <p className="mt-2 text-sm text-white/80 max-w-md leading-relaxed">
            {project.blurb}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

function ShareYourStoryCta() {
  const settings = useSettings();
  const number = CONTACT.whatsappNumber || settings.notification_whatsapp;
  return (
    <div className="mt-14 rounded-2xl border border-dashed border-grey-300 bg-white/50 backdrop-blur p-6 sm:p-8 text-center max-w-2xl mx-auto">
      <p className="text-grey-700">
        Installed by Sol-A-Way? We'd love to hear how it's going.
      </p>
      <a
        href={whatsappLink(
          number,
          "Hi Sol-A-Way — I'd like to share a review of my installation."
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark transition"
      >
        Share your story on WhatsApp <ArrowRight size={14} />
      </a>
    </div>
  );
}
