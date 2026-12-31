"use client";

import React, { useState } from "react";
import { BrandMarkSmallIcon, PlusCloseIcon } from "./RepRepublicIcons";
import { RrRollingButton, RrRollingNavLink } from "./RepRepublicPrimitives";
import { useSiteConfig } from "@/context/SiteConfigContext";
import styles from "./RepRepublic.module.css";

const NAV_LINKS = [
  { label: "About" },
  { label: "Programs" },
  { label: "Process" },
  { label: "Locations" },
  { label: "Blog" },
];

export function RrHeaderSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { content } = useSiteConfig();
  const brandLabel =
    content.siteName && content.siteName !== "StrongX"
      ? content.siteName.toUpperCase()
      : "REP REPUBLIC";

  return (
    <header className={`${styles.rrRoot} ${styles.rrHeader}`}>
      <div className={`${styles.rrContainerWide} ${styles.rrHeaderInner}`}>
        <a
          href="#top"
          data-sk-brand="true"
          aria-label={`${brandLabel} Home`}
          className="inline-flex items-center gap-2 shrink-0"
          style={{ color: "var(--color-accent, #fff569)" }}
        >
          <BrandMarkSmallIcon className="h-[22px] w-[22px]" />
          <span
            className={`${styles.rrDisplay} text-[16px] font-bold uppercase tracking-[-0.03em]`}
            style={{ color: "var(--color-text, #f5f5f0)" }}
          >
            {brandLabel}
          </span>
        </a>

        <nav aria-label="Primary Navigation" className={styles.rrDesktopNav}>
          {NAV_LINKS.map((item) => (
            <RrRollingNavLink
              key={item.label}
              style={{ color: "var(--color-accent, #fff569)" }}
            >
              {item.label}
            </RrRollingNavLink>
          ))}
        </nav>

        <div className={styles.rrDesktopNav}>
          <RrRollingButton variant="primary" className="h-10 px-5 text-[14px]">
            {content.headerCtaLabel || "Join Today"}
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
            {NAV_LINKS.map((item) => (
              <div
                key={item.label}
                className={`${styles.rrDisplay} py-1 text-[16px] font-semibold`}
                style={{ color: "var(--color-text, #f5f5f0)" }}
              >
                {item.label}
              </div>
            ))}
            <div className="pt-2">
              <RrRollingButton variant="primary" className="h-10 w-full">
                Join Today
              </RrRollingButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
