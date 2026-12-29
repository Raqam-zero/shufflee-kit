"use client";

import React from "react";
import { HS_REVIEWS } from "./heavysetData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Heavyset.module.css";

export function HeavysetReviewsSection() {
  const track = [...HS_REVIEWS, ...HS_REVIEWS];

  return (
    <section className={`${styles.hsRoot} ${styles.hsSection} overflow-x-clip`}>
      <div className={`${styles.hsContainer} mb-10 text-center`}>
        <span
          className={styles.hsMonoLabel}
          style={{ color: "var(--color-accent, #c6ff00)" }}
        >
          <AnimatedWords text="[ 05 ] MEMBERS SAY" startDelay={40} stepMs={45} />
        </span>
      </div>

      <div className="w-full overflow-hidden">
        <div className={styles.hsMarqueeReviewsTrack}>
          {track.map((review, idx) => (
            <article
              key={`${review.author}-${idx}`}
              className={`${styles.hsReviewCard} ${styles.hsCard}`}
            >
              <div className="flex flex-col gap-4">
                <span
                  className="text-[15px] tracking-[0.12em]"
                  style={{ color: "var(--color-accent, #c6ff00)" }}
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </span>
                <h3
                  className="text-[clamp(18px,1.5cqw,22px)] leading-[1.28] font-semibold tracking-[-0.015em]"
                  style={{ color: "var(--color-text, #f5f5f0)" }}
                >
                  {review.quote}
                </h3>
              </div>
              <p
                className="text-[13px] leading-[1.5]"
                style={{ color: "var(--color-muted, rgba(245,245,240,0.55))" }}
              >
                {review.author}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
