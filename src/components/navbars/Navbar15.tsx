"use client";

import React, { useState } from "react";
import { type NavbarNavItem, type NavbarProps } from "./types";

const DEFAULT_LINKS: NavbarNavItem[] = [
  { label: "Projects", href: "#norda-projects" },
  { label: "Architecture", href: "#norda-architecture" },
  { label: "Practice", href: "#norda-practice" },
  { label: "Journal", href: "#norda-journal" },
  { label: "Contact", href: "#norda-contact" },
];

export function Navbar15({ brandName, logoImage, navLinks, menuLabel }: NavbarProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuText = (menuLabel || "MENU").toUpperCase();
  const links = navLinks && navLinks.length > 0 ? navLinks : DEFAULT_LINKS;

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
          data-sk-focus={logoImage ? "media" : "text"}
          aria-label={`${brandName || "Nord-Å"} Home`}
          className="block shrink-0 text-white"
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={logoImage} alt={brandName || "Nord-Å"} className="h-7 w-auto max-w-[140px] object-contain" />
          ) : (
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
          )}
        </a>

        {/* Right: single text item MENU only — no links, no CTA, no hamburger icon */}
        <button
          type="button"
          data-fm-link=""
          data-sk-focus="nav"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          className="border-0 bg-transparent p-0 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-70 focus:outline-none"
        >
          {menuOpen ? "CLOSE" : menuText}
        </button>
      </div>

      {menuOpen && (
        <div className="mx-6 mb-4 bg-black/95 p-6 text-white mix-blend-normal md:mx-[48px]">
          <nav aria-label="Nord-Å Menu" data-sk-focus="nav" className="flex flex-wrap gap-6">
            {links.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href}
                data-fm-link=""
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:opacity-70"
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
