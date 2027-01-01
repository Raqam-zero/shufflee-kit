"use client";

import React, { useEffect, useRef, useState } from "react";
import { ASSETS, GYM_CLUBS, type GymClub } from "./repRepublicData";
import {
  ClubCardioIcon,
  ClubFlagIcon,
  ClubPowerliftingIcon,
  ClubWellnessIcon,
  LocationTabIcon,
} from "./RepRepublicIcons";
import { RrCeoCard, RrOrangeTicker, RrVisualBreakImage } from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useCanvasScroll } from "@/components/canvas/CanvasScrollContext";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./RepRepublic.module.css";

interface RrClubsData {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  ceoLabel?: string;
  breakImage?: string;
  clubs?: Array<{
    name?: string;
    badge?: string;
    spotsLeft?: string;
    description?: string;
    imageSrc?: string;
  }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

function ClubBadgeIcon({ icon }: { icon: GymClub["badgeIcon"] }) {
  switch (icon) {
    case "flagship":
      return <ClubFlagIcon className="h-4 w-4" />;
    case "powerlifting":
      return <ClubPowerliftingIcon className="h-4 w-4" />;
    case "wellness":
      return <ClubWellnessIcon className="h-4 w-4" />;
    case "cardio":
      return <ClubCardioIcon className="h-4 w-4" />;
  }
}

export function RrGymClubsSection() {
  const sec = useSectionData<RrClubsData>();
  const deckRef = useRef<HTMLDivElement>(null);
  const { scrollContainerRef } = useCanvasScroll();
  const [deckProgress, setDeckProgress] = useState(0);

  const eyebrowText = str(sec.eyebrow) ?? "Gym Locations";
  const headingText = str(sec.heading) ?? "Our Gym Clubs";
  const subtextText =
    str(sec.subtext) ?? "We run sessions across our top-tier facilities";
  const ceoLabel = str(sec.ceoLabel) ?? "Find Your Club";
  const breakImgSrc = str(sec.breakImage);
  const breakImage = breakImgSrc ? { ...ASSETS.breakSled, src: breakImgSrc } : ASSETS.breakSled;

  const activeClubs: GymClub[] =
    Array.isArray(sec.clubs) && sec.clubs.length > 0
      ? sec.clubs.map((c, idx) => {
          const base = GYM_CLUBS[idx % GYM_CLUBS.length];
          const name = str(c.name) ?? base.name;
          return {
            slug: `club-custom-${idx}`,
            name,
            badge: str(c.badge) ?? base.badge,
            badgeIcon: base.badgeIcon,
            spotsLeft: str(c.spotsLeft) ?? base.spotsLeft,
            description: str(c.description) ?? base.description,
            address: base.address,
            hours: base.hours,
            ctaLabel: base.ctaLabel,
            image: {
              ...base.image,
              src: str(c.imageSrc) ?? base.image.src,
              alt: name,
            },
          };
        })
      : GYM_CLUBS;

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const containerEl = scrollContainerRef?.current ?? null;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const deck = deckRef.current;
      if (!deck) return;
      const rect = deck.getBoundingClientRect();
      const cRect = containerEl ? containerEl.getBoundingClientRect() : null;
      const vpTop = cRect ? cRect.top : 0;
      const vpHeight = cRect ? cRect.height : window.innerHeight || 900;
      const travel = Math.max(1, rect.height - vpHeight * 0.5);
      const passed = vpTop + 120 - rect.top;
      setDeckProgress(Math.max(0, Math.min(1, passed / travel)));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    const target: EventTarget = containerEl ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollContainerRef]);

  return (
    <div className={styles.rrRoot}>
      <section
        id="rr-clubs"
        data-sk-surface="accent"
        style={{
          backgroundColor: "var(--color-accent, #ff4400)",
          color: "var(--color-accent-contrast, #090909)",
          paddingBlock: "clamp(48px, 6cqw, 88px)",
        }}
      >
        <div className={styles.rrContainer}>
          <div className={styles.rrSplitGrid}>
            {/* Left Sticky Column */}
            <div className={styles.rrSplitLeft}>
              <div className={styles.rrSplitSticky}>
                <div data-sk-focus="text">
                  <div className={`${styles.rrBadge} inline-flex items-center gap-2 text-[15px] font-medium`}>
                    <LocationTabIcon className="h-5 w-5" />
                    <span>{eyebrowText}</span>
                  </div>

                  <h2
                    className={`${styles.rrDisplay} mt-3 text-[clamp(42px,5.8cqw,80px)] font-semibold leading-[0.95] tracking-[-0.04em]`}
                  >
                    <AnimatedWords key={headingText} text={headingText} startDelay={40} stepMs={48} />
                  </h2>

                  <p className="mt-5 max-w-[360px] text-[16px] font-medium leading-[1.5] opacity-85">
                    <AnimatedWords
                      key={subtextText}
                      text={subtextText}
                      startDelay={140}
                      stepMs={18}
                    />
                  </p>
                </div>

                <div className="mt-7">
                  <RrCeoCard label={ceoLabel} variant="dark" />
                </div>
              </div>
            </div>

            {/* Right Sticky-Stacking Framed Club Cards */}
            <div ref={deckRef} className={styles.rrSplitRight} data-sk-focus="items">
              {activeClubs.map((club, idx) => {
                const start = idx / activeClubs.length;
                const localP = Math.max(0, Math.min(1, (deckProgress - start) * 2.2));
                const stackScale = idx < activeClubs.length - 1 ? 1 - localP * 0.04 : 1;

                return (
                  <article
                    key={`${club.slug}-${idx}`}
                    style={{
                      top: `${88 + idx * 22}px`,
                      zIndex: idx + 1,
                      transform: stackScale < 0.999 ? `scale(${stackScale.toFixed(4)})` : undefined,
                      transformOrigin: "50% 0%",
                      transition: "transform 110ms ease-out",
                      backgroundColor: "var(--color-bg, #090909)",
                      color: "var(--color-text, #f5f5f0)",
                      borderColor: "var(--color-border, rgba(255,255,255,0.16))",
                      borderRadius: "min(var(--radius, 10px), 12px)",
                      "--sk-elem-delay": `${idx * 75}ms`,
                    } as React.CSSProperties}
                    className={`${styles.rrCardStack} group overflow-hidden border p-3.5 shadow-[0_14px_36px_rgba(0,0,0,0.28)]`}
                  >
                    <div className="relative aspect-[550/360] w-full overflow-hidden rounded-[8px] bg-[#090909]" data-sk-focus="media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={club.image.src}
                        alt={club.image.alt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <span
                        style={{
                          backgroundColor: "var(--color-accent, #fff569)",
                          color: "var(--color-accent-contrast, #090909)",
                        }}
                        className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold shadow-sm"
                      >
                        <ClubBadgeIcon icon={club.badgeIcon} />
                        <span>{club.badge}</span>
                      </span>
                    </div>

                    <div className="px-1.5 pt-4 pb-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className={`${styles.rrDisplay} text-[26px] font-semibold leading-tight tracking-[-0.02em]`}>
                          {club.name}
                        </h3>
                        <span
                          className="text-[12px] font-semibold uppercase tracking-wider"
                          style={{ color: "var(--color-accent, #ff4400)" }}
                        >
                          {club.spotsLeft}
                        </span>
                      </div>
                      <p
                        className="mt-2 text-[15px] font-medium leading-[1.5]"
                        style={{ color: "var(--color-muted, #9a9a94)" }}
                      >
                        {club.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div data-sk-focus="media">
        <RrVisualBreakImage image={breakImage} />
      </div>
      <RrOrangeTicker inverted />
    </div>
  );
}
