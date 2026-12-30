"use client";

import React, { useState } from "react";
import { type NavbarProps, useNavbarScrolled } from "./types";

const NAV_LINKS = ["Shop", "Journal", "About", "Gift cards", "Help"] as const;

export function Navbar04({ scrollContainerRef, brandName, ctaLabel }: NavbarProps) {
  const scrolled = useNavbarScrolled(scrollContainerRef, 16);
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName || "Sorbet";
  const actionText = ctaLabel || "Bag";

  return (
    <header
      data-navbar="sorbet"
      data-scrolled={scrolled ? "true" : "false"}
      className={`sticky top-0 z-30 -mb-[72px] h-[72px] w-full transition-colors duration-200 ${
        scrolled ? "bg-[#DE2126]" : "bg-transparent"
      }`}
    >
      <div className="flex h-full w-full items-center justify-between px-5 md:px-[32px]">
        {/* Left: cream italic serif wordmark */}
        <a
          href="#sorbet-top"
          data-fm-brand=""
          className="font-[family-name:var(--font-playfair)] text-[26px] font-semibold italic leading-none text-[#FFF6EA]"
        >
          {logoText}
        </a>

        {/* Center links */}
        <nav
          aria-label="Sorbet Navigation"
          className="hidden items-center gap-[32px] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#sorbet-${item.toLowerCase().replace(/\s+/g, "-")}`}
              data-fm-link=""
              className="font-[family-name:var(--font-inter)] text-[13.5px] font-semibold text-[#FFF6EA] transition-opacity hover:opacity-80"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right CTA: Bag pill with cream fill, black outline, dark 0 badge */}
        <div className="flex items-center gap-3">
          <a
            href="#sorbet-bag"
            data-fm-cta=""
            className="inline-flex h-[42px] items-center gap-2.5 rounded-full border-[1.5px] border-black bg-[#FFF6EA] pl-4 pr-1.5 font-[family-name:var(--font-inter)] text-[13.5px] font-semibold text-black transition-transform hover:scale-[1.02]"
          >
            <span>{actionText}</span>
            <span
              data-sk-btn-badge=""
              className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-black text-[12px] font-semibold text-[#FFF6EA]"
            >
              0
            </span>
          </a>

          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Sorbet menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] text-[#FFF6EA] md:hidden"
          >
            <span className="h-[2px] w-5 bg-current" />
            <span className="h-[2px] w-5 bg-current" />
            <span className="h-[2px] w-5 bg-current" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-[#DE2126] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#sorbet-${item.toLowerCase().replace(/\s+/g, "-")}`}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[14px] font-semibold text-[#FFF6EA]"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
