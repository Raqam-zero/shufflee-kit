"use client";

import React from "react";
import Image from "next/image";
import { SHIFT_CLASSES } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Shift.module.css";

export function ShiftClassesSection() {
  return (
    <section
      id="sh-classes"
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
              (02) Group classes
            </p>
            <h2
              className={`${styles.shDisplay} text-[clamp(38px,5.6cqw,82px)] font-semibold leading-[0.92] tracking-[-0.03em]`}
            >
              <AnimatedWords text="Find your class" startDelay={40} stepMs={48} />
            </h2>
          </div>

          <div className="max-w-[380px] space-y-5">
            <p
              className="text-[15px] leading-[1.55]"
              style={{ color: "var(--color-muted, rgba(246,246,243,0.68))" }}
            >
              Thirty sessions a week across six formats. Small groups, a coach on the
              floor, and your first class is on us.
            </p>
            <a
              href="#sh-timetable"
              data-sk-btn="secondary"
              style={{
                borderColor: "var(--color-border, rgba(246,246,243,0.22))",
                color: "var(--color-text, #f6f6f3)",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} inline-flex items-center justify-center border px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-80`}
            >
              All classes
            </a>
          </div>
        </div>

        <div className={styles.shClassesGrid}>
          {SHIFT_CLASSES.map((cls, idx) => (
            <article
              key={cls.slug}
              style={{ "--sk-elem-delay": `${idx * 70}ms` } as React.CSSProperties}
              className={`${styles.shCard} group block`}
            >
              <div
                style={{ borderRadius: "min(var(--radius, 4px), 8px)" }}
                className="relative mb-4 aspect-[325/400] w-full overflow-hidden bg-[#0d0f0f]"
              >
                <Image
                  src={cls.cardImage}
                  alt={cls.name}
                  width={cls.cardWidth}
                  height={cls.cardHeight}
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span
                  style={{
                    backgroundColor: "var(--color-bg, #fafaf8)",
                    color: "var(--color-text, #0d0f0f)",
                  }}
                  className="absolute top-3.5 left-3.5 rounded-[2px] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
                >
                  {cls.level}
                </span>
              </div>

              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <h3
                  className={`${styles.shDisplay} text-[28px] font-semibold leading-none tracking-[-0.015em] transition-opacity group-hover:opacity-75`}
                >
                  {cls.name}
                </h3>
                <span
                  className={`${styles.shEyebrow} shrink-0`}
                  style={{ color: "var(--color-muted, rgba(246,246,243,0.62))" }}
                >
                  {cls.duration}
                </span>
              </div>
              <p
                className="text-[14px] leading-[1.45]"
                style={{ color: "var(--color-muted, rgba(246,246,243,0.68))" }}
              >
                {cls.shortDesc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
