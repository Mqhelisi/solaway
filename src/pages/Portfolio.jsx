import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import Button from "../components/Button";
import SectionEyebrow from "../components/SectionEyebrow";
import PhotoHero from "../components/PhotoHero";
import { PORTFOLIO_PROJECTS, RESIDENTIAL_GALLERY } from "../content/solaway";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export default function Portfolio() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div>
      <PhotoHero
        src="/brand/portfolio/palmer-house-girls-college.webp"
        align="left"
        veil="left"
        height="medium"
      >
        <SectionEyebrow theme="dark">Portfolio</SectionEyebrow>
        <h1 className="mt-4 font-display text-display-lg font-extrabold tracking-tightest leading-[0.95]">
          Installations<br />from our recent files.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/85 leading-relaxed">
          A selection of completed projects across Matabeleland — from
          school-grounds lighting to whole-of-property power.
        </p>
      </PhotoHero>

      {/* Featured projects */}
      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <SectionEyebrow>Featured projects</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest">
                Named installs.
              </h2>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {PORTFOLIO_PROJECTS.map((p, i) => (
              <FeaturedProject key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Residential gallery */}
      <section className="py-20 lg:py-28 bg-brand-bone">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-16 items-end mb-12">
            <div>
              <SectionEyebrow>Residential gallery</SectionEyebrow>
              <h2 className="mt-3 font-display text-display-md font-extrabold tracking-tightest leading-[1.02]">
                Homes we've powered.
              </h2>
            </div>
            <p className="text-grey-600 text-lg leading-relaxed lg:max-w-xl lg:ml-auto">
              A selection of our residential install work in and around
              Bulawayo. Tap any tile for a closer look.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {RESIDENTIAL_GALLERY.map((shot, i) => (
              <GalleryTile
                key={i}
                shot={shot}
                index={i}
                onOpen={() => setLightbox(shot)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="container-wide">
          <div className="rounded-3xl bg-brand-black text-white p-10 lg:p-14 relative overflow-hidden">
            <div className="absolute -right-24 -top-24 w-[420px] h-[420px] bg-sun-radial rounded-full blur-3xl opacity-40" />
            <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <div>
                <h2 className="font-display text-3xl lg:text-4xl font-extrabold tracking-tightest leading-tight">
                  Yours could be next.
                </h2>
                <p className="mt-4 text-grey-300 leading-relaxed max-w-xl">
                  Start with the sizing tool — three minutes from here to a
                  quote tailored to your loads.
                </p>
              </div>
              <Button to="/sizing" variant="primary" size="lg">
                Size my system <ArrowRight size={18} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox shot={lightbox} onClose={() => setLightbox(null)} />
      )}
    </div>
  );
}

function FeaturedProject({ project, index }) {
  const [ok, setOk] = useState(true);
  return (
    <motion.div
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: index * 0.1 }}
    >
      <div className="rounded-2xl overflow-hidden relative bg-warm-fallback aspect-[4/3] sm:aspect-[3/2] group">
        {ok && (
          <img
            src={project.image}
            alt={project.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            onError={() => setOk(false)}
          />
        )}
        <div className="absolute inset-0 bg-photo-veil" />
        {!ok && (
          <div className="absolute inset-0 bg-grain opacity-25 mix-blend-overlay" />
        )}
        <div className="absolute inset-0 p-7 lg:p-10 flex flex-col justify-end text-white">
          <div className="text-[11px] uppercase tracking-[0.2em] text-brand-orange-light font-bold">
            {project.category}
          </div>
          <h3 className="mt-2 font-display text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight">
            {project.name}
          </h3>
          <p className="mt-3 text-sm text-white/80 max-w-md leading-relaxed">
            {project.blurb}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function GalleryTile({ shot, index, onOpen }) {
  const [ok, setOk] = useState(true);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.05 }}
      className="block aspect-square rounded-xl overflow-hidden relative bg-warm-fallback group"
    >
      {ok && (
        <img
          src={shot.file}
          alt={shot.alt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setOk(false)}
        />
      )}
      {!ok && (
        <>
          <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center text-white/80 text-[10px] uppercase tracking-[0.2em] font-bold">
            Install · {String(index + 1).padStart(2, "0")}
          </div>
        </>
      )}
      <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/20 transition" />
    </motion.button>
  );
}

function Lightbox({ shot, onClose }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-brand-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
      >
        <X size={20} />
      </button>
      <div
        className="max-w-5xl w-full aspect-[4/3] sm:aspect-[3/2] bg-warm-fallback rounded-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={shot.file}
          alt={shot.alt}
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => (e.currentTarget.style.opacity = 0)}
        />
      </div>
    </div>
  );
}
