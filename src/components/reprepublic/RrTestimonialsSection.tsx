"use client";

import React, { useRef } from "react";
import { ASSETS, TESTIMONIALS } from "./repRepublicData";
import { HeartTabIcon, QuoteFillIcon, VerifiedBadgeIcon } from "./RepRepublicIcons";
import { RrVisualBreakImage, useScrollElementProgress } from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./RepRepublic.module.css";

interface RrTestimonialsData {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  breakImage?: string;
  testimonials?: Array<{
    quote?: string;
    author?: string;
    city?: string;
    tag?: string;
    imageSrc?: string;
  }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image.src}
          alt={item.image.alt}
          data-sk-focus="media"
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
  const sec = useSectionData<RrTestimonialsData>();
  const sectionRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(sectionRef, 68);

  const eyebrowText = str(sec.eyebrow) ?? "Testimonials";
  const headingText = str(sec.heading) ?? "Members' Words";
  const subtextText =
    str(sec.subtext) ??
    "Real stories from people who showed up, put in the work, and changed their lives.";
  const breakImgSrc = str(sec.breakImage);
  const breakImage = breakImgSrc ? { ...ASSETS.breakHuddle, src: breakImgSrc } : ASSETS.breakHuddle;

  const list =
    Array.isArray(sec.testimonials) && sec.testimonials.length > 0
      ? sec.testimonials.map((tItem, idx) => {
          const base = TESTIMONIALS[idx % TESTIMONIALS.length];
          return {
            id: base.id || `testi-custom-${idx}`,
            align: base.align,
            quote: str(tItem.quote) ?? base.quote,
            author: str(tItem.author) ?? base.author,
            city: str(tItem.city) ?? base.city,
            tag: str(tItem.tag) ?? base.tag,
            image: {
              ...base.image,
              src: str(tItem.imageSrc) ?? base.image.src,
            },
          };
        })
      : TESTIMONIALS;

  const item0 = list[0];
  const item1 = list[1] ?? list[0];
  const item2 = list[2] ?? list[0];
  const item3 = list[3] ?? list[0];
  const item4 = list[4] ?? list[1] ?? list[0];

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
          <div className={styles.rrTestiStickyHead} data-sk-focus="text">
            <div
              className={`${styles.rrBadge} inline-flex items-center gap-2 text-[15px] font-medium`}
              style={{ color: "var(--color-accent, #ff4400)" }}
            >
              <HeartTabIcon className="h-5 w-5" />
              <span>{eyebrowText}</span>
            </div>

            <h2
              className={`${styles.rrDisplay} mt-3 text-[clamp(42px,6.4cqw,86px)] font-semibold leading-[0.95] tracking-[-0.04em]`}
            >
              <AnimatedWords key={headingText} text={headingText} startDelay={40} stepMs={48} />
            </h2>

            <p
              className="mt-4 max-w-[520px] text-[16px] font-medium leading-[1.5]"
              style={{ color: "var(--color-muted, #9a9a94)" }}
            >
              <AnimatedWords
                key={subtextText}
                text={subtextText}
                startDelay={140}
                stepMs={16}
              />
            </p>
          </div>

          <div className={styles.rrTestiRows} data-sk-focus="items">
            <div className={styles.rrTestiTwoCol}>
              <TestimonialCard item={item0} delayMs={0} scrollY={-offset * 0.45} />
              <TestimonialCard
                item={item1}
                className={styles.rrTestiStaggerRight}
                delayMs={90}
                scrollY={offset * 0.65}
              />
            </div>

            <div className="flex justify-center">
              <TestimonialCard item={item2} delayMs={140} scrollY={-offset * 0.25} />
            </div>

            <div className={styles.rrTestiTwoCol}>
              <TestimonialCard
                item={item3}
                className={styles.rrTestiStaggerLeft}
                delayMs={180}
                scrollY={offset * 0.55}
              />
              <TestimonialCard
                item={item4}
                className="ml-auto"
                delayMs={240}
                scrollY={-offset * 0.55}
              />
            </div>
          </div>
        </div>
      </section>

      <div data-sk-focus="media">
        <RrVisualBreakImage image={breakImage} />
      </div>
    </div>
  );
}
