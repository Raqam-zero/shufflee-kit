"use client";

import React, { useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Heavyset.module.css";

interface HeavysetBmiData {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  heightLabel?: string;
  weightLabel?: string;
  resultLabel?: string;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

function getBmiCategory(bmi: number): {
  label: string;
  badgeBg: string;
  badgeText: string;
} {
  if (bmi < 18.5) {
    return {
      label: "UNDERWEIGHT",
      badgeBg: "#60b6ff",
      badgeText: "#0a0a0a",
    };
  }
  if (bmi < 25) {
    return {
      label: "HEALTHY",
      badgeBg: "var(--color-accent, #c6ff00)",
      badgeText: "var(--color-accent-contrast, #0a0a0a)",
    };
  }
  if (bmi < 30) {
    return {
      label: "OVERWEIGHT",
      badgeBg: "#ffb800",
      badgeText: "#0a0a0a",
    };
  }
  return {
    label: "OBESE",
    badgeBg: "#ff4f1a",
    badgeText: "#0a0a0a",
  };
}

export function HeavysetBmiSection() {
  const sec = useSectionData<HeavysetBmiData>();
  const [heightCm, setHeightCm] = useState(178);
  const [weightKg, setWeightKg] = useState(78);

  const eyebrowText = str(sec.eyebrow) ?? "[ 03 ] KNOW YOUR NUMBERS";
  const customHeading = str(sec.heading);
  const subtextText =
    str(sec.subtext) ??
    "Drag the sliders to get your BMI in seconds. It is only a starting point: your coach will do a full body composition scan on your first visit.";
  const heightLabelText = str(sec.heightLabel) ?? "HEIGHT";
  const weightLabelText = str(sec.weightLabel) ?? "WEIGHT";
  const resultLabelText = str(sec.resultLabel) ?? "YOUR BMI";

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const bmiDisplay = bmi.toFixed(1);
  const category = getBmiCategory(bmi);
  const indicatorPercent = Math.max(
    2,
    Math.min(98, ((bmi - 14) / (40 - 14)) * 100)
  );

  return (
    <section id="hs-bmi" className={`${styles.hsRoot} ${styles.hsSection}`}>
      <div className={styles.hsContainer}>
        <div className={`${styles.hsBmiOuter} ${styles.hsCard}`}>
          <div className={styles.hsBmiGrid}>
            {/* Left Copy */}
            <div className={`${styles.hsBmiCopy} flex flex-col gap-5`} data-sk-focus="text">
              <span
                className={styles.hsMonoLabel}
                style={{ color: "var(--color-accent, #c6ff00)" }}
              >
                {eyebrowText}
              </span>
              <h2 className={styles.hsBmiTitle}>
                {customHeading ? (
                  <span
                    className={`${styles.hsBlurLine} block`}
                    style={{ color: "var(--color-text, #f5f5f0)" }}
                  >
                    <AnimatedWords key={customHeading} text={customHeading} startDelay={80} stepMs={55} />
                  </span>
                ) : (
                  <>
                    <span
                      className={`${styles.hsBlurLine} block`}
                      style={{ color: "var(--color-text, #f5f5f0)" }}
                    >
                      <AnimatedWords text="START WHERE" startDelay={80} stepMs={55} />
                    </span>
                    <span
                      className={`${styles.hsBlurLine} block`}
                      style={{ color: "var(--color-accent, #c6ff00)" }}
                    >
                      <AnimatedWords text="YOU ARE" startDelay={160} stepMs={55} />
                    </span>
                  </>
                )}
              </h2>
              <p
                className="max-w-[480px] text-[clamp(15px,1.25cqw,18px)] leading-[1.55]"
                style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
              >
                <AnimatedWords
                  key={subtextText}
                  text={subtextText}
                  startDelay={200}
                  stepMs={16}
                />
              </p>
            </div>

            {/* Right Interactive Panel */}
            <div
              className={`${styles.hsBmiCalcCol} ${styles.hsBmiPanel} ${styles.hsPanel}`}
              style={{ "--sk-elem-delay": "140ms" } as React.CSSProperties}
            >
              {/* Height Slider */}
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between">
                  <span
                    className={styles.hsMonoLabel}
                    style={{ color: "var(--color-muted, rgba(245,245,240,0.58))" }}
                  >
                    {heightLabelText}
                  </span>
                  <span
                    className="text-[18px] font-bold tabular-nums"
                    style={{
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      color: "var(--color-text, #f5f5f0)",
                    }}
                  >
                    {heightCm} cm
                  </span>
                </div>
                <Slider.Root
                  value={[heightCm]}
                  onValueChange={([v]) => setHeightCm(v)}
                  min={140}
                  max={220}
                  step={1}
                  aria-label="Height in centimeters"
                  className="relative flex h-5 w-full touch-none select-none items-center cursor-pointer"
                >
                  <Slider.Track className="relative h-[6px] w-full grow overflow-hidden rounded-full bg-[rgba(245,245,240,0.16)]">
                    <Slider.Range
                      className="absolute h-full"
                      style={{ backgroundColor: "var(--color-accent, #c6ff00)" }}
                    />
                  </Slider.Track>
                  <Slider.Thumb
                    className="block h-5 w-5 rounded-full border-2 border-[#0a0a0a] shadow-md transition-transform hover:scale-110 focus:outline-none"
                    style={{ backgroundColor: "var(--color-accent, #c6ff00)" }}
                  />
                </Slider.Root>
              </div>

              {/* Weight Slider */}
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between">
                  <span
                    className={styles.hsMonoLabel}
                    style={{ color: "var(--color-muted, rgba(245,245,240,0.58))" }}
                  >
                    {weightLabelText}
                  </span>
                  <span
                    className="text-[18px] font-bold tabular-nums"
                    style={{
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      color: "var(--color-text, #f5f5f0)",
                    }}
                  >
                    {weightKg} kg
                  </span>
                </div>
                <Slider.Root
                  value={[weightKg]}
                  onValueChange={([v]) => setWeightKg(v)}
                  min={40}
                  max={160}
                  step={1}
                  aria-label="Weight in kilograms"
                  className="relative flex h-5 w-full touch-none select-none items-center cursor-pointer"
                >
                  <Slider.Track className="relative h-[6px] w-full grow overflow-hidden rounded-full bg-[rgba(245,245,240,0.16)]">
                    <Slider.Range
                      className="absolute h-full"
                      style={{ backgroundColor: "var(--color-accent, #c6ff00)" }}
                    />
                  </Slider.Track>
                  <Slider.Thumb
                    className="block h-5 w-5 rounded-full border-2 border-[#0a0a0a] shadow-md transition-transform hover:scale-110 focus:outline-none"
                    style={{ backgroundColor: "var(--color-accent, #c6ff00)" }}
                  />
                </Slider.Root>
              </div>

              {/* Result Display */}
              <div
                className="pt-4 border-t flex flex-col gap-4"
                style={{ borderColor: "var(--color-border, rgba(245,245,240,0.1))" }}
              >
                <div className="flex items-end justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span
                      className={styles.hsMonoLabel}
                      style={{ color: "var(--color-muted, rgba(245,245,240,0.58))" }}
                    >
                      {resultLabelText}
                    </span>
                    <span
                      className={`${styles.hsDisplay} text-[clamp(44px,4.5cqw,60px)] leading-[0.95] font-extrabold tracking-[-0.04em] tabular-nums`}
                      style={{ color: "var(--color-accent, #c6ff00)" }}
                    >
                      {bmiDisplay}
                    </span>
                  </div>
                  <span
                    className={`${styles.hsBadge} ${styles.hsMonoLabel} rounded-full px-4 py-1.5 font-bold`}
                    style={{
                      backgroundColor: category.badgeBg,
                      color: category.badgeText,
                    }}
                  >
                    {category.label}
                  </span>
                </div>

                {/* Gradient Spectrum Indicator */}
                <div className="relative h-2.5 w-full rounded-full overflow-visible mt-1">
                  <div
                    className="h-full w-full rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #60b6ff 0%, #c6ff00 38%, #ffb800 68%, #ff4f1a 100%)",
                    }}
                  />
                  <div
                    style={{ left: `${indicatorPercent}%` }}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#f5f5f0] border-[3px] border-[#0a0a0a] shadow-md transition-[left] duration-150"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
