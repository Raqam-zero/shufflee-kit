"use client";

import React, { useEffect, useRef, useState } from "react";
import { AsteriskIcon } from "./HeavysetIcons";
import { HS_DISCIPLINES, HS_STATS } from "./heavysetData";
import { HsLetsGoCursorZone } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useCanvasScroll } from "@/components/canvas/CanvasScrollContext";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Heavyset.module.css";

function AnimatedStatValue({
  rawValue,
  delayMs,
  active,
}: {
  rawValue: string;
  delayMs: number;
  active: boolean;
}) {
  const [display, setDisplay] = useState(rawValue);

  useEffect(() => {
    if (!active) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(rawValue);
      return;
    }

    const match = rawValue.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(rawValue);
      return;
    }

    const target = Number(match[1]);
    const suffix = match[2] ?? "";
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;

    let rafId = 0;
    const duration = 950;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        setDisplay(`${decimals > 0 ? current.toFixed(decimals) : Math.round(current)}${suffix}`);
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplay(rawValue);
        }
      };
      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [active, delayMs, rawValue]);

  return <span>{display}</span>;
}

interface HeavysetStatsData {
  disciplines?: string[];
  stats?: Array<{ value?: string; label?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function HeavysetStatsSection() {
  const sec = useSectionData<HeavysetStatsData>();
  const disciplines =
    Array.isArray(sec.disciplines) && sec.disciplines.length > 0
      ? sec.disciplines
      : HS_DISCIPLINES;
  const stats =
    Array.isArray(sec.stats) && sec.stats.length > 0
      ? sec.stats.map((s, idx) => ({
          value: str(s.value) ?? "0",
          label: str(s.label) ?? `STAT ${idx + 1}`,
        }))
      : HS_STATS;

  const track = [...disciplines, ...disciplines];
  const statsGridRef = useRef<HTMLDivElement>(null);
  const { scrollContainerRef } = useCanvasScroll();
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const el = statsGridRef.current;
    if (!el) return;
    const rootEl = scrollContainerRef?.current ?? null;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rootEl) {
        const rr = rootEl.getBoundingClientRect();
        return rect.top < rr.bottom + 40 && rect.bottom > rr.top - 40;
      }
      return rect.top < window.innerHeight + 40 && rect.bottom > -40;
    };

    if (checkVisible()) {
      setStatsActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { root: rootEl, rootMargin: "40px 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [scrollContainerRef]);

  return (
    <HsLetsGoCursorZone>
      <section className={styles.hsRoot}>
        {/* Tilted Acid-Volt Disciplines Marquee */}
        <div className={styles.hsMarqueeZone} data-sk-focus="text" aria-label="Training disciplines">
          <div className={styles.hsMarqueeTiltBar}>
            <div className={styles.hsMarqueeTrack}>
              {track.map((item, idx) => (
                <div key={`${item}-${idx}`} className="flex items-center shrink-0">
                  <span className={styles.hsMarqueeWord}>{item}</span>
                  <AsteriskIcon size={26} strokeWidth={2} className="shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Gym Stats */}
        <div className="pt-[68px] pb-[48px]">
          <div className={styles.hsContainer}>
            <div ref={statsGridRef} className={styles.hsStatsGrid} data-sk-focus="items">
              {stats.map((stat, idx) => (
                <div
                  key={`${stat.label}-${idx}`}
                  className={`${styles.hsStatCell} flex flex-col gap-3`}
                  style={{ "--sk-elem-delay": `${idx * 70}ms` } as React.CSSProperties}
                >
                  <span className={styles.hsStatValue}>
                    <AnimatedStatValue
                      rawValue={stat.value}
                      delayMs={idx * 70}
                      active={statsActive}
                    />
                  </span>
                  <span
                    className={styles.hsMonoLabel}
                    style={{ color: "var(--color-muted, rgba(245,245,240,0.58))" }}
                  >
                    <AnimatedWords
                      key={stat.label}
                      text={stat.label}
                      startDelay={idx * 70 + 80}
                      stepMs={35}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </HsLetsGoCursorZone>
  );
}
