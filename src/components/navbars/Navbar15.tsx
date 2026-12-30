"use client";

import React, { useState } from "react";
import type { NavbarProps } from "./types";

const MENU_LINKS = ["Projects", "Architecture", "Practice", "Journal", "Contact"] as const;

export function Navbar15({ brandName }: NavbarProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      data-navbar="nord-a"
      className="sticky top-0 z-30 -mb-[80px] w-full bg-transparent text-white mix-blend-difference"
    >
      <div className="flex items-center justify-between px-6 py-[26px] md:px-[48px]">
        {/* Left: double-wave line logo mark ONLY (64x28px), no wordmark text */}
        <a
          href="#norda-top"
          data-fm-brand=""
          aria-label={`${brandName || "Nord-Å"} Home`}
          className="block shrink-0 text-white"
        >
          <svg
            viewBox="0 0 64 28"
            fill="none"
            className="h-[28px] w-[64px]"
            aria-hidden="true"
          >
            <path
              d="M2 8L12 3L22 8L32 3L42 8L52 3L62 8"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <path
              d="M2 21L12 16L22 21L32 16L42 21L52 16L62 21"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
        </a>

        {/* Right: single text item MENU only — no links, no CTA, no hamburger icon */}
        <button
          type="button"
          data-fm-link=""
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          className="border-0 bg-transparent p-0 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-70 focus:outline-none"
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {menuOpen && (
        <div className="mx-6 mb-4 bg-black/95 p-6 text-white mix-blend-normal md:mx-[48px]">
          <nav aria-label="Nord-Å Menu" className="flex flex-wrap gap-6">
            {MENU_LINKS.map((item) => (
              <a
                key={item}
                href={`#norda-${item.toLowerCase()}`}
                data-fm-link=""
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:opacity-70"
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
