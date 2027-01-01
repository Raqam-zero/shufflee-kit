"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { SHIFT_HERO_IMAGE, SHIFT_TRAINERS } from "./shiftData";
import { ArrowRightIcon } from "./ShiftIcons";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useScrollElementProgress } from "@/components/reprepublic/RepRepublicPrimitives";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftHeroData {
  headlineLine1?: string;
  headlineLine2?: string;
  headlineBadge?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  socialTitle?: string;
  socialSubtitle?: string;
  bgImage?: string;
}

export function ShiftHeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(heroRef, 60);
  const heroAvatars = SHIFT_TRAINERS.slice(0, 4);
  const sec = useSectionData<ShiftHeroData>();

  const headlineLine1 = sec.headlineLine1 ?? "Train hard.";
  const headlineLine2 = sec.headlineLine2 ?? "Recover well.";
  const headlineBadge = sec.headlineBadge ?? "Repeat.";
  const primaryCtaLabel = sec.primaryCtaLabel ?? "Try a free class";
  const primaryCtaHref = sec.primaryCtaHref ?? "#sh-pricing";
  const secondaryCtaLabel = sec.secondaryCtaLabel ?? "See the schedule";
  const secondaryCtaHref = sec.secondaryCtaHref ?? "#sh-timetable";
  const socialTitle = sec.socialTitle ?? "640 members · 6 trainers";
  const socialSubtitle = sec.socialSubtitle ?? "Rated 4.9 from 312 reviews";
  const bgImage = sec.bgImage || SHIFT_HERO_IMAGE.src;

  return (
    <section
      ref={heroRef}
      id="sh-hero"
      className={`${styles.shRoot} ${styles.shHero}`}
    >
      {/* Full-bleed background with heroZoom + scroll parallax */}
      <div
        data-sk-focus="media"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div
          className="h-full w-full will-change-transform"
          style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.1)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bgImage}
            alt={SHIFT_HERO_IMAGE.alt}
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
        <div data-sk-focus="text" className="mb-10 space-y-2">
          <h1
            className={`${styles.shDisplay} text-[clamp(42px,8.8cqw,124px)] font-bold leading-[0.87] tracking-[-0.035em] text-[#f6f6f3]`}
          >
            <span className="block">
              <AnimatedWords key={headlineLine1} text={headlineLine1} startDelay={60} stepMs={55} />
            </span>
            <span className="block">
              <AnimatedWords key={headlineLine2} text={headlineLine2} startDelay={180} stepMs={55} />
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
              <AnimatedWords key={headlineBadge} text={headlineBadge} startDelay={290} stepMs={55} />
            </span>
          </h1>
        </div>

        {/* Bottom CTA & Trainer Avatar Strip */}
        <div className={styles.shHeroBottom}>
          <div data-sk-focus="buttons" className="flex flex-wrap items-center gap-6">
            <a
              href={primaryCtaHref}
              data-sk-btn="primary"
              style={{
                backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
                color: "var(--color-btn-text, var(--color-accent-contrast, #0d0f0f))",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} group inline-flex items-center gap-2.5 px-6 py-4 text-[14px] font-semibold transition-opacity hover:opacity-90`}
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href={secondaryCtaHref}
              className="text-[14px] font-medium text-[#f6f6f3] underline decoration-[#f6f6f3]/60 underline-offset-4 transition-opacity hover:opacity-80"
            >
              {secondaryCtaLabel}
            </a>
          </div>

          <div data-sk-focus="text" className={`${styles.shPanel} flex items-center gap-4`}>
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
              <p className="font-semibold">{socialTitle}</p>
              <p className="opacity-70">{socialSubtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
