"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { PROCESS_STEPS, type ProcessStep } from "./repRepublicData";
import {
  DumbbellDuotoneIcon,
  ProcessAssessmentIcon,
  ProcessFoundationIcon,
  ProcessGoalIcon,
  ProcessProgrammingIcon,
  ProcessResultsIcon,
  ProcessTabIcon,
} from "./RepRepublicIcons";
import { useScrollElementProgress } from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./RepRepublic.module.css";

function StepIcon({
  iconKey,
  className,
}: {
  iconKey: ProcessStep["iconKey"];
  className: string;
}) {
  switch (iconKey) {
    case "assessment":
      return <ProcessAssessmentIcon className={className} />;
    case "goal":
      return <ProcessGoalIcon className={className} />;
    case "foundation":
      return <ProcessFoundationIcon className={className} />;
    case "programming":
      return <ProcessProgrammingIcon className={className} />;
    case "coaching":
      return <DumbbellDuotoneIcon className={className} />;
    case "results":
      return <ProcessResultsIcon className={className} />;
  }
}

export function RrProcessSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { offset } = useScrollElementProgress(gridRef, 38);

  return (
    <section
      id="rr-process"
      className={styles.rrRoot}
      style={{
        backgroundColor: "var(--color-surface, #161616)",
        color: "var(--color-text, #f5f5f0)",
        paddingBlock: "clamp(48px, 6cqw, 88px)",
      }}
    >
      <div className={styles.rrContainer}>
        {/* Centered Header */}
        <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <div
            className={`${styles.rrBadge} inline-flex items-center gap-2 text-[15px] font-medium`}
            style={{ color: "var(--color-accent, #ff4400)" }}
          >
            <ProcessTabIcon className="h-5 w-5" />
            <span>Process</span>
          </div>

          <h2
            className={`${styles.rrDisplay} mt-3 text-[clamp(42px,6.4cqw,86px)] font-semibold leading-[0.95] tracking-[-0.04em]`}
          >
            <AnimatedWords text="Floor to Form" startDelay={40} stepMs={50} />
          </h2>

          <p
            className="mt-4 text-[16px] font-medium leading-[1.5]"
            style={{ color: "var(--color-muted, #9a9a94)" }}
          >
            <AnimatedWords
              text="We make getting fit easy, safe, and fun, no experience needed."
              startDelay={140}
              stepMs={18}
            />
          </p>
        </div>

        {/* 3x2 Alternating Grid with subtle scroll column drift */}
        <div ref={gridRef} className={styles.rrProcessGrid}>
          {PROCESS_STEPS.map((step, idx) => {
            const colMod = idx % 3;
            const colDrift = colMod === 1 ? -offset * 0.55 : offset * 0.25;

            return step.variant === "dark" ? (
              <article
                key={step.number}
                style={{
                  borderRadius: "min(var(--radius, 10px), 12px)",
                  border: "1px solid var(--color-border, rgba(255,255,255,0.14))",
                  transform: `translate3d(0, ${colDrift.toFixed(1)}px, 0)`,
                  transition: "transform 80ms linear",
                  "--sk-elem-delay": `${idx * 65}ms`,
                } as React.CSSProperties}
                className={`${styles.rrCard} group relative flex h-[360px] flex-col justify-between overflow-hidden bg-[#090909] p-5 text-white`}
              >
                <Image
                  src={step.image.src}
                  alt={step.image.alt}
                  width={step.image.width}
                  height={step.image.height}
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090909]/85 via-[#090909]/45 to-[#090909]/25" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span style={{ color: "var(--color-accent, #fff569)" }}>
                      <StepIcon iconKey={step.iconKey} className="h-[30px] w-[30px]" />
                    </span>
                    <span
                      className="text-[15px] font-medium"
                      style={{ color: "var(--color-accent, #fff569)" }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3 className={`${styles.rrDisplay} mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-white`}>
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-medium leading-[1.45] text-white/85">
                    {step.description}
                  </p>
                </div>
              </article>
            ) : (
              <article
                key={step.number}
                style={{
                  backgroundColor: "var(--color-bg, #090909)",
                  color: "var(--color-text, #f5f5f0)",
                  borderColor: "var(--color-border, rgba(255,255,255,0.18))",
                  borderRadius: "min(var(--radius, 10px), 12px)",
                  transform: `translate3d(0, ${colDrift.toFixed(1)}px, 0)`,
                  transition: "transform 80ms linear",
                  "--sk-elem-delay": `${idx * 65}ms`,
                } as React.CSSProperties}
                className={`${styles.rrCard} group flex h-[360px] flex-col justify-between border p-5`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span style={{ color: "var(--color-accent, #ff4400)" }}>
                      <StepIcon iconKey={step.iconKey} className="h-[30px] w-[30px]" />
                    </span>
                    <span
                      className="text-[15px] font-medium"
                      style={{ color: "var(--color-accent, #ff4400)" }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3 className={`${styles.rrDisplay} mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em]`}>
                    {step.title}
                  </h3>
                  <p
                    className="mt-2 text-[15px] font-medium leading-[1.45]"
                    style={{ color: "var(--color-muted, #9a9a94)" }}
                  >
                    {step.description}
                  </p>
                </div>

                <div className="mt-4 h-[168px] w-full overflow-hidden rounded-[8px] bg-[#090909]">
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    width={step.image.width}
                    height={step.image.height}
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 330px"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
