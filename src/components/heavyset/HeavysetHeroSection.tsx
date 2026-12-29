"use client";

import React from "react";
import Image from "next/image";
import { HsLetsGoCursorZone, HsPillButton } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Heavyset.module.css";

export function HeavysetHeroSection() {
  return (
    <HsLetsGoCursorZone>
      <section className={`${styles.hsRoot} ${styles.hsHero}`}>
        {/* Full-bleed background photograph */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/heavyset/hero-ropes.jpg"
            alt="Athlete training with heavy battle ropes inside Heavyset gym"
            width={1600}
            height={1068}
            priority
            sizes="100vw"
            className={`${styles.hsHeroBgImg} h-full w-full object-cover object-center`}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.45) 0%, rgba(10,10,10,0.18) 38%, rgba(10,10,10,0.72) 76%, var(--color-bg, rgba(10,10,10,0.96)) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className={`${styles.hsContainer} relative z-10 flex flex-col gap-5`}>
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`${styles.hsBadge} ${styles.hsMonoLabel} inline-flex items-center gap-2 rounded-full px-3.5 py-1.5`}
              style={
                {
                  backgroundColor: "var(--color-accent, #c6ff00)",
                  color: "var(--color-accent-contrast, #0a0a0a)",
                  "--sk-elem-delay": "40ms",
                } as React.CSSProperties
              }
            >
              <span
                className={`${styles.hsLivePing} h-2 w-2 rounded-full`}
                style={{
                  backgroundColor: "var(--color-accent-contrast, #0a0a0a)",
                  color: "var(--color-accent-contrast, #0a0a0a)",
                }}
              />
              OPEN 24/7
            </span>
            <span
              className={`${styles.hsBadge} ${styles.hsMonoLabel} inline-flex items-center rounded-full border bg-[rgba(10,10,10,0.35)] backdrop-blur-sm px-3.5 py-1.5`}
              style={
                {
                  borderColor: "rgba(245,245,240,0.24)",
                  color: "#f5f5f0",
                  "--sk-elem-delay": "100ms",
                } as React.CSSProperties
              }
            >
              FIRST CLASS FREE
            </span>
          </div>

          {/* Display H1 with word-by-word Blur Reveal */}
          <h1 className={styles.hsHeroTitle}>
            <span className={`${styles.hsBlurLine} block text-[#f5f5f0]`}>
              <AnimatedWords text="TRAIN HEAVY." startDelay={120} stepMs={55} />
            </span>
            <span
              className={`${styles.hsBlurLine} block`}
              style={{ color: "var(--color-accent, #c6ff00)" }}
            >
              <AnimatedWords text="LIVE LOUD." startDelay={260} stepMs={55} />
            </span>
          </h1>

          {/* Bottom Row: Lead copy + CTAs */}
          <div className={styles.hsHeroBottom}>
            <p className="max-w-[500px] text-[clamp(16px,1.35cqw,19px)] leading-[1.55] tracking-[-0.01em] text-[#f5f5f0]">
              <AnimatedWords
                text="Strength, boxing and conditioning under one roof. Coached classes from 6am to 10pm, open gym around the clock and a crew that will not let you skip leg day."
                startDelay={340}
                stepMs={18}
              />
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <HsPillButton
                variant="volt"
                style={{ "--sk-elem-delay": "420ms" } as React.CSSProperties}
              >
                Book free trial
              </HsPillButton>
              <HsPillButton
                variant="outline-dark"
                style={{ "--sk-elem-delay": "500ms" } as React.CSSProperties}
              >
                See classes
              </HsPillButton>
            </div>
          </div>
        </div>
      </section>
    </HsLetsGoCursorZone>
  );
}
