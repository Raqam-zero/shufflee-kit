"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { DumbbellIcon, MenuIcon, PlusIcon } from "./HeavysetIcons";
import { HsPillButton } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData, useSiteConfig } from "@/context/SiteConfigContext";
import styles from "./Heavyset.module.css";

const DEFAULT_NAV_LINKS = [
  { href: "#hs-programs", label: "Classes" },
  { href: "#hs-coaches", label: "Coaches" },
  { href: "#hs-membership", label: "Membership" },
  { href: "#hs-footer", label: "Contact" },
];

export function HeavysetHeader() {
  const [open, setOpen] = useState(false);
  const { content } = useSiteConfig();
  const sec = useSectionData<{
    brandName?: string;
    topBadge?: string;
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
        : "HEAVYSET";
  const topBadge =
    typeof sec.topBadge === "string" && sec.topBadge.trim() !== ""
      ? sec.topBadge
      : "OPEN 24/7 · 3 LOCATIONS";
  const logoImage = typeof sec.logoImage === "string" && sec.logoImage ? sec.logoImage : "";
  const navLinks =
    Array.isArray(sec.navLinks) && sec.navLinks.length > 0 ? sec.navLinks : DEFAULT_NAV_LINKS;
  const ctaLabel =
    typeof sec.ctaLabel === "string" && sec.ctaLabel.trim() !== ""
      ? sec.ctaLabel
      : content.headerCtaLabel || "Start free trial";
  const ctaHref =
    typeof sec.ctaHref === "string" && sec.ctaHref.trim() !== "" ? sec.ctaHref : "#hs-cta";

  return (
    <header className={`${styles.hsRoot} ${styles.hsHeader}`}>
      <div className={`${styles.hsContainer} ${styles.hsHeaderInner}`}>
        {/* Brand */}
        <a
          href="#top"
          data-sk-brand="true"
          data-sk-focus={logoImage ? "media" : "text"}
          className="inline-flex items-center gap-2.5 shrink-0 group"
          aria-label={`${brandLabel} Home`}
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={logoImage}
              alt={brandLabel}
              className="h-8 w-auto max-w-[150px] object-contain"
            />
          ) : (
            <>
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105"
                style={{
                  backgroundColor: "var(--color-accent, #c6ff00)",
                  color: "var(--color-accent-contrast, #0a0a0a)",
                }}
              >
                <DumbbellIcon size={16} strokeWidth={1.6} />
              </span>
              <span
                className={`${styles.hsDisplay} text-[20px] leading-none font-extrabold tracking-[-0.03em]`}
                style={{ color: "var(--color-text, #f5f5f0)" }}
              >
                <AnimatedWords text={brandLabel} startDelay={20} stepMs={40} />
              </span>
              <span
                className="-ml-1.5 text-[13px] leading-none font-medium"
                style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  color: "var(--color-accent, #c6ff00)",
                }}
              >
                ®
              </span>
            </>
          )}
        </a>

        {/* Desktop Nav */}
        <nav className={styles.hsNav} aria-label="Primary Navigation">
          {navLinks.map((item, idx) => (
            <a
              key={`${item.label}-${idx}`}
              href={item.href || "#"}
              className="text-[15px] leading-[18px] font-medium transition-opacity duration-150 opacity-75 hover:opacity-100"
              style={{ color: "var(--color-text, #f5f5f0)" }}
            >
              <AnimatedWords
                text={item.label}
                startDelay={60 + idx * 45}
                stepMs={35}
              />
            </a>
          ))}
        </nav>

        {/* Desktop Right Utility + CTA */}
        <div className={styles.hsHeaderRight}>
          <span
            className={`${styles.hsHeaderHours} ${styles.hsMonoLabel}`}
            style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
          >
            <AnimatedWords
              text={topBadge}
              startDelay={140}
              stepMs={35}
            />
          </span>
          <a href={ctaHref}>
            <HsPillButton
              variant="volt"
              style={{ "--sk-elem-delay": "180ms" } as React.CSSProperties}
            >
              {ctaLabel}
            </HsPillButton>
          </a>
        </div>

        {/* Mobile Menu Trigger (Radix Dialog) */}
        <div className={styles.hsMobileMenuBtn}>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer"
                style={{
                  borderColor: "var(--color-border, rgba(245,245,240,0.18))",
                  color: "var(--color-text, #f5f5f0)",
                }}
              >
                <MenuIcon size={20} strokeWidth={1.6} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
              <Dialog.Content
                className="fixed inset-x-0 top-0 z-50 flex flex-col border-b px-5 pt-4 pb-8 shadow-2xl focus:outline-none"
                style={{
                  backgroundColor: "var(--color-bg, #0a0a0a)",
                  borderColor: "var(--color-border, rgba(245,245,240,0.12))",
                  color: "var(--color-text, #f5f5f0)",
                }}
              >
                <div className="flex items-center justify-between h-[40px] mb-6">
                  <Dialog.Title className="inline-flex items-center gap-2.5">
                    {logoImage ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={logoImage} alt={brandLabel} className="h-7 w-auto object-contain" />
                    ) : (
                      <>
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: "var(--color-accent, #c6ff00)",
                            color: "var(--color-accent-contrast, #0a0a0a)",
                          }}
                        >
                          <DumbbellIcon size={16} strokeWidth={1.6} />
                        </span>
                        <span className={`${styles.hsDisplay} text-[18px] font-extrabold tracking-[-0.03em]`}>
                          {brandLabel}
                        </span>
                      </>
                    )}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border cursor-pointer"
                      style={{
                        borderColor: "var(--color-border, rgba(245,245,240,0.18))",
                        color: "var(--color-text, #f5f5f0)",
                      }}
                    >
                      <PlusIcon size={20} strokeWidth={1.6} className="rotate-45" />
                    </button>
                  </Dialog.Close>
                </div>

                <Dialog.Description className="sr-only">
                  Site navigation links
                </Dialog.Description>

                <nav className="flex flex-col divide-y divide-[rgba(245,245,240,0.12)]">
                  {navLinks.map((item, idx) => (
                    <a
                      key={`${item.label}-${idx}`}
                      href={item.href || "#"}
                      onClick={() => setOpen(false)}
                      className={`${styles.hsDisplay} py-4 text-[24px] font-extrabold uppercase tracking-[-0.03em] transition-colors`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-6 flex flex-col gap-4">
                  <span
                    className={styles.hsMonoLabel}
                    style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
                  >
                    {topBadge}
                  </span>
                  <a href={ctaHref} onClick={() => setOpen(false)}>
                    <HsPillButton variant="volt" fullWidth>
                      {ctaLabel}
                    </HsPillButton>
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
