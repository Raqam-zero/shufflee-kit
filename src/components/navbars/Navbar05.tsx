"use client";

import React, { useState } from "react";
import type { NavbarProps } from "./types";

const NAV_LINKS = ["MENU", "OUR STORY", "PRIVATE DINING", "VISIT"] as const;

export function Navbar05({ brandName, ctaLabel }: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? brandName.toLowerCase() : "morelle";
  const actionText = ctaLabel ? ctaLabel.toUpperCase() : "RESERVE A TABLE";

  return (
    <header
      data-navbar="morelle"
      className="relative z-20 -mb-[76px] h-[76px] w-full bg-transparent"
    >
      <div className="grid h-full w-full grid-cols-[1fr_auto_1fr] items-center px-5 md:px-[48px]">
        {/* Left: white uppercase links on desktop, hamburger on mobile */}
        <div className="flex items-center">
          <nav
            aria-label="Morelle Navigation"
            className="hidden items-center gap-[28px] md:flex"
          >
            {NAV_LINKS.map((label) => (
              <a
                key={label}
                href={`#morelle-${label.toLowerCase().replace(/\s+/g, "-")}`}
                data-fm-link=""
                className="whitespace-nowrap font-[family-name:var(--font-inter)] text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-75"
              >
                {label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Morelle menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 flex-col items-start justify-center gap-[5px] text-white md:hidden"
          >
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
          </button>
        </div>

        {/* Center: lowercase cream serif wordmark with thin underline */}
        <a
          href="#morelle-top"
          data-fm-brand=""
          className="justify-self-center border-b border-[#F6EFE2]/85 pb-0.5 font-[family-name:var(--font-playfair)] text-[28px] leading-none text-[#F6EFE2]"
        >
          {logoText}
        </a>

        {/* Right: solid deep burgundy CTA */}
        <div className="flex justify-end">
          <a
            href="#morelle-reserve"
            data-fm-cta=""
            className="hidden h-[44px] items-center justify-center whitespace-nowrap rounded-[4px] bg-[#5C1220] px-[24px] font-[family-name:var(--font-inter)] text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#490E19] md:inline-flex"
          >
            {actionText}
          </a>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-[#1C1411]/95 px-5 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((label) => (
              <a
                key={label}
                href={`#morelle-${label.toLowerCase().replace(/\s+/g, "-")}`}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[11px] font-medium uppercase tracking-[0.12em] text-white"
              >
                {label}
              </a>
            ))}
            <a
              href="#morelle-reserve"
              data-fm-cta=""
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex h-[44px] items-center justify-center rounded-[4px] bg-[#5C1220] px-[24px] font-[family-name:var(--font-inter)] text-[11px] font-medium uppercase tracking-[0.12em] text-white"
            >
              {actionText}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
