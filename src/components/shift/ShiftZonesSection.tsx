"use client";

import React from "react";
import Image from "next/image";
import { SHIFT_ZONES } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Shift.module.css";

export function ShiftZonesSection() {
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
          <div>
            <p
              className={`${styles.shEyebrow} mb-3`}
              style={{ color: "var(--color-accent, #ffd000)" }}
            >
              (02) Facilities
            </p>
            <h2
              className={`${styles.shDisplay} text-[clamp(36px,5.2cqw,74px)] font-semibold leading-[0.94] tracking-[-0.03em]`}
            >
              <AnimatedWords text="Five zones, one floor" startDelay={40} stepMs={48} />
            </h2>
          </div>

          <p
            className="max-w-[380px] text-[15px] leading-[1.55]"
            style={{ color: "var(--color-muted, rgba(246,246,243,0.68))" }}
          >
            Everything is on one level, so you can move from the racks to the ring
            without looking for a staircase.
          </p>
        </div>

        <div className={styles.shZonesGrid}>
          {SHIFT_ZONES.map((zone, idx) => (
            <article
              key={zone.name}
              style={{ "--sk-elem-delay": `${(idx % 3) * 65}ms` } as React.CSSProperties}
              className={`${styles.shCard} group flex flex-col`}
            >
              <div
                style={{ borderRadius: "min(var(--radius, 4px), 8px)" }}
                className="relative mb-4 aspect-[440/300] w-full overflow-hidden bg-[#0d0f0f]"
              >
                <Image
                  src={zone.image}
                  alt={zone.name}
                  width={zone.width}
                  height={zone.height}
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 33vw"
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
