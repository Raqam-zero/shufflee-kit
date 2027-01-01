"use client";

import React, { useState } from "react";
import type { NavbarNavItem, NavbarProps } from "./types";

const DEFAULT_LINKS: NavbarNavItem[] = [
  { label: "Features", href: "#finvero-features" },
  { label: "Integrations", href: "#finvero-integrations" },
  { label: "Pricing", href: "#finvero-pricing" },
  { label: "About", href: "#finvero-about" },
  { label: "Blog", href: "#finvero-blog" },
  { label: "Contact", href: "#finvero-contact" },
];

function SparkleIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 1L9.65 6.35L15 8L9.65 9.65L8 15L6.35 9.65L1 8L6.35 6.35L8 1Z" />
    </svg>
  );
}

export function Navbar08({
  brandName,
  ctaLabel,
  ctaHref,
  logoImage,
  navLinks,
}: NavbarProps = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoText = brandName ? brandName.toLowerCase() : "finvero";
  const actionText = ctaLabel || "Get Started";
  const actionHref = ctaHref || "#finvero-start";
  const links = navLinks && navLinks.length > 0 ? navLinks : DEFAULT_LINKS;

  return (
    <div
      data-navbar="finvero"
      className="sticky top-[14px] z-30 -mb-[70px] w-full px-4 pt-[14px]"
    >
      <header className="mx-auto flex h-[56px] w-full max-w-[1060px] items-center justify-between rounded-full bg-[#0C0F16] pl-[20px] pr-2 shadow-[0_14px_34px_rgba(0,0,0,0.32)]">
        {/* Left: lime-green rounded-square icon + white lowercase wordmark */}
        <a
          href="#finvero-top"
          data-fm-brand=""
          data-sk-focus={logoImage ? "media" : "text"}
          className="flex items-center gap-2.5"
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={logoImage} alt={logoText} className="h-7 w-auto max-w-[140px] object-contain" />
          ) : (
            <>
              <span
                data-fm-accent=""
                className="flex h-[28px] w-[28px] items-center justify-center rounded-[7px] bg-[#C6FA2E] text-[#0C0F16]"
              >
                <SparkleIcon className="h-3.5 w-3.5" />
              </span>
              <span className="font-[family-name:var(--font-inter)] text-[16px] font-bold tracking-[-0.02em] text-white">
                {logoText}
              </span>
            </>
          )}
        </a>

        {/* Center links */}
        <nav
          aria-label="Finvero Navigation"
          className="hidden items-center gap-[28px] md:flex"
        >
          {links.map((item, idx) => (
            <a
              key={`${item.label}-${idx}`}
              href={item.href || "#"}
              data-fm-link=""
              className="font-[family-name:var(--font-inter)] text-[12.5px] font-semibold text-[#E5E7EB] transition-colors hover:text-[#C6FA2E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA: Get Started lime pill with black circle + lime sparkle */}
        <div className="flex items-center gap-2">
          <a
            href={actionHref}
            data-fm-cta=""
            className="hidden h-[40px] items-center gap-2.5 rounded-full bg-[#C6FA2E] pl-4 pr-1.5 font-[family-name:var(--font-inter)] text-[12.5px] font-semibold text-[#0C0F16] transition-transform hover:scale-[1.02] md:inline-flex"
          >
            <span>{actionText}</span>
            <span
              data-sk-btn-badge=""
              className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#0C0F16] text-[#C6FA2E]"
            >
              <SparkleIcon className="h-3 w-3" />
            </span>
          </a>

          <button
            type="button"
            data-fm-hamburger=""
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Finvero menu"
            aria-expanded={mobileOpen}
            className="mr-2 flex h-9 w-9 flex-col items-center justify-center gap-[5px] text-white md:hidden"
          >
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
            <span className="h-[1.5px] w-5 bg-current" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mx-auto mt-2 w-full max-w-[1060px] rounded-2xl bg-[#0C0F16] p-5 shadow-xl md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href || "#"}
                data-fm-link=""
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-inter)] text-[13px] font-semibold text-[#E5E7EB]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={actionHref}
              data-fm-cta=""
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex h-[40px] w-fit items-center gap-2.5 rounded-full bg-[#C6FA2E] pl-4 pr-1.5 text-[12.5px] font-semibold text-[#0C0F16]"
            >
              <span>{actionText}</span>
              <span
                data-sk-btn-badge=""
                className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#0C0F16] text-[#C6FA2E]"
              >
                <SparkleIcon className="h-3 w-3" />
              </span>
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
