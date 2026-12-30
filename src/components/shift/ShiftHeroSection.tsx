"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { SHIFT_HERO_IMAGE, SHIFT_TRAINERS } from "./shiftData";
import { ArrowRightIcon } from "./ShiftIcons";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useScrollElementProgress } from "@/components/reprepublic/RepRepublicPrimitives";
import styles from "./Shift.module.css";

export function ShiftHeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(heroRef, 60);
  const heroAvatars = SHIFT_TRAINERS.slice(0, 4);

  return (
    <section
      ref={heroRef}
      id="sh-hero"
      className={`${styles.shRoot} ${styles.shHero}`}
    >
      {/* Full-bleed background with heroZoom + scroll parallax */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <div
          className="h-full w-full will-change-transform"
          style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.1)` }}
        >
          <Image
            src={SHIFT_HERO_IMAGE.src}
            alt={SHIFT_HERO_IMAGE.alt}
            width={SHIFT_HERO_IMAGE.width}
            height={SHIFT_HERO_IMAGE.height}
            priority
            sizes="100vw"
            className={`${styles.shHeroZoomImg} h-full w-full object-cover object-center`}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,15,15,0.48) 0%, rgba(13,15,15,0.34) 50%, rgba(13,15,15,0.92) 100%)",
          }}
        />
      </div>

      <div className={`${styles.shContainer} relative z-10 pt-10 pb-10 lg:pt-16 lg:pb-12`}>
        {/* Stacked 3-Line Display Headline */}
        <div className="mb-10 space-y-2">
          <h1
            className={`${styles.shDisplay} text-[clamp(42px,8.8cqw,124px)] font-bold leading-[0.87] tracking-[-0.035em] text-[#f6f6f3]`}
          >
            <span className="block">
              <AnimatedWords text="Train hard." startDelay={60} stepMs={55} />
            </span>
            <span className="block">
              <AnimatedWords text="Recover well." startDelay={180} stepMs={55} />
            </span>
            <span
              className={`${styles.shBadge} inline-block px-4 pt-1 pb-0.5 mt-1`}
              style={{
                backgroundColor: "var(--color-accent, #ffd000)",
                color: "var(--color-accent-contrast, #0d0f0f)",
                borderRadius: "min(var(--radius, 3px), 6px)",
                "--sk-elem-delay": "240ms",
              } as React.CSSProperties}
            >
              <AnimatedWords text="Repeat." startDelay={290} stepMs={55} />
            </span>
          </h1>
        </div>

        {/* Bottom CTA & Trainer Avatar Strip */}
        <div className={styles.shHeroBottom}>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#sh-pricing"
              data-sk-btn="primary"
              style={{
                backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
                color: "var(--color-btn-text, var(--color-accent-contrast, #0d0f0f))",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} group inline-flex items-center gap-2.5 px-6 py-4 text-[14px] font-semibold transition-opacity hover:opacity-90`}
            >
              <span>Try a free class</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#sh-timetable"
              className="text-[14px] font-medium text-[#f6f6f3] underline decoration-[#f6f6f3]/60 underline-offset-4 transition-opacity hover:opacity-80"
            >
              See the schedule
            </a>
          </div>

          <div className={`${styles.shPanel} flex items-center gap-4`}>
            <div className="flex items-center gap-0.5 rounded-[3px] border border-white/20 bg-black/60 p-0.5">
              {heroAvatars.map((trainer) => (
                <div
                  key={trainer.id}
                  className="h-10 w-10 shrink-0 overflow-hidden bg-[#171a1a]"
                >
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    width={trainer.width}
                    height={trainer.height}
                    loading="eager"
                    sizes="44px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
            <div className="text-[13px] leading-snug text-[#f6f6f3]">
              <p className="font-semibold">640 members · 6 trainers</p>
              <p className="opacity-70">Rated 4.9 from 312 reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
