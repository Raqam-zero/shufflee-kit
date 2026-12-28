"use client";

import React from "react";
import Image from "next/image";
import { HS_PROGRAMS, type HsProgramItem } from "./heavysetData";
import { HsPillButton, type HsPillVariant } from "./HeavysetPrimitives";
import styles from "./Heavyset.module.css";

function getCardAppearance(theme: HsProgramItem["theme"]): {
  cardStyle: React.CSSProperties;
  eyebrowColor: string;
  titleColor: string;
  descColor: string;
  cta: HsPillVariant;
} {
  if (theme === "volt") {
    return {
      cardStyle: {
        backgroundColor: "var(--color-accent, #c6ff00)",
        border: "1px solid rgba(10,10,10,0.08)",
      },
      eyebrowColor: "rgba(10,10,10,0.68)",
      titleColor: "var(--color-accent-contrast, #0a0a0a)",
      descColor: "rgba(10,10,10,0.72)",
      cta: "orange",
    };
  }
  if (theme === "orange") {
    return {
      cardStyle: {
        backgroundColor: "#ff4f1a",
        border: "1px solid rgba(10,10,10,0.08)",
      },
      eyebrowColor: "rgba(10,10,10,0.68)",
      titleColor: "#0a0a0a",
      descColor: "rgba(10,10,10,0.74)",
      cta: "volt",
    };
  }
  if (theme === "bone") {
    return {
      cardStyle: {
        backgroundColor: "#f5f5f0",
        border: "1px solid rgba(10,10,10,0.08)",
      },
      eyebrowColor: "rgba(10,10,10,0.58)",
      titleColor: "#0a0a0a",
      descColor: "rgba(10,10,10,0.66)",
      cta: "volt",
    };
  }
  return {
    cardStyle: {
      backgroundColor: "var(--color-surface, #151515)",
      border: "1px solid var(--color-border, rgba(245,245,240,0.08))",
    },
    eyebrowColor: "var(--color-muted, rgba(245,245,240,0.58))",
    titleColor: "var(--color-text, #f5f5f0)",
    descColor: "var(--color-muted, rgba(245,245,240,0.62))",
    cta: "volt",
  };
}

export function HeavysetProgramsSection() {
  return (
    <section className={`${styles.hsRoot} ${styles.hsSection}`}>
      <div className={styles.hsContainer}>
        {/* Section Header */}
        <div className={styles.hsSectionHeader}>
          <div>
            <span
              className={`${styles.hsMonoLabel} block mb-4`}
              style={{ color: "var(--color-accent, #c6ff00)" }}
            >
              [ 01 ] PROGRAMS
            </span>
            <h2 className={styles.hsSectionHeading}>
              <span
                className={`${styles.hsBlurLine} block`}
                style={{ color: "var(--color-text, #f5f5f0)" }}
              >
                PICK YOUR
              </span>
              <span
                className={`${styles.hsBlurLine} block`}
                style={{ color: "var(--color-accent, #c6ff00)" }}
              >
                POISON
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 max-w-[380px]">
            <p
              className="text-[clamp(16px,1.3cqw,19px)] leading-[1.55] tracking-[-0.01em]"
              style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
            >
              Four ways to train, all coached, all scalable. Mix and match with
              any Pro or Elite membership.
            </p>
            <HsPillButton variant="outline-dark">All classes</HsPillButton>
          </div>
        </div>

        {/* Sticky Stacking Card Deck */}
        <div className="relative flex flex-col gap-6">
          {HS_PROGRAMS.map((program) => {
            const theme = getCardAppearance(program.theme);
            return (
              <article
                key={program.number}
                style={{ top: `${program.stickyTop}px`, ...theme.cardStyle }}
                className={`${styles.hsProgramCard} ${styles.hsCard}`}
              >
                <div className={styles.hsProgramGrid}>
                  {/* Text column */}
                  <div
                    className={`${styles.hsProgramColLeft} flex flex-col items-start justify-center gap-5 px-2 py-4`}
                  >
                    <span
                      className={styles.hsMonoLabel}
                      style={{ color: theme.eyebrowColor }}
                    >
                      {program.number}
                    </span>
                    <h3
                      className={styles.hsProgramTitle}
                      style={{ color: theme.titleColor }}
                    >
                      {program.title}
                    </h3>
                    <p
                      className="max-w-[440px] text-[clamp(16px,1.3cqw,19px)] leading-[1.55] tracking-[-0.01em]"
                      style={{ color: theme.descColor }}
                    >
                      {program.description}
                    </p>
                    <div className="pt-2">
                      <HsPillButton variant={theme.cta}>
                        {program.ctaLabel}
                      </HsPillButton>
                    </div>
                  </div>

                  {/* Image column */}
                  <div className={styles.hsProgramColRight}>
                    <div className={styles.hsProgramImgWrap}>
                      <Image
                        src={program.image}
                        alt={program.imageAlt}
                        width={program.imageWidth}
                        height={program.imageHeight}
                        sizes="(max-width: 809px) 100vw, 48vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
