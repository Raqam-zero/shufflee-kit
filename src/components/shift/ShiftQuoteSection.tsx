"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { SHIFT_QUOTE_IMAGE } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useScrollElementProgress } from "@/components/reprepublic/RepRepublicPrimitives";
import styles from "./Shift.module.css";

export function ShiftQuoteSection() {
  const quoteRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(quoteRef, 60);

  return (
    <section
      ref={quoteRef}
      id="sh-quote"
      className={`${styles.shRoot} relative h-[560px] overflow-hidden bg-[#0d0f0f] text-[#f6f6f3]`}
    >
      <div
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.14)` }}
      >
        <Image
          src={SHIFT_QUOTE_IMAGE.src}
          alt={SHIFT_QUOTE_IMAGE.alt}
          width={SHIFT_QUOTE_IMAGE.width}
          height={SHIFT_QUOTE_IMAGE.height}
          loading="eager"
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,15,15,0.22) 0%, rgba(13,15,15,0.45) 45%, rgba(13,15,15,0.92) 100%)",
        }}
      />

      <div className={`relative z-10 flex h-full flex-col justify-end py-12 ${styles.shContainer}`}>
        <div className="max-w-[820px]">
          <p
            className={`${styles.shEyebrow} mb-4`}
            style={{ color: "var(--color-accent, #ffd000)" }}
          >
            (05) From the floor
          </p>
          <blockquote className="mb-6 text-[clamp(26px,3.2cqw,44px)] font-medium leading-[1.15] tracking-[-0.025em] text-[#f6f6f3]">
            <AnimatedWords
              text="I came for one class a week. Two years later it's four, and I know everyone by name."
              startDelay={40}
              stepMs={22}
            />
          </blockquote>
          <div className={`${styles.shPanel} flex items-baseline gap-3`}>
            <h4 className="text-[19px] font-semibold tracking-[-0.015em] text-[#f6f6f3]">
              Femke, 34
            </h4>
            <span className="text-[13px] opacity-70">Member since 2023</span>
          </div>
        </div>
      </div>
    </section>
  );
}
