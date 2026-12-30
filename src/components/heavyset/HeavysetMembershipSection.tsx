"use client";

import React from "react";
import { CheckIcon } from "./HeavysetIcons";
import { HS_PLANS } from "./heavysetData";
import { HsPillButton } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Heavyset.module.css";

export function HeavysetMembershipSection() {
  return (
    <section
      data-sk-surface="light"
      className={`${styles.hsRoot} ${styles.hsSection}`}
      style={{ backgroundColor: "#f5f5f0", color: "#0a0a0a" }}
    >
      <div className={styles.hsContainer}>
        <div className={styles.hsSectionHeader}>
          <div>
            <span className={`${styles.hsMonoLabel} block mb-4 text-[#0a0a0a]`}>
              <span
                className="inline-block rounded-full px-2.5 py-0.5 mr-2"
                style={{
                  backgroundColor: "var(--color-accent, #c6ff00)",
                  color: "var(--color-accent-contrast, #0a0a0a)",
                }}
              >
                [ 04 ]
              </span>
              MEMBERSHIP
            </span>
            <h2 className={styles.hsSectionHeading}>
              <span className={`${styles.hsBlurLine} block text-[#0a0a0a]`}>
                <AnimatedWords text="NO" startDelay={80} stepMs={55} />
              </span>
              <span className={`${styles.hsBlurLine} block text-[#0a0a0a]`}>
                <AnimatedWords text="CONTRACTS." startDelay={140} stepMs={55} />
              </span>
              <span
                className={`${styles.hsBlurLine} block`}
                style={{ color: "var(--color-accent-on-light, #c6ff00)" }}
              >
                <AnimatedWords text="NO EXCUSES." startDelay={240} stepMs={55} />
              </span>
            </h2>
          </div>

          <p className="max-w-[360px] text-[clamp(16px,1.3cqw,19px)] leading-[1.55] tracking-[-0.01em] text-[rgba(10,10,10,0.74)]">
            <AnimatedWords
              text="Month to month on every plan. Freeze or cancel from the app whenever you need."
              startDelay={200}
              stepMs={18}
            />
          </p>
        </div>

        <div className={styles.hsPlansGrid}>
          {HS_PLANS.map((plan, idx) => {
            const isFeatured = plan.featured;
            const cardStyle: React.CSSProperties = isFeatured
              ? ({
                  backgroundColor: "var(--color-accent, #c6ff00)",
                  color: "var(--color-accent-contrast, #0a0a0a)",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.16)",
                  "--sk-elem-delay": `${idx * 80}ms`,
                } as React.CSSProperties)
              : ({
                  backgroundColor: "var(--color-bg, #0a0a0a)",
                  color: "var(--color-text, #f5f5f0)",
                  border: "1px solid var(--color-border, rgba(245,245,240,0.12))",
                  "--sk-elem-delay": `${idx * 80}ms`,
                } as React.CSSProperties);
            return (
              <article
                key={plan.id}
                data-sk-surface={isFeatured ? "accent" : undefined}
                className={`${styles.hsPlanCard} ${styles.hsCard} ${isFeatured ? styles.hsFeaturedGlowCard : ""}`}
                style={cardStyle}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span
                      className={styles.hsMonoLabel}
                      style={{
                        color: isFeatured
                          ? "var(--color-accent-contrast, #0a0a0a)"
                          : "var(--color-muted, rgba(245,245,240,0.7))",
                      }}
                    >
                      {plan.name}
                    </span>
                    <span
                      className="text-[13px]"
                      style={{
                        color: isFeatured
                          ? "var(--color-accent-muted, rgba(10,10,10,0.68))"
                          : "var(--color-muted, rgba(245,245,240,0.58))",
                      }}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <p className={styles.hsPlanPrice}>{plan.price}</p>

                  <p
                    className="text-[15px] leading-[1.6] mb-7"
                    style={{
                      color: isFeatured
                        ? "var(--color-accent-muted, rgba(10,10,10,0.78))"
                        : "var(--color-muted, rgba(245,245,240,0.62))",
                    }}
                  >
                    {plan.description}
                  </p>

                  <HsPillButton
                    variant={isFeatured || plan.id === "elite" ? "orange" : "outline-dark"}
                    fullWidth
                  >
                    {plan.ctaLabel}
                  </HsPillButton>

                  <div
                    className="my-7 h-px w-full"
                    style={{
                      backgroundColor: isFeatured
                        ? "var(--color-accent-border, rgba(10,10,10,0.14))"
                        : "var(--color-border, rgba(245,245,240,0.12))",
                    }}
                  />

                  <ul className="flex flex-col gap-3.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-[15px] leading-[1.45]"
                      >
                        <CheckIcon
                          size={16}
                          strokeWidth={2}
                          className="shrink-0"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
