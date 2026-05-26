import React, { useState } from "react";
import cx from "clsx";

/**
 * Auto-scrolling marquee of partner brand logos.
 *
 * Each logo is rendered as a raster image; when the file is missing
 * (i.e. brand-assets haven't been downloaded yet) the partner name
 * is shown in a styled plate instead — so the strip still _looks_
 * like a partner band, just typographic.
 *
 *   <PartnerStrip partners={PARTNERS} />
 */
export default function PartnerStrip({ partners = [], tone = "light" }) {
  // Duplicate the list to allow seamless looping
  const loop = [...partners, ...partners];

  return (
    <div
      className={cx(
        "relative overflow-hidden",
        tone === "dark" ? "bg-brand-black text-white" : "bg-white"
      )}
    >
      {/* Edge fades */}
      <div
        className={cx(
          "absolute inset-y-0 left-0 w-24 z-10 pointer-events-none",
          tone === "dark"
            ? "bg-gradient-to-r from-brand-black to-transparent"
            : "bg-gradient-to-r from-white to-transparent"
        )}
      />
      <div
        className={cx(
          "absolute inset-y-0 right-0 w-24 z-10 pointer-events-none",
          tone === "dark"
            ? "bg-gradient-to-l from-brand-black to-transparent"
            : "bg-gradient-to-l from-white to-transparent"
        )}
      />
      <div
        className="flex gap-12 lg:gap-16 py-8 lg:py-10 whitespace-nowrap"
        style={{
          animation: "marquee 38s linear infinite",
        }}
      >
        {loop.map((p, i) => (
          <PartnerLogo key={i} partner={p} tone={tone} />
        ))}
      </div>
      <style>{`@keyframes marquee {
        from { transform: translateX(0); }
        to   { transform: translateX(-50%); }
      }`}</style>
    </div>
  );
}

function PartnerLogo({ partner, tone }) {
  const [imgOk, setImgOk] = useState(true);
  if (imgOk && partner.file) {
    return (
      <img
        src={partner.file}
        alt={partner.name}
        className={cx(
          "h-10 lg:h-12 w-auto shrink-0 object-contain",
          tone === "dark" ? "opacity-70" : "opacity-60 grayscale",
          "hover:opacity-100 hover:grayscale-0 transition"
        )}
        onError={() => setImgOk(false)}
      />
    );
  }
  // Typographic fallback when raster missing
  return (
    <span
      className={cx(
        "shrink-0 inline-flex items-center gap-2 px-4 h-10 lg:h-12 rounded-md border text-sm font-semibold uppercase tracking-wider",
        tone === "dark"
          ? "border-white/15 text-white/70"
          : "border-grey-200 text-grey-500"
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
      {partner.name}
    </span>
  );
}
