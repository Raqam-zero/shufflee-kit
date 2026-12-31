"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { SHIFT_FOOTER_IMAGE } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useScrollElementProgress } from "@/components/reprepublic/RepRepublicPrimitives";
import styles from "./Shift.module.css";

export function ShiftFooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const { offset } = useScrollElementProgress(footerRef, 48);

  return (
    <footer
      ref={footerRef}
      id="sh-footer"
      className={`${styles.shRoot} relative overflow-hidden bg-[#0d0f0f] text-[#f6f6f3]`}
    >
      {/* Atmospheric Gym Photo Backdrop with parallax */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <div
          className="h-full w-full will-change-transform"
          style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)` }}
        >
          <Image
            src={SHIFT_FOOTER_IMAGE.src}
            alt={SHIFT_FOOTER_IMAGE.alt}
            width={SHIFT_FOOTER_IMAGE.width}
            height={SHIFT_FOOTER_IMAGE.height}
            loading="eager"
            sizes="100vw"
            className="h-full w-full object-cover object-center opacity-35"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,15,15,0.82) 0%, rgba(13,15,15,0.75) 55%, rgba(13,15,15,0.96) 100%)",
          }}
        />
      </div>

      <div className={`relative z-10 pt-24 pb-10 ${styles.shContainer}`}>
        {/* Top CTA Row */}
        <div className="flex flex-col justify-between gap-8 pb-20 lg:flex-row lg:items-end">
          <h2
            className={`${styles.shDisplay} max-w-[900px] text-[clamp(38px,5.6cqw,82px)] font-semibold leading-[0.92] tracking-[-0.03em] text-[#f6f6f3]`}
          >
            <AnimatedWords text="See you at the gym." startDelay={40} stepMs={48} />
          </h2>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href="#sh-join"
              data-sk-btn="primary"
              style={{
                backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
                color: "var(--color-btn-text, var(--color-accent-contrast, #0d0f0f))",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} inline-flex items-center justify-center px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-90`}
            >
              Try a free class
            </a>
            <a
              href="#sh-pricing"
              data-sk-btn="secondary"
              style={{ borderRadius: "min(var(--radius, 3px), 6px)" }}
              className="inline-flex items-center justify-center border border-white/20 bg-black/25 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#f6f6f3] transition-colors hover:bg-white/10"
            >
              View pricing
            </a>
          </div>
        </div>

        {/* Middle 4-Column Info Grid */}
        <div
          className={`${styles.shFooterGrid} border-t border-white/15 pt-10 pb-16 text-[14px]`}
        >
          <div className="space-y-3">
            <p className={`${styles.shEyebrow} text-white/60`}>Visit</p>
            <div className="space-y-1.5 text-white/90">
              <p>Drukkerijweg 12</p>
              <p>1014 AB Amsterdam</p>
              <p className="pt-1 underline underline-offset-4">Get directions</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className={`${styles.shEyebrow} text-white/60`}>Hours</p>
            <div className="space-y-1.5 text-white/90">
              <p>Mon–Fri 06:00–23:00</p>
              <p>Sat–Sun 08:00–20:00</p>
              <p className="text-white/60">Holidays 09:00–17:00</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className={`${styles.shEyebrow} text-white/60`}>Explore</p>
            <ul className="space-y-1.5 text-white/65">
              {[
                { label: "Classes", href: "#sh-classes" },
                { label: "Schedule", href: "#sh-timetable" },
                { label: "Pricing", href: "#sh-pricing" },
                { label: "Trainers", href: "#sh-trainers" },
                { label: "About", href: "#sh-manifesto" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className={`${styles.shEyebrow} text-white/60`}>Contact</p>
            <ul className="space-y-1.5 text-white/65">
              <li>desk@shifthall.nl</li>
              <li>+31 20 123 45 67</li>
              <li>Instagram</li>
              <li>TikTok</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-[12px] text-white/60 sm:flex-row sm:items-center">
          <p>© 2026 SHIFT Gym, Amsterdam</p>
          <p>Open daily · 06:00 – 23:00</p>
        </div>
      </div>
    </footer>
  );
}
