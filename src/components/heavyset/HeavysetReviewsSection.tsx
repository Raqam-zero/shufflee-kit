"use client";

import React from "react";
import { HS_REVIEWS } from "./heavysetData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Heavyset.module.css";

interface HeavysetReviewsData {
  eyebrow?: string;
  reviews?: Array<{ quote?: string; author?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function HeavysetReviewsSection() {
  const sec = useSectionData<HeavysetReviewsData>();
  const eyebrowText = str(sec.eyebrow) ?? "[ 05 ] MEMBERS SAY";
  const baseReviews =
    Array.isArray(sec.reviews) && sec.reviews.length > 0
      ? sec.reviews.map((r, idx) => ({
          quote: str(r.quote) ?? "Great gym!",
          author: str(r.author) ?? `Member ${idx + 1}`,
        }))
      : HS_REVIEWS;

  const track = [...baseReviews, ...baseReviews];

  return (
    <section className={`${styles.hsRoot} ${styles.hsSection} overflow-x-clip`}>
      <div className={`${styles.hsContainer} mb-10 text-center`} data-sk-focus="text">
        <span
          className={styles.hsMonoLabel}
          style={{ color: "var(--color-accent, #c6ff00)" }}
        >
          <AnimatedWords key={eyebrowText} text={eyebrowText} startDelay={40} stepMs={45} />
        </span>
      </div>

      <div className="w-full overflow-hidden" data-sk-focus="items">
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
