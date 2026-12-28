"use client";

import React from "react";
import { AsteriskIcon } from "./HeavysetIcons";
import { HS_DISCIPLINES, HS_STATS } from "./heavysetData";
import styles from "./Heavyset.module.css";

export function HeavysetStatsSection() {
  const track = [...HS_DISCIPLINES, ...HS_DISCIPLINES];

  return (
    <section className={styles.hsRoot}>
      {/* Tilted Acid-Volt Disciplines Marquee */}
      <div className={styles.hsMarqueeZone} aria-label="Training disciplines">
        <div className={styles.hsMarqueeTiltBar}>
          <div className={styles.hsMarqueeTrack}>
            {track.map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center shrink-0">
                <span className={styles.hsMarqueeWord}>{item}</span>
                <AsteriskIcon size={26} strokeWidth={2} className="shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Key Gym Stats */}
      <div className="pt-[68px] pb-[48px]">
        <div className={styles.hsContainer}>
          <div className={styles.hsStatsGrid}>
            {HS_STATS.map((stat) => (
              <div key={stat.label} className={`${styles.hsStatCell} flex flex-col gap-3`}>
                <span className={styles.hsStatValue}>{stat.value}</span>
                <span
                  className={styles.hsMonoLabel}
                  style={{ color: "var(--color-muted, rgba(245,245,240,0.58))" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
