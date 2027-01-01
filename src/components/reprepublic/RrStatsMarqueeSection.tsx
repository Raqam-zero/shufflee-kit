"use client";

import React from "react";
import { ASSETS, STATS_MARQUEE_ITEMS, type StatMarqueeItem } from "./repRepublicData";
import { RrCountUpStat, RrVisualBreakImage } from "./RepRepublicPrimitives";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./RepRepublic.module.css";

interface RrStatsData {
  breakImage?: string;
  items?: Array<{ value?: string; label?: string; imageSrc?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function RrStatsMarqueeSection() {
  const sec = useSectionData<RrStatsData>();

  const dynamicItems: StatMarqueeItem[] =
    Array.isArray(sec.items) && sec.items.length > 0
      ? sec.items.flatMap((entry, idx) => {
          const out: StatMarqueeItem[] = [
            {
              type: "stat",
              value: str(entry.value) ?? "100+",
              label: str(entry.label) ?? `Metric ${idx + 1}`,
            },
          ];
          const img = str(entry.imageSrc);
          if (img) {
            out.push({
              type: "photo",
              image: { src: img, alt: str(entry.label) ?? "Gym photo", width: 512, height: 352 },
            });
          }
          return out;
        })
      : STATS_MARQUEE_ITEMS;

  const repeated = [...dynamicItems, ...dynamicItems];
  const breakImgSrc = str(sec.breakImage);
  const breakImage = breakImgSrc
    ? { ...ASSETS.breakFighter, src: breakImgSrc }
    : ASSETS.breakFighter;

  return (
    <section
      id="rr-stats"
      aria-label="Rep Republic club statistics"
      className={`${styles.rrRoot} ${styles.rrMarqueeWrap} relative overflow-x-clip`}
      style={{ backgroundColor: "var(--color-bg, #090909)" }}
    >
      <div
        className="border-y"
        style={{ borderColor: "var(--color-border, rgba(255,255,255,0.14))" }}
      >
        <div className={`${styles.rrMarqueeTrackSlow} flex items-stretch`} data-sk-focus="items">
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
                    data-sk-focus="media"
                    style={{
                      borderColor: "var(--color-border, rgba(255,255,255,0.14))",
                    }}
                    className="relative h-[176px] w-[256px] shrink-0 overflow-hidden border-r bg-[#090909]"
                  >
                    {item.image && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.image.src}
                        alt={item.image.alt}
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

      <div data-sk-focus="media">
        <RrVisualBreakImage image={breakImage} />
      </div>
    </section>
  );
}
