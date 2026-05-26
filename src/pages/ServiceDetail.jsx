import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Button from "../components/Button";
import SectionEyebrow from "../components/SectionEyebrow";
import PhotoHero from "../components/PhotoHero";
import { SERVICES, CONTACT } from "../content/solaway";

// Per-service "what's included" lists — concise, specific.
const INCLUSIONS = {
  "residential-installations": [
    "Site visit & load assessment",
    "System design with our sizing tool",
    "Supply of all components from Tier-1 partners",
    "Installation by certified technicians",
    "Commissioning and customer hand-over training",
    "Workmanship warranty + annual service",
  ],
  "commercial-installations": [
    "On-site load profiling & feasibility study",
    "Custom engineered design — up to 100 kW",
    "Equipment sized for 3-phase, hybrid or off-grid operation",
    "Project management from order to commissioning",
    "Compliance documentation for insurers and authorities",
    "Service-level agreement for ongoing maintenance",
  ],
  "solar-panel-cleaning": [
    "Scheduled visits (quarterly, bi-annual, or annual)",
    "Deionised water wash — no abrasives, no scratches",
    "Visual inspection for hot-spots & loose connections",
    "Output check before and after",
    "Written report on system health",
  ],
  "solar-lighting": [
    "Sensor-triggered security floodlights",
    "Streetlight-grade poles for premises perimeters",
    "Solar lanterns and entrance lighting",
    "Standalone — no trenching, no grid connection",
    "Photocell + PIR sensor configurations available",
  ],
  "solar-gadgets": [
    "Power banks (5,000–30,000 mAh)",
    "Camping & emergency lights",
    "Solar fans for hot rooms and patios",
    "Mosquito repellents & garden accessories",
    "Walk-in stock — message us for current inventory",
  ],
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const inclusions = INCLUSIONS[service.slug] || [];
  const currentIndex = SERVICES.findIndex((s) => s.slug === slug);
  const prevService = SERVICES[(currentIndex - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length];

  return (
    <div>
      <PhotoHero src={service.hero} align="left" veil="left" height="medium">
        <SectionEyebrow theme="dark">
          Service {service.number}
        </SectionEyebrow>
        <h1 className="mt-4 font-display text-display-lg font-extrabold tracking-tightest leading-[0.95]">
          {service.title}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/85 leading-relaxed">
          {service.blurb}
        </p>
      </PhotoHero>

      {/* Body */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionEyebrow>About this service</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-sm font-extrabold tracking-tight leading-tight">
                What you'll get.
              </h2>
              <p className="mt-5 text-lg text-grey-700 leading-relaxed">
                {service.longIntro}
              </p>

              {inclusions.length > 0 && (
                <>
                  <div className="mt-10 text-[11px] uppercase tracking-[0.2em] text-brand-orange font-bold">
                    Included
                  </div>
                  <ul className="mt-4 space-y-3">
                    {inclusions.map((item) => (
                      <li key={item} className="flex gap-3 items-start">
                        <CheckCircle2
                          size={20}
                          className="text-brand-orange shrink-0 mt-0.5"
                        />
                        <span className="text-grey-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </motion.div>

            {/* Sidebar CTA */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:sticky lg:top-28 self-start"
            >
              <div className="rounded-2xl bg-brand-black text-white p-7 lg:p-8 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-44 h-44 bg-sun-radial rounded-full blur-3xl opacity-40" />
                <div className="relative">
                  <SectionEyebrow theme="dark">Next step</SectionEyebrow>
                  <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight leading-tight">
                    Ready to get started?
                  </h3>
                  <p className="mt-2.5 text-grey-300 text-sm leading-relaxed">
                    Use the sizing tool, or just give us a call — whichever
                    suits you better.
                  </p>
                  <div className="mt-6 flex flex-col gap-2.5">
                    <Button to="/sizing" variant="primary" className="w-full justify-center">
                      Use the sizing tool <ArrowRight size={16} />
                    </Button>
                    <a
                      href={`tel:${CONTACT.phonePrimary.replace(/\s/g, "")}`}
                      className="btn btn-outline-light w-full justify-center"
                    >
                      <Phone size={14} /> Call us 24/7
                    </a>
                  </div>
                </div>
              </div>

              <Link
                to="/portfolio"
                className="mt-5 block rounded-2xl border border-grey-200 bg-white p-6 hover:border-brand-black transition group"
              >
                <div className="text-[11px] uppercase tracking-[0.2em] text-brand-orange font-bold">
                  Recent work
                </div>
                <div className="mt-2 font-semibold flex items-center justify-between">
                  See portfolio
                  <ChevronRight size={16} className="text-grey-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Prev/Next nav between services */}
      <section className="border-t border-grey-200">
        <div className="container-wide grid sm:grid-cols-2">
          <Link
            to={`/services/${prevService.slug}`}
            className="p-6 lg:p-8 sm:border-r border-grey-200 hover:bg-brand-bone transition group"
          >
            <div className="flex items-center gap-2 text-sm text-grey-500 mb-2">
              <ChevronLeft size={16} /> Previous
            </div>
            <div className="font-display text-xl font-extrabold tracking-tight group-hover:text-brand-orange transition">
              {prevService.title}
            </div>
          </Link>
          <Link
            to={`/services/${nextService.slug}`}
            className="p-6 lg:p-8 sm:text-right hover:bg-brand-bone transition group"
          >
            <div className="flex items-center sm:justify-end gap-2 text-sm text-grey-500 mb-2">
              Next <ChevronRight size={16} />
            </div>
            <div className="font-display text-xl font-extrabold tracking-tight group-hover:text-brand-orange transition">
              {nextService.title}
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
