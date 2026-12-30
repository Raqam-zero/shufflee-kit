"use client";

import React, { useState } from "react";
import type { NavbarProps } from "./types";

const NAV_LINKS = ["WORK", "STUDIO", "SERVICES", "JOURNAL", "CONTACT"] as const;

export function Navbar01({ brandName, ctaLabel }: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? brandName.toUpperCase() : "CINTRA";
  const actionText = ctaLabel ? `${ctaLabel.toUpperCase()} ↗` : "START A PROJECT ↗";

  return (
    <>
      {/* Top announcement strip (~28px) — scrolls away naturally */}
      <div
        data-navbar="cintra-announcement"
        className="flex h-[28px] w-full items-center justify-center bg-[#C92626] px-4 text-center"
      >
        <p className="truncate font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5EFE6]">
          NOW BOOKING Q1 DESIGN &amp; BRAND PARTNERSHIPS — LIMITED AVAILABILITY
        </p>
      </div>

      {/* Main bar (~56px) — sticky dark olive/black, centered 1010px container */}
      <header
        data-navbar="cintra"
        className="sticky top-0 z-30 h-[56px] w-full bg-[#141510]"
      >
        <div className="mx-auto flex h-full w-full max-w-[1010px] items-center justify-between px-4">
          {/* Left: cream condensed uppercase wordmark */}
          <a
            href="#cintra-top"
            data-fm-brand=""
            className="font-[family-name:var(--font-oswald)] text-[20px] font-bold uppercase leading-none tracking-[-0.02em] text-[#F5EFE6]"
          >
            {logoText}
          </a>

          {/* Center/right links + CTA */}
          <div className="hidden items-center gap-[28px] md:flex">
            <nav aria-label="CINTRA Navigation" className="flex items-center gap-[28px]">
              {NAV_LINKS.map((label) => (
                <a
                  key={label}
                  href={`#cintra-${label.toLowerCase()}`}
                  data-fm-link=""
                  className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium uppercase tracking-[0.04em] text-[#F5EFE6] transition-opacity hover:opacity-75"
                >
                  {label}
                </a>
              ))}
            </nav>

            <a
              href="#cintra-start"
              data-fm-cta=""
              className="inline-flex h-[40px] items-center justify-center whitespace-nowrap rounded-none bg-[#C92626] px-4 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium uppercase tracking-[0.05em] text-[#F5EFE6] transition-colors hover:bg-[#B21F1F]"
            >
              {actionText}
            </a>
          </div>

          {/* Mobile toggle below 768px */}
          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] text-[#F5EFE6] md:hidden"
          >
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#26281E] bg-[#141510] px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((label) => (
                <a
                  key={label}
                  href={`#cintra-${label.toLowerCase()}`}
                  data-fm-link=""
                  onClick={() => setMobileOpen(false)}
                  className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-medium uppercase tracking-[0.06em] text-[#F5EFE6]"
                >
                  {label}
                </a>
              ))}
              <a
                href="#cintra-start"
                data-fm-cta=""
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex h-[40px] items-center justify-center rounded-none bg-[#C92626] px-4 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium uppercase tracking-[0.05em] text-[#F5EFE6]"
              >
                {actionText}
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
