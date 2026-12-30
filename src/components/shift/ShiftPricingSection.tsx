"use client";

import React from "react";
import { SHIFT_PRICING_PLANS } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Shift.module.css";

export function ShiftPricingSection() {
  return (
    <section
      id="sh-pricing"
      className={styles.shRoot}
      style={{
        backgroundColor: "var(--color-surface, #171a1a)",
        color: "var(--color-text, #f6f6f3)",
        paddingBlock: "clamp(56px, 7cqw, 108px)",
      }}
    >
      <div className={styles.shContainer}>
        <div className={styles.shSplitHeader}>
          <div>
            <p
              className={`${styles.shEyebrow} mb-3`}
              style={{ color: "var(--color-accent-on-surface, #ffd000)" }}
            >
              (06) Membership
            </p>
            <h2
              className={`${styles.shDisplay} text-[clamp(38px,5.6cqw,82px)] font-semibold leading-[0.92] tracking-[-0.03em]`}
            >
              <AnimatedWords text="Simple pricing" startDelay={40} stepMs={50} />
            </h2>
          </div>

          <div className="max-w-[380px] space-y-5">
            <p
              className="text-[15px] leading-[1.55]"
              style={{ color: "var(--color-muted-on-surface, rgba(246,246,243,0.68))" }}
            >
              No joining fee and no admin fee. Your first class is free, whichever plan
              you choose.
            </p>
            <a
              href="#sh-faq"
              data-sk-btn="secondary"
              style={{
                borderColor: "var(--color-border, rgba(246,246,243,0.22))",
                color: "var(--color-text-on-surface, #f6f6f3)",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} inline-flex items-center justify-center border px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-80`}
            >
              Compare plans
            </a>
          </div>
        </div>

        <div className={styles.shPricingGrid}>
          {SHIFT_PRICING_PLANS.map((plan, idx) => {
            const isHighlighted = Boolean(plan.highlighted);
            const cardBg = isHighlighted
              ? "var(--color-accent, #ffd000)"
              : "var(--color-bg, #0d0f0f)";
            const cardText = isHighlighted
              ? "var(--color-accent-contrast, #0d0f0f)"
              : "var(--color-text, #f6f6f3)";
            const mutedColor = isHighlighted
              ? "var(--color-accent-muted, rgba(13,15,15,0.72))"
              : "var(--color-muted, rgba(246,246,243,0.65))";
            const borderColor = isHighlighted
              ? "var(--color-accent, #ffd000)"
              : "var(--color-border, rgba(246,246,243,0.16))";

            return (
              <article
                key={plan.id}
                data-sk-surface={isHighlighted ? "accent" : undefined}
                style={{
                  backgroundColor: cardBg,
                  color: cardText,
                  borderColor,
                  borderRadius: "min(var(--radius, 4px), 8px)",
                  "--sk-elem-delay": `${idx * 70}ms`,
                } as React.CSSProperties}
                className={`${styles.shCard} flex h-full flex-col justify-between border p-8`}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <h4 className="text-[20px] font-semibold tracking-[-0.015em]">
                      {plan.name}
                    </h4>
                    {plan.badge && (
                      <span
                        style={{
                          backgroundColor: isHighlighted
                            ? "var(--color-accent-contrast, #0d0f0f)"
                            : "var(--color-accent, #ffd000)",
                          color: isHighlighted
                            ? "var(--color-accent, #ffd000)"
                            : "var(--color-accent-contrast, #0d0f0f)",
                        }}
                        className="inline-block rounded-[2px] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mb-5 flex items-baseline gap-2.5">
                    <span
                      className={`${styles.shDisplay} text-[52px] font-semibold leading-[0.95] tracking-[-0.025em]`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-[13px]" style={{ color: mutedColor }}>
                      {plan.period}
                    </span>
                  </div>

                  <p
                    className="border-b pb-6 text-[14px] leading-[1.55]"
                    style={{
                      color: mutedColor,
                      borderColor: isHighlighted
                        ? "var(--color-accent-border, rgba(13,15,15,0.18))"
                        : "var(--color-border, rgba(246,246,243,0.16))",
                    }}
                  >
                    {plan.description}
                  </p>

                  <ul className="space-y-3 py-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3 text-[14px]">
                        <span
                          className="h-[5px] w-[5px] shrink-0"
                          style={{ backgroundColor: "currentColor" }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#sh-join"
                  data-sk-btn="primary"
                  style={{
                    backgroundColor: isHighlighted
                      ? "var(--color-btn-on-accent-bg, #0d0f0f)"
                      : "var(--color-btn-bg, var(--color-accent, #ffd000))",
                    color: isHighlighted
                      ? "var(--color-btn-on-accent-text, #ffd000)"
                      : "var(--color-btn-text, var(--color-accent-contrast, #0d0f0f))",
                    borderRadius: "min(var(--radius, 3px), 6px)",
                  }}
                  className="mt-2 inline-flex w-full items-center justify-center py-4 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-90"
                >
                  {plan.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>

        <p
          className="mt-8 text-[13px]"
          style={{ color: "var(--color-muted, rgba(246,246,243,0.65))" }}
        >
          Prices include VAT. Students get 20% off any membership with a valid student
          card.
        </p>
      </div>
    </section>
  );
}
