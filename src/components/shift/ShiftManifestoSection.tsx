"use client";

import React from "react";
import { SHIFT_MANIFESTO_PILLS } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftManifestoData {
  eyebrowLeft?: string;
  eyebrowRight?: string;
  textPart1?: string;
  textPart2?: string;
  textPart3?: string;
  textPart4?: string;
  pill1Image?: string;
  pill2Image?: string;
  pill3Image?: string;
  bodyText?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function ShiftManifestoSection() {
  const sec = useSectionData<ShiftManifestoData>();
  const eyebrowLeft = sec.eyebrowLeft ?? "(01) The gym";
  const eyebrowRight = sec.eyebrowRight ?? "Est. 2019 · Amsterdam Noord";
  const textPart1 = sec.textPart1 ?? "We train where the presses";
  const textPart2 = sec.textPart2 ?? "used to run. 30 classes";
  const textPart3 = sec.textPart3 ?? "a week, and the bar";
  const textPart4 = sec.textPart4 ?? "is always loaded.";
  const pill1Image = sec.pill1Image || SHIFT_MANIFESTO_PILLS[0].src;
  const pill2Image = sec.pill2Image || SHIFT_MANIFESTO_PILLS[1].src;
  const pill3Image = sec.pill3Image || SHIFT_MANIFESTO_PILLS[2].src;
  const bodyText =
    sec.bodyText ??
    "SHIFT opened in 2019 in a printing hall from 1921. Same brick, same steel windows, now full of racks, rigs and people who like to train together.";
  const ctaLabel = sec.ctaLabel ?? "Our story";
  const ctaHref = sec.ctaHref ?? "#sh-zones";

  return (
    <section
      id="sh-manifesto"
      className={styles.shRoot}
      style={{
        backgroundColor: "var(--color-surface, #171a1a)",
        color: "var(--color-text, #f6f6f3)",
        paddingBlock: "clamp(56px, 7cqw, 108px)",
      }}
    >
      <div className={styles.shContainer}>
        <div
          data-sk-focus="text"
          className="mb-12 flex items-center justify-between gap-4 border-b pb-5"
          style={{ borderColor: "var(--color-border, rgba(246,246,243,0.14))" }}
        >
          <p
            className={styles.shEyebrow}
            style={{ color: "var(--color-muted, rgba(246,246,243,0.62))" }}
          >
            {eyebrowLeft}
          </p>
          <p
            className={styles.shEyebrow}
            style={{ color: "var(--color-muted, rgba(246,246,243,0.62))" }}
          >
            {eyebrowRight}
          </p>
        </div>

        <h2
          data-sk-focus="text"
          className={`${styles.shDisplay} text-[clamp(34px,5.6cqw,82px)] font-semibold leading-[1.04] tracking-[-0.03em]`}
        >
          <AnimatedWords key={textPart1} text={textPart1} startDelay={20} stepMs={35} />
          <span data-sk-focus="media" className={`${styles.shPillPhoto} ${styles.shBadge}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pill1Image}
              alt={SHIFT_MANIFESTO_PILLS[0].alt}
              className="h-full w-full object-cover"
            />
          </span>
          <AnimatedWords key={textPart2} text={textPart2} startDelay={140} stepMs={35} />
          <span data-sk-focus="media" className={`${styles.shPillPhoto} ${styles.shBadge}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pill2Image}
              alt={SHIFT_MANIFESTO_PILLS[1].alt}
              className="h-full w-full object-cover"
            />
          </span>
          <AnimatedWords key={textPart3} text={textPart3} startDelay={240} stepMs={35} />
          <span data-sk-focus="media" className={`${styles.shPillPhoto} ${styles.shBadge}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pill3Image}
              alt={SHIFT_MANIFESTO_PILLS[2].alt}
              className="h-full w-full object-cover"
            />
          </span>
          <AnimatedWords key={textPart4} text={textPart4} startDelay={330} stepMs={35} />
        </h2>

        <div className="mt-12 flex justify-end">
          <div className={`${styles.shPanel} max-w-[440px] space-y-6`}>
            <p
              data-sk-focus="text"
              className="text-[16px] leading-[1.6]"
              style={{ color: "var(--color-muted, rgba(246,246,243,0.72))" }}
            >
              {bodyText}
            </p>
            <a
              href={ctaHref}
              data-sk-btn="secondary"
              data-sk-focus="buttons"
              style={{
                borderColor: "var(--color-border, rgba(246,246,243,0.22))",
                color: "var(--color-text, #f6f6f3)",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} inline-flex items-center justify-center border px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-80`}
            >
              {ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
