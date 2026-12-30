"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { PlusIcon } from "./HeavysetIcons";
import { HsPillButton } from "./HeavysetPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./Heavyset.module.css";

export function HeavysetFooterSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer
      className={`${styles.hsRoot} border-t pt-[72px] pb-[32px]`}
      style={{ borderColor: "var(--color-border, rgba(245,245,240,0.12))" }}
    >
      <div className={styles.hsContainer}>
        {/* Top Row */}
        <div className={styles.hsFooterTop}>
          {/* Newsletter */}
          <div className={`${styles.hsFooterNewsletter} flex flex-col items-start gap-4`}>
            <span
              className={styles.hsMonoLabel}
              style={{ color: "var(--color-accent, #c6ff00)" }}
            >
              STAY IN THE LOOP
            </span>
            <p
              className="text-[16px] leading-[1.55] max-w-[340px]"
              style={{ color: "var(--color-muted, rgba(245,245,240,0.78))" }}
            >
              <AnimatedWords
                text="New programs, open-gym events and member-only drops. One email a month."
                startDelay={80}
                stepMs={18}
              />
            </p>
            <Dialog.Root
              open={dialogOpen}
              onOpenChange={(next) => {
                setDialogOpen(next);
                if (!next) {
                  setSubscribed(false);
                  setEmail("");
                }
              }}
            >
              <Dialog.Trigger asChild>
                <div>
                  <HsPillButton variant="tertiary">Join the list</HsPillButton>
                </div>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
                <Dialog.Content
                  className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-[24px] border p-8 shadow-2xl focus:outline-none"
                  style={{
                    backgroundColor: "var(--color-surface, #151515)",
                    borderColor: "var(--color-border, rgba(245,245,240,0.12))",
                    color: "var(--color-text, #f5f5f0)",
                  }}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span
                        className={`${styles.hsMonoLabel} block mb-2`}
                        style={{ color: "var(--color-accent, #c6ff00)" }}
                      >
                        STAY IN THE LOOP
                      </span>
                      <Dialog.Title
                        className={`${styles.hsDisplay} text-[26px] leading-[1.05] font-extrabold uppercase tracking-[-0.03em]`}
                      >
                        ONE EMAIL A MONTH.
                      </Dialog.Title>
                    </div>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        data-sk-btn="icon"
                        aria-label="Close modal"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border cursor-pointer"
                        style={{ borderColor: "var(--color-border, rgba(245,245,240,0.18))" }}
                      >
                        <PlusIcon size={18} className="rotate-45" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <Dialog.Description
                    className="text-[15px] leading-[1.5] mb-6"
                    style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
                  >
                    New programs, open-gym events and member-only drops. Zero
                    spam.
                  </Dialog.Description>

                  {subscribed ? (
                    <div
                      className="rounded-[16px] p-5"
                      style={{
                        backgroundColor: "var(--color-accent, #c6ff00)",
                        color: "var(--color-accent-contrast, #0a0a0a)",
                      }}
                    >
                      <p className={`${styles.hsDisplay} text-[18px] font-extrabold uppercase tracking-[-0.02em]`}>
                        YOU&apos;RE ON THE LIST.
                      </p>
                      <p className="mt-1 text-[14px] opacity-80">
                        Watch your inbox for our next monthly drop.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                      <label
                        htmlFor="hs-newsletter-email"
                        className={styles.hsMonoLabel}
                        style={{ color: "var(--color-muted, rgba(245,245,240,0.62))" }}
                      >
                        EMAIL
                      </label>
                      <input
                        id="hs-newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full rounded-[12px] border px-4 py-3 text-[15px] focus:outline-none"
                        style={{
                          backgroundColor: "var(--color-bg, #0a0a0a)",
                          borderColor: "var(--color-border, rgba(245,245,240,0.14))",
                          color: "var(--color-text, #f5f5f0)",
                        }}
                      />
                      <button
                        type="submit"
                        data-sk-btn="primary"
                        className="mt-2 w-full rounded-full py-3.5 text-[15px] font-semibold transition-colors cursor-pointer"
                        style={{
                          backgroundColor: "var(--color-btn-bg, var(--color-accent, #c6ff00))",
                          color: "var(--color-btn-text, var(--color-accent-contrast, #0a0a0a))",
                        }}
                      >
                        Subscribe
                      </button>
                    </form>
                  )}
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>

          {/* Link Columns */}
          <div className={styles.hsFooterLinksGrid}>
            <div className="flex flex-col gap-3.5">
              <span
                className={styles.hsMonoLabel}
                style={{ color: "var(--color-muted, rgba(245,245,240,0.45))" }}
              >
                TRAIN
              </span>
              {["Classes", "Coaches", "Membership"].map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="text-[15px] hover:opacity-80">
                  {l}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3.5">
              <span
                className={styles.hsMonoLabel}
                style={{ color: "var(--color-muted, rgba(245,245,240,0.45))" }}
              >
                INFO
              </span>
              {["Free trial", "Contact", "Privacy"].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} className="text-[15px] hover:opacity-80">
                  {l}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3.5">
              <span
                className={styles.hsMonoLabel}
                style={{ color: "var(--color-muted, rgba(245,245,240,0.45))" }}
              >
                FOLLOW
              </span>
              {["Instagram", "X / Twitter", "YouTube"].map((l) => (
                <span key={l} className="text-[15px] cursor-pointer hover:opacity-80">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Giant Full-Width Wordmark */}
        <div className="py-6 select-none overflow-hidden">
          <p className={styles.hsFooterWordmark}>
            <AnimatedWords text="HEAVYSET" startDelay={120} stepMs={60} />
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className={styles.hsFooterBottom}>
          <p
            className="text-[13px]"
            style={{ color: "var(--color-muted, rgba(245,245,240,0.5))" }}
          >
            © 2026 Heavyset Training Co. All rights reserved.
          </p>
          <p
            className={styles.hsMonoLabel}
            style={{ color: "var(--color-muted, rgba(245,245,240,0.5))" }}
          >
            OPEN 24/7 · BROOKLYN · AUSTIN · LA
          </p>
        </div>
      </div>
    </footer>
  );
}
