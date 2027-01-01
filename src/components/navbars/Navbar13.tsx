"use client";

import React, { useState } from "react";
import { type NavbarNavItem, type NavbarProps } from "./types";

const DEFAULT_LINKS: NavbarNavItem[] = [
  { label: "HOODIES", href: "#shade-hoodies" },
  { label: "TEES", href: "#shade-tees" },
  { label: "ACCESSORIES", href: "#shade-accessories" },
];

export function Navbar13({
  brandName,
  logoImage,
  navLinks,
  secondaryLabel,
  secondaryHref,
}: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? brandName.toUpperCase() : "SHADE";
  const rightLabel = (secondaryLabel || "CART (0)").toUpperCase();
  const rightHref = secondaryHref || "#shade-cart";
  const links = navLinks && navLinks.length > 0 ? navLinks : DEFAULT_LINKS;

  return (
    <header
      data-navbar="shade"
      className="sticky top-0 z-30 -mb-[36px] h-[36px] w-full bg-transparent text-white mix-blend-difference"
    >
      <div className="grid h-full w-full grid-cols-[1fr_auto_1fr] items-center px-[8px]">
        {/* Left micro uppercase links */}
        <div className="flex items-center">
          <nav
            aria-label="SHADE Navigation"
            data-sk-focus="nav"
            className="hidden items-center gap-[14px] md:flex"
          >
            {links.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href}
                data-fm-link=""
                className="font-[family-name:var(--font-inter)] text-[9.5px] font-bold uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-70"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle SHADE menu"
            aria-expanded={mobileOpen}
            className="flex h-7 w-7 flex-col items-start justify-center gap-[4px] text-white md:hidden"
          >
            <span className="h-[1.5px] w-4 bg-current" />
            <span className="h-[1.5px] w-4 bg-current" />
          </button>
        </div>

        {/* Center wordmark */}
        <a
          href="#shade-top"
          data-fm-brand=""
          data-sk-focus={logoImage ? "media" : "text"}
          className="justify-self-center font-[family-name:var(--font-inter)] text-[14px] font-extrabold uppercase tracking-[0.08em] text-white"
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={logoImage} alt={logoText} className="h-5 w-auto max-w-[120px] object-contain" />
          ) : (
            logoText
          )}
        </a>

        {/* Right: CART (0) micro uppercase only */}
        <div className="flex justify-end">
          <a
            href={rightHref}
            data-fm-link=""
            data-sk-focus="buttons"
            className="font-[family-name:var(--font-inter)] text-[9.5px] font-bold uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-70"
          >
            {rightLabel}
          </a>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-black px-3 py-3 text-white mix-blend-normal md:hidden">
          <nav className="flex flex-col gap-2.5">
            {links.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[10px] font-bold uppercase tracking-[0.08em]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
