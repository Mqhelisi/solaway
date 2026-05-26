import React, { useState } from "react";
import cx from "clsx";

/**
 * Photo-driven hero panel.
 *
 * Renders a full-bleed install photo with a dark veil for legibility.
 * When the photo file 404s (i.e. brand-assets haven't been downloaded yet)
 * it falls back to a warm orange-to-gold gradient so the design still
 * reads as Sol-A-Way's brand.
 *
 * Children render on top, anchored according to the `align` prop.
 *
 *   <PhotoHero src="/brand/hero/install-pano-9389.webp" align="left">
 *     <h1>headline</h1>
 *   </PhotoHero>
 */
export default function PhotoHero({
  src,
  align = "left",
  veil = "left",
  className,
  innerClassName,
  children,
  height = "tall",
}) {
  const [photoOk, setPhotoOk] = useState(true);

  const heights = {
    tall: "min-h-[640px] sm:min-h-[700px] lg:min-h-[760px]",
    medium: "min-h-[420px] sm:min-h-[480px] lg:min-h-[540px]",
    short: "min-h-[280px] sm:min-h-[320px] lg:min-h-[360px]",
  };

  const veilClass = {
    left: "bg-photo-veil-left",
    bottom: "bg-photo-veil",
    none: "",
  }[veil];

  return (
    <section
      className={cx(
        "relative isolate overflow-hidden text-white",
        heights[height] || heights.tall,
        className
      )}
    >
      {/* Photo layer */}
      <div className="absolute inset-0 -z-10">
        {photoOk && src ? (
          <img
            src={src}
            alt=""
            onError={() => setPhotoOk(false)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          // Warm fallback — afternoon Zim light.
          <div className="absolute inset-0 bg-warm-fallback" />
        )}
        {/* Subtle grain over the warm fallback to break the gradient banding */}
        {!photoOk && (
          <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay pointer-events-none" />
        )}
        {/* Dark veil for headline legibility */}
        {veilClass && <div className={cx("absolute inset-0", veilClass)} />}
      </div>

      {/* Content */}
      <div
        className={cx(
          "container-wide relative flex h-full",
          align === "center" && "justify-center text-center",
          align === "right" && "justify-end",
          "items-center"
        )}
      >
        <div
          className={cx(
            "py-16 sm:py-20 lg:py-28",
            align === "left" && "max-w-3xl",
            align === "right" && "max-w-2xl text-right",
            align === "center" && "max-w-3xl",
            innerClassName
          )}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
