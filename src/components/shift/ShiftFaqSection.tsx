"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { SHIFT_FAQ } from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftFaqItem {
  question: string;
  answer: string;
}

interface ShiftFaqData {
  eyebrow?: string;
  heading?: string;
  faqs?: ShiftFaqItem[];
}

export function ShiftFaqSection() {
  const sec = useSectionData<ShiftFaqData>();
  const eyebrow = sec.eyebrow ?? "(07) Common questions";
  const heading = sec.heading ?? "Good to know";
  const faqs = sec.faqs?.length
    ? sec.faqs
    : SHIFT_FAQ.map((item) => ({ question: item.q, answer: item.a }));

  return (
    <section
      id="sh-faq"
      className={styles.shRoot}
      style={{
        backgroundColor: "var(--color-bg, #0d0f0f)",
        color: "var(--color-text, #f6f6f3)",
        paddingBlock: "clamp(56px, 7cqw, 108px)",
      }}
    >
      <div className={styles.shContainer}>
        <div className="max-w-[820px]">
          <div data-sk-focus="text">
            <p
              className={`${styles.shEyebrow} mb-3`}
              style={{ color: "var(--color-accent, #ffd000)" }}
            >
              {eyebrow}
            </p>
            <h2
              className={`${styles.shDisplay} mb-10 text-[clamp(36px,5.2cqw,74px)] font-semibold leading-[0.94] tracking-[-0.03em]`}
            >
              <AnimatedWords key={heading} text={heading} startDelay={40} stepMs={50} />
            </h2>
          </div>

          <Accordion.Root
            type="single"
            collapsible
            data-sk-focus="items"
            className="border-t"
            style={{ borderColor: "var(--color-border, rgba(246,246,243,0.16))" }}
          >
            {faqs.map((item, idx) => (
              <Accordion.Item
                key={`${item.question}-${idx}`}
                value={`${item.question}-${idx}`}
                style={{
                  borderColor: "var(--color-border, rgba(246,246,243,0.16))",
                  "--sk-elem-delay": `${idx * 45}ms`,
                } as React.CSSProperties}
                className={`${styles.shPanel} border-b`}
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left">
                    <span className="text-[17px] font-semibold tracking-[-0.015em]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{ color: "var(--color-accent, #ffd000)" }}
                      className="relative h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-45"
                    >
                      <span className="absolute left-0 top-1/2 h-[1.5px] w-3.5 -translate-y-1/2 bg-current" />
                      <span className="absolute left-1/2 top-0 h-3.5 w-[1.5px] -translate-x-1/2 bg-current" />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className={`${styles.shAccordionContent} overflow-hidden`}>
                  <div
                    className="max-w-[680px] pb-5 text-[15px] leading-[1.6]"
                    style={{ color: "var(--color-muted, rgba(246,246,243,0.68))" }}
                  >
                    {item.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
