"use client";

import React from "react";
import { AsteriskIcon } from "./HeavysetIcons";
import { HS_DISCIPLINES, HS_STATS } from "./heavysetData";
import { HsLetsGoCursorZone } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Heavyset.module.css";

export function HeavysetStatsSection() {
  const track = [...HS_DISCIPLINES, ...HS_DISCIPLINES];

  return (
    <HsLetsGoCursorZone>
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
              {HS_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`${styles.hsStatCell} flex flex-col gap-3`}
                  style={{ "--sk-elem-delay": `${idx * 70}ms` } as React.CSSProperties}
                >
                  <span className={styles.hsStatValue}>
                    <AnimatedWords
                      text={stat.value}
                      startDelay={idx * 70}
                      stepMs={45}
                    />
                  </span>
                  <span
                    className={styles.hsMonoLabel}
                    style={{ color: "var(--color-muted, rgba(245,245,240,0.58))" }}
                  >
                    <AnimatedWords
                      text={stat.label}
                      startDelay={idx * 70 + 80}
                      stepMs={35}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </HsLetsGoCursorZone>
  );
}
