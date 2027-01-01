"use client";

import React, { useEffect, useState } from "react";
import { RrOrangeTicker, RrRollingNavLink, RrYellowTrialTicker } from "./RepRepublicPrimitives";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./RepRepublic.module.css";

interface RrFooterData {
  wordmarkLeft?: string;
  wordmarkRight?: string;
  tickerText?: string;
  clubName?: string;
  privacyLabel?: string;
  copyright?: string;
  locationText?: string;
  links?: Array<{ label?: string; href?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

const DEFAULT_FOOTER_LINKS = [
  { label: "About", href: "#rr-experience" },
  { label: "Programs", href: "#rr-programs" },
  { label: "Testimonials", href: "#rr-testimonials" },
  { label: "Locations", href: "#rr-clubs" },
  { label: "Gallery", href: "#rr-stats" },
];

export function RrFooterSection() {
  const sec = useSectionData<RrFooterData>();
  const [utcTime, setUtcTime] = useState<string>("12:00 PM");

  const wmLeft = str(sec.wordmarkLeft) ?? "REP";
  const wmRight = str(sec.wordmarkRight) ?? "REPUBLIC";
  const tickerText = str(sec.tickerText);
  const clubName = str(sec.clubName) ?? "Rep Republic Club";
  const privacyLabel = str(sec.privacyLabel) ?? "Privacy Policy";
  const copyrightText = str(sec.copyright) ?? "© 2026 All rights reserved";
  const locationText = str(sec.locationText) ?? "Based in NYC";

  const activeLinks =
    Array.isArray(sec.links) && sec.links.length > 0
      ? sec.links.map((l, idx) => ({
          label: str(l.label) ?? `Link ${idx + 1}`,
          href: str(l.href) ?? "#",
        }))
      : DEFAULT_FOOTER_LINKS;

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setUtcTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer id="rr-footer" className={`${styles.rrRoot} relative w-full overflow-hidden`}>
      <RrOrangeTicker inverted />
      <RrYellowTrialTicker tickerText={tickerText} />

      <div
        style={{
          backgroundColor: "var(--color-accent, #ff4400)",
          color: "var(--color-accent-contrast, #090909)",
        }}
      >
        <div className={`${styles.rrContainerWide} pt-10 pb-6`}>
          {/* Upper Footer: Giant Wordmark + Rolling Nav Links */}
          <div className={styles.rrFooterUpper}>
            <a href="#top" data-sk-brand="true" data-sk-focus="text" className="min-w-0 flex-1 block">
              <div
                className={`${styles.rrDisplay} flex items-baseline whitespace-nowrap text-[clamp(36px,9.4cqw,148px)] font-bold leading-[0.88] tracking-[-0.045em]`}
              >
                <span>{wmLeft}</span>
                <span className="mx-[0.02em] inline-block -translate-y-[0.38em] text-[0.52em] font-semibold">
                  ®
                </span>
                <span>{wmRight}</span>
              </div>
            </a>

            <nav aria-label="Footer Navigation" data-sk-focus="links" className={styles.rrFooterNav}>
              {activeLinks.map((link, idx) => (
                <RrRollingNavLink
                  key={`${link.label}-${idx}`}
                  href={link.href}
                  className="text-[15px] font-medium"
                >
                  {link.label}
                </RrRollingNavLink>
              ))}
            </nav>
          </div>

          {/* Bottom Legal & Live UTC Clock Row */}
          <div data-sk-focus="text" className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-current/20 pt-5 text-[14px] font-medium opacity-95">
            <span>{clubName}</span>
            <a href="#privacy-policy" className="hover:underline">
              {privacyLabel}
            </a>
            <span>{copyrightText}</span>
            <span>{locationText}</span>
            <span className="font-semibold tabular-nums" suppressHydrationWarning>
              {utcTime} UTC
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
