import React from "react";
import cx from "clsx";

/**
 * The Sol-A-Way sun-disc — a soft radial gradient with rotating ray ring.
 * Sized by parent (set width/height inline or via classes).
 */
export default function SunDisc({ className, withRays = true, opacity = 1 }) {
  return (
    <div
      className={cx("relative", className)}
      style={{ opacity }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(60% 80% at 50% 50%, #FFB07A 0%, #F26B1F 35%, #C8541A 70%, #0E0E10 100%)",
          boxShadow: "0 0 80px 0 rgba(242,107,31,0.4)",
        }}
      />
      {withRays && (
        <div className="absolute inset-[-12%] rounded-full animate-spin-slow">
          <svg viewBox="-100 -100 200 200" className="w-full h-full">
            <g
              fill="none"
              stroke="rgba(242,107,31,0.5)"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = (i * 360) / 24;
                return (
                  <line
                    key={i}
                    x1="80"
                    y1="0"
                    x2="98"
                    y2="0"
                    transform={`rotate(${angle})`}
                  />
                );
              })}
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
