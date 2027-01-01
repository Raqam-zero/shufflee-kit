"use client";

import React from "react";
import { HsLetsGoCursorZone, HsPillButton } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Heavyset.module.css";

interface HeavysetHeroData {
  badge1?: string;
  badge2?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  subtext?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  cursorLabel?: string;
  image?: string;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function HeavysetHeroSection() {
  const sec = useSectionData<HeavysetHeroData>();
  const badge1 = str(sec.badge1) ?? "OPEN 24/7";
  const badge2 = str(sec.badge2) ?? "FIRST CLASS FREE";
  const line1 = str(sec.headlineLine1) ?? "TRAIN HEAVY.";
  const line2 = str(sec.headlineLine2) ?? "LIVE LOUD.";
  const subtext =
    str(sec.subtext) ??
    "Strength, boxing and conditioning under one roof. Coached classes from 6am to 10pm, open gym around the clock and a crew that will not let you skip leg day.";
  const primaryLabel = str(sec.primaryCtaLabel) ?? "Book free trial";
  const primaryHref = str(sec.primaryCtaHref) ?? "#hs-cta";
  const secondaryLabel = str(sec.secondaryCtaLabel) ?? "See classes";
  const secondaryHref = str(sec.secondaryCtaHref) ?? "#hs-programs";
  const cursorLabel = str(sec.cursorLabel) ?? "LET'S GO";
  const bgImg = str(sec.image) ?? "/images/heavyset/hero-ropes.jpg";

  return (
    <HsLetsGoCursorZone label={cursorLabel}>
      <section className={`${styles.hsRoot} ${styles.hsHero}`}>
        {/* Full-bleed background photograph */}
        <div className="absolute inset-0 z-0" data-sk-focus="media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bgImg}
            alt="Athlete training inside Heavyset gym"
            className={`${styles.hsHeroBgImg} h-full w-full object-cover object-center`}
          />
          <div
            className="absolute inset-0"
            data-sk-focus="media"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.22) 38%, rgba(10,10,10,0.76) 76%, rgba(10,10,10,0.92) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className={`${styles.hsContainer} relative z-10 flex flex-col gap-5`} data-sk-focus="text">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`${styles.hsBadge} ${styles.hsMonoLabel} inline-flex items-center gap-2 rounded-full px-3.5 py-1.5`}
              style={
                {
                  backgroundColor: "var(--color-accent, #c6ff00)",
                  color: "var(--color-accent-contrast, #0a0a0a)",
                  "--sk-elem-delay": "40ms",
                } as React.CSSProperties
              }
            >
              <span
                className={`${styles.hsLivePing} h-2 w-2 rounded-full`}
                style={{
                  backgroundColor: "var(--color-accent-contrast, #0a0a0a)",
                  color: "var(--color-accent-contrast, #0a0a0a)",
                }}
              />
              {badge1}
            </span>
            <span
              className={`${styles.hsBadge} ${styles.hsMonoLabel} inline-flex items-center rounded-full border bg-[rgba(10,10,10,0.35)] backdrop-blur-sm px-3.5 py-1.5`}
              style={
                {
                  borderColor: "rgba(245,245,240,0.24)",
                  color: "#f5f5f0",
                  "--sk-elem-delay": "100ms",
                } as React.CSSProperties
              }
            >
              {badge2}
            </span>
          </div>

          {/* Display H1 with word-by-word Blur Reveal */}
          <h1 className={styles.hsHeroTitle}>
            <span className={`${styles.hsBlurLine} block text-[#f5f5f0]`}>
              <AnimatedWords key={line1} text={line1} startDelay={120} stepMs={55} />
            </span>
            <span
              className={`${styles.hsBlurLine} block`}
              style={{ color: "var(--color-accent, #c6ff00)" }}
            >
              <AnimatedWords key={line2} text={line2} startDelay={260} stepMs={55} />
            </span>
          </h1>

          {/* Bottom Row: Lead copy + CTAs */}
          <div className={styles.hsHeroBottom}>
            <p className="max-w-[500px] text-[clamp(16px,1.35cqw,19px)] leading-[1.55] tracking-[-0.01em] text-[#f5f5f0]">
              <AnimatedWords
                key={subtext}
                text={subtext}
                startDelay={340}
                stepMs={18}
              />
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0" data-sk-focus="buttons">
              <HsPillButton
                variant="volt"
                href={primaryHref}
                style={{ "--sk-elem-delay": "420ms" } as React.CSSProperties}
              >
                {primaryLabel}
              </HsPillButton>
              <HsPillButton
                variant="outline-dark"
                href={secondaryHref}
                style={{ "--sk-elem-delay": "500ms" } as React.CSSProperties}
              >
                {secondaryLabel}
              </HsPillButton>
            </div>
          </div>
        </div>
      </section>
    </HsLetsGoCursorZone>
  );
}
