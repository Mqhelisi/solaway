import React, { useState } from "react";
import { Link } from "react-router-dom";
import cx from "clsx";

/**
 * Sol-A-Way logo.
 *
 * `variant="full"` — Africa-silhouette mark + "Sol-A-Way" wordmark side-by-side.
 *                   This is the canonical brand mark and matches their print/social.
 * `variant="wordmark"` — text-only "Sol-A-Way" wordmark. Use in tight nav, admin sidebars.
 *
 * The mark renders an inline SVG Africa stand-in when the raster file is missing
 * (so the design stays branded even before `python brand-assets/download.py` runs).
 * Once the real PNG lands in `public/brand/logo/solaway-logo.png`, the raster
 * is used instead.
 *
 * `tone="dark"`  — for use on light backgrounds (default)
 * `tone="light"` — for use on dark backgrounds (footer, hero overlays)
 */
export default function Logo({
  variant = "full",
  tone = "dark",
  size = "md",
  linkTo = "/",
  className,
}) {
  const sizes = {
    sm: { mark: 24, text: "text-lg" },
    md: { mark: 32, text: "text-xl" },
    lg: { mark: 44, text: "text-2xl" },
    xl: { mark: 64, text: "text-4xl" },
  };
  const s = sizes[size] || sizes.md;
  const wordColor = tone === "light" ? "text-white" : "text-brand-black";

  const content =
    variant === "wordmark" ? (
      <Wordmark className={cx(wordColor, s.text)} />
    ) : (
      <span className="inline-flex items-center gap-2.5">
        <AfricaMark size={s.mark} tone={tone} />
        <Wordmark className={cx(wordColor, s.text)} />
      </span>
    );

  if (!linkTo) {
    return <span className={className}>{content}</span>;
  }
  return (
    <Link
      to={linkTo}
      className={cx("inline-flex items-center", className)}
      aria-label="Sol-A-Way home"
    >
      {content}
    </Link>
  );
}

/**
 * Inline SVG Africa silhouette in warm orange-to-gold gradient.
 *
 * This is a STAND-IN — when /brand/logo/solaway-logo.png is dropped in
 * by the client, the real raster takes over via the <img> overlay below.
 * The SVG version keeps the design coherent in the meantime.
 */
function AfricaMark({ size = 32, tone = "dark" }) {
  const [rasterOk, setRasterOk] = useState(true);
  return (
    <span
      className="relative inline-block shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        className={cx(
          "absolute inset-0",
          rasterOk ? "opacity-0" : "opacity-100"
        )}
      >
        <defs>
          <radialGradient id="solaway-sun" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFD8A8" />
            <stop offset="35%" stopColor="#FFB07A" />
            <stop offset="65%" stopColor="#F26B1F" />
            <stop offset="100%" stopColor="#C8541A" />
          </radialGradient>
        </defs>
        {/* Stylised Africa silhouette. Approximate continental outline. */}
        <path
          d="M28 4 C22 5 18 8 16 13 C14 17 13 21 14 25 C13 28 13 31 14 34 C15 37 17 39 19 42 C20 46 22 50 25 54 C27 57 30 59 32 60 C34 59 36 56 37 53 C39 49 41 45 43 41 C46 38 49 35 50 31 C51 27 50 22 48 18 C46 13 42 8 36 5 C34 4 31 4 28 4 Z"
          fill="url(#solaway-sun)"
        />
        {/* Madagascar */}
        <path
          d="M53 38 C55 40 56 43 55 46 C54 48 52 49 51 47 C50 45 50 42 51 40 C52 38 53 38 53 38 Z"
          fill="url(#solaway-sun)"
        />
        {tone === "light" && (
          <path
            d="M28 4 C22 5 18 8 16 13 C14 17 13 21 14 25 C13 28 13 31 14 34 C15 37 17 39 19 42 C20 46 22 50 25 54 C27 57 30 59 32 60 C34 59 36 56 37 53 C39 49 41 45 43 41 C46 38 49 35 50 31 C51 27 50 22 48 18 C46 13 42 8 36 5 C34 4 31 4 28 4 Z M53 38 C55 40 56 43 55 46 C54 48 52 49 51 47 C50 45 50 42 51 40 C52 38 53 38 53 38 Z"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="0.5"
          />
        )}
      </svg>
      <img
        src="/brand/logo/solaway-logo.png"
        alt=""
        className={cx(
          "absolute inset-0 w-full h-full object-contain transition-opacity",
          rasterOk ? "opacity-100" : "opacity-0"
        )}
        onError={() => setRasterOk(false)}
      />
    </span>
  );
}

/**
 * "Sol-A-Way" wordmark — hyphenated with the hyphens emphasised in orange.
 * Always live type so it stays crisp at every size.
 */
function Wordmark({ className }) {
  return (
    <span
      className={cx(
        "font-display font-extrabold tracking-tight leading-none whitespace-nowrap",
        className
      )}
    >
      Sol<span className="text-brand-orange">-</span>A
      <span className="text-brand-orange">-</span>Way
    </span>
  );
}
