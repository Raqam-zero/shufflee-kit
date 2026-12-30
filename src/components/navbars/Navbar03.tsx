"use client";

import React, { useState } from "react";

const NAV_LINKS = [
  "Features",
  "Use Cases",
  "Integrations",
  "Pricing",
  "Customers",
  "Blog",
] as const;

export function Navbar03() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      data-navbar="aiventra"
      className="sticky top-0 z-30 h-[64px] w-full border-b border-[#E5E7EB] bg-[#FCFCFD]"
    >
      <div className="flex h-full w-full items-center justify-between px-5 md:px-[32px]">
        {/* Left: orange rounded-square icon + serif wordmark */}
        <a href="#aiventra-top" className="flex items-center gap-2.5">
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[8px] bg-[#FF5B1F]">
            <svg viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
              <circle cx="10" cy="10" r="6.5" stroke="#FFFFFF" strokeWidth="1.75" />
              <circle cx="10" cy="10" r="2.5" fill="#FFFFFF" />
            </svg>
          </span>
          <span className="font-[family-name:var(--font-playfair)] text-[18px] font-semibold tracking-[-0.01em] text-[#111111]">
            Aiventra
          </span>
        </a>

        {/* Center links */}
        <nav
          aria-label="Aiventra Navigation"
          className="hidden items-center gap-[28px] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#aiventra-${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="font-[family-name:var(--font-inter)] text-[13px] font-medium text-[#111111] transition-opacity hover:opacity-70"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right dual CTA */}
        <div className="hidden items-center gap-5 md:flex">
          <a
            href="#aiventra-signin"
            className="font-[family-name:var(--font-inter)] text-[13px] font-medium text-[#111111] transition-opacity hover:opacity-70"
          >
            Sign in
          </a>
          <a
            href="#aiventra-start"
            className="inline-flex h-[40px] items-center justify-center rounded-full bg-[#FF5B1F] px-[20px] font-[family-name:var(--font-inter)] text-[13px] font-semibold text-white transition-colors hover:bg-[#EA4D12]"
          >
            Start free
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Aiventra menu"
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] text-[#111111] md:hidden"
        >
          <span className="h-[1.5px] w-5 bg-current" />
          <span className="h-[1.5px] w-5 bg-current" />
          <span className="h-[1.5px] w-5 bg-current" />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-b border-[#E5E7EB] bg-[#FCFCFD] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#aiventra-${item.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[13px] font-medium text-[#111111]"
              >
                {item}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-4 border-t border-[#E5E7EB] pt-3">
              <a
                href="#aiventra-signin"
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[13px] font-medium text-[#111111]"
              >
                Sign in
              </a>
              <a
                href="#aiventra-start"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-[40px] items-center justify-center rounded-full bg-[#FF5B1F] px-[20px] font-[family-name:var(--font-inter)] text-[13px] font-semibold text-white"
              >
                Start free
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
