"use client";

import React from "react";
import { HsPillButton } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Heavyset.module.css";

interface HeavysetCtaData {
  eyebrow?: string;
  headingLine1?: string;
  headingLine2?: string;
  subtext?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function HeavysetCtaSection() {
  const sec = useSectionData<HeavysetCtaData>();
  const eyebrowText = str(sec.eyebrow) ?? "FIRST CLASS IS ON US";
  const line1 = str(sec.headingLine1) ?? "NO EXCUSES.";
  const line2 = str(sec.headingLine2) ?? "JUST REPS.";
  const subtextText =
    str(sec.subtext) ??
    "Book a free trial class at any of our three locations. No contract, no pressure, just a really good workout.";
  const ctaText = str(sec.ctaLabel) ?? "Book free trial";
  const ctaHref = str(sec.ctaHref) ?? "#hs-footer";

  return (
    <section id="hs-cta" className={`${styles.hsRoot} pb-[32px] pt-[24px]`}>
      <div className={styles.hsContainer}>
        <div className={`${styles.hsCtaCard} ${styles.hsCard}`}>
          <div data-sk-focus="text" className="flex flex-col items-center gap-4">
            <span
              className={styles.hsMonoLabel}
              style={{ color: "rgba(10,10,10,0.68)" }}
            >
              {eyebrowText}
            </span>
            <h2
              className={styles.hsCtaTitle}
              style={{ color: "var(--color-accent-contrast, #0a0a0a)" }}
            >
              <span className={`${styles.hsBlurLine} block`}>
                <AnimatedWords key={line1} text={line1} startDelay={80} stepMs={55} />
              </span>
              <span className={`${styles.hsBlurLine} block`}>
                <AnimatedWords key={line2} text={line2} startDelay={180} stepMs={55} />
              </span>
            </h2>
            <p
              className="max-w-[540px] text-[clamp(16px,1.35cqw,19px)] leading-[1.55] tracking-[-0.01em]"
              style={{ color: "rgba(10,10,10,0.72)" }}
            >
              <AnimatedWords
                key={subtextText}
                text={subtextText}
                startDelay={240}
                stepMs={16}
              />
            </p>
          </div>
          <div className="pt-2" data-sk-focus="buttons">
            <HsPillButton
              variant="dark"
              href={ctaHref}
              style={{ "--sk-elem-delay": "300ms" } as React.CSSProperties}
            >
              {ctaText}
            </HsPillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
