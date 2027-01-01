"use client";

import React from "react";
import { SHIFT_ZONES } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftZoneItem {
  name: string;
  area: string;
  desc: string;
  image: string;
}

interface ShiftZonesData {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  zones?: ShiftZoneItem[];
}

export function ShiftZonesSection() {
  const sec = useSectionData<ShiftZonesData>();
  const eyebrow = sec.eyebrow ?? "(02) Facilities";
  const heading = sec.heading ?? "Five zones, one floor";
  const subtext =
    sec.subtext ??
    "Everything is on one level, so you can move from the racks to the ring without looking for a staircase.";
  const zones = sec.zones?.length
    ? sec.zones
    : SHIFT_ZONES.map((z) => ({
        name: z.name,
        area: z.area,
        desc: z.desc,
        image: z.image,
      }));

  return (
    <section
      id="sh-zones"
      className={styles.shRoot}
      style={{
        backgroundColor: "var(--color-surface, #171a1a)",
        color: "var(--color-text, #f6f6f3)",
        paddingBlock: "clamp(56px, 7cqw, 108px)",
      }}
    >
      <div className={styles.shContainer}>
        <div className={styles.shSplitHeader}>
          <div data-sk-focus="text">
            <p
              className={`${styles.shEyebrow} mb-3`}
              style={{ color: "var(--color-accent, #ffd000)" }}
            >
              {eyebrow}
            </p>
            <h2
              className={`${styles.shDisplay} text-[clamp(36px,5.2cqw,74px)] font-semibold leading-[0.94] tracking-[-0.03em]`}
            >
              <AnimatedWords key={heading} text={heading} startDelay={40} stepMs={48} />
            </h2>
          </div>

          <p
            data-sk-focus="text"
            className="max-w-[380px] text-[15px] leading-[1.55]"
            style={{ color: "var(--color-muted, rgba(246,246,243,0.68))" }}
          >
            {subtext}
          </p>
        </div>

        <div data-sk-focus="items" className={styles.shZonesGrid}>
          {zones.map((zone, idx) => (
            <article
              key={`${zone.name}-${idx}`}
              style={{ "--sk-elem-delay": `${(idx % 3) * 65}ms` } as React.CSSProperties}
              className={`${styles.shCard} group flex flex-col`}
            >
              <div
                data-sk-focus="media"
                style={{ borderRadius: "min(var(--radius, 4px), 8px)" }}
                className="relative mb-4 aspect-[440/300] w-full overflow-hidden bg-[#0d0f0f]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={zone.image || SHIFT_ZONES[idx % SHIFT_ZONES.length].image}
                  alt={zone.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <h3 className={`${styles.shDisplay} text-[26px] font-semibold leading-none tracking-[-0.015em]`}>
                  {zone.name}
                </h3>
                <span
                  className={styles.shEyebrow}
                  style={{ color: "var(--color-accent, #ffd000)" }}
                >
                  {zone.area}
                </span>
              </div>

              <p
                className="text-[14px] leading-[1.55]"
                style={{ color: "var(--color-muted, rgba(246,246,243,0.68))" }}
              >
                {zone.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
