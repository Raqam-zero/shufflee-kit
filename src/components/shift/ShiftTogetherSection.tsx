"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { SHIFT_TOGETHER_IMAGE } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import {
  RrCountUpStat,
  useScrollElementProgress,
} from "@/components/reprepublic/RepRepublicPrimitives";
import styles from "./Shift.module.css";

const STATS = [
  { value: "640", label: "Members" },
  { value: "11", label: "Coaches" },
  { value: "30+", label: "Classes a week" },
];

export function ShiftTogetherSection() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { offset } = useScrollElementProgress(bannerRef, 48);

  return (
    <section
      id="sh-together"
      className={styles.shRoot}
      style={{
        backgroundColor: "var(--color-surface, #171a1a)",
        color: "var(--color-text, #f6f6f3)",
        paddingBlock: "clamp(52px, 6.5cqw, 96px)",
      }}
    >
      <div className={styles.shContainer}>
        <p
          className={`${styles.shDisplay} mb-6 select-none text-center text-[clamp(52px,13cqw,164px)] font-semibold leading-[0.88] tracking-[-0.04em]`}
        >
          <AnimatedWords text="Together" startDelay={40} stepMs={60} />
        </p>

        <div
          ref={bannerRef}
          style={{ borderRadius: "min(var(--radius, 4px), 8px)" }}
          className="relative mb-12 aspect-[1360/340] w-full overflow-hidden bg-[#0d0f0f]"
        >
          <div
            className="h-full w-full will-change-transform"
            style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)` }}
          >
            <Image
              src={SHIFT_TOGETHER_IMAGE.src}
              alt={SHIFT_TOGETHER_IMAGE.alt}
              width={SHIFT_TOGETHER_IMAGE.width}
              height={SHIFT_TOGETHER_IMAGE.height}
              loading="eager"
              sizes="100vw"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        <div className={styles.shTogetherBottomGrid}>
          <div className={styles.shTogetherLeadCol}>
            <p className="max-w-[440px] text-[17px] leading-[1.55]">
              Small groups. Real coaches. A gym where people say hello when you walk in,
              and notice when you don&apos;t.
            </p>
          </div>

          <div className={styles.shTogetherStats}>
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                style={{
                  borderColor: "var(--color-border, rgba(246,246,243,0.16))",
                  "--sk-elem-delay": `${idx * 70}ms`,
                } as React.CSSProperties}
                className={`${styles.shStatCell} border-t pt-4`}
              >
                <h3
                  className={`${styles.shDisplay} text-[clamp(34px,3.9cqw,54px)] font-semibold leading-[0.95] tracking-[-0.025em]`}
                  style={{ color: "var(--color-accent, #ffd000)" }}
                >
                  <RrCountUpStat value={stat.value} />
                </h3>
                <p
                  className="mt-2 text-[13px]"
                  style={{ color: "var(--color-muted, rgba(246,246,243,0.65))" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
