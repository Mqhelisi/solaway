import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import { useCart } from "../context/CartContext";
import cx from "clsx";

// Order matches the live sola-way.com nav, with our differentiator (Sizing) pulled forward.
const LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/products", label: "Products" },
  { to: "/sizing", label: "Sizing tool", highlight: true },
  { to: "/about", label: "About us" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // On the landing page the hero is dark, so the nav reads better as light
  // until the user scrolls past the hero. Other pages have light backgrounds.
  const isLandingTop = location.pathname === "/" && !scrolled;

  return (
    <header
      className={cx(
        "sticky top-0 z-40 transition-all border-b",
        scrolled
          ? "bg-brand-bone/90 backdrop-blur-md border-grey-200"
          : isLandingTop
            ? "bg-transparent border-transparent"
            : "bg-brand-bone/85 backdrop-blur-md border-grey-200"
      )}
    >
      <div className="container-wide flex items-center justify-between h-16 sm:h-20">
        <Logo
          variant="full"
          tone={isLandingTop ? "light" : "dark"}
          size="md"
        />
        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cx(
                  "px-3 py-2 rounded-md text-sm font-medium transition relative",
                  isActive
                    ? isLandingTop
                      ? "text-yellow"
                      : "text-brand-black"
                    : isLandingTop
                      ? "text-yellow/75 hover:text-yellow"
                      : "text-grey-600 hover:text-brand-black",
                  l.highlight && "after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-1 after:h-px after:bg-brand-orange/60"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/order"
            className={cx(
              "relative p-2 rounded-full transition",
              isLandingTop ? "hover:bg-white/10 text-white" : "hover:bg-grey-100"
            )}
            aria-label={`Cart, ${count} items`}
          >
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-brand-orange text-white text-[10px] font-bold leading-none w-4 h-4 rounded-full flex items-center justify-center">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </Link>
          <Button to="/sizing" className="hidden sm:inline-flex">
            Get a free quote
          </Button>
          <button
            className={cx(
              "lg:hidden p-2 rounded-md",
              isLandingTop
                ? "hover:bg-white/10 text-white"
                : "hover:bg-grey-100"
            )}
            onClick={() => setOpen((o) => !o)}
            aria-label="Open menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden bg-brand-bone border-t border-grey-200">
          <div className="container-wide py-4 grid gap-1">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cx(
                    "block px-3 py-3 rounded-md text-base",
                    isActive
                      ? "bg-grey-100 text-brand-black font-semibold"
                      : "text-grey-700 hover:bg-grey-50"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Button to="/sizing" className="mt-3 w-full justify-center">
              Get a free quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
