"use client";

import React, { useState } from "react";
import type { NavbarNavItem, NavbarProps } from "./types";

const DEFAULT_LINKS: NavbarNavItem[] = [
  { label: "Home", href: "#platform-home" },
  { label: "Features", href: "#platform-features" },
  { label: "Benefits", href: "#platform-benefits" },
  { label: "Pricing", href: "#platform-pricing" },
  { label: "Testimonials", href: "#platform-testimonials" },
  { label: "FAQ", href: "#platform-faq" },
  { label: "Contact", href: "#platform-contact" },
];

export function Navbar02({ brandName, logoImage, navLinks }: NavbarProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const logoText = brandName ? brandName.toLowerCase() : "plat—form";
  const links = navLinks && navLinks.length > 0 ? navLinks : DEFAULT_LINKS;

  return (
    <header
      data-navbar="platform"
      className="sticky top-0 z-30 -mb-[64px] h-[64px] w-full bg-transparent"
    >
      <div className="flex h-full w-full items-center justify-between px-5 md:px-[40px]">
        {/* Left: small orange lowercase wordmark */}
        <a
          href="#platform-top"
          data-fm-brand=""
          data-fm-accent-text=""
          data-sk-focus={logoImage ? "media" : "text"}
          className="font-[family-name:var(--font-inter)] text-[14px] font-bold tracking-[-0.02em] text-[#FF661A]"
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={logoImage} alt={logoText} className="h-7 w-auto max-w-[140px] object-contain" />
          ) : (
            logoText
          )}
        </a>

        {/* Far right: hamburger only — three horizontal orange lines, middle line shorter */}
        <button
          type="button"
          data-fm-hamburger=""
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle platform menu"
          aria-expanded={menuOpen}
          className="flex flex-col items-end justify-center gap-[6px] border-0 bg-transparent p-0 focus:outline-none"
        >
          <span className="block h-[2px] w-[28px] bg-[#FF661A]" />
          <span className="block h-[2px] w-[18px] bg-[#FF661A]" />
          <span className="block h-[2px] w-[28px] bg-[#FF661A]" />
        </button>
      </div>

      {/* Opened menu */}
      {menuOpen && (
        <div className="mx-5 mt-1 rounded-md border border-[#FF661A]/25 bg-[#0E1014]/95 p-5 backdrop-blur-md md:mx-[40px] md:ml-auto md:w-[260px]">
          <nav aria-label="plat—form menu" className="flex flex-col gap-3">
            {links.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href || "#"}
                data-fm-link=""
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[14px] font-medium text-[#F5F5F4] transition-colors hover:text-[#FF661A]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
