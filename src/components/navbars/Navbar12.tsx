"use client";

import React, { useState } from "react";
import { type NavbarProps, useNavbarScrolled } from "./types";

const NAV_LINKS = ["Classes", "Schedule", "Teachers", "Pricing", "About"] as const;

export function Navbar12({ scrollContainerRef, brandName, ctaLabel }: NavbarProps) {
  const scrolled = useNavbarScrolled(scrollContainerRef, 12);
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? brandName.toLowerCase() : "sabi";
  const actionText = ctaLabel || "Book a class";

  return (
    <header
      data-navbar="sabi"
      data-scrolled={scrolled ? "true" : "false"}
      className={`sticky top-0 z-30 w-full transition-colors duration-200 ${
        scrolled ? "h-[76px] bg-[#F7F4EC]" : "bg-transparent pt-[16px] pb-[8px]"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1090px] items-center justify-between px-4">
        {/* Piece 1 (Left): dark olive abstract Y/figure mark + lowercase sabi */}
        <a href="#sabi-top" data-fm-brand="" className="flex items-center gap-2 text-[#2B3320]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            data-fm-accent-text=""
            className="h-[22px] w-[22px]"
            aria-hidden="true"
          >
            <circle cx="12" cy="5.5" r="2.2" fill="currentColor" />
            <path
              d="M6.5 9.5C8.5 11.5 10.5 13 12 13C13.5 13 15.5 11.5 17.5 9.5M12 13V20.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-[family-name:var(--font-inter)] text-[18px] font-medium tracking-[-0.01em]">
            {logoText}
          </span>
        </a>

        {/* Piece 2 (Center): separate light-beige rounded capsule with links only */}
        <nav
          aria-label="Sabi Navigation"
          className="hidden h-[40px] items-center gap-[28px] rounded-[12px] bg-[#ECE6DA] px-[20px] md:inline-flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#sabi-${item.toLowerCase()}`}
              data-fm-link=""
              className="font-[family-name:var(--font-inter)] text-[12.5px] font-medium text-[#252B1D] transition-opacity hover:opacity-70"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Piece 3 (Right): solid dark-olive rounded rectangle CTA */}
        <div className="flex items-center gap-2.5">
          <a
            href="#sabi-book"
            data-fm-cta=""
            className="hidden h-[42px] items-center justify-center rounded-[10px] bg-[#2B3320] px-5 font-[family-name:var(--font-inter)] text-[13px] font-medium text-white transition-colors hover:bg-[#1F2617] md:inline-flex"
          >
            {actionText}
          </a>

          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Sabi menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] text-[#2B3320] md:hidden"
          >
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-4 mt-2 rounded-[12px] bg-[#ECE6DA] p-4 shadow-md md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#sabi-${item.toLowerCase()}`}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[13px] font-medium text-[#252B1D]"
              >
                {item}
              </a>
            ))}
            <a
              href="#sabi-book"
              data-fm-cta=""
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex h-[42px] w-fit items-center justify-center rounded-[10px] bg-[#2B3320] px-5 text-[13px] font-medium text-white"
            >
              {actionText}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
