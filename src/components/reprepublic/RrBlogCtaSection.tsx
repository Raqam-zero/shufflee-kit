"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ASSETS, HOME_BLOGS } from "./repRepublicData";
import { BlogTabIcon } from "./RepRepublicIcons";
import {
  RrOrangeTicker,
  RrRollingButton,
  useScrollElementProgress,
} from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./RepRepublic.module.css";

const TIER_CLASSES = [
  styles.rrBlogTier0,
  styles.rrBlogTier1,
  styles.rrBlogTier2,
  styles.rrBlogTier3,
];

export function RrBlogCtaSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const videoCtaRef = useRef<HTMLElement>(null);
  const { offset: gridOffset } = useScrollElementProgress(gridRef, 46);
  const { offset: videoOffset } = useScrollElementProgress(videoCtaRef, 56);

  return (
    <div className={styles.rrRoot}>
      <RrOrangeTicker inverted />

      {/* Editorial 4-Column Journal Grid */}
      <section
        id="rr-blogs"
        style={{
          backgroundColor: "var(--color-bg, #090909)",
          color: "var(--color-text, #f5f5f0)",
          paddingBlock: "clamp(48px, 6cqw, 88px)",
        }}
      >
        <div className={styles.rrContainer}>
          <div className="flex flex-col items-center text-center">
            <div
              className={`${styles.rrBadge} inline-flex items-center gap-2 text-[15px] font-medium`}
              style={{ color: "var(--color-accent, #ff4400)" }}
            >
              <BlogTabIcon className="h-5 w-5" />
              <span>Our Blogs</span>
            </div>

            <h2
              className={`${styles.rrDisplay} mt-3 text-[clamp(42px,6.4cqw,86px)] font-semibold leading-[0.95] tracking-[-0.04em]`}
            >
              <AnimatedWords text="Read. Train. Repeat." startDelay={40} stepMs={48} />
            </h2>
          </div>

          <div ref={gridRef} className={styles.rrBlogGrid}>
            {HOME_BLOGS.map((post, idx) => {
              const drift = (idx % 2 === 0 ? -0.45 : 0.45) * gridOffset;
              return (
                <article
                  key={post.slug}
                  style={{
                    transform: `translate3d(0, ${drift.toFixed(1)}px, 0)`,
                    transition: "transform 80ms linear",
                    "--sk-elem-delay": `${idx * 70}ms`,
                  } as React.CSSProperties}
                  className={`${styles.rrCard} group block`}
                >
                  <div
                    style={{
                      borderRadius: "min(var(--radius, 8px), 10px)",
                      border: "1px solid var(--color-border, rgba(255,255,255,0.12))",
                    }}
                    className={`${styles.rrBlogCardMedia} ${TIER_CLASSES[idx] ?? ""} relative w-full overflow-hidden bg-[#090909]`}
                  >
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      width={post.image.width}
                      height={post.image.height}
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 285px"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-3.5 flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span
                        className="pt-0.5 text-[13px] font-normal tabular-nums"
                        style={{ color: "var(--color-muted, #9a9a94)" }}
                      >
                        {post.number}
                      </span>
                      <div>
                        <h3 className="text-[18px] font-medium leading-[1.25] tracking-[-0.01em] transition-opacity group-hover:opacity-80">
                          {post.title}
                        </h3>
                        <div
                          className="mt-1 text-[14px] font-medium"
                          style={{ color: "var(--color-muted, #9a9a94)" }}
                        >
                          {post.category}
                        </div>
                      </div>
                    </div>
                    <span
                      className="shrink-0 pt-0.5 text-[13px] font-normal"
                      style={{ color: "var(--color-muted, #9a9a94)" }}
                    >
                      {post.year}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pre-Footer Video CTA Break */}
      <section
        ref={videoCtaRef}
        aria-label="Free 3-day trial video showcase"
        className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-[#090909] py-16 text-center"
      >
        <div
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${videoOffset.toFixed(1)}px, 0) scale(1.14)` }}
        >
          <video
            src={ASSETS.videos.preFooter}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover object-center opacity-55"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9,9,9,0.55) 0%, rgba(9,9,9,0.35) 50%, rgba(9,9,9,0.75) 100%)",
          }}
        />
        <div className={`${styles.rrContainer} relative z-10 flex flex-col items-center`}>
          <span
            className={`${styles.rrBadge} mb-3 text-[13px] font-semibold uppercase tracking-[0.14em]`}
            style={{ color: "var(--color-accent, #fff569)" }}
          >
            Free 3-Day Trial · Zero Commitment
          </span>
          <h3
            className={`${styles.rrDisplay} max-w-[680px] text-[clamp(34px,4.8cqw,64px)] font-bold leading-[0.98] tracking-[-0.04em] text-white`}
          >
            <AnimatedWords text="Start Training With Rep Republic" startDelay={60} stepMs={45} />
          </h3>
          <div className="mt-7">
            <RrRollingButton variant="primary" className="h-12 px-8 text-[15px]">
              Claim Free Trial
            </RrRollingButton>
          </div>
        </div>
      </section>
    </div>
  );
}
