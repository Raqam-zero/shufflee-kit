"use client";

import React, { useRef } from "react";
import { SHIFT_QUOTE_IMAGE } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useScrollElementProgress } from "@/components/reprepublic/RepRepublicPrimitives";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftQuoteData {
  eyebrow?: string;
  quote?: string;
  author?: string;
  bgImage?: string;
}

export function ShiftQuoteSection() {
  const quoteRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(quoteRef, 60);
  const sec = useSectionData<ShiftQuoteData>();

  const eyebrow = sec.eyebrow ?? "(05) From the floor";
  const quote =
    sec.quote ??
    "I came for one class a week. Two years later it's four, and I know everyone by name.";
  const rawAuthor = sec.author ?? "Femke, 34 · Member since 2023";
  const [authorName, authorSub] = rawAuthor.includes("·")
    ? rawAuthor.split("·").map((part) => part.trim())
    : [rawAuthor.trim(), ""];
  const bgImage = sec.bgImage || SHIFT_QUOTE_IMAGE.src;

  return (
    <section
      ref={quoteRef}
      id="sh-quote"
      className={`${styles.shRoot} relative h-[560px] overflow-hidden bg-[#0d0f0f] text-[#f6f6f3]`}
    >
      <div
        data-sk-focus="media"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.14)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgImage}
          alt={SHIFT_QUOTE_IMAGE.alt}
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
        <div data-sk-focus="text" className="max-w-[820px]">
          <p
            className={`${styles.shEyebrow} mb-4`}
            style={{ color: "var(--color-accent, #ffd000)" }}
          >
            {eyebrow}
          </p>
          <blockquote className="mb-6 text-[clamp(26px,3.2cqw,44px)] font-medium leading-[1.15] tracking-[-0.025em] text-[#f6f6f3]">
            <AnimatedWords
              key={quote}
              text={quote}
              startDelay={40}
              stepMs={22}
            />
          </blockquote>
          <div className={`${styles.shPanel} flex items-baseline gap-3`}>
            <h4 className="text-[19px] font-semibold tracking-[-0.015em] text-[#f6f6f3]">
              {authorName}
            </h4>
            {authorSub && <span className="text-[13px] opacity-70">{authorSub}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
