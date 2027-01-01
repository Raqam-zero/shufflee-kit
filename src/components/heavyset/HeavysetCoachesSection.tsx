"use client";

import React from "react";
import { HS_COACHES, type HsCoachItem } from "./heavysetData";
import { HsPillButton } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Heavyset.module.css";

interface HeavysetCoachesData {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  ctaLabel?: string;
  ctaHref?: string;
  coaches?: Array<{
    name?: string;
    role?: string;
    specialty?: string;
    years?: number;
    image?: string;
  }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function HeavysetCoachesSection() {
  const sec = useSectionData<HeavysetCoachesData>();
  const eyebrowText = str(sec.eyebrow) ?? "[ 02 ] THE CREW";
  const customHeading = str(sec.heading);
  const subtextText =
    str(sec.subtext) ??
    "Certified, competitive and genuinely nice. Every coach programs, cues and checks in on you personally.";
  const ctaText = str(sec.ctaLabel) ?? "Meet the team";
  const ctaHref = str(sec.ctaHref) ?? "#hs-coaches";

  const activeCoaches: HsCoachItem[] =
    Array.isArray(sec.coaches) && sec.coaches.length > 0
      ? sec.coaches.map((c, idx) => {
          const base = HS_COACHES[idx % HS_COACHES.length];
          return {
            slug: `coach-custom-${idx}`,
            name: str(c.name) ?? base.name,
            role: str(c.role) ?? base.role,
            specialty: str(c.specialty) ?? base.specialty,
            years: typeof c.years === "number" ? c.years : base.years,
            image: str(c.image) ?? base.image,
            imageWidth: base.imageWidth,
            imageHeight: base.imageHeight,
          };
        })
      : HS_COACHES;

  return (
    <section id="hs-coaches" className={`${styles.hsRoot} ${styles.hsSection}`}>
      <div className={styles.hsContainer}>
        <div className={styles.hsSectionHeader}>
          <div data-sk-focus="text">
            <span
              className={`${styles.hsMonoLabel} block mb-4`}
              style={{ color: "var(--color-accent, #c6ff00)" }}
            >
              {eyebrowText}
            </span>
            <h2 className={styles.hsSectionHeading}>
              {customHeading ? (
                <span
                  className={`${styles.hsBlurLine} block`}
                  style={{ color: "var(--color-text, #f5f5f0)" }}
                >
                  <AnimatedWords key={customHeading} text={customHeading} startDelay={80} stepMs={55} />
                </span>
              ) : (
                <>
                  <span
                    className={`${styles.hsBlurLine} block`}
                    style={{ color: "var(--color-text, #f5f5f0)" }}
                  >
                    <AnimatedWords text="COACHES" startDelay={80} stepMs={55} />
                  </span>
                  <span
                    className={`${styles.hsBlurLine} block`}
                    style={{ color: "var(--color-text, #f5f5f0)" }}
                  >
                    <AnimatedWords text="WHO" startDelay={140} stepMs={55} />{" "}
                    <span style={{ color: "var(--color-accent, #c6ff00)" }}>
                      <AnimatedWords text="LIFT" startDelay={200} stepMs={55} />
                    </span>
                  </span>
                  <span
                    className={`${styles.hsBlurLine} block`}
                    style={{ color: "var(--color-accent, #c6ff00)" }}
                  >
                    <AnimatedWords text="WITH YOU" startDelay={260} stepMs={55} />
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 max-w-[380px]">
            <p
              data-sk-focus="text"
              className="text-[clamp(16px,1.3cqw,19px)] leading-[1.55] tracking-[-0.01em]"
              style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
            >
              <AnimatedWords
                key={subtextText}
                text={subtextText}
                startDelay={200}
                stepMs={18}
              />
            </p>
            <div data-sk-focus="buttons">
              <HsPillButton
                variant="outline-dark"
                href={ctaHref}
                style={{ "--sk-elem-delay": "240ms" } as React.CSSProperties}
              >
                {ctaText}
              </HsPillButton>
            </div>
          </div>
        </div>

        <div className={styles.hsCoachesGrid} data-sk-focus="items">
          {activeCoaches.map((coach, idx) => (
            <article
              key={`${coach.slug}-${idx}`}
              className={`${styles.hsCard} group flex flex-col gap-4`}
              style={
                {
                  "--sk-elem-delay": `${(idx % 3) * 80}ms`,
                } as React.CSSProperties
              }
            >
              <div
                data-sk-focus="media"
                className="relative aspect-[443/540] w-full overflow-hidden rounded-[24px]"
                style={{ backgroundColor: "var(--color-surface, #151515)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coach.image}
                  alt={`${coach.name} — ${coach.role}`}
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
                    className={`${styles.hsDisplay} text-[22px] leading-[1.1] font-extrabold uppercase tracking-[-0.03em] transition-colors group-hover:text-[var(--color-accent)]`}
                    style={{ color: "var(--color-text, #f5f5f0)" }}
                  >
                    <AnimatedWords
                      key={coach.name}
                      text={coach.name}
                      startDelay={(idx % 3) * 80 + 80}
                      stepMs={45}
                    />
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
