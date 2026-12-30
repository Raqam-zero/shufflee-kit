"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SHIFT_TRAINERS } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Shift.module.css";

export function ShiftTrainersSection() {
  const [activeId, setActiveId] = useState(SHIFT_TRAINERS[0].id);
  const activeTrainer =
    SHIFT_TRAINERS.find((t) => t.id === activeId) ?? SHIFT_TRAINERS[0];

  return (
    <section
      id="sh-trainers"
      className={styles.shRoot}
      style={{
        backgroundColor: "var(--color-bg, #0d0f0f)",
        color: "var(--color-text, #f6f6f3)",
        paddingBlock: "clamp(56px, 7cqw, 108px)",
      }}
    >
      <div className={styles.shContainer}>
        <div className={styles.shSplitHeader}>
          <div>
            <p
              className={`${styles.shEyebrow} mb-3`}
              style={{ color: "var(--color-accent, #ffd000)" }}
            >
              (04) Trainers
            </p>
            <h2
              className={`${styles.shDisplay} max-w-[680px] text-[clamp(38px,5.6cqw,82px)] font-semibold leading-[0.92] tracking-[-0.03em]`}
            >
              <AnimatedWords text="Coached, not counted" startDelay={40} stepMs={48} />
            </h2>
          </div>

          <div className="max-w-[380px] space-y-5">
            <p
              className="text-[15px] leading-[1.55]"
              style={{ color: "var(--color-muted, rgba(246,246,243,0.65))" }}
            >
              Eleven coaches, most of them with us since day one. They plan the classes,
              run the floor and remember how your knee felt last week.
            </p>
            <a
              href="#sh-pricing"
              data-sk-btn="secondary"
              style={{
                borderColor: "var(--color-border, rgba(246,246,243,0.2))",
                color: "var(--color-text, #f6f6f3)",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} inline-flex items-center justify-center border px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-80`}
            >
              Meet the team
            </a>
          </div>
        </div>

        <div className={styles.shTrainersGrid}>
          {/* Left Featured Portrait Crossfader */}
          <div className={styles.shTrainersPortraitCol}>
            <div
              style={{
                borderRadius: "min(var(--radius, 4px), 8px)",
                backgroundColor: "var(--color-surface, #171a1a)",
              }}
              className={`${styles.shCard} relative aspect-[440/600] w-full overflow-hidden`}
            >
              {SHIFT_TRAINERS.map((trainer) => (
                <Image
                  key={trainer.id}
                  src={trainer.image}
                  alt={trainer.name}
                  width={trainer.width}
                  height={trainer.height}
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                    trainer.id === activeTrainer.id
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 text-[#f6f6f3]">
                <h3 className={`${styles.shDisplay} text-[28px] font-semibold leading-none tracking-[-0.015em]`}>
                  {activeTrainer.name}
                </h3>
                <p
                  className={`${styles.shEyebrow} mt-2`}
                  style={{ color: "var(--color-accent, #ffd000)" }}
                >
                  {activeTrainer.role} · {activeTrainer.specialty}
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Trainer Rows */}
          <div className={styles.shTrainersListCol}>
            <div
              className="border-t"
              style={{ borderColor: "var(--color-border, rgba(246,246,243,0.16))" }}
            >
              {SHIFT_TRAINERS.map((trainer) => {
                const isActive = trainer.id === activeTrainer.id;
                return (
                  <button
                    key={trainer.id}
                    type="button"
                    onMouseEnter={() => setActiveId(trainer.id)}
                    onFocus={() => setActiveId(trainer.id)}
                    onClick={() => setActiveId(trainer.id)}
                    style={{
                      borderColor: "var(--color-border, rgba(246,246,243,0.16))",
                      backgroundColor: isActive
                        ? "var(--color-surface, rgba(246,246,243,0.06))"
                        : "transparent",
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 border-b px-3 py-5 text-left transition-colors"
                  >
                    <div className="flex min-w-0 items-center gap-5">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[3px] bg-[#171a1a]">
                        <Image
                          src={trainer.image}
                          alt={trainer.name}
                          width={trainer.width}
                          height={trainer.height}
                          loading="eager"
                          sizes="56px"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className={`${styles.shDisplay} truncate text-[24px] font-semibold leading-none tracking-[-0.015em] ${
                            isActive ? "opacity-100" : "opacity-70"
                          }`}
                        >
                          {trainer.name}
                        </h3>
                        <p
                          className="mt-1 text-[13px]"
                          style={{ color: "var(--color-muted, rgba(246,246,243,0.62))" }}
                        >
                          {trainer.specialty}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`${styles.shEyebrow} shrink-0`}
                      style={{ color: "var(--color-accent, #ffd000)" }}
                    >
                      {trainer.years} yrs
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
