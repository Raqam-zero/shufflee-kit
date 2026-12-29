"use client";

import React from "react";
import Image from "next/image";
import { ASSETS, STATS_MARQUEE_ITEMS } from "./repRepublicData";
import { RrCountUpStat, RrVisualBreakImage } from "./RepRepublicPrimitives";
import styles from "./RepRepublic.module.css";

export function RrStatsMarqueeSection() {
  const repeated = [...STATS_MARQUEE_ITEMS, ...STATS_MARQUEE_ITEMS];

  return (
    <section
      aria-label="Rep Republic club statistics"
      className={`${styles.rrRoot} ${styles.rrMarqueeWrap} relative overflow-hidden`}
      style={{ backgroundColor: "var(--color-bg, #090909)" }}
    >
      <div
        className="border-y"
        style={{ borderColor: "var(--color-border, rgba(255,255,255,0.14))" }}
      >
        <div className={`${styles.rrMarqueeTrackSlow} flex items-stretch`}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-stretch" aria-hidden={dup === 1}>
              {repeated.map((item, idx) =>
                item.type === "stat" ? (
                  <div
                    key={`${dup}-${idx}`}
                    style={{
                      backgroundColor: "var(--color-surface, #161616)",
                      borderColor: "var(--color-border, rgba(255,255,255,0.14))",
                    }}
                    className={`${styles.rrStatCell} flex h-[176px] w-[256px] shrink-0 flex-col items-center justify-center border-r px-6 text-center`}
                  >
                    <div
                      className={`${styles.rrDisplay} text-[50px] font-semibold leading-none tracking-[-0.03em]`}
                      style={{ color: "var(--color-accent, #fff569)" }}
                    >
                      <RrCountUpStat value={item.value ?? ""} />
                    </div>
                    <div
                      className="mt-3 text-[15px] font-medium"
                      style={{ color: "var(--color-muted, #9a9a94)" }}
                    >
                      {item.label}
                    </div>
                  </div>
                ) : (
                  <div
                    key={`${dup}-${idx}`}
                    style={{
                      borderColor: "var(--color-border, rgba(255,255,255,0.14))",
                    }}
                    className="relative h-[176px] w-[256px] shrink-0 overflow-hidden border-r bg-[#090909]"
                  >
                    {item.image && (
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        loading="eager"
                        sizes="256px"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      <RrVisualBreakImage image={ASSETS.breakFighter} />
    </section>
  );
}
