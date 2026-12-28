"use client";

import React from "react";
import { HsPillButton } from "./HeavysetPrimitives";
import styles from "./Heavyset.module.css";

export function HeavysetCtaSection() {
  return (
    <section className={`${styles.hsRoot} pb-[32px] pt-[24px]`}>
      <div className={styles.hsContainer}>
        <div className={`${styles.hsCtaCard} ${styles.hsCard}`}>
          <span
            className={styles.hsMonoLabel}
            style={{ color: "rgba(10,10,10,0.68)" }}
          >
            FIRST CLASS IS ON US
          </span>
          <h2
            className={styles.hsCtaTitle}
            style={{ color: "var(--color-accent-contrast, #0a0a0a)" }}
          >
            <span className={`${styles.hsBlurLine} block`}>NO EXCUSES.</span>
            <span className={`${styles.hsBlurLine} block`}>JUST REPS.</span>
          </h2>
          <p
            className="max-w-[540px] text-[clamp(16px,1.35cqw,19px)] leading-[1.55] tracking-[-0.01em]"
            style={{ color: "rgba(10,10,10,0.72)" }}
          >
            Book a free trial class at any of our three locations. No contract,
            no pressure, just a really good workout.
          </p>
          <div className="pt-2">
            <HsPillButton variant="dark">Book free trial</HsPillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
