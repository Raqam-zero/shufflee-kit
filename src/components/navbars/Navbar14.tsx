"use client";

import React, { useState } from "react";
import { type NavbarNavItem, type NavbarProps } from "./types";

const DEFAULT_LINKS: NavbarNavItem[] = [
  { label: "HOME", href: "#agel-home" },
  { label: "ABOUT", href: "#agel-about" },
  { label: "SERVICES", href: "#agel-services" },
  { label: "PROJECTS", href: "#agel-projects" },
  { label: "REVIEWS", href: "#agel-reviews" },
  { label: "BLOG", href: "#agel-blog" },
  { label: "CONTACT", href: "#agel-contact" },
];

export function Navbar14({ brandName, ctaLabel, ctaHref, logoImage, navLinks }: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? brandName.toUpperCase() : "AGEL";
  const actionText = ctaLabel ? ctaLabel.toUpperCase() : "TEMPLATE";
  const actionHref = ctaHref || "#agel-template";
  const links = navLinks && navLinks.length > 0 ? navLinks : DEFAULT_LINKS;

  return (
    <header
      data-navbar="agel"
      className="sticky top-0 z-30 -mb-[68px] w-full bg-transparent pt-[8px] pb-[8px]"
    >
      <div className="flex w-full items-center justify-between px-5 md:px-[32px]">
        {/* Left: orange abstract A mark + AGEL white bold uppercase */}
        <a
          href="#agel-top"
          data-fm-brand=""
          data-sk-focus={logoImage ? "media" : "text"}
          className="flex shrink-0 items-center gap-2"
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={logoImage} alt={logoText} className="h-7 w-auto max-w-[130px] object-contain" />
          ) : (
            <>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                data-fm-accent-text=""
                className="h-[22px] w-[22px] text-[#FF5A1F]"
                aria-hidden="true"
              >
                <path
                  d="M12 3L4 21H8.4L12 12.2L15.6 21H20L12 3Z"
                  fill="currentColor"
                />
                <rect x="8.5" y="14.5" width="7" height="2.4" fill="currentColor" />
              </svg>
              <span className="font-[family-name:var(--font-inter)] text-[16px] font-bold uppercase tracking-[0.04em] text-white">
                {logoText}
              </span>
            </>
          )}
        </a>

        {/* Center: long outline pill with active dark-gray pill on first link */}
        <nav
          aria-label="Agel Navigation"
          data-sk-focus="nav"
          className="hidden h-[52px] items-center gap-[10px] rounded-full border border-[#2C2C32] bg-black/65 px-2 backdrop-blur-sm md:inline-flex lg:gap-[20px] xl:gap-[32px]"
        >
          {links.map((item, idx) => {
            const isActive = idx === 0;
            return (
              <a
                key={`${item.label}-${idx}`}
                href={item.href}
                data-fm-link=""
                data-fm-active={isActive ? "true" : undefined}
                className={`whitespace-nowrap rounded-full font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.05em] transition-colors ${
                  isActive
                    ? "bg-[#2A2A2E] px-4 py-2 text-[#FF5A1F]"
                    : "px-2 py-2 text-white hover:text-[#FF5A1F]"
                }`}
              >
                {item.label.toUpperCase()}
              </a>
            );
          })}
        </nav>

        {/* Right CTA: TEMPLATE solid orange pill */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={actionHref}
            data-fm-cta=""
            data-sk-focus="buttons"
            className="hidden h-[44px] items-center justify-center rounded-full bg-[#FF5A1F] px-6 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.06em] text-black transition-colors hover:bg-[#EB4D14] md:inline-flex"
          >
            {actionText}
          </a>

          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Agel menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-[#2C2C32] bg-black/70 text-white md:hidden"
          >
            <span className="h-[1.5px] w-4 bg-current" />
            <span className="h-[1.5px] w-4 bg-current" />
            <span className="h-[1.5px] w-4 bg-current" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-5 mt-2 rounded-2xl border border-[#2C2C32] bg-[#0B0B0D]/95 p-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-2.5">
            {links.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className={`rounded-full px-3.5 py-2 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.05em] ${
                  idx === 0 ? "bg-[#2A2A2E] text-[#FF5A1F]" : "text-white"
                }`}
              >
                {item.label.toUpperCase()}
              </a>
            ))}
            <a
              href={actionHref}
              data-fm-cta=""
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex h-[44px] items-center justify-center rounded-full bg-[#FF5A1F] px-6 text-[11px] font-bold uppercase tracking-[0.06em] text-black"
            >
              {actionText}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
