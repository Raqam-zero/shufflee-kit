"use client";

import React from "react";
import { SectionComponentProps } from "@/types/shufflekit";

function getPad(scale?: "compact" | "normal" | "spacious"): string {
  if (scale === "compact") return "calc(var(--section-padding) * 0.65)";
  if (scale === "spacious") return "calc(var(--section-padding) * 1.35)";
  return "var(--section-padding)";
}

/**
 * Pricing 1: 3-Column Membership Cards — Highlighted middle tier with accent border
 */
export function GymPricingCards({ content, compact, isMobile, paddingScale }: SectionComponentProps) {
  return (
    <section
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        paddingTop: getPad(paddingScale),
        paddingBottom: getPad(paddingScale),
      }}
    >
      <div
        className={`mx-auto ${compact ? "px-5" : "px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <div className="mx-auto mb-12 max-w-[680px] text-center">
          <span
            className="sk-stagger sk-stagger-1 mb-3 inline-block text-[12px] font-bold tracking-[0.16em] uppercase"
            style={{ color: "var(--color-accent)" }}
          >
            {content.pricingBadge}
          </span>
          <h2
            className={`sk-stagger sk-stagger-1 mb-3 font-bold leading-tight ${
              isMobile ? "text-[28px]" : "text-[40px]"
            }`}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {content.pricingHeadline}
          </h2>
          <p className="sk-stagger sk-stagger-2 text-[15.5px]" style={{ color: "var(--color-muted)" }}>
            {content.pricingSubtext}
          </p>
        </div>

        <div className={`grid gap-6 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
          {content.pricingPlans.map((plan, idx) => (
            <div
              key={plan.id}
              className={`sk-stagger sk-stagger-${Math.min(3, idx + 1)} flex flex-col justify-between p-7`}
              style={{
                backgroundColor: "var(--color-surface)",
                border: plan.featured
                  ? "2px solid var(--color-accent)"
                  : "1px solid var(--color-border)",
                borderRadius: "var(--radius)",
              }}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h3
                    className="text-[20px] font-bold"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span
                      className="px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: "var(--color-accent)",
                        color: "var(--color-accent-contrast)",
                        borderRadius: "var(--radius)",
                      }}
                    >
                      Popular
                    </span>
                  )}
                </div>

                <div className="mb-3 flex items-baseline gap-1">
                  <span
                    className="text-[42px] font-bold leading-none"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-[14px]" style={{ color: "var(--color-muted)" }}>
                    {plan.period}
                  </span>
                </div>

                <p className="mb-6 text-[14px] leading-relaxed" style={{ color: "var(--color-muted)" }}>
                  {plan.description}
                </p>

                <ul className="mb-7 space-y-2.5 text-[14px]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center text-[10px] font-bold"
                        style={{
                          backgroundColor: "var(--color-accent)",
                          color: "var(--color-accent-contrast)",
                          borderRadius: "9999px",
                        }}
                      >
                        &#10003;
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <span
                className="inline-flex w-full items-center justify-center px-5 py-3 text-[14px] font-semibold"
                style={
                  plan.featured
                    ? {
                        backgroundColor: "var(--color-accent)",
                        color: "var(--color-accent-contrast)",
                        borderRadius: "var(--radius)",
                      }
                    : {
                        backgroundColor: "var(--color-bg)",
                        color: "var(--color-text)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius)",
                      }
                }
              >
                {plan.ctaLabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Pricing 2: Accent Spotlight — Featured tier uses solid accent fill for bold visual contrast
 */
export function GymPricingContrast({ content, compact, isMobile, paddingScale }: SectionComponentProps) {
  return (
    <section
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "var(--color-surface)",
        color: "var(--color-text)",
        paddingTop: getPad(paddingScale),
        paddingBottom: getPad(paddingScale),
        borderTop: "1px solid var(--color-border)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div
        className={`mx-auto ${compact ? "px-5" : "px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <div className={`mb-10 flex flex-wrap items-end justify-between gap-4`}>
          <div className="max-w-[560px]">
            <span
              className="mb-2 block text-[11.5px] font-bold tracking-[0.18em] uppercase"
              style={{ color: "var(--color-accent)" }}
            >
              {content.pricingBadge}
            </span>
            <h2
              className={`font-bold leading-tight ${isMobile ? "text-[28px]" : "text-[38px]"}`}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {content.pricingHeadline}
            </h2>
          </div>
          <p className="max-w-[380px] text-[14.5px]" style={{ color: "var(--color-muted)" }}>
            {content.pricingSubtext}
          </p>
        </div>

        <div className={`grid items-stretch gap-5 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
          {content.pricingPlans.map((plan, idx) => {
            const isFeatured = Boolean(plan.featured);
            return (
              <div
                key={plan.id}
                className={`sk-stagger sk-stagger-${Math.min(3, idx + 1)} flex flex-col justify-between p-7`}
                style={{
                  backgroundColor: isFeatured ? "var(--color-accent)" : "var(--color-bg)",
                  color: isFeatured ? "var(--color-accent-contrast)" : "var(--color-text)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                }}
              >
                <div>
                  <p className="mb-2 text-[12px] font-bold tracking-widest uppercase opacity-80">
                    {plan.name}
                  </p>
                  <div className="mb-4 flex items-baseline gap-1">
                    <span
                      className="text-[46px] font-bold leading-none"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-[14px] opacity-75">{plan.period}</span>
                  </div>
                  <p className="mb-6 text-[14px] leading-relaxed opacity-85">{plan.description}</p>
                  <ul className="mb-7 space-y-2 text-[13.5px]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="font-bold">&#8212;</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span
                  className="inline-flex w-full items-center justify-center px-5 py-3 text-[14px] font-bold"
                  style={
                    isFeatured
                      ? {
                          backgroundColor: "var(--color-bg)",
                          color: "var(--color-text)",
                          borderRadius: "var(--radius)",
                        }
                      : {
                          backgroundColor: "var(--color-accent)",
                          color: "var(--color-accent-contrast)",
                          borderRadius: "var(--radius)",
                        }
                  }
                >
                  {plan.ctaLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Pricing 3: Stacked Tier Rows — Horizontal structured strips on desktop, clean cards on mobile
 */
export function GymPricingRows({ content, compact, isMobile, paddingScale }: SectionComponentProps) {
  return (
    <section
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        paddingTop: getPad(paddingScale),
        paddingBottom: getPad(paddingScale),
      }}
    >
      <div
        className={`mx-auto ${compact ? "px-5" : "px-8"}`}
        style={{ maxWidth: "var(--container-width)" }}
      >
        <div className="mb-10 max-w-[640px]">
          <span
            className="mb-2 inline-block text-[11.5px] font-bold tracking-[0.16em] uppercase"
            style={{ color: "var(--color-accent)" }}
          >
            {content.pricingBadge}
          </span>
          <h2
            className={`mb-2 font-bold leading-tight ${isMobile ? "text-[28px]" : "text-[38px]"}`}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {content.pricingHeadline}
          </h2>
          <p className="text-[15px]" style={{ color: "var(--color-muted)" }}>
            {content.pricingSubtext}
          </p>
        </div>

        <div className="space-y-4">
          {content.pricingPlans.map((plan, idx) => (
            <div
              key={plan.id}
              className={`sk-stagger sk-stagger-${Math.min(3, idx + 1)} flex flex-col gap-5 p-6 ${
                compact ? "" : "md:flex-row md:items-center md:justify-between"
              }`}
              style={{
                backgroundColor: "var(--color-surface)",
                border: plan.featured
                  ? "2px solid var(--color-accent)"
                  : "1px solid var(--color-border)",
                borderRadius: "var(--radius)",
              }}
            >
              <div className="max-w-[520px]">
                <div className="mb-1.5 flex items-center gap-2.5">
                  <h3
                    className="text-[22px] font-bold"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span
                      className="px-2 py-0.5 text-[10px] font-bold uppercase"
                      style={{
                        backgroundColor: "var(--color-accent)",
                        color: "var(--color-accent-contrast)",
                        borderRadius: "var(--radius)",
                      }}
                    >
                      Best Value
                    </span>
                  )}
                </div>
                <p className="mb-3 text-[14px]" style={{ color: "var(--color-muted)" }}>
                  {plan.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {plan.features.map((feat) => (
                    <span
                      key={feat}
                      className="px-2.5 py-1 text-[12px]"
                      style={{
                        backgroundColor: "var(--color-bg)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius)",
                      }}
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`flex shrink-0 items-center gap-5 ${isMobile ? "justify-between" : ""}`}>
                <div className="text-right">
                  <span
                    className="text-[36px] font-bold leading-none"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {plan.price}
                  </span>
                  <span className="ml-1 text-[13px]" style={{ color: "var(--color-muted)" }}>
                    {plan.period}
                  </span>
                </div>
                <span
                  className="inline-flex items-center justify-center px-5 py-3 text-[13.5px] font-semibold"
                  style={{
                    backgroundColor: "var(--color-accent)",
                    color: "var(--color-accent-contrast)",
                    borderRadius: "var(--radius)",
                  }}
                >
                  {plan.ctaLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
