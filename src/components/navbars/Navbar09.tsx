"use client";

import React, { useState } from "react";

const NAV_LINKS = [
  "Home",
  "About",
  "Programs",
  "Tuition",
  "Journal",
  "Contact",
] as const;

export function Navbar09() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      data-navbar="kidolia"
      className="sticky top-0 z-30 h-[72px] w-full bg-[#FDF7EB]"
    >
      <div className="flex h-full w-full items-center justify-between px-5 md:px-[32px]">
        {/* Left: red four-point sparkle icon + KIDOLIA slab-serif uppercase */}
        <a href="#kidolia-top" className="flex items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            fill="#E02B2B"
            className="h-[20px] w-[20px]"
            aria-hidden="true"
          >
            <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
          </svg>
          <span className="font-[family-name:var(--font-zilla-slab)] text-[18px] font-bold uppercase tracking-[0.02em] text-[#E02B2B]">
            KIDOLIA
          </span>
        </a>

        {/* Right-clustered links + BOOK A VISIT CTA */}
        <div className="hidden items-center gap-[28px] md:flex">
          <nav aria-label="KIDOLIA Navigation" className="flex items-center gap-[28px]">
            {NAV_LINKS.map((item) => {
              const isHome = item === "Home";
              return (
                <a
                  key={item}
                  href={`#kidolia-${item.toLowerCase()}`}
                  className={`font-[family-name:var(--font-inter)] text-[12.5px] font-medium transition-opacity hover:opacity-75 ${
                    isHome ? "text-[#E02B2B]" : "text-[#3D2416]"
                  }`}
                >
                  {item}
                </a>
              );
            })}
          </nav>

          <a
            href="#kidolia-visit"
            className="inline-flex h-[40px] items-center justify-center rounded-full bg-[#E02B2B] px-5 font-[family-name:var(--font-zilla-slab)] text-[11px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#C72323]"
          >
            BOOK A VISIT
          </a>
        </div>

        {/* Mobile hamburger below 768px */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle KIDOLIA menu"
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] text-[#3D2416] md:hidden"
        >
          <span className="h-[2px] w-5 bg-current" />
          <span className="h-[2px] w-5 bg-current" />
          <span className="h-[2px] w-5 bg-current" />
        </button>
      </div>

      {mobileOpen && (
        <div className="bg-[#FDF7EB] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#kidolia-${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className={`font-[family-name:var(--font-inter)] text-[13px] font-medium ${
                  item === "Home" ? "text-[#E02B2B]" : "text-[#3D2416]"
                }`}
              >
                {item}
              </a>
            ))}
            <a
              href="#kidolia-visit"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex h-[40px] w-fit items-center justify-center rounded-full bg-[#E02B2B] px-5 font-[family-name:var(--font-zilla-slab)] text-[11px] font-bold uppercase tracking-[0.06em] text-white"
            >
              BOOK A VISIT
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
