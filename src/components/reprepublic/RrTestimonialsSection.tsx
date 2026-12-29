"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ASSETS, TESTIMONIALS } from "./repRepublicData";
import { HeartTabIcon, QuoteFillIcon, VerifiedBadgeIcon } from "./RepRepublicIcons";
import { RrVisualBreakImage, useScrollElementProgress } from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./RepRepublic.module.css";

function TestimonialCard({
  item,
  className = "",
  delayMs = 0,
  scrollY = 0,
}: {
  item: (typeof TESTIMONIALS)[number];
  className?: string;
  delayMs?: number;
  scrollY?: number;
}) {
  return (
    <div
      style={{
        transform: Math.abs(scrollY) > 0.1 ? `translate3d(0, ${scrollY.toFixed(1)}px, 0)` : undefined,
        willChange: "transform",
      }}
      className={`w-full max-w-[370px] ${className}`}
    >
      <article
        style={{
          borderRadius: "min(var(--radius, 10px), 12px)",
          border: "1px solid var(--color-border, rgba(255,255,255,0.16))",
          "--sk-elem-delay": `${delayMs}ms`,
        } as React.CSSProperties}
        className={`${styles.rrCard} group relative flex h-[396px] w-full flex-col justify-between overflow-hidden bg-[#090909] p-6 text-white shadow-[0_18px_40px_rgba(0,0,0,0.22)]`}
      >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        loading="eager"
        sizes="370px"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090909]/80 via-[#090909]/45 to-[#090909]/88" />

      <div className="relative z-10">
        <span style={{ color: "var(--color-accent, #fff569)" }}>
          <QuoteFillIcon className="h-6 w-6" />
        </span>
        <p className="mt-5 text-[18px] font-medium leading-[1.38] tracking-[-0.01em] text-white">
          {item.quote}
        </p>

        <div className="mt-6 text-[15px] font-medium leading-snug text-white">
          <div>{item.author}</div>
          <div className="text-white/75">{item.city}</div>
        </div>
      </div>

      <div
        className="relative z-10 flex items-center gap-2 border-t border-white/25 pt-4 text-[14px] font-normal"
        style={{ color: "var(--color-accent, #fff569)" }}
      >
        <VerifiedBadgeIcon className="h-[18px] w-[18px] shrink-0" />
        <span>{item.tag}</span>
      </div>
    </article>
    </div>
  );
}

export function RrTestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(sectionRef, 68);

  return (
    <div className={styles.rrRoot}>
      <section
        ref={sectionRef}
        id="rr-testimonials"
        style={{
          backgroundColor: "var(--color-bg, #090909)",
          color: "var(--color-text, #f5f5f0)",
          paddingBlock: "clamp(48px, 6cqw, 88px)",
        }}
      >
        <div className={styles.rrContainer}>
          <div className={styles.rrTestiStickyHead}>
            <div
              className={`${styles.rrBadge} inline-flex items-center gap-2 text-[15px] font-medium`}
              style={{ color: "var(--color-accent, #ff4400)" }}
            >
              <HeartTabIcon className="h-5 w-5" />
              <span>Testimonials</span>
            </div>

            <h2
              className={`${styles.rrDisplay} mt-3 text-[clamp(42px,6.4cqw,86px)] font-semibold leading-[0.95] tracking-[-0.04em]`}
            >
              <AnimatedWords text="Members' Words" startDelay={40} stepMs={48} />
            </h2>

            <p
              className="mt-4 max-w-[520px] text-[16px] font-medium leading-[1.5]"
              style={{ color: "var(--color-muted, #9a9a94)" }}
            >
              <AnimatedWords
                text="Real stories from people who showed up, put in the work, and changed their lives."
                startDelay={140}
                stepMs={16}
              />
            </p>
          </div>

          <div className={styles.rrTestiRows}>
            <div className={styles.rrTestiTwoCol}>
              <TestimonialCard item={TESTIMONIALS[0]} delayMs={0} scrollY={-offset * 0.45} />
              <TestimonialCard
                item={TESTIMONIALS[1]}
                className={styles.rrTestiStaggerRight}
                delayMs={90}
                scrollY={offset * 0.65}
              />
            </div>

            <div className="flex justify-center">
              <TestimonialCard item={TESTIMONIALS[2]} delayMs={140} scrollY={-offset * 0.25} />
            </div>

            <div className={styles.rrTestiTwoCol}>
              <TestimonialCard
                item={TESTIMONIALS[3]}
                className={styles.rrTestiStaggerLeft}
                delayMs={180}
                scrollY={offset * 0.55}
              />
              <TestimonialCard
                item={TESTIMONIALS[4]}
                className="ml-auto"
                delayMs={240}
                scrollY={-offset * 0.55}
              />
            </div>
          </div>
        </div>
      </section>

      <RrVisualBreakImage image={ASSETS.breakHuddle} />
    </div>
  );
}
