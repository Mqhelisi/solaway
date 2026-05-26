import React, { useEffect, useRef, useState } from "react";

/**
 * Animated stat counter.
 *
 * Parses "3000+", "10+", etc. into a numeric value + suffix.
 * Counts up from 0 once the element enters the viewport.
 *
 *   <StatCounter value="3000+" label="Products sold" />
 */
export default function StatCounter({ value, label }) {
  const [shown, setShown] = useState(0);
  const ref = useRef(null);

  const { number, suffix } = parseValue(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = null;
    let start = null;
    const duration = 1400; // ms

    const tick = (now) => {
      if (start === null) start = now;
      const t = Math.min((now - start) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(number * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          raf = requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [number]);

  return (
    <div ref={ref} className="text-center sm:text-left">
      <div className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tabular-nums leading-none tracking-tightest">
        <span>{shown.toLocaleString()}</span>
        <span className="text-brand-orange">{suffix}</span>
      </div>
      <div className="mt-3 text-sm uppercase tracking-[0.18em] text-grey-300 font-medium">
        {label}
      </div>
    </div>
  );
}

function parseValue(v) {
  const m = /^(\d+)(.*)$/.exec(String(v).trim());
  if (!m) return { number: 0, suffix: "" };
  return { number: parseInt(m[1], 10), suffix: m[2] || "" };
}
