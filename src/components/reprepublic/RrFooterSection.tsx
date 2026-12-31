"use client";

import React, { useEffect, useState } from "react";
import { RrOrangeTicker, RrRollingNavLink, RrYellowTrialTicker } from "./RepRepublicPrimitives";
import styles from "./RepRepublic.module.css";

const FOOTER_LINKS = [
  { label: "About" },
  { label: "Programs" },
  { label: "Testimonials" },
  { label: "Locations" },
  { label: "Gallery" },
];

export function RrFooterSection() {
  const [utcTime, setUtcTime] = useState<string>("12:00 PM");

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
    <footer className={`${styles.rrRoot} relative w-full overflow-hidden`}>
      <RrOrangeTicker inverted />
      <RrYellowTrialTicker />

      <div
        style={{
          backgroundColor: "var(--color-accent, #ff4400)",
          color: "var(--color-accent-contrast, #090909)",
        }}
      >
        <div className={`${styles.rrContainerWide} pt-10 pb-6`}>
          {/* Upper Footer: Giant Wordmark + Rolling Nav Links */}
          <div className={styles.rrFooterUpper}>
            <a href="#top" data-sk-brand="true" className="min-w-0 flex-1 block">
              <div
                className={`${styles.rrDisplay} flex items-baseline whitespace-nowrap text-[clamp(36px,9.4cqw,148px)] font-bold leading-[0.88] tracking-[-0.045em]`}
              >
                <span>REP</span>
                <span className="mx-[0.02em] inline-block -translate-y-[0.38em] text-[0.52em] font-semibold">
                  ®
                </span>
                <span>REPUBLIC</span>
              </div>
            </a>

            <nav aria-label="Footer Navigation" className={styles.rrFooterNav}>
              {FOOTER_LINKS.map((link) => (
                <RrRollingNavLink key={link.label} className="text-[15px] font-medium">
                  {link.label}
                </RrRollingNavLink>
              ))}
            </nav>
          </div>

          {/* Bottom Legal & Live UTC Clock Row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-current/20 pt-5 text-[14px] font-medium opacity-95">
            <span>Rep Republic Club</span>
            <a href="#privacy-policy" className="hover:underline">
              Privacy Policy
            </a>
            <span>© 2026 All rights reserved</span>
            <span>Based in NYC</span>
            <span className="font-semibold tabular-nums" suppressHydrationWarning>
              {utcTime} UTC
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
