"use client";

import React, { useState } from "react";
import type { NavbarProps } from "./types";

const NAV_LINKS = ["HOODIES", "TEES", "ACCESSORIES"] as const;

export function Navbar13({ brandName }: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? brandName.toUpperCase() : "SHADE";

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
            className="hidden items-center gap-[14px] md:flex"
          >
            {NAV_LINKS.map((label) => (
              <a
                key={label}
                href={`#shade-${label.toLowerCase()}`}
                data-fm-link=""
                className="font-[family-name:var(--font-inter)] text-[9.5px] font-bold uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-70"
              >
                {label}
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
          className="justify-self-center font-[family-name:var(--font-inter)] text-[14px] font-extrabold uppercase tracking-[0.08em] text-white"
        >
          {logoText}
        </a>

        {/* Right: CART (0) micro uppercase only */}
        <div className="flex justify-end">
          <a
            href="#shade-cart"
            data-fm-link=""
            className="font-[family-name:var(--font-inter)] text-[9.5px] font-bold uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-70"
          >
            CART (0)
          </a>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-black px-3 py-3 text-white mix-blend-normal md:hidden">
          <nav className="flex flex-col gap-2.5">
            {NAV_LINKS.map((label) => (
              <a
                key={label}
                href={`#shade-${label.toLowerCase()}`}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[10px] font-bold uppercase tracking-[0.08em]"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
