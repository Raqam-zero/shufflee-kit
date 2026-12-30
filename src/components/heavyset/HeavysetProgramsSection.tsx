"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HS_PROGRAMS, type HsProgramItem } from "./heavysetData";
import { HsPillButton, type HsPillVariant } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useCanvasScroll } from "@/components/canvas/CanvasScrollContext";
import styles from "./Heavyset.module.css";

function getCardAppearance(theme: HsProgramItem["theme"]): {
  cardStyle: React.CSSProperties;
  surfaceTag?: "accent" | "light" | "dark";
  eyebrowColor: string;
  titleColor: string;
  descColor: string;
  cta: HsPillVariant;
} {
  if (theme === "volt") {
    return {
      surfaceTag: "accent",
      cardStyle: {
        backgroundColor: "var(--color-accent, #c6ff00)",
        border: "1px solid var(--color-accent-border, rgba(10,10,10,0.08))",
      },
      eyebrowColor: "var(--color-accent-muted, rgba(10,10,10,0.68))",
      titleColor: "var(--color-accent-contrast, #0a0a0a)",
      descColor: "var(--color-accent-muted, rgba(10,10,10,0.72))",
      cta: "orange",
    };
  }
  if (theme === "orange") {
    return {
      surfaceTag: "light",
      cardStyle: {
        backgroundColor: "#ff4f1a",
        border: "1px solid rgba(10,10,10,0.08)",
      },
      eyebrowColor: "rgba(10,10,10,0.76)",
      titleColor: "#0a0a0a",
      descColor: "rgba(10,10,10,0.8)",
      cta: "volt",
    };
  }
  if (theme === "bone") {
    return {
      surfaceTag: "light",
      cardStyle: {
        backgroundColor: "#f5f5f0",
        border: "1px solid rgba(10,10,10,0.08)",
      },
      eyebrowColor: "rgba(10,10,10,0.64)",
      titleColor: "#0a0a0a",
      descColor: "rgba(10,10,10,0.72)",
      cta: "volt",
    };
  }
  return {
    cardStyle: {
      backgroundColor: "var(--color-surface, #151515)",
      border: "1px solid var(--color-border, rgba(245,245,240,0.08))",
    },
    eyebrowColor: "var(--color-muted-on-surface, rgba(245,245,240,0.58))",
    titleColor: "var(--color-text-on-surface, #f5f5f0)",
    descColor: "var(--color-muted-on-surface, rgba(245,245,240,0.62))",
    cta: "volt",
  };
}

export function HeavysetProgramsSection() {
  const deckRef = useRef<HTMLDivElement>(null);
  const { scrollContainerRef } = useCanvasScroll();
  const [deckProgress, setDeckProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const containerEl = scrollContainerRef?.current ?? null;
    const update = () => {
      const deck = deckRef.current;
      if (!deck) return;
      const rect = deck.getBoundingClientRect();
      const cRect = containerEl ? containerEl.getBoundingClientRect() : null;
      const vpTop = cRect ? cRect.top : 0;
      const vpHeight = cRect ? cRect.height : window.innerHeight;
      const travel = Math.max(1, rect.height - vpHeight * 0.55);
      const passed = vpTop + 120 - rect.top;
      setDeckProgress(Math.max(0, Math.min(1, passed / travel)));
    };

    update();
    const target: EventTarget = containerEl ?? window;
    target.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      target.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [scrollContainerRef]);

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
                <AnimatedWords text="PICK YOUR" startDelay={80} stepMs={55} />
              </span>
              <span
                className={`${styles.hsBlurLine} block`}
                style={{ color: "var(--color-accent, #c6ff00)" }}
              >
                <AnimatedWords text="POISON" startDelay={180} stepMs={55} />
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 max-w-[380px]">
            <p
              className="text-[clamp(16px,1.3cqw,19px)] leading-[1.55] tracking-[-0.01em]"
              style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
            >
              <AnimatedWords
                text="Four ways to train, all coached, all scalable. Mix and match with any Pro or Elite membership."
                startDelay={200}
                stepMs={18}
              />
            </p>
            <HsPillButton
              variant="outline-dark"
              style={{ "--sk-elem-delay": "240ms" } as React.CSSProperties}
            >
              All classes
            </HsPillButton>
          </div>
        </div>

        {/* Sticky Stacking Card Deck */}
        <div ref={deckRef} className="relative flex flex-col gap-6">
          {HS_PROGRAMS.map((program, idx) => {
            const theme = getCardAppearance(program.theme);
            const start = idx / HS_PROGRAMS.length;
            const localP = Math.max(0, Math.min(1, (deckProgress - start) * 2.2));
            const stackScale = idx < HS_PROGRAMS.length - 1 ? 1 - localP * 0.045 : 1;

            return (
              <article
                key={program.number}
                data-sk-surface={theme.surfaceTag}
                style={
                  {
                    top: `${program.stickyTop}px`,
                    zIndex: idx + 1,
                    transform: stackScale < 0.999 ? `scale(${stackScale.toFixed(4)})` : undefined,
                    transition: "transform 120ms ease-out",
                    "--sk-elem-delay": `${idx * 90}ms`,
                    ...theme.cardStyle,
                  } as React.CSSProperties
                }
                className={`${styles.hsProgramCard} ${styles.hsCard} group`}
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
                      <AnimatedWords
                        text={program.title}
                        startDelay={100 + idx * 60}
                        stepMs={55}
                      />
                    </h3>
                    <p
                      className="max-w-[440px] text-[clamp(16px,1.3cqw,19px)] leading-[1.55] tracking-[-0.01em]"
                      style={{ color: theme.descColor }}
                    >
                      <AnimatedWords
                        text={program.description}
                        startDelay={160 + idx * 60}
                        stepMs={14}
                      />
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
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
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
