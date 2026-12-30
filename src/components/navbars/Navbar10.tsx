"use client";

import React, { useState } from "react";
import { type NavbarProps, useNavbarScrolled } from "./types";

const MENU_ITEMS = ["Projects", "Impact", "Methodology", "Insights", "Contact"] as const;

export function Navbar10({ scrollContainerRef }: NavbarProps) {
  const scrolled = useNavbarScrolled(scrollContainerRef, 40);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      data-navbar="greenshift"
      data-scrolled={scrolled ? "true" : "false"}
      className="sticky top-0 z-30 -mb-[82px] h-[82px] w-full bg-transparent"
    >
      {/* Brutalist grid wrapper: vertical hairline at 40%, horizontal bottom hairline at 82px */}
      <div className="relative flex h-full w-full items-center justify-between border-b border-black/80 px-5 md:px-[24px]">
        {/* Vertical hairline rule at ~40% width */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[40%] hidden w-px bg-black/80 md:block"
        />

        {/* Left: geometric GS-style monogram + GreenShift */}
        <a href="#greenshift-top" className="relative z-10 flex items-center gap-2.5">
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="h-[26px] w-[26px]"
            aria-hidden="true"
          >
            <rect x="1.5" y="1.5" width="25" height="25" stroke="#000000" strokeWidth="2.2" />
            <path d="M14 7H8.5V21H14V14.5H11" stroke="#000000" strokeWidth="2.2" />
            <path d="M20.5 9.5H16V14H20.5V19H15.5" stroke="#000000" strokeWidth="2.2" />
          </svg>
          <span className="font-[family-name:var(--font-inter)] text-[17px] font-bold tracking-[-0.02em] text-black">
            GreenShift
          </span>
        </a>

        {/* Right: two oversized rectangular Contact + Menu blocks */}
        <div className="relative z-10 hidden items-center gap-2.5 md:flex">
          <a
            href="#greenshift-contact"
            className="flex h-[46px] w-[170px] items-center justify-between rounded-none bg-black px-4 font-[family-name:var(--font-inter)] text-[13px] font-medium text-white transition-opacity hover:opacity-85 lg:w-[230px]"
          >
            <span>Contact</span>
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle GreenShift menu"
            aria-expanded={menuOpen}
            className={`flex h-[46px] w-[170px] items-stretch justify-between rounded-none border border-black text-left font-[family-name:var(--font-inter)] text-[13px] font-medium text-black transition-colors lg:w-[230px] ${
              scrolled ? "bg-white/80 backdrop-blur-sm" : "bg-transparent"
            }`}
          >
            <span className="flex items-center px-4">Menu</span>
            <span className="flex w-[46px] flex-col items-center justify-center gap-[4px] border-l border-black">
              <span className="h-[1.5px] w-4 bg-black" />
              <span className="h-[1.5px] w-4 bg-black" />
              <span className="h-[1.5px] w-4 bg-black" />
            </span>
          </button>
        </div>

        {/* Mobile Menu block below 768px */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle GreenShift menu"
          aria-expanded={menuOpen}
          className={`relative z-10 flex h-[40px] items-stretch border border-black md:hidden ${
            scrolled ? "bg-white/80 backdrop-blur-sm" : "bg-transparent"
          }`}
        >
          <span className="flex items-center px-3 text-[12px] font-medium text-black">
            Menu
          </span>
          <span className="flex w-[40px] flex-col items-center justify-center gap-[4px] border-l border-black">
            <span className="h-[1.5px] w-4 bg-black" />
            <span className="h-[1.5px] w-4 bg-black" />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="ml-auto mr-5 mt-0 w-[260px] border border-t-0 border-black bg-[#FF5917] p-4 shadow-lg md:mr-[24px]">
          <nav className="flex flex-col gap-2.5">
            {MENU_ITEMS.map((item) => (
              <a
                key={item}
                href={`#greenshift-${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="border-b border-black/20 pb-2 text-[13px] font-semibold text-black hover:underline"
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
