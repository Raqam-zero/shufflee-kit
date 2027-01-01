"use client";

import React, { useState } from "react";
import { type NavbarNavItem, type NavbarProps, useNavbarScrolled } from "./types";

const DEFAULT_LINKS: NavbarNavItem[] = [
  { label: "Work", href: "#velia-work" },
  { label: "About", href: "#velia-about" },
  { label: "Experience", href: "#velia-experience" },
  { label: "Contact", href: "#velia-contact" },
];

export function Navbar06({
  scrollContainerRef,
  brandName,
  logoImage,
  avatarImage,
  navLinks,
  badgeText,
}: NavbarProps) {
  const scrolled = useNavbarScrolled(scrollContainerRef, 12);
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName || "Velia Moretti";
  const statusText = badgeText !== undefined ? badgeText : "Available for work";
  const links = navLinks && navLinks.length > 0 ? navLinks : DEFAULT_LINKS;

  return (
    <header
      data-navbar="velia"
      data-scrolled={scrolled ? "true" : "false"}
      className={`sticky top-0 z-30 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-black/[0.06] bg-[#F7F6F2]/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[64px] w-full max-w-[1060px] items-center justify-between px-4 pt-[16px] pb-[8px]">
        {/* Left: circular avatar photo + Velia Moretti */}
        <a
          href="#velia-top"
          data-fm-brand=""
          data-sk-focus={logoImage || avatarImage ? "media" : "text"}
          className="flex items-center gap-2.5"
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={logoImage} alt={logoText} className="h-8 w-auto max-w-[140px] object-contain" />
          ) : (
            <>
              <span className="h-[30px] w-[30px] shrink-0 overflow-hidden rounded-full border border-black/10 bg-[#D8C7B4]">
                {avatarImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={avatarImage} alt={logoText} className="h-full w-full object-cover" />
                ) : (
                  <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="velia-bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#E4D6C5" />
                        <stop offset="100%" stopColor="#C4B09B" />
                      </linearGradient>
                    </defs>
                    <rect width="40" height="40" fill="url(#velia-bg)" />
                    <ellipse cx="20" cy="16" rx="7.5" ry="9" fill="#3D2B22" />
                    <circle cx="20" cy="16" r="6.2" fill="#E8C2A6" />
                    <path d="M13.5 14C14 9.5 17.5 8 21 8.5C24.5 9 26.5 11.5 26.5 14.5C24.5 12 17 11.5 13.5 14Z" fill="#3D2B22" />
                    <path d="M8.5 39C9.5 30 14 26 20 26C26 26 30.5 30 31.5 39Z" fill="#2A2B2E" />
                  </svg>
                )}
              </span>
              <span className="font-[family-name:var(--font-inter)] text-[12px] font-semibold text-[#141413]">
                {logoText}
              </span>
            </>
          )}
        </a>

        {/* Center links */}
        <nav
          aria-label="Velia Navigation"
          className="hidden items-center gap-[28px] md:flex"
        >
          {links.map((item, idx) => (
            <a
              key={`${item.label}-${idx}`}
              href={item.href || "#"}
              data-fm-link=""
              className="font-[family-name:var(--font-inter)] text-[12.5px] font-medium text-[#6B6B6B] transition-colors hover:text-[#141413]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: white availability-status pill */}
        <div className="flex items-center gap-2.5">
          {statusText && (
            <span
              data-fm-pill-badge=""
              className="hidden h-[34px] items-center gap-2 rounded-full border border-[#E2E2DE] bg-white px-3.5 font-[family-name:var(--font-inter)] text-[11.5px] font-medium text-[#141413] sm:inline-flex"
            >
              <span className="h-[7px] w-[7px] rounded-full bg-[#22C55E]" />
              <span>{statusText}</span>
            </span>
          )}

          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Velia menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] text-[#141413] md:hidden"
          >
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/[0.06] bg-[#F7F6F2]/95 px-4 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href || "#"}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[13px] font-medium text-[#141413]"
              >
                {item.label}
              </a>
            ))}
            {statusText && (
              <div
                data-fm-pill-badge=""
                className="mt-1 inline-flex h-[34px] w-fit items-center gap-2 rounded-full border border-[#E2E2DE] bg-white px-3.5 text-[11.5px] font-medium text-[#141413]"
              >
                <span className="h-[7px] w-[7px] rounded-full bg-[#22C55E]" />
                <span>{statusText}</span>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
