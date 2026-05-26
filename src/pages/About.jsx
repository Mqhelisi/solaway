import React from "react";
import { motion } from "framer-motion";
import { Award, Download, CheckCircle2, ArrowRight } from "lucide-react";
import Button from "../components/Button";
import SectionEyebrow from "../components/SectionEyebrow";
import PhotoHero from "../components/PhotoHero";
import {
  BRAND,
  AWARD,
  FOUNDERS,
  VISION_MISSION_VALUES,
  WHY_CHOOSE_US,
} from "../content/solaway";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export default function About() {
  return (
    <div>
      {/* ============ HERO ============ */}
      <PhotoHero
        src="/brand/hero/install-pano-9389.webp"
        align="left"
        veil="left"
        height="medium"
      >
        <SectionEyebrow theme="dark">About Sol-A-Way</SectionEyebrow>
        <h1 className="mt-4 font-display text-display-lg font-extrabold tracking-tightest leading-[0.95]">
          Power that holds up,<br />from people who pick up.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/85 leading-relaxed">
          A Bulawayo-based solar company founded on {BRAND.founded}. We design,
          install, and back the systems we sell — and we've been doing it long
          enough to know what works in Zimbabwean conditions.
        </p>

        {/* Award callout */}
        <div className="mt-8 inline-flex items-center gap-4 bg-black/40 backdrop-blur-md rounded-2xl px-5 py-4 border border-brand-orange/30">
          <div className="w-11 h-11 rounded-xl bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center shrink-0">
            <Award size={20} className="text-brand-orange-light" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-brand-orange-light font-bold">
              {AWARD.awardedBy} · {AWARD.year}
            </div>
            <div className="text-sm font-semibold mt-0.5">
              {AWARD.recipient} — {AWARD.title}
            </div>
          </div>
        </div>
      </PhotoHero>

      {/* ============ FOUNDER STORY ============ */}
      <section className="py-20 lg:py-28 bg-brand-bone">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
            <motion.div {...fadeUp}>
              <SectionEyebrow>Our story</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest leading-[1.05]">
                Built on four years of fieldwork.
              </h2>
            </motion.div>
            <motion.div {...fadeUp} className="space-y-5 text-grey-700 text-lg leading-relaxed">
              <p>{FOUNDERS.origin}</p>
              <p className="text-grey-600 italic">{FOUNDERS.personalNote}</p>
            </motion.div>
          </div>

          {/* Founder cards */}
          <div className="mt-14 grid md:grid-cols-2 gap-5">
            {FOUNDERS.people.map((p, i) => (
              <motion.div
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                key={p.name}
                className="rounded-2xl border border-grey-200 bg-white p-7 lg:p-9 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-sun-radial rounded-full blur-3xl opacity-10" />
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-brand-black text-white font-display font-extrabold text-2xl flex items-center justify-center">
                    {p.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight">
                    {p.name}
                  </h3>
                  <div className="text-sm text-brand-orange font-semibold uppercase tracking-wider mt-1">
                    {p.role}
                  </div>
                  <p className="mt-4 text-grey-700 leading-relaxed">{p.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Company profile download */}
          <div className="mt-14 rounded-2xl bg-brand-black text-white p-7 lg:p-9 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between relative overflow-hidden">
            <div className="absolute -right-12 -bottom-12 w-44 h-44 bg-sun-radial rounded-full blur-3xl opacity-30 pointer-events-none" />
            <div className="relative">
              <SectionEyebrow theme="dark">Company profile</SectionEyebrow>
              <h3 className="mt-3 font-display text-2xl lg:text-3xl font-extrabold tracking-tight">
                Want the full document?
              </h3>
              <p className="mt-2 text-grey-300 max-w-xl">
                Our company profile PDF covers the team, services, equipment
                lines, and recent installations — perfect for sharing with a
                bursar, ops manager, or anyone on a procurement committee.
              </p>
            </div>
            <a
              href="/brand/Sol-A-Way-Profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-6 py-3.5 rounded-full transition whitespace-nowrap"
            >
              <Download size={18} /> Download profile (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* ============ VISION / MISSION / VALUES ============ */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow className="justify-center">Why we exist</SectionEyebrow>
            <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest">
              Vision, mission, values.
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-5 mb-5">
            <PillarCard title="Vision" body={VISION_MISSION_VALUES.vision} accent="orange" />
            <PillarCard title="Mission" body={VISION_MISSION_VALUES.mission} accent="dark" />
          </div>

          <div className="grid sm:grid-cols-4 gap-3">
            {VISION_MISSION_VALUES.values.map((v, i) => (
              <motion.div
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                key={v}
                className="rounded-xl border border-grey-200 bg-white p-5 flex items-center gap-3"
              >
                <CheckCircle2 size={20} className="text-brand-orange shrink-0" />
                <span className="font-display font-bold text-lg tracking-tight">{v}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="py-20 lg:py-28 bg-brand-bone">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-end mb-14">
            <div>
              <SectionEyebrow>Why choose us</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest leading-[1.05]">
                The differences clients keep coming back for.
              </h2>
            </div>
            <p className="text-grey-700 text-lg leading-relaxed lg:max-w-xl lg:ml-auto">
              Most solar shops sell components. We deliver outcomes — a quiet
              house, a humming clinic, a business that doesn't stop when the
              grid does. Here's how we get there.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_CHOOSE_US.map((w, i) => (
              <motion.div
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                key={w.title}
                className="rounded-2xl bg-white border border-grey-200 p-6"
              >
                <div className="text-[11px] uppercase tracking-[0.2em] text-brand-orange font-bold tabular-nums">
                  0{i + 1}
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight">
                  {w.title}
                </h3>
                <p className="mt-2 text-grey-600 leading-relaxed text-sm">{w.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-16 lg:py-20">
        <div className="container-wide">
          <div className="rounded-3xl bg-brand-black text-white p-10 lg:p-16 relative overflow-hidden">
            <div className="absolute -right-32 -top-32 w-[460px] h-[460px] bg-sun-radial rounded-full blur-3xl opacity-40" />
            <div className="relative max-w-2xl">
              <h2 className="font-display text-display-md font-extrabold tracking-tightest leading-[1.02]">
                Ready to talk?
              </h2>
              <p className="mt-4 text-grey-300 text-lg leading-relaxed">
                Whether you want a full design or just a chat about what's
                possible — we'd rather hear from you than not.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button to="/sizing" variant="primary" size="lg">
                  Size my system <ArrowRight size={18} />
                </Button>
                <Button to="/contact" variant="outline-light" size="lg">
                  Or get in touch
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PillarCard({ title, body, accent }) {
  const isOrange = accent === "orange";
  return (
    <motion.div
      {...fadeUp}
      className={
        isOrange
          ? "rounded-2xl p-8 lg:p-10 relative overflow-hidden bg-sun-radial text-white"
          : "rounded-2xl p-8 lg:p-10 relative overflow-hidden bg-brand-black text-white"
      }
    >
      {!isOrange && (
        <div className="absolute -right-16 -bottom-16 w-56 h-56 bg-sun-radial rounded-full blur-3xl opacity-25" />
      )}
      <div className="relative">
        <div className="text-xs uppercase tracking-[0.25em] font-bold opacity-80">{title}</div>
        <p className="mt-4 text-xl lg:text-2xl leading-relaxed font-display font-medium tracking-tight">
          {body}
        </p>
      </div>
    </motion.div>
  );
}
