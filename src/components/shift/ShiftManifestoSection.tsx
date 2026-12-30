"use client";

import React from "react";
import Image from "next/image";
import { SHIFT_MANIFESTO_PILLS } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Shift.module.css";

export function ShiftManifestoSection() {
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
          className="mb-12 flex items-center justify-between gap-4 border-b pb-5"
          style={{ borderColor: "var(--color-border, rgba(246,246,243,0.14))" }}
        >
          <p
            className={styles.shEyebrow}
            style={{ color: "var(--color-muted, rgba(246,246,243,0.62))" }}
          >
            (01) The gym
          </p>
          <p
            className={styles.shEyebrow}
            style={{ color: "var(--color-muted, rgba(246,246,243,0.62))" }}
          >
            Est. 2019 · Amsterdam Noord
          </p>
        </div>

        <h2
          className={`${styles.shDisplay} text-[clamp(34px,5.6cqw,82px)] font-semibold leading-[1.04] tracking-[-0.03em]`}
        >
          <AnimatedWords text="We train where the presses" startDelay={20} stepMs={35} />
          <span className={`${styles.shPillPhoto} ${styles.shBadge}`}>
            <Image
              src={SHIFT_MANIFESTO_PILLS[0].src}
              alt={SHIFT_MANIFESTO_PILLS[0].alt}
              width={SHIFT_MANIFESTO_PILLS[0].width}
              height={SHIFT_MANIFESTO_PILLS[0].height}
              loading="eager"
              sizes="150px"
              className="h-full w-full object-cover"
            />
          </span>
          <AnimatedWords text="used to run. 30 classes" startDelay={140} stepMs={35} />
          <span className={`${styles.shPillPhoto} ${styles.shBadge}`}>
            <Image
              src={SHIFT_MANIFESTO_PILLS[1].src}
              alt={SHIFT_MANIFESTO_PILLS[1].alt}
              width={SHIFT_MANIFESTO_PILLS[1].width}
              height={SHIFT_MANIFESTO_PILLS[1].height}
              loading="eager"
              sizes="150px"
              className="h-full w-full object-cover"
            />
          </span>
          <AnimatedWords text="a week, and the bar" startDelay={240} stepMs={35} />
          <span className={`${styles.shPillPhoto} ${styles.shBadge}`}>
            <Image
              src={SHIFT_MANIFESTO_PILLS[2].src}
              alt={SHIFT_MANIFESTO_PILLS[2].alt}
              width={SHIFT_MANIFESTO_PILLS[2].width}
              height={SHIFT_MANIFESTO_PILLS[2].height}
              loading="eager"
              sizes="150px"
              className="h-full w-full object-cover"
            />
          </span>
          <AnimatedWords text="is always loaded." startDelay={330} stepMs={35} />
        </h2>

        <div className="mt-12 flex justify-end">
          <div className={`${styles.shPanel} max-w-[440px] space-y-6`}>
            <p
              className="text-[16px] leading-[1.6]"
              style={{ color: "var(--color-muted, rgba(246,246,243,0.72))" }}
            >
              SHIFT opened in 2019 in a printing hall from 1921. Same brick, same steel
              windows, now full of racks, rigs and people who like to train together.
            </p>
            <a
              href="#sh-zones"
              data-sk-btn="secondary"
              style={{
                borderColor: "var(--color-border, rgba(246,246,243,0.22))",
                color: "var(--color-text, #f6f6f3)",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} inline-flex items-center justify-center border px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-80`}
            >
              Our story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
