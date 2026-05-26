import React from "react";
import { Link } from "react-router-dom";
import cx from "clsx";

const variants = {
  primary: "btn btn-primary",
  dark: "btn btn-dark",
  ghost: "btn btn-ghost",
  outline: "btn btn-outline",
  "outline-light": "btn btn-outline-light",
};

export default function Button({
  variant = "primary",
  size = "md",
  to,
  href,
  className,
  children,
  loading,
  type = "button",
  ...rest
}) {
  const classes = cx(variants[variant], size === "lg" && "btn-lg", className);

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={type} disabled={loading} className={classes} {...rest}>
      {loading ? "…" : children}
    </button>
  );
}
