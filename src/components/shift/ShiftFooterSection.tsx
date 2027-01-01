"use client";

import React, { useRef } from "react";
import { SHIFT_FOOTER_IMAGE } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useScrollElementProgress } from "@/components/reprepublic/RepRepublicPrimitives";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftFooterLink {
  label: string;
  href: string;
}

interface ShiftFooterData {
  bgImage?: string;
  ctaHeading?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  address?: string;
  hoursText?: string;
  email?: string;
  phone?: string;
  copyright?: string;
  hoursBadge?: string;
  exploreLinks?: ShiftFooterLink[];
}

const DEFAULT_EXPLORE_LINKS: ShiftFooterLink[] = [
  { label: "Classes", href: "#sh-classes" },
  { label: "Schedule", href: "#sh-timetable" },
  { label: "Pricing", href: "#sh-pricing" },
  { label: "Trainers", href: "#sh-trainers" },
  { label: "About", href: "#sh-manifesto" },
];

export function ShiftFooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(footerRef, 48);
  const sec = useSectionData<ShiftFooterData>();

  const bgImage = sec.bgImage || SHIFT_FOOTER_IMAGE.src;
  const ctaHeading = sec.ctaHeading ?? "See you at the gym.";
  const primaryCtaLabel = sec.primaryCtaLabel ?? "Try a free class";
  const primaryCtaHref = sec.primaryCtaHref ?? "#sh-join";
  const secondaryCtaLabel = sec.secondaryCtaLabel ?? "View pricing";
  const secondaryCtaHref = sec.secondaryCtaHref ?? "#sh-pricing";
  const addressLines = (sec.address ?? "Drukkerijweg 12\n1014 AB Amsterdam")
    .split(/\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const hoursLines = (sec.hoursText ?? "Mon–Fri 06:00–23:00\nSat–Sun 08:00–20:00")
    .split(/\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const email = sec.email ?? "desk@shifthall.nl";
  const phone = sec.phone ?? "+31 20 123 45 67";
  const copyright = sec.copyright ?? "© 2026 SHIFT Gym, Amsterdam";
  const hoursBadge = sec.hoursBadge ?? "Open daily · 06:00 – 23:00";
  const exploreLinks = sec.exploreLinks?.length ? sec.exploreLinks : DEFAULT_EXPLORE_LINKS;

  return (
    <footer
      ref={footerRef}
      id="sh-footer"
      className={`${styles.shRoot} relative overflow-hidden bg-[#0d0f0f] text-[#f6f6f3]`}
    >
      {/* Atmospheric Gym Photo Backdrop with parallax */}
      <div
        data-sk-focus="media"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div
          className="h-full w-full will-change-transform"
          style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bgImage}
            alt={SHIFT_FOOTER_IMAGE.alt}
            className="h-full w-full object-cover object-center opacity-35"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,15,15,0.82) 0%, rgba(13,15,15,0.75) 55%, rgba(13,15,15,0.96) 100%)",
          }}
        />
      </div>

      <div className={`relative z-10 pt-24 pb-10 ${styles.shContainer}`}>
        {/* Top CTA Row */}
        <div className="flex flex-col justify-between gap-8 pb-20 lg:flex-row lg:items-end">
          <h2
            data-sk-focus="text"
            className={`${styles.shDisplay} max-w-[900px] text-[clamp(38px,5.6cqw,82px)] font-semibold leading-[0.92] tracking-[-0.03em] text-[#f6f6f3]`}
          >
            <AnimatedWords key={ctaHeading} text={ctaHeading} startDelay={40} stepMs={48} />
          </h2>

          <div data-sk-focus="buttons" className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={primaryCtaHref}
              data-sk-btn="primary"
              style={{
                backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
                color: "var(--color-btn-text, var(--color-accent-contrast, #0d0f0f))",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} inline-flex items-center justify-center px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-90`}
            >
              {primaryCtaLabel}
            </a>
            <a
              href={secondaryCtaHref}
              data-sk-btn="secondary"
              style={{ borderRadius: "min(var(--radius, 3px), 6px)" }}
              className="inline-flex items-center justify-center border border-white/20 bg-black/25 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#f6f6f3] transition-colors hover:bg-white/10"
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>

        {/* Middle 4-Column Info Grid */}
        <div
          className={`${styles.shFooterGrid} border-t border-white/15 pt-10 pb-16 text-[14px]`}
        >
          <div data-sk-focus="text" className="space-y-3">
            <p className={`${styles.shEyebrow} text-white/60`}>Visit</p>
            <div className="space-y-1.5 text-white/90">
              {addressLines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
              <p className="pt-1 underline underline-offset-4">Get directions</p>
            </div>
          </div>

          <div data-sk-focus="text" className="space-y-3">
            <p className={`${styles.shEyebrow} text-white/60`}>Hours</p>
            <div className="space-y-1.5 text-white/90">
              {hoursLines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
              <p className="text-white/60">Holidays 09:00–17:00</p>
            </div>
          </div>

          <div data-sk-focus="links" className="space-y-3">
            <p className={`${styles.shEyebrow} text-white/60`}>Explore</p>
            <ul className="space-y-1.5 text-white/65">
              {exploreLinks.map((item, idx) => (
                <li key={`${item.label}-${idx}`}>
                  <a
                    href={item.href || "#"}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-sk-focus="text" className="space-y-3">
            <p className={`${styles.shEyebrow} text-white/60`}>Contact</p>
            <ul className="space-y-1.5 text-white/65">
              <li>{email}</li>
              <li>{phone}</li>
              <li>Instagram</li>
              <li>TikTok</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div
          data-sk-focus="text"
          className="flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-[12px] text-white/60 sm:flex-row sm:items-center"
        >
          <p>{copyright}</p>
          <p>{hoursBadge}</p>
        </div>
      </div>
    </footer>
  );
}
