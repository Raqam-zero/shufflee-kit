"use client";

import React, { useRef } from "react";
import { SHIFT_HOURS_IMAGE } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useScrollElementProgress } from "@/components/reprepublic/RepRepublicPrimitives";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftHoursBannerData {
  badge?: string;
  eyebrow?: string;
  headline?: string;
  hours?: string;
  subtext?: string;
  bgImage?: string;
}

export function ShiftHoursBannerSection() {
  const bannerRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(bannerRef, 64);
  const sec = useSectionData<ShiftHoursBannerData>();

  const badge = sec.badge ?? "Open 7 days a week";
  const eyebrow = sec.eyebrow ?? "Inside the gym";
  const headline = sec.headline ?? "Open early. Open late.";
  const hours = sec.hours ?? "06:00 – 23:00";
  const subtext = sec.subtext ?? "Every day, holidays included";
  const bgImage = sec.bgImage || SHIFT_HOURS_IMAGE.src;

  return (
    <section
      ref={bannerRef}
      id="sh-hours"
      className={`${styles.shRoot} relative h-[520px] overflow-hidden bg-[#0d0f0f] text-[#f6f6f3]`}
    >
      <div
        data-sk-focus="media"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.14)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgImage}
          alt={SHIFT_HOURS_IMAGE.alt}
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,15,15,0.42) 0%, rgba(13,15,15,0.28) 45%, rgba(13,15,15,0.88) 100%)",
        }}
      />

      <div className={`relative z-10 flex h-full flex-col justify-between py-10 ${styles.shContainer}`}>
        <div data-sk-focus="text" className="flex items-center justify-between gap-4">
          <span
            className={`${styles.shEyebrow} ${styles.shBadge} inline-block rounded-[2px] px-3 py-1.5`}
            style={{
              backgroundColor: "var(--color-accent, #ffd000)",
              color: "var(--color-accent-contrast, #0d0f0f)",
            }}
          >
            {badge}
          </span>
          <span className={`${styles.shEyebrow} text-[#f6f6f3]/85`}>{eyebrow}</span>
        </div>

        <div data-sk-focus="text" className="flex flex-wrap items-end justify-between gap-6">
          <h2
            className={`${styles.shDisplay} max-w-[760px] text-[clamp(38px,5.6cqw,82px)] font-semibold leading-[0.92] tracking-[-0.03em] text-[#f6f6f3]`}
          >
            <AnimatedWords key={headline} text={headline} startDelay={40} stepMs={50} />
          </h2>

          <div className="shrink-0 text-right text-[#f6f6f3]">
            <h3 className={`${styles.shDisplay} text-[30px] font-semibold leading-none tracking-[-0.015em]`}>
              {hours}
            </h3>
            <p className="mt-2 text-[13px] opacity-75">{subtext}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
