"use client";

import React, { useState } from "react";
import { BrandMarkSmallIcon, PlusCloseIcon } from "./RepRepublicIcons";
import { RrRollingButton, RrRollingNavLink } from "./RepRepublicPrimitives";
import { useSectionData, useSiteConfig } from "@/context/SiteConfigContext";
import styles from "./RepRepublic.module.css";

const DEFAULT_NAV_LINKS = [
  { label: "About", href: "#rr-experience" },
  { label: "Programs", href: "#rr-programs" },
  { label: "Process", href: "#rr-process" },
  { label: "Locations", href: "#rr-clubs" },
  { label: "Blog", href: "#rr-blogs" },
];

export function RrHeaderSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { content } = useSiteConfig();
  const sec = useSectionData<{
    brandName?: string;
    logoImage?: string;
    navLinks?: { label: string; href: string }[];
    ctaLabel?: string;
    ctaHref?: string;
  }>();

  const brandLabel =
    typeof sec.brandName === "string" && sec.brandName.trim() !== ""
      ? sec.brandName.toUpperCase()
      : content.siteName && content.siteName !== "StrongX"
        ? content.siteName.toUpperCase()
        : "REP REPUBLIC";
  const logoImage = typeof sec.logoImage === "string" && sec.logoImage ? sec.logoImage : "";
  const navLinks =
    Array.isArray(sec.navLinks) && sec.navLinks.length > 0 ? sec.navLinks : DEFAULT_NAV_LINKS;
  const ctaLabel =
    typeof sec.ctaLabel === "string" && sec.ctaLabel.trim() !== ""
      ? sec.ctaLabel
      : content.headerCtaLabel || "Join Today";
  const ctaHref =
    typeof sec.ctaHref === "string" && sec.ctaHref.trim() !== "" ? sec.ctaHref : "#rr-cta";

  return (
    <header className={`${styles.rrRoot} ${styles.rrHeader}`}>
      <div className={`${styles.rrContainerWide} ${styles.rrHeaderInner}`}>
        <a
          href="#top"
          data-sk-brand="true"
          data-sk-focus={logoImage ? "media" : "text"}
          aria-label={`${brandLabel} Home`}
          className="inline-flex items-center gap-2 shrink-0"
          style={{ color: "var(--color-accent, #fff569)" }}
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={logoImage}
              alt={brandLabel}
              className="h-7 w-auto max-w-[150px] object-contain"
            />
          ) : (
            <>
              <BrandMarkSmallIcon className="h-[22px] w-[22px]" />
              <span
                className={`${styles.rrDisplay} text-[16px] font-bold uppercase tracking-[-0.03em]`}
                style={{ color: "var(--color-text, #f5f5f0)" }}
              >
                {brandLabel}
              </span>
            </>
          )}
        </a>

        <nav aria-label="Primary Navigation" className={styles.rrDesktopNav}>
          {navLinks.map((item, idx) => (
            <RrRollingNavLink
              key={`${item.label}-${idx}`}
              href={item.href || "#"}
              style={{ color: "var(--color-accent, #fff569)" }}
            >
              {item.label}
            </RrRollingNavLink>
          ))}
        </nav>

        <div className={styles.rrDesktopNav}>
          <RrRollingButton href={ctaHref} variant="primary" className="h-10 px-5 text-[14px]">
            {ctaLabel}
          </RrRollingButton>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className={styles.rrMobileMenuBtn}
        >
          {menuOpen ? (
            <PlusCloseIcon className="h-4 w-4 rotate-45" />
          ) : (
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
              <path d="M1 1.5H17M1 7H17M1 12.5H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          style={{
            backgroundColor: "var(--color-surface, #161616)",
            borderColor: "var(--color-border, rgba(255,255,255,0.12))",
          }}
          className="border-t px-4 py-4 shadow-xl"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href || "#"}
                onClick={() => setMenuOpen(false)}
                className={`${styles.rrDisplay} py-1 text-[16px] font-semibold`}
                style={{ color: "var(--color-text, #f5f5f0)" }}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <RrRollingButton href={ctaHref} variant="primary" className="h-10 w-full">
                {ctaLabel}
              </RrRollingButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
