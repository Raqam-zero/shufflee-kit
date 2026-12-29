"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ASSETS, FAQS } from "./repRepublicData";
import { BrandMarkLargeIcon, FaqTabIcon, PlusCloseIcon } from "./RepRepublicIcons";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./RepRepublic.module.css";

export function RrFaqSection() {
  return (
    <section
      id="rr-faqs"
      className={styles.rrRoot}
      style={{
        backgroundColor: "var(--color-surface, #161616)",
        color: "var(--color-text, #f5f5f0)",
        paddingBlock: "clamp(48px, 6cqw, 88px)",
      }}
    >
      <div className={styles.rrContainer}>
        <div className={styles.rrFaqGrid}>
          {/* Left Accordion Column */}
          <div className={styles.rrFaqLeft}>
            <div
              className={`${styles.rrBadge} inline-flex items-center gap-2 text-[15px] font-medium`}
              style={{ color: "var(--color-accent, #ff4400)" }}
            >
              <FaqTabIcon className="h-5 w-5" />
              <span>FAQs</span>
            </div>

            <h2
              className={`${styles.rrDisplay} mt-3 text-[clamp(42px,6.2cqw,82px)] font-semibold leading-[0.95] tracking-[-0.04em]`}
            >
              <AnimatedWords text="Got Questions?" startDelay={40} stepMs={50} />
            </h2>

            <Accordion.Root
              type="single"
              collapsible
              className="mt-9 w-full border-t-2"
              style={{ borderColor: "var(--color-border, rgba(255,255,255,0.22))" }}
            >
              {FAQS.map((faq, idx) => (
                <Accordion.Item
                  key={faq.id}
                  value={faq.id}
                  className={`${styles.rrPanel} border-b-2`}
                  style={{
                    borderColor: "var(--color-border, rgba(255,255,255,0.22))",
                    "--sk-elem-delay": `${idx * 45}ms`,
                  } as React.CSSProperties}
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-[18px] font-medium leading-[1.35] tracking-[-0.01em] transition-opacity hover:opacity-85">
                      <span>{faq.question}</span>
                      <span style={{ color: "var(--color-accent, #ff4400)" }}>
                        <PlusCloseIcon className={`${styles.rrFaqIcon} h-6 w-6 shrink-0`} />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className={`${styles.rrAccordionContent} overflow-hidden`}>
                    <div
                      className="pb-5 pr-8 text-[15px] font-medium leading-[1.55]"
                      style={{ color: "var(--color-muted, #9a9a94)" }}
                    >
                      {faq.answer}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>

          {/* Right Vertical Video + Accent Brand Mark Watermark */}
          <div className={`${styles.rrFaqRight} ${styles.rrFaqVideoSticky}`}>
            <div
              className={`${styles.rrCard} relative aspect-[536/740] w-full overflow-hidden bg-[#090909]`}
              style={{
                borderRadius: "min(var(--radius, 12px), 14px)",
                border: "1px solid var(--color-border, rgba(255,255,255,0.14))",
              }}
            >
              <video
                src={ASSETS.videos.faq}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-[#090909]/30" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span style={{ color: "var(--color-accent, #fff569)" }}>
                  <BrandMarkLargeIcon className="h-[168px] w-[174px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.35)]" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
