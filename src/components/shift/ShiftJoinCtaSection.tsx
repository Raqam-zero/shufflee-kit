"use client";

import React, { useState } from "react";
import * as Select from "@radix-ui/react-select";
import { SHIFT_PRICING_PLANS } from "./shiftData";
import { ArrowRightIcon, ChevronDownIcon } from "./ShiftIcons";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftJoinCtaData {
  eyebrow?: string;
  heading?: string;
  step1Label?: string;
  step2Label?: string;
  step3Label?: string;
  submitLabel?: string;
  successMessage?: string;
}

export function ShiftJoinCtaSection() {
  const sec = useSectionData<ShiftJoinCtaData>();
  const [planId, setPlanId] = useState("monthly");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const eyebrow = sec.eyebrow ?? "Join online";
  const heading = sec.heading ?? "Join SHIFT";
  const step1Label = sec.step1Label ?? "1 Plan";
  const step2Label = sec.step2Label ?? "2 Your details";
  const step3Label = sec.step3Label ?? "3 Ready";
  const submitLabel = sec.submitLabel ?? "Claim free first class";
  const customSuccessMessage = sec.successMessage;

  const selectedPlan =
    SHIFT_PRICING_PLANS.find((p) => p.id === planId) ?? SHIFT_PRICING_PLANS[1];

  return (
    <section
      id="sh-join"
      className={styles.shRoot}
      style={{
        backgroundColor: "var(--color-surface, #171a1a)",
        color: "var(--color-text, #f6f6f3)",
        paddingBlock: "clamp(56px, 7cqw, 108px)",
      }}
    >
      <div className={styles.shContainer}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div data-sk-focus="text">
            <p
              className={`${styles.shEyebrow} mb-3`}
              style={{ color: "var(--color-accent, #ffd000)" }}
            >
              {eyebrow}
            </p>
            <h2
              className={`${styles.shDisplay} text-[clamp(42px,6.4cqw,92px)] font-bold leading-[0.88] tracking-[-0.035em]`}
            >
              <AnimatedWords key={heading} text={heading} startDelay={40} stepMs={50} />
            </h2>
          </div>

          <div data-sk-focus="text" className="flex flex-wrap items-center gap-2">
            <span
              className={`${styles.shEyebrow} rounded-[2px] px-3.5 py-2`}
              style={{
                backgroundColor: "var(--color-accent, #ffd000)",
                color: "var(--color-accent-contrast, #0d0f0f)",
              }}
            >
              {step1Label}
            </span>
            <span
              className={`${styles.shEyebrow} rounded-[2px] px-3.5 py-2`}
              style={{
                backgroundColor: "var(--color-accent, #ffd000)",
                color: "var(--color-accent-contrast, #0d0f0f)",
              }}
            >
              {step2Label}
            </span>
            <span
              style={{
                borderColor: "var(--color-border, rgba(246,246,243,0.22))",
                backgroundColor: submitted
                  ? "var(--color-accent, #ffd000)"
                  : "transparent",
                color: submitted
                  ? "var(--color-accent-contrast, #0d0f0f)"
                  : "var(--color-muted, rgba(246,246,243,0.65))",
              }}
              className={`${styles.shEyebrow} rounded-[2px] border px-3.5 py-2`}
            >
              {step3Label}
            </span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "var(--color-bg, #0d0f0f)",
            borderColor: "var(--color-border, rgba(246,246,243,0.16))",
            borderRadius: "min(var(--radius, 4px), 8px)",
          }}
          className={`${styles.shCard} max-w-[780px] border p-7 sm:p-10`}
        >
          {submitted ? (
            <div data-sk-focus="text" className="space-y-5">
              <p
                className={styles.shEyebrow}
                style={{ color: "var(--color-accent, #ffd000)" }}
              >
                Step 3 · Ready to train
              </p>
              <h3 className={`${styles.shDisplay} text-[32px] font-semibold leading-none`}>
                Welcome to SHIFT{firstName ? `, ${firstName}` : ""}.
              </h3>
              <p
                className="text-[15px] leading-relaxed"
                style={{ color: "var(--color-muted, rgba(246,246,243,0.72))" }}
              >
                {customSuccessMessage ? (
                  customSuccessMessage
                ) : (
                  <>
                    Your <strong>{selectedPlan.name}</strong> membership ({selectedPlan.price}{" "}
                    {selectedPlan.period}) is reserved. First session is free at checkout.
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                style={{
                  backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
                  color: "var(--color-btn-text, var(--color-accent-contrast, #0d0f0f))",
                }}
                className="rounded-[3px] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] cursor-pointer"
              >
                Edit details
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              <div className="sm:col-span-2">
                <label className={`${styles.shEyebrow} mb-2 block opacity-75`}>
                  Membership plan
                </label>
                <Select.Root value={planId} onValueChange={setPlanId}>
                  <Select.Trigger
                    style={{
                      backgroundColor: "var(--color-surface, #171a1a)",
                      borderColor: "var(--color-border, rgba(246,246,243,0.2))",
                      color: "var(--color-text, #f6f6f3)",
                    }}
                    className="flex h-[46px] w-full items-center justify-between rounded-[3px] border px-4 text-[14px] focus:outline-none cursor-pointer"
                  >
                    <Select.Value />
                    <Select.Icon>
                      <ChevronDownIcon className="h-4 w-4 opacity-70" />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content
                      style={{
                        backgroundColor: "var(--color-surface, #171a1a)",
                        borderColor: "var(--color-border, rgba(246,246,243,0.2))",
                        color: "var(--color-text, #f6f6f3)",
                      }}
                      className="z-50 overflow-hidden rounded-[4px] border shadow-xl"
                    >
                      <Select.Viewport className="p-1">
                        {SHIFT_PRICING_PLANS.map((plan) => (
                          <Select.Item
                            key={plan.id}
                            value={plan.id}
                            className="cursor-pointer rounded-[2px] px-3 py-2 text-[14px] outline-none hover:bg-white/10"
                          >
                            <Select.ItemText>
                              {plan.name} · {plan.price} {plan.period}
                            </Select.ItemText>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>

              <div>
                <label className={`${styles.shEyebrow} mb-2 block opacity-75`}>
                  First name
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Alex"
                  style={{
                    backgroundColor: "var(--color-surface, #171a1a)",
                    borderColor: "var(--color-border, rgba(246,246,243,0.2))",
                  }}
                  className="h-[46px] w-full rounded-[3px] border px-4 text-[14px] focus:outline-none"
                />
              </div>

              <div>
                <label className={`${styles.shEyebrow} mb-2 block opacity-75`}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@shifthall.nl"
                  style={{
                    backgroundColor: "var(--color-surface, #171a1a)",
                    borderColor: "var(--color-border, rgba(246,246,243,0.2))",
                  }}
                  className="h-[46px] w-full rounded-[3px] border px-4 text-[14px] focus:outline-none"
                />
              </div>

              <div data-sk-focus="buttons" className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  data-sk-btn="primary"
                  style={{
                    backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
                    color: "var(--color-btn-text, var(--color-accent-contrast, #0d0f0f))",
                    borderRadius: "min(var(--radius, 3px), 6px)",
                  }}
                  className="group inline-flex w-full items-center justify-center gap-2.5 py-4 text-[13px] font-semibold uppercase tracking-[0.06em] cursor-pointer"
                >
                  <span>{submitLabel}</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
