"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { SHIFT_NAV_LINKS } from "./shiftData";
import { useSectionData, useSiteConfig } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

export function ShiftHeaderSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { content } = useSiteConfig();
  const sec = useSectionData<{
    brandName?: string;
    logoImage?: string;
    navLinks?: { label: string; href: string }[];
    ctaLabel?: string;
    ctaHref?: string;
    mobileAddress?: string;
    mobileHours?: string;
  }>();

  const brandLabel =
    typeof sec.brandName === "string" && sec.brandName.trim() !== ""
      ? sec.brandName.toUpperCase()
      : content.siteName && content.siteName !== "StrongX"
        ? content.siteName.toUpperCase()
        : "SHIFT";
  const logoImage = typeof sec.logoImage === "string" && sec.logoImage ? sec.logoImage : "";
  const navLinks =
    Array.isArray(sec.navLinks) && sec.navLinks.length > 0 ? sec.navLinks : SHIFT_NAV_LINKS;
  const ctaLabel =
    typeof sec.ctaLabel === "string" && sec.ctaLabel.trim() !== ""
      ? sec.ctaLabel
      : content.headerCtaLabel || "Join now";
  const ctaHref =
    typeof sec.ctaHref === "string" && sec.ctaHref.trim() !== "" ? sec.ctaHref : "#sh-pricing";
  const mobileAddress =
    typeof sec.mobileAddress === "string" && sec.mobileAddress.trim() !== ""
      ? sec.mobileAddress
      : "Drukkerijweg 12, 1014 AB Amsterdam";
  const mobileHours =
    typeof sec.mobileHours === "string" && sec.mobileHours.trim() !== ""
      ? sec.mobileHours
      : "Open daily · 06:00 – 23:00";

  return (
    <header className={`${styles.shRoot} ${styles.shHeader}`}>
      <div className={`${styles.shContainer} ${styles.shHeaderInner}`}>
        <a
          href="#sh-hero"
          data-sk-brand="true"
          data-sk-focus={logoImage ? "media" : "text"}
          className={`${styles.shDisplay} inline-flex items-start text-[22px] font-bold tracking-[-0.03em] leading-none`}
          style={{ color: "var(--color-text, #f6f6f3)" }}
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
              <span>{brandLabel}</span>
              <span className="font-sans text-[11px] font-semibold ml-0.5 -mt-0.5">®</span>
            </>
          )}
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className={styles.shDesktopNav}>
          {navLinks.map((item, idx) => (
            <a
              key={`${item.label}-${idx}`}
              href={item.href || "#"}
              className="text-[14px] font-medium transition-opacity hover:opacity-75"
              style={{ color: "var(--color-text, #f6f6f3)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href={ctaHref}
            data-sk-btn="primary"
            style={{
              backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
              color: "var(--color-btn-text, var(--color-accent-contrast, #0d0f0f))",
              borderRadius: "var(--btn-radius, 6px)",
            }}
            className={`${styles.shPill} inline-flex items-center justify-center px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-90`}
          >
            {ctaLabel}
          </a>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className={styles.shMobileMenuBtn}
              >
                <span className="block w-[20px] h-[1.5px] bg-current" />
                <span className="block w-[13px] h-[1.5px] bg-current" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
              <Dialog.Content
                style={{
                  backgroundColor: "var(--color-bg, #0d0f0f)",
                  color: "var(--color-text, #f6f6f3)",
                }}
                className="fixed inset-0 z-50 flex flex-col justify-between p-6 focus:outline-none"
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title asChild>
                    <span className={`${styles.shDisplay} inline-flex items-start text-[24px] font-bold tracking-[-0.03em] leading-none`}>
                      {logoImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img src={logoImage} alt={brandLabel} className="h-7 w-auto object-contain" />
                      ) : (
                        <>
                          <span>{brandLabel}</span>
                          <span className="font-sans text-[11px] font-semibold ml-0.5 -mt-0.5">®</span>
                        </>
                      )}
                    </span>
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      style={{ borderColor: "var(--color-border, rgba(246,246,243,0.2))" }}
                      className="flex h-[44px] w-[44px] items-center justify-center rounded-[3px] border cursor-pointer"
                    >
                      <span className="relative block h-4 w-4">
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 rotate-45 bg-current" />
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 -rotate-45 bg-current" />
                      </span>
                    </button>
                  </Dialog.Close>
                </div>

                <Dialog.Description className="sr-only">
                  SHIFT Gym site navigation
                </Dialog.Description>

                <nav className="my-8 flex flex-col gap-3">
                  {navLinks.map((item, idx) => (
                    <a
                      key={`${item.label}-${idx}`}
                      href={item.href || "#"}
                      onClick={() => setMenuOpen(false)}
                      className={`${styles.shDisplay} text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] transition-opacity hover:opacity-75`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div
                  className="border-t pt-5 text-[13px]"
                  style={{
                    borderColor: "var(--color-border, rgba(246,246,243,0.14))",
                    color: "var(--color-muted, rgba(246,246,243,0.65))",
                  }}
                >
                  <p>{mobileAddress}</p>
                  <p>{mobileHours}</p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
