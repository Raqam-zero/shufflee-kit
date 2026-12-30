"use client";

import React, { useState } from "react";
import type { NavbarProps } from "./types";

const NAV_LINKS = ["Home", "Articles", "Categories", "About", "Contact"] as const;

export function Navbar11({ brandName, ctaLabel }: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? brandName.toUpperCase() : "EDITORA";
  const actionText = ctaLabel ? ctaLabel.toUpperCase() : "SUBSCRIBE";

  return (
    <header
      data-navbar="editora"
      className="sticky top-0 z-30 h-[65px] w-full border-b border-[#E3E2DD] bg-[#FAF9F5]"
    >
      <div className="flex h-full w-full items-center justify-between px-5 md:px-[32px]">
        {/* Left: small black diamond mark + EDITORA uppercase */}
        <a href="#editora-top" data-fm-brand="" className="flex items-center gap-2.5 text-[#111111]">
          <svg
            viewBox="0 0 14 14"
            fill="currentColor"
            data-fm-accent-text=""
            className="h-[11px] w-[11px]"
            aria-hidden="true"
          >
            <path d="M7 0L14 7L7 14L0 7L7 0Z" />
          </svg>
          <span className="font-[family-name:var(--font-inter)] text-[15px] font-bold uppercase tracking-[0.18em]">
            {logoText}
          </span>
        </a>

        {/* Center links: Home black underlined, rest gray */}
        <nav
          aria-label="EDITORA Navigation"
          className="hidden items-center gap-[32px] md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isHome = item === "Home";
            return (
              <a
                key={item}
                href={`#editora-${item.toLowerCase()}`}
                data-fm-link=""
                data-fm-accent-text={isHome ? "" : undefined}
                className={`font-[family-name:var(--font-inter)] text-[12.5px] font-medium transition-colors ${
                  isHome
                    ? "text-[#111111] underline decoration-[1.5px] underline-offset-[5px]"
                    : "text-[#6E6E6E] hover:text-[#111111]"
                }`}
              >
                {item}
              </a>
            );
          })}
        </nav>

        {/* Right CTA: sharp black block ■ SUBSCRIBE */}
        <div className="flex items-center gap-3">
          <a
            href="#editora-subscribe"
            data-fm-cta=""
            className="hidden h-[44px] min-w-[128px] items-center justify-center gap-2 rounded-none bg-black px-4 font-[family-name:var(--font-inter)] text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-85 md:inline-flex"
          >
            <span className="inline-block h-[6px] w-[6px] bg-current" aria-hidden="true" />
            <span>{actionText}</span>
          </a>

          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle EDITORA menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] text-[#111111] md:hidden"
          >
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-[#E3E2DD] bg-[#FAF9F5] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#editora-${item.toLowerCase()}`}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className={`font-[family-name:var(--font-inter)] text-[13px] font-medium ${
                  item === "Home" ? "text-[#111111] underline underline-offset-4" : "text-[#6E6E6E]"
                }`}
              >
                {item}
              </a>
            ))}
            <a
              href="#editora-subscribe"
              data-fm-cta=""
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex h-[44px] w-[128px] items-center justify-center gap-2 rounded-none bg-black text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
            >
              <span className="inline-block h-[6px] w-[6px] bg-current" aria-hidden="true" />
              <span>{actionText}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
