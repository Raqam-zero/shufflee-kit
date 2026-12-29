"use client";

import React from "react";
import { ASSETS } from "./repRepublicData";
import { DumbbellBoldIcon, TargetIcon } from "./RepRepublicIcons";
import { RrRollingButton } from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./RepRepublic.module.css";

export function RrExperienceSection() {
  return (
    <section
      id="rr-experience"
      className={styles.rrRoot}
      style={{
        backgroundColor: "var(--color-surface, #161616)",
        color: "var(--color-text, #f5f5f0)",
        paddingBlock: "clamp(48px, 6cqw, 88px)",
      }}
    >
      <div className={styles.rrContainer}>
        <div className={styles.rrExperienceGrid}>
          {/* Left Copy Column */}
          <div className="flex flex-col">
            <h2
              className={`${styles.rrDisplay} text-[clamp(40px,6.2cqw,80px)] font-bold leading-[0.95] tracking-[-0.04em]`}
            >
              <span className="block" style={{ color: "var(--color-accent, #ff4400)" }}>
                <AnimatedWords text="Experience" startDelay={40} stepMs={50} />
              </span>
              <span className="block">
                <AnimatedWords text="Rep® Republic" startDelay={120} stepMs={50} />
              </span>
            </h2>

            <div
              className={`${styles.rrPanel} mt-9 border-t pt-7`}
              style={{
                borderColor: "var(--color-border, rgba(255,255,255,0.16))",
                "--sk-elem-delay": "80ms",
              } as React.CSSProperties}
            >
              <div className="flex items-center gap-3">
                <span style={{ color: "var(--color-accent, #ff4400)" }}>
                  <DumbbellBoldIcon className="h-9 w-9 shrink-0" />
                </span>
                <h3 className={`${styles.rrDisplay} text-[24px] font-semibold tracking-[-0.02em]`}>
                  Who We Are
                </h3>
              </div>
              <p
                className="mt-3 text-[15px] font-medium leading-[1.55]"
                style={{ color: "var(--color-muted, #9a9a94)" }}
              >
                <AnimatedWords
                  text="We're a high-performance fitness club focused on building strength, endurance, and a strong community. Our goal is to create impactful training experiences for individuals at every stage."
                  startDelay={140}
                  stepMs={16}
                />
              </p>
            </div>

            <div
              className={`${styles.rrPanel} mt-7 border-t pt-7`}
              style={{
                borderColor: "var(--color-border, rgba(255,255,255,0.16))",
                "--sk-elem-delay": "160ms",
              } as React.CSSProperties}
            >
              <div className="flex items-center gap-3">
                <span style={{ color: "var(--color-accent, #ff4400)" }}>
                  <TargetIcon className="h-9 w-9 shrink-0" />
                </span>
                <h3 className={`${styles.rrDisplay} text-[24px] font-semibold tracking-[-0.02em]`}>
                  What Drives Us
                </h3>
              </div>
              <p
                className="mt-3 text-[15px] font-medium leading-[1.55]"
                style={{ color: "var(--color-muted, #9a9a94)" }}
              >
                <AnimatedWords
                  text="We aim to support every member, from beginners to advanced athletes, in pushing their boundaries and achieving more than they thought possible."
                  startDelay={200}
                  stepMs={16}
                />
              </p>
            </div>

            <div
              className="mt-7 border-t pt-7"
              style={{ borderColor: "var(--color-border, rgba(255,255,255,0.16))" }}
            >
              <RrRollingButton variant="primary" className="h-11 px-7">
                Learn More
              </RrRollingButton>
            </div>
          </div>

          {/* Right Looping Video */}
          <div
            className={`${styles.rrCard} relative aspect-[548/620] w-full overflow-hidden bg-[#090909]`}
            style={{
              borderRadius: "min(var(--radius, 12px), 14px)",
              border: "1px solid var(--color-border, rgba(255,255,255,0.12))",
            }}
          >
            <video
              src={ASSETS.videos.experience}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
