"use client";

import React, { useState } from "react";
import type { NavbarProps } from "./types";

const NAV_LINKS = ["Projects", "About", "Lab", "Contact"] as const;

export function Navbar07({ brandName }: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? `${brandName.toUpperCase()}*` : "SPECTOR*";

  return (
    <header
      data-navbar="spector"
      className="sticky top-0 z-30 h-[50px] w-full bg-black text-white"
    >
      <div className="flex h-full w-full items-center justify-between px-5 md:px-[20px]">
        {/* Left: white bold uppercase wordmark SPECTOR* */}
        <a
          href="#spector-top"
          data-fm-brand=""
          className="font-[family-name:var(--font-inter)] text-[15px] font-bold uppercase tracking-[0.12em] text-white"
        >
          {logoText}
        </a>

        {/* Right half: wide editorial grid columns spanning to far right edge */}
        <nav
          aria-label="Spector Navigation"
          className="hidden items-center justify-between md:flex md:w-[58%] xl:w-[54%]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#spector-${item.toLowerCase()}`}
              data-fm-link=""
              className="font-[family-name:var(--font-inter)] text-[13px] font-semibold text-white transition-opacity hover:opacity-70"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger below 768px */}
        <button
          type="button"
          data-fm-hamburger=""
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Spector menu"
          aria-expanded={mobileOpen}
          className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] text-white md:hidden"
        >
          <span className="h-[1.5px] w-5 bg-current" />
          <span className="h-[1.5px] w-5 bg-current" />
          <span className="h-[1.5px] w-5 bg-current" />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-black px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#spector-${item.toLowerCase()}`}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[13px] font-semibold text-white"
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
