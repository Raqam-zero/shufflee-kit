"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { PlusIcon } from "./HeavysetIcons";
import { HS_FAQS } from "./heavysetData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Heavyset.module.css";

interface HeavysetFaqData {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  faqs?: Array<{ question?: string; answer?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function HeavysetFaqSection() {
  const sec = useSectionData<HeavysetFaqData>();
  const eyebrowText = str(sec.eyebrow) ?? "[ 06 ] GOOD TO KNOW";
  const customHeading = str(sec.heading);
  const subtextText =
    str(sec.subtext) ??
    "Still unsure? Write to hello@heavyset.fit and a coach replies within the day.";

  const activeFaqs =
    Array.isArray(sec.faqs) && sec.faqs.length > 0
      ? sec.faqs.map((f, idx) => ({
          question: str(f.question) ?? `Question ${idx + 1}`,
          answer: str(f.answer) ?? "",
        }))
      : HS_FAQS;

  return (
    <section id="hs-faq" className={`${styles.hsRoot} ${styles.hsSection}`}>
      <div className={styles.hsContainer}>
        <div className={styles.hsFaqGrid}>
          {/* Left Title Column */}
          <div className={`${styles.hsFaqLeft} flex flex-col gap-5`} data-sk-focus="text">
            <span
              className={styles.hsMonoLabel}
              style={{ color: "var(--color-accent, #c6ff00)" }}
            >
              {eyebrowText}
            </span>
            <h2 className={styles.hsFaqTitle}>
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
                    <AnimatedWords text="QUESTIONS," startDelay={80} stepMs={55} />
                  </span>
                  <span
                    className={`${styles.hsBlurLine} block`}
                    style={{ color: "var(--color-accent, #c6ff00)" }}
                  >
                    <AnimatedWords text="ANSWERED" startDelay={160} stepMs={55} />
                  </span>
                </>
              )}
            </h2>
            <p
              className="max-w-[380px] text-[16px] leading-[1.6]"
              style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
            >
              <AnimatedWords
                key={subtextText}
                text={subtextText}
                startDelay={200}
                stepMs={18}
              />
            </p>
          </div>

          {/* Right Accordion Column */}
          <div className={styles.hsFaqRight} data-sk-focus="items">
            <Accordion.Root
              type="single"
              collapsible
              className="divide-y border-y"
              style={{ borderColor: "var(--color-border, rgba(245,245,240,0.12))" }}
            >
              {activeFaqs.map((item, idx) => (
                <Accordion.Item
                  key={`${item.question}-${idx}`}
                  value={`faq-${idx}`}
                  className="faqItem"
                  style={
                    {
                      borderColor: "var(--color-border, rgba(245,245,240,0.12))",
                      "--sk-elem-delay": `${idx * 55}ms`,
                    } as React.CSSProperties
                  }
                >
                  <Accordion.Header>
                    <Accordion.Trigger
                      className={`${styles.hsFaqTrigger} group flex w-full items-center justify-between gap-4 py-6 text-left font-semibold tracking-[-0.015em] transition-colors cursor-pointer`}
                      style={{ color: "var(--color-text, #f5f5f0)" }}
                    >
                      <span>{item.question}</span>
                      <span
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 group-hover:border-[var(--color-accent-on-bg)] group-hover:text-[var(--color-accent-on-bg)] group-data-[state=open]:bg-[var(--color-accent)] group-data-[state=open]:border-[var(--color-accent)] group-data-[state=open]:text-[var(--color-accent-contrast)]"
                        style={{
                          borderColor: "var(--color-border, rgba(245,245,240,0.18))",
                        }}
                      >
                        <PlusIcon
                          size={18}
                          strokeWidth={1.8}
                          className="transition-transform duration-200 group-data-[state=open]:rotate-45"
                        />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className={`${styles.hsFaqAccordionContent} overflow-hidden`}>
                    <p
                      className="pb-6 pr-12 text-[16px] leading-[1.6]"
                      style={{ color: "var(--color-muted, rgba(245,245,240,0.68))" }}
                    >
                      {item.answer}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
