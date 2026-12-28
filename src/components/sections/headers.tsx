"use client";

import React from "react";
import { SectionComponentProps } from "@/types/shufflekit";
import { FlexBurgerIcon } from "@/components/icons/ShuffleIcons";

function navContainerStyle(): React.CSSProperties {
  return {
    maxWidth: "var(--container-width)",
    margin: "0 auto",
  };
}

/**
 * Header 1: Split Classic — Left bold brand mark, centered links, right solid accent CTA
 */
export function GymHeaderSplit({ content, compact }: SectionComponentProps) {
  return (
    <header
      className="w-full"
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div
        className={`flex items-center justify-between gap-4 ${compact ? "px-5 py-4" : "px-8 py-5"}`}
        style={navContainerStyle()}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center font-bold text-[14px]"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-accent-contrast)",
              borderRadius: "var(--radius)",
              fontFamily: "var(--font-heading)",
            }}
          >
            {content.siteName.slice(0, 2).toUpperCase()}
          </span>
          <span
            className="truncate text-[18px] font-bold tracking-tight uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {content.siteName}
          </span>
        </div>

        {!compact && (
          <nav className="flex items-center gap-7 text-[14px] font-medium">
            {content.navLinks.map((link) => (
              <span
                key={link.label}
                className="cursor-pointer transition-opacity hover:opacity-100"
                style={{ color: "var(--color-muted)" }}
              >
                {link.label}
              </span>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3 shrink-0">
          {!compact ? (
            <span
              className="inline-flex items-center justify-center px-5 py-2.5 text-[13.5px] font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-accent-contrast)",
                borderRadius: "var(--radius)",
              }}
            >
              {content.headerCtaLabel}
            </span>
          ) : (
            <span style={{ color: "var(--color-text)" }} aria-label="Menu">
              <FlexBurgerIcon />
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

/**
 * Header 2: Editorial Centered — Top accent tagline bar, centered brand, clean link bar
 */
export function GymHeaderCentered({ content, compact }: SectionComponentProps) {
  return (
    <header
      className="w-full"
      style={{
        backgroundColor: "var(--color-surface)",
        color: "var(--color-text)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div
        className="w-full px-4 py-1.5 text-center text-[11.5px] font-semibold tracking-wider uppercase"
        style={{
          backgroundColor: "var(--color-accent)",
          color: "var(--color-accent-contrast)",
        }}
      >
        {content.tagline}
      </div>
      <div
        className={`flex flex-col items-center gap-3 ${compact ? "px-5 py-4" : "px-8 py-5"}`}
        style={navContainerStyle()}
      >
        <div className="flex w-full items-center justify-between">
          {!compact && (
            <span className="text-[12px] font-medium" style={{ color: "var(--color-muted)" }}>
              {content.footerEmail}
            </span>
          )}
          <span
            className="mx-auto text-[22px] font-bold tracking-[0.08em] uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {content.siteName}
          </span>
          {!compact && (
            <span
              className="inline-flex items-center px-4 py-1.5 text-[12.5px] font-semibold"
              style={{
                border: "1px solid var(--color-accent)",
                color: "var(--color-accent)",
                borderRadius: "var(--radius)",
              }}
            >
              {content.headerCtaLabel}
            </span>
          )}
        </div>
        {!compact && (
          <nav
            className="flex flex-wrap items-center justify-center gap-8 pt-2 text-[13.5px] font-medium w-full"
            style={{ borderTop: "1px solid var(--color-border)" }}
          >
            {content.navLinks.map((link) => (
              <span key={link.label} style={{ color: "var(--color-text)" }}>
                {link.label}
              </span>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

/**
 * Header 3: Floating Minimal Bar — Floating surface capsule inside bg canvas
 */
export function GymHeaderMinimal({ content, compact }: SectionComponentProps) {
  return (
    <header
      className={compact ? "w-full px-4 py-3" : "w-full px-8 py-5"}
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
      }}
    >
      <div
        className={`flex items-center justify-between gap-4 ${compact ? "px-4 py-3" : "px-6 py-3.5"}`}
        style={{
          ...navContainerStyle(),
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius)",
        }}
      >
        <span
          className="text-[16px] font-bold tracking-wider uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {content.siteName}
        </span>

        {!compact && (
          <nav className="flex items-center gap-6 text-[13.5px] font-medium">
            {content.navLinks.map((link) => (
              <span key={link.label} style={{ color: "var(--color-muted)" }}>
                {link.label}
              </span>
            ))}
          </nav>
        )}

        <span
          className="inline-flex shrink-0 items-center px-4 py-2 text-[12.5px] font-semibold"
          style={{
            backgroundColor: "var(--color-accent)",
            color: "var(--color-accent-contrast)",
            borderRadius: "var(--radius)",
          }}
        >
          {content.headerCtaLabel}
        </span>
      </div>
    </header>
  );
}
