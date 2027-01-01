"use client";

import React, { useRef } from "react";
import { ASSETS } from "./repRepublicData";
import { ArrowDownIcon, StarFillIcon } from "./RepRepublicIcons";
import {
  RrCeoCard,
  RrOrangeTicker,
  RrRollingButton,
  useScrollElementProgress,
} from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./RepRepublic.module.css";

interface RrHeroData {
  wordmarkLeft?: string;
  wordmarkRight?: string;
  ratingScore?: string;
  ratingLabel?: string;
  metaLine1?: string;
  metaLine2?: string;
  ceoLabel?: string;
  ceoName?: string;
  ceoAvatar?: string;
  leadText?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  bgImage?: string;
  tickerItems?: string[];
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function RrHeroSection() {
  const sec = useSectionData<RrHeroData>();
  const heroRef = useRef<HTMLElement>(null);
  const { progress, offset } = useScrollElementProgress(heroRef, 72);
  const bgScale = 1.04 + Math.max(0, progress - 0.45) * 0.14;

  const wmLeft = str(sec.wordmarkLeft) ?? "REP";
  const wmRight = str(sec.wordmarkRight) ?? "REPUBLIC";
  const ratingScore = str(sec.ratingScore) ?? "5 / 5";
  const ratingLabel = str(sec.ratingLabel) ?? "Best Rated Gym Club";
  const metaLine1 = str(sec.metaLine1) ?? "35 Certified Coaches";
  const metaLine2 = str(sec.metaLine2) ?? "New York, NY | Miami, FL";
  const ceoLabel = str(sec.ceoLabel) ?? "Talk to CEO";
  const ceoNameRaw = str(sec.ceoName) ?? "Alicia J., CEO, ACE-CPT";
  const [ceoTitle, ...ceoRest] = ceoNameRaw.split(",");
  const ceoRoleText = ceoRest.length > 0 ? ceoRest.join(",").trim() : "";
  const ceoAvatar = str(sec.ceoAvatar);
  const leadText =
    str(sec.leadText) ??
    "Built for people who want more than a gym membership. Expert coaching and a plan that works.";
  const primaryLabel = str(sec.primaryCtaLabel) ?? "Get Started";
  const primaryHref = str(sec.primaryCtaHref) ?? "#rr-programs";
  const secondaryLabel = str(sec.secondaryCtaLabel) ?? "Explore Blog";
  const secondaryHref = str(sec.secondaryCtaHref) ?? "#rr-blogs";
  const bgImg = str(sec.bgImage) ?? ASSETS.heroBg.src;
  const tickerItems =
    Array.isArray(sec.tickerItems) && sec.tickerItems.length > 0 ? sec.tickerItems : undefined;

  return (
    <div className={styles.rrRoot}>
      <section
        ref={heroRef}
        id="rr-hero"
        className={styles.rrHero}
      >
        {/* Full-bleed Hero Background Image with subtle scroll parallax */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" data-sk-focus="media">
          <div
            className="h-full w-full will-change-transform"
            style={{
              transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(${bgScale.toFixed(3)})`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bgImg}
              alt={ASSETS.heroBg.alt}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div
            className="absolute inset-0"
            data-sk-focus="media"
            style={{
              background:
                "linear-gradient(180deg, rgba(9,9,9,0.48) 0%, rgba(9,9,9,0.18) 44%, rgba(9,9,9,0.8) 100%)",
            }}
          />
        </div>

        {/* Decorative subtle crosshairs */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[46%] left-[24%] text-[20px] font-light opacity-45"
          style={{ color: "var(--color-accent-on-dark, #fff569)" }}
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[48%] right-[27%] text-[20px] font-light opacity-45"
          style={{ color: "var(--color-accent-on-dark, #fff569)" }}
        >
          +
        </span>

        {/* Top Display Wordmark & Meta Row */}
        <div className={`${styles.rrContainerWide} relative z-10 pt-6`} data-sk-focus="text">
          <h1
            className={`${styles.rrDisplay} w-full select-none font-bold uppercase tracking-[-0.045em]`}
            style={{ color: "var(--color-accent-on-dark, #fff569)" }}
          >
            <span
              className={`${styles.rrHeroDesktopTitle} items-baseline justify-center whitespace-nowrap text-[clamp(56px,11.8cqw,164px)] leading-[0.86]`}
            >
              <span>{wmLeft}</span>
              <span
                className="mx-[0.02em] inline-flex -translate-y-[0.34em] items-center justify-center text-[0.58em] font-semibold leading-none"
                style={{ color: "var(--color-btn-bg, #ff4400)" }}
              >
                ®
              </span>
              <span>{wmRight}</span>
            </span>

            <span className={styles.rrHeroMobileTitle}>
              <span className="flex items-start justify-between text-[clamp(78px,26cqw,148px)] leading-[0.8]">
                <span>{wmLeft}</span>
                <span
                  className="text-[0.65em] font-semibold leading-none"
                  style={{ color: "var(--color-btn-bg, #ff4400)" }}
                >
                  ®
                </span>
              </span>
              <span className="mt-1 block text-[clamp(48px,16.5cqw,112px)] leading-[0.84]">
                {wmRight}
              </span>
            </span>
          </h1>

          {/* Rating + Cities Sub-row */}
          <div
            className="mt-4 flex flex-wrap items-start justify-between gap-4 text-[14px] font-medium leading-snug"
            style={{ color: "var(--color-accent-on-dark, #fff569)" }}
          >
            <div className={`${styles.rrBadge} flex flex-col gap-1`}>
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <StarFillIcon key={s} className="h-[15px] w-[15px]" />
                  ))}
                </div>
                <span className="ml-1 font-medium">{ratingScore}</span>
              </div>
              <span className="opacity-90">{ratingLabel}</span>
            </div>

            <div className={`${styles.rrBadge} flex flex-col items-end gap-1 text-right`}>
              <span>{metaLine1}</span>
              <span className="opacity-90">{metaLine2}</span>
            </div>
          </div>
        </div>

        {/* Middle-Right Floating CEO Card (Desktop) */}
        <div
          className={`${styles.rrContainerWide} ${styles.rrHeroCeoDesktop} relative z-10 justify-end py-4`}
          data-sk-focus="media"
        >
          <RrCeoCard
            label={ceoLabel}
            name={ceoTitle?.trim() || "Alicia J."}
            role={ceoRoleText}
            avatarSrc={ceoAvatar}
            variant="surface"
          />
        </div>

        {/* Bottom Lead Copy, CTAs & Scroll Cue */}
        <div className={`${styles.rrContainerWide} relative z-10 pt-6 pb-8`}>
          <div className={styles.rrHeroBottomInner}>
            <p
              data-sk-focus="text"
              className={`${styles.rrDisplay} text-[clamp(19px,2.1cqw,26px)] font-semibold leading-[1.24] tracking-[-0.02em]`}
              style={{ color: "var(--color-accent-on-dark, #fff569)" }}
            >
              <AnimatedWords
                key={leadText}
                text={leadText}
                startDelay={120}
                stepMs={28}
              />
            </p>

            <div className={styles.rrHeroCtaRow} data-sk-focus="buttons">
              <RrRollingButton variant="primary" href={primaryHref} className="h-12 px-8">
                {primaryLabel}
              </RrRollingButton>
              <RrRollingButton variant="secondary" href={secondaryHref} className="h-12 px-8">
                {secondaryLabel}
              </RrRollingButton>
            </div>

            <div
              className={`${styles.rrArrowBounce} mt-6 inline-flex items-center justify-center`}
              style={{ color: "var(--color-accent-on-dark, #fff569)" }}
              aria-hidden="true"
            >
              <ArrowDownIcon className="h-[28px] w-[29px]" />
            </div>
          </div>
        </div>
      </section>

      <RrOrangeTicker phrases={tickerItems} />
    </div>
  );
}
