"use client";

import React from "react";
import { SectionComponentProps } from "@/types/shufflekit";

function getPad(scale?: "compact" | "normal" | "spacious"): string {
  if (scale === "compact") return "calc(var(--section-padding) * 0.55)";
  if (scale === "spacious") return "calc(var(--section-padding) * 1.15)";
  return "calc(var(--section-padding) * 0.8)";
}

/**
 * Footer 1: Structured 3-Column Footer
 */
export function GymFooterColumns({ content, compact, paddingScale }: SectionComponentProps) {
  return (
    <footer
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "var(--color-surface)",
        color: "var(--color-text)",
        borderTop: "1px solid var(--color-border)",
        paddingTop: getPad(paddingScale),
        paddingBottom: "32px",
      }}
    >
      <div
        className={`mx-auto ${compact ? "px-5" : "px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <div className={`mb-10 grid gap-8 ${compact ? "grid-cols-1" : "grid-cols-12"}`}>
          <div className={compact ? "" : "col-span-5"}>
            <p
              className="mb-3 text-[20px] font-bold uppercase tracking-wide"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {content.siteName}
            </p>
            <p className="max-w-[360px] text-[14px] leading-relaxed" style={{ color: "var(--color-muted)" }}>
              {content.footerDescription}
            </p>
          </div>

          <div className={compact ? "" : "col-span-3"}>
            <p className="mb-3 text-[12px] font-bold uppercase tracking-widest" style={{ color: "var(--color-accent)" }}>
              Explore
            </p>
            <ul className="space-y-2 text-[14px]" style={{ color: "var(--color-muted)" }}>
              {content.footerLinks.map((l) => (
                <li key={l.label}>{l.label}</li>
              ))}
            </ul>
          </div>

          <div className={compact ? "" : "col-span-4"}>
            <p className="mb-3 text-[12px] font-bold uppercase tracking-widest" style={{ color: "var(--color-accent)" }}>
              Club Info
            </p>
            <p className="mb-1.5 text-[14px]" style={{ color: "var(--color-muted)" }}>
              {content.footerAddress}
            </p>
            <p className="text-[14px] font-medium" style={{ color: "var(--color-text)" }}>
              {content.footerEmail}
            </p>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[12.5px]"
          style={{
            borderTop: "1px solid var(--color-border)",
            color: "var(--color-muted)",
          }}
        >
          <span>{content.footerCopyright}</span>
          <span>{content.tagline}</span>
        </div>
      </div>
    </footer>
  );
}

/**
 * Footer 2: Minimal Single-Band Centered Footer
 */
export function GymFooterMinimal({ content, compact, paddingScale }: SectionComponentProps) {
  return (
    <footer
      className="w-full overflow-hidden text-center"
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        borderTop: "1px solid var(--color-border)",
        paddingTop: getPad(paddingScale),
        paddingBottom: getPad(paddingScale),
      }}
    >
      <div
        className={`mx-auto flex flex-col items-center gap-5 ${compact ? "px-5" : "px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <span
          className="text-[22px] font-bold tracking-[0.1em] uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {content.siteName}
        </span>

        <nav className="flex flex-wrap justify-center gap-6 text-[14px]" style={{ color: "var(--color-muted)" }}>
          {content.footerLinks.map((l) => (
            <span key={l.label}>{l.label}</span>
          ))}
        </nav>

        <p className="text-[13px]" style={{ color: "var(--color-muted)" }}>
          {content.footerAddress} &middot; {content.footerEmail}
        </p>

        <p className="text-[12px] opacity-70" style={{ color: "var(--color-muted)" }}>
          {content.footerCopyright}
        </p>
      </div>
    </footer>
  );
}

/**
 * Footer 3: Accent CTA Banner Footer
 */
export function GymFooterBanner({ content, compact, isMobile, paddingScale }: SectionComponentProps) {
  return (
    <footer
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        paddingTop: getPad(paddingScale),
        paddingBottom: "36px",
      }}
    >
      <div
        className={`mx-auto ${compact ? "px-5" : "px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <div
          className={`mb-10 flex flex-col justify-between gap-6 p-8 ${
            compact ? "" : "md:flex-row md:items-center"
          }`}
          style={{
            backgroundColor: "var(--color-accent)",
            color: "var(--color-accent-contrast)",
            borderRadius: "var(--radius)",
          }}
        >
          <div className="max-w-[540px]">
            <h3
              className={`mb-2 font-bold leading-tight ${isMobile ? "text-[26px]" : "text-[34px]"}`}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Ready to step onto the {content.siteName} floor?
            </h3>
            <p className="text-[14.5px] opacity-85">{content.footerAddress}</p>
          </div>
          <span
            className="inline-flex shrink-0 items-center justify-center px-6 py-3.5 text-[14.5px] font-bold"
            style={{
              backgroundColor: "var(--color-bg)",
              color: "var(--color-text)",
              borderRadius: "var(--radius)",
            }}
          >
            {content.heroPrimaryCta}
          </span>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-4 pt-6 text-[13px]"
          style={{
            borderTop: "1px solid var(--color-border)",
            color: "var(--color-muted)",
          }}
        >
          <span className="font-semibold" style={{ color: "var(--color-text)" }}>
            {content.siteName}
          </span>
          <div className="flex flex-wrap gap-5">
            {content.footerLinks.map((l) => (
              <span key={l.label}>{l.label}</span>
            ))}
          </div>
          <span>{content.footerCopyright}</span>
        </div>
      </div>
    </footer>
  );
}
