import React from "react";
import cx from "clsx";

export default function SectionEyebrow({ children, className, theme = "light" }) {
  return (
    <div
      className={cx(
        "inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em]",
        theme === "light" ? "text-brand-orange" : "text-brand-orange-light",
        className
      )}
    >
      <span
        className={cx(
          "inline-block w-6 h-px",
          theme === "light" ? "bg-brand-orange" : "bg-brand-orange-light"
        )}
      />
      {children}
    </div>
  );
}
