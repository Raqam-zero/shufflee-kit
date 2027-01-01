"use client";

import React, { useRef } from "react";
import { ASSETS, HOME_BLOGS } from "./repRepublicData";
import { BlogTabIcon } from "./RepRepublicIcons";
import {
  RrOrangeTicker,
  RrRollingButton,
  useScrollElementProgress,
} from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import {
  buildYouTubeEmbedSrc,
  isDirectVideoSource,
  parseYouTubeVideoId,
} from "@/lib/tokens";
import styles from "./RepRepublic.module.css";

interface RrBlogCtaData {
  blogsEyebrow?: string;
  blogsHeading?: string;
  ctaBadge?: string;
  ctaHeadline?: string;
  ctaButtonLabel?: string;
  ctaButtonHref?: string;
  videoUrl?: string;
  blogs?: Array<{
    number?: string;
    title?: string;
    category?: string;
    year?: string;
    excerpt?: string;
    imageSrc?: string;
  }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

const TIER_CLASSES = [
  styles.rrBlogTier0,
  styles.rrBlogTier1,
  styles.rrBlogTier2,
  styles.rrBlogTier3,
];

export function RrBlogCtaSection() {
  const sec = useSectionData<RrBlogCtaData>();
  const gridRef = useRef<HTMLDivElement>(null);
  const videoCtaRef = useRef<HTMLElement>(null);
  const { offset: gridOffset } = useScrollElementProgress(gridRef, 46);
  const { offset: videoOffset } = useScrollElementProgress(videoCtaRef, 56);

  const blogsEyebrow = str(sec.blogsEyebrow) ?? "Our Blogs";
  const blogsHeading = str(sec.blogsHeading) ?? "Read. Train. Repeat.";
  const ctaBadge = str(sec.ctaBadge) ?? "Free 3-Day Trial · Zero Commitment";
  const ctaHeadline = str(sec.ctaHeadline) ?? "Start Training With Rep Republic";
  const ctaButtonLabel = str(sec.ctaButtonLabel) ?? "Claim Free Trial";
  const ctaButtonHref = str(sec.ctaButtonHref) ?? "#rr-footer";
  const videoSrc = str(sec.videoUrl) ?? ASSETS.videos.preFooter;
  const isDirect = isDirectVideoSource(videoSrc);
  const ytId = !isDirect ? parseYouTubeVideoId(videoSrc) : null;

  const activeBlogs =
    Array.isArray(sec.blogs) && sec.blogs.length > 0
      ? sec.blogs.map((b, idx) => {
          const base = HOME_BLOGS[idx % HOME_BLOGS.length];
          const title = str(b.title) ?? base.title;
          return {
            slug: `blog-custom-${idx}`,
            number: str(b.number) ?? `00${idx + 5}`,
            title,
            category: str(b.category) ?? base.category,
            year: str(b.year) ?? base.year,
            excerpt: str(b.excerpt) ?? base.excerpt,
            image: {
              ...base.image,
              src: str(b.imageSrc) ?? base.image.src,
              alt: title,
            },
          };
        })
      : HOME_BLOGS;

  return (
    <div className={styles.rrRoot}>
      <RrOrangeTicker inverted />

      {/* Editorial Journal Grid */}
      <section
        id="rr-blogs"
        style={{
          backgroundColor: "var(--color-bg, #090909)",
          color: "var(--color-text, #f5f5f0)",
          paddingBlock: "clamp(48px, 6cqw, 88px)",
        }}
      >
        <div className={styles.rrContainer}>
          <div className="flex flex-col items-center text-center" data-sk-focus="text">
            <div
              className={`${styles.rrBadge} inline-flex items-center gap-2 text-[15px] font-medium`}
              style={{ color: "var(--color-accent, #ff4400)" }}
            >
              <BlogTabIcon className="h-5 w-5" />
              <span>{blogsEyebrow}</span>
            </div>

            <h2
              className={`${styles.rrDisplay} mt-3 text-[clamp(42px,6.4cqw,86px)] font-semibold leading-[0.95] tracking-[-0.04em]`}
            >
              <AnimatedWords key={blogsHeading} text={blogsHeading} startDelay={40} stepMs={48} />
            </h2>
          </div>

          <div ref={gridRef} className={styles.rrBlogGrid} data-sk-focus="items">
            {activeBlogs.map((post, idx) => {
              const drift = (idx % 2 === 0 ? -0.45 : 0.45) * gridOffset;
              return (
                <article
                  key={`${post.slug}-${idx}`}
                  style={{
                    transform: `translate3d(0, ${drift.toFixed(1)}px, 0)`,
                    transition: "transform 80ms linear",
                    "--sk-elem-delay": `${idx * 70}ms`,
                  } as React.CSSProperties}
                  className={`${styles.rrCard} group block`}
                >
                  <div
                    data-sk-focus="media"
                    style={{
                      borderRadius: "min(var(--radius, 8px), 10px)",
                      border: "1px solid var(--color-border, rgba(255,255,255,0.12))",
                    }}
                    className={`${styles.rrBlogCardMedia} ${TIER_CLASSES[idx % TIER_CLASSES.length]} relative w-full overflow-hidden bg-[#090909]`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image.src}
                      alt={post.image.alt}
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
        data-sk-focus="media"
        className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-[#090909] py-16 text-center"
      >
        <div
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${videoOffset.toFixed(1)}px, 0) scale(1.14)` }}
        >
          {ytId ? (
            <iframe
              key={ytId}
              src={buildYouTubeEmbedSrc(ytId, 0)}
              title="CTA Showcase Video"
              allow="autoplay; encrypted-media; picture-in-picture"
              className="pointer-events-none h-full w-full scale-[1.3] border-0 opacity-55"
            />
          ) : (
            <video
              key={videoSrc}
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover object-center opacity-55"
            />
          )}
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          data-sk-focus="media"
          style={{
            background:
              "linear-gradient(180deg, rgba(9,9,9,0.55) 0%, rgba(9,9,9,0.35) 50%, rgba(9,9,9,0.75) 100%)",
          }}
        />
        <div className={`${styles.rrContainer} relative z-10 flex flex-col items-center`}>
          <div data-sk-focus="text" className="flex flex-col items-center">
            <span
              className={`${styles.rrBadge} mb-3 text-[13px] font-semibold uppercase tracking-[0.14em]`}
              style={{ color: "var(--color-accent, #fff569)" }}
            >
              {ctaBadge}
            </span>
            <h3
              className={`${styles.rrDisplay} max-w-[680px] text-[clamp(34px,4.8cqw,64px)] font-bold leading-[0.98] tracking-[-0.04em] text-white`}
            >
              <AnimatedWords key={ctaHeadline} text={ctaHeadline} startDelay={60} stepMs={45} />
            </h3>
          </div>
          <div className="mt-7" data-sk-focus="buttons">
            <RrRollingButton variant="primary" href={ctaButtonHref} className="h-12 px-8 text-[15px]">
              {ctaButtonLabel}
            </RrRollingButton>
          </div>
        </div>
      </section>
    </div>
  );
}
