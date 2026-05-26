import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Home,
  Building2,
  Droplets,
  Lightbulb,
  Battery,
  ShieldCheck,
  ChevronRight,
  ClipboardCheck,
  Wrench,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import SectionEyebrow from "../components/SectionEyebrow";
import PhotoHero from "../components/PhotoHero";
import { SERVICES, PROCESS_STEPS } from "../content/solaway";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const SERVICE_ICONS = {
  "residential-installations": Home,
  "commercial-installations": Building2,
  "solar-panel-cleaning": Droplets,
  "solar-lighting": Lightbulb,
  "solar-gadgets": Battery,
};

const STEP_ICONS = [ClipboardCheck, Wrench, RefreshCw];

export default function Services() {
  return (
    <div>
      <PhotoHero
        src="/brand/hero/install-residential-9424.webp"
        align="left"
        veil="left"
        height="medium"
      >
        <SectionEyebrow theme="dark">Services</SectionEyebrow>
        <h1 className="mt-4 font-display text-display-lg font-extrabold tracking-tightest leading-[0.95]">
          Five ways we<br />put the sun to work.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/85 leading-relaxed">
          From a single solar floodlight to a 100 kW commercial install —
          we cover the range, with a process that's the same on every job.
        </p>
      </PhotoHero>

      {/* Services grid */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-brand-bone relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none" />
        <div className="container-wide relative">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow className="justify-center">How we work</SectionEyebrow>
            <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest">
              3 simple steps.
            </h2>
            <p className="mt-4 text-grey-600 text-lg">
              From the first conversation to the once-a-year service visit —
              the path is the same for every client.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = STEP_ICONS[i] || ShieldCheck;
              return (
                <motion.div
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                  key={step.title}
                  className="relative rounded-2xl bg-white border border-grey-200 p-7 lg:p-9"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <div className="font-display text-4xl font-extrabold text-grey-200 tabular-nums">
                      {step.number}
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-grey-600 leading-relaxed">{step.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commercial CTA — separate panel for businesses */}
      <section className="py-16 lg:py-20">
        <div className="container-wide">
          <div className="rounded-3xl bg-brand-black text-white p-10 lg:p-14 relative overflow-hidden">
            <div className="absolute -right-24 -top-24 w-[420px] h-[420px] bg-sun-radial rounded-full blur-3xl opacity-40" />
            <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <div>
                <SectionEyebrow theme="dark">Need 20 kW or more?</SectionEyebrow>
                <h2 className="mt-3 font-display text-3xl lg:text-4xl font-extrabold tracking-tightest leading-tight">
                  Commercial systems are engineered, not auto-spec'd.
                </h2>
                <p className="mt-4 text-grey-300 leading-relaxed max-w-xl">
                  Our sizing tool covers homes and small businesses up to 10 kW.
                  Above that — schools, lodges, factories, retail centres — we
                  do a site visit, profile your loads properly, and engineer a
                  system around your actual demand curve.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Button to="/contact" variant="primary" size="lg">
                  Request a commercial design <ArrowRight size={18} />
                </Button>
                <Button to="/portfolio" variant="outline-light" size="lg">
                  See commercial installs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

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
    <div className="aspect-[16/10] bg-warm-fallback relative overflow-hidden">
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
