"use client";

import React from "react";
import Image from "next/image";
import { HS_COACHES } from "./heavysetData";
import { HsPillButton } from "./HeavysetPrimitives";
import styles from "./Heavyset.module.css";

export function HeavysetCoachesSection() {
  return (
    <section className={`${styles.hsRoot} ${styles.hsSection}`}>
      <div className={styles.hsContainer}>
        <div className={styles.hsSectionHeader}>
          <div>
            <span
              className={`${styles.hsMonoLabel} block mb-4`}
              style={{ color: "var(--color-accent, #c6ff00)" }}
            >
              [ 02 ] THE CREW
            </span>
            <h2 className={styles.hsSectionHeading}>
              <span
                className={`${styles.hsBlurLine} block`}
                style={{ color: "var(--color-text, #f5f5f0)" }}
              >
                COACHES
              </span>
              <span
                className={`${styles.hsBlurLine} block`}
                style={{ color: "var(--color-text, #f5f5f0)" }}
              >
                WHO{" "}
                <span style={{ color: "var(--color-accent, #c6ff00)" }}>
                  LIFT
                </span>
              </span>
              <span
                className={`${styles.hsBlurLine} block`}
                style={{ color: "var(--color-accent, #c6ff00)" }}
              >
                WITH YOU
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 max-w-[380px]">
            <p
              className="text-[clamp(16px,1.3cqw,19px)] leading-[1.55] tracking-[-0.01em]"
              style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
            >
              Certified, competitive and genuinely nice. Every coach programs,
              cues and checks in on you personally.
            </p>
            <HsPillButton variant="outline-dark">Meet the team</HsPillButton>
          </div>
        </div>

        <div className={styles.hsCoachesGrid}>
          {HS_COACHES.map((coach) => (
            <article key={coach.slug} className={`${styles.hsCard} group flex flex-col gap-4`}>
              <div
                className="relative aspect-[443/540] w-full overflow-hidden rounded-[24px]"
                style={{ backgroundColor: "var(--color-surface, #151515)" }}
              >
                <Image
                  src={coach.image}
                  alt={`${coach.name} — ${coach.role}`}
                  width={coach.imageWidth}
                  height={coach.imageHeight}
                  sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span
                  className={`${styles.hsBadge} ${styles.hsMonoLabel} absolute top-4 left-4 rounded-full px-3 py-1`}
                  style={{
                    backgroundColor: "var(--color-accent, #c6ff00)",
                    color: "var(--color-accent-contrast, #0a0a0a)",
                  }}
                >
                  {coach.specialty}
                </span>
              </div>

              <div className="flex items-end justify-between gap-4 px-1">
                <div className="flex flex-col gap-1">
                  <h3
                    className={`${styles.hsDisplay} text-[22px] leading-[1.1] font-extrabold uppercase tracking-[-0.03em] transition-colors`}
                    style={{ color: "var(--color-text, #f5f5f0)" }}
                  >
                    {coach.name}
                  </h3>
                  <span
                    className="text-[13px] leading-[19.5px]"
                    style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
                  >
                    {coach.role}
                  </span>
                </div>

                <div
                  className="flex items-baseline gap-1 text-[14px] leading-[19.6px] font-medium shrink-0"
                  style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
                >
                  <span style={{ color: "var(--color-accent, #c6ff00)" }}>
                    {coach.years}
                  </span>
                  <span style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}>
                    yrs
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
