"use client";

import React from "react";
import Image from "next/image";
import { SectionComponentProps } from "@/types/shufflekit";

function getPad(scale?: "compact" | "normal" | "spacious"): string {
  if (scale === "compact") return "calc(var(--section-padding) * 0.65)";
  if (scale === "spacious") return "calc(var(--section-padding) * 1.35)";
  return "var(--section-padding)";
}

/**
 * Hero 1: Split Performance — Left display copy + dual CTAs, right framed gym visual + stats
 */
export function GymHeroSplit({ content, compact, isMobile, paddingScale }: SectionComponentProps) {
  return (
    <section
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        paddingTop: getPad(paddingScale),
        paddingBottom: getPad(paddingScale),
      }}
    >
      <div
        className={`mx-auto grid items-center ${compact ? "grid-cols-1 gap-8 px-5" : "grid-cols-12 gap-12 px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <div className={compact ? "" : "col-span-6"}>
          <span
            className="sk-stagger sk-stagger-1 mb-4 inline-block px-3 py-1 text-[11.5px] font-bold tracking-[0.12em] uppercase"
            style={{
              backgroundColor: "var(--color-surface)",
              color: "var(--color-accent)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius)",
            }}
          >
            {content.heroBadge}
          </span>
          <h1
            className={`sk-stagger sk-stagger-1 mb-5 font-bold leading-[1.08] tracking-tight ${
              isMobile ? "text-[34px]" : compact ? "text-[42px]" : "text-[56px]"
            }`}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {content.heroHeadline}
          </h1>
          <p
            className={`sk-stagger sk-stagger-2 mb-8 leading-relaxed ${isMobile ? "text-[15px]" : "text-[17.5px]"}`}
            style={{ color: "var(--color-muted)" }}
          >
            {content.heroSubtext}
          </p>
          <div className={`sk-stagger sk-stagger-3 flex flex-wrap gap-3 ${isMobile ? "flex-col" : "items-center"}`}>
            <span
              className="inline-flex items-center justify-center px-6 py-3.5 text-[15px] font-semibold"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-accent-contrast)",
                borderRadius: "var(--radius)",
              }}
            >
              {content.heroPrimaryCta}
            </span>
            <span
              className="inline-flex items-center justify-center px-6 py-3.5 text-[15px] font-semibold"
              style={{
                backgroundColor: "var(--color-surface)",
                color: "var(--color-text)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius)",
              }}
            >
              {content.heroSecondaryCta}
            </span>
          </div>
        </div>

        <div className={compact ? "" : "col-span-6"}>
          <div
            className="sk-stagger sk-stagger-2 overflow-hidden"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius)",
            }}
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <Image
                src={content.heroImage}
                alt={content.siteName}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div
              className={`grid gap-4 p-4 ${isMobile ? "grid-cols-1" : "grid-cols-3"}`}
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              {content.heroStats.map((st) => (
                <div key={st.label}>
                  <p
                    className="text-[22px] font-bold leading-none"
                    style={{ color: "var(--color-accent)", fontFamily: "var(--font-heading)" }}
                  >
                    {st.value}
                  </p>
                  <p className="mt-1 text-[11.5px]" style={{ color: "var(--color-muted)" }}>
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Hero 2: Centered Impact — Centered oversized typography, dual CTAs, and 3-column metrics strip
 */
export function GymHeroCentered({ content, compact, isMobile, paddingScale }: SectionComponentProps) {
  return (
    <section
      className="w-full overflow-hidden text-center"
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        paddingTop: getPad(paddingScale),
        paddingBottom: getPad(paddingScale),
      }}
    >
      <div
        className={`mx-auto ${compact ? "px-5" : "px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <div className="mx-auto max-w-[820px]">
          <span
            className="sk-stagger sk-stagger-1 mb-5 inline-block px-4 py-1 text-[11.5px] font-bold tracking-[0.14em] uppercase"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-accent-contrast)",
              borderRadius: "var(--radius)",
            }}
          >
            {content.heroBadge}
          </span>
          <h1
            className={`sk-stagger sk-stagger-1 mb-6 font-bold leading-[1.06] tracking-tight ${
              isMobile ? "text-[34px]" : compact ? "text-[46px]" : "text-[64px]"
            }`}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {content.heroHeadline}
          </h1>
          <p
            className={`sk-stagger sk-stagger-2 mx-auto mb-9 max-w-[640px] leading-relaxed ${
              isMobile ? "text-[15px]" : "text-[18px]"
            }`}
            style={{ color: "var(--color-muted)" }}
          >
            {content.heroSubtext}
          </p>
          <div
            className={`sk-stagger sk-stagger-3 mb-12 flex flex-wrap justify-center gap-3.5 ${
              isMobile ? "flex-col" : "items-center"
            }`}
          >
            <span
              className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-semibold"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-accent-contrast)",
                borderRadius: "var(--radius)",
              }}
            >
              {content.heroPrimaryCta}
            </span>
            <span
              className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-semibold"
              style={{
                backgroundColor: "var(--color-surface)",
                color: "var(--color-text)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius)",
              }}
            >
              {content.heroSecondaryCta}
            </span>
          </div>
        </div>

        <div
          className={`sk-stagger sk-stagger-3 grid gap-4 p-6 text-left ${
            isMobile ? "grid-cols-1" : "grid-cols-3"
          }`}
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius)",
          }}
        >
          {content.heroStats.map((st) => (
            <div
              key={st.label}
              className="flex flex-col justify-center px-3 py-2"
              style={{ borderLeft: "3px solid var(--color-accent)" }}
            >
              <span
                className="text-[28px] font-bold leading-none"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {st.value}
              </span>
              <span className="mt-1.5 text-[13px]" style={{ color: "var(--color-muted)" }}>
                {st.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Hero 3: Asymmetric Editorial — Full-width headline header above reversed media + copy card
 */
export function GymHeroEditorial({ content, compact, isMobile, paddingScale }: SectionComponentProps) {
  return (
    <section
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "var(--color-surface)",
        color: "var(--color-text)",
        paddingTop: getPad(paddingScale),
        paddingBottom: getPad(paddingScale),
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div
        className={`mx-auto ${compact ? "px-5" : "px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <div
          className="mb-8 pb-6"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <p
            className="sk-stagger sk-stagger-1 mb-3 text-[12px] font-bold tracking-[0.18em] uppercase"
            style={{ color: "var(--color-accent)" }}
          >
            {content.heroBadge} &mdash; {content.tagline}
          </p>
          <h1
            className={`sk-stagger sk-stagger-1 max-w-[960px] font-bold leading-[1.04] tracking-tight ${
              isMobile ? "text-[34px]" : compact ? "text-[46px]" : "text-[66px]"
            }`}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {content.heroHeadline}
          </h1>
        </div>

        <div className={`grid items-stretch ${compact ? "grid-cols-1 gap-6" : "grid-cols-12 gap-8"}`}>
          <div className={compact ? "" : "col-span-7"}>
            <div
              className="sk-stagger sk-stagger-2 relative aspect-[16/10] w-full overflow-hidden"
              style={{
                borderRadius: "var(--radius)",
                border: "1px solid var(--color-border)",
              }}
            >
              <Image
                src={content.heroImage}
                alt={content.siteName}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          </div>

          <div
            className={`sk-stagger sk-stagger-3 flex flex-col justify-between p-6 ${compact ? "" : "col-span-5"}`}
            style={{
              backgroundColor: "var(--color-bg)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius)",
            }}
          >
            <div>
              <p className="mb-6 text-[16px] leading-relaxed" style={{ color: "var(--color-muted)" }}>
                {content.heroSubtext}
              </p>
              <div className="mb-6 space-y-3">
                {content.heroStats.map((st) => (
                  <div
                    key={st.label}
                    className="flex items-baseline justify-between pb-2.5"
                    style={{ borderBottom: "1px solid var(--color-border)" }}
                  >
                    <span className="text-[13px]" style={{ color: "var(--color-muted)" }}>
                      {st.label}
                    </span>
                    <span
                      className="text-[18px] font-bold"
                      style={{ color: "var(--color-accent)", fontFamily: "var(--font-heading)" }}
                    >
                      {st.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span
                className="inline-flex w-full items-center justify-center px-5 py-3 text-[14.5px] font-semibold"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-accent-contrast)",
                  borderRadius: "var(--radius)",
                }}
              >
                {content.heroPrimaryCta}
              </span>
              <span
                className="inline-flex w-full items-center justify-center px-5 py-2.5 text-[14px] font-medium"
                style={{
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text)",
                  borderRadius: "var(--radius)",
                }}
              >
                {content.heroSecondaryCta}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
