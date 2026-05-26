import React from "react";
import { motion } from "framer-motion";
import cx from "clsx";
import { CheckCircle, Zap, Sun, Factory } from "lucide-react";

const OPTIONS = [
  {
    id: "hybrid",
    title: "Backup",
    tagline: "Keep the lights on during outages.",
    icon: Zap,
    details: [
      "Stays connected to ZESA",
      "Solar tops up the batteries during the day",
      "Most popular for homes & offices",
    ],
  },
  {
    id: "offgrid",
    title: "Off-grid",
    tagline: "Live independently of the grid.",
    icon: Sun,
    details: [
      "No ZESA dependency",
      "Larger battery & panel array",
      "Ideal for farms, lodges, rural sites",
    ],
  },
  {
    id: "industrial",
    title: "Industrial Power",
    tagline: "Microgrid-scale for mines & plants.",
    icon: Factory,
    badge: "30 kW – 500 kW",
    details: [
      "Containerised PCS + ESS cabinets",
      "500 W / 600 W solar farm arrays",
      "Gold & coal mines, heavy manufacturing",
    ],
  },
];

export default function StageSystemType({ value, onChange, onNext }) {
  return (
    <div className="grid lg:grid-cols-3 gap-4 lg:gap-5">
      {OPTIONS.map((opt) => {
        const active = value === opt.id;
        const Icon = opt.icon;
        return (
          <motion.button
            key={opt.id}
            type="button"
            onClick={() => {
              onChange(opt.id);
              setTimeout(onNext, 220);
            }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            className={cx(
              "text-left p-6 sm:p-7 rounded-2xl border-2 transition relative overflow-hidden",
              active
                ? "border-brand-orange bg-white shadow-orange-glow"
                : "border-grey-200 bg-white hover:border-brand-black"
            )}
          >
            {active && (
              <CheckCircle
                size={20}
                className="absolute top-5 right-5 text-brand-orange fill-brand-orange/10"
              />
            )}
            {opt.badge && !active && (
              <span className="absolute top-5 right-5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-orange bg-brand-orange/10 px-2 py-1 rounded-full">
                {opt.badge}
              </span>
            )}
            <div
              className={cx(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-5",
                active
                  ? "bg-brand-orange text-white"
                  : "bg-grey-100 text-brand-black"
              )}
            >
              <Icon size={22} strokeWidth={2.2} />
            </div>
            <h3 className="text-2xl font-bold tracking-tight">{opt.title}</h3>
            <p className="text-grey-600 mt-1">{opt.tagline}</p>
            <ul className="mt-5 space-y-1.5 text-sm text-grey-700">
              {opt.details.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="inline-block w-1 h-1 rounded-full bg-brand-orange mt-2" />
                  {d}
                </li>
              ))}
            </ul>
          </motion.button>
        );
      })}
    </div>
  );
}
