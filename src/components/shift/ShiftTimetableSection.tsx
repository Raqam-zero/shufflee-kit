"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  SHIFT_DAYS_ORDER,
  SHIFT_WEEKLY_SCHEDULE,
  type ShiftScheduleSession,
} from "./shiftData";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Shift.module.css";

interface ShiftTimetableSessionInput {
  id?: string;
  day?: string;
  dayShort?: string;
  time?: string;
  className?: string;
  duration?: string;
  coach?: string;
  zone?: string;
  spotsLeft?: number | string;
}

interface ShiftTimetableData {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  ctaLabel?: string;
  ctaHref?: string;
  sessions?: ShiftTimetableSessionInput[];
}

export function ShiftTimetableSection() {
  const sec = useSectionData<ShiftTimetableData>();
  const [selectedSession, setSelectedSession] = useState<ShiftScheduleSession | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const eyebrow = sec.eyebrow ?? "(03) Timetable";
  const heading = sec.heading ?? "This week";
  const subtext =
    sec.subtext ??
    "Book up to seven days ahead. Classes are capped, so the coach can watch everyone.";
  const ctaLabel = sec.ctaLabel ?? "Full timetable";
  const ctaHref = sec.ctaHref ?? "#sh-pricing";

  const activeSessions: ShiftScheduleSession[] = sec.sessions?.length
    ? sec.sessions.map((s, idx) => {
        const rawShort = (s.dayShort || "MON").trim().toUpperCase().slice(0, 3);
        const validDayShort = (
          SHIFT_DAYS_ORDER.some((d) => d.short === rawShort) ? rawShort : "MON"
        ) as ShiftScheduleSession["dayShort"];
        const dayNames: Record<ShiftScheduleSession["dayShort"], ShiftScheduleSession["day"]> = {
          MON: "Monday",
          TUE: "Tuesday",
          WED: "Wednesday",
          THU: "Thursday",
          FRI: "Friday",
          SAT: "Saturday",
          SUN: "Sunday",
        };
        const parsedSpots =
          typeof s.spotsLeft === "number" ? s.spotsLeft : Number(s.spotsLeft ?? 4);
        return {
          id: s.id || `custom-session-${idx}`,
          day: (s.day as ShiftScheduleSession["day"]) || dayNames[validDayShort],
          dayShort: validDayShort,
          time: s.time || "07:00",
          className: s.className || "Strength",
          duration: s.duration || "50 min",
          coach: s.coach || "Coach",
          zone: s.zone || "Main floor",
          spotsLeft: Number.isNaN(parsedSpots) ? 4 : parsedSpots,
        };
      })
    : SHIFT_WEEKLY_SCHEDULE;

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setSubmitted(false);
      setName("");
      setEmail("");
      setSelectedSession(null);
    }
  };

  return (
    <section
      id="sh-timetable"
      className={styles.shRoot}
      style={{
        backgroundColor: "var(--color-bg, #0d0f0f)",
        color: "var(--color-text, #f6f6f3)",
        paddingBlock: "clamp(56px, 7cqw, 108px)",
      }}
    >
      <div className={styles.shContainer}>
        <div className={styles.shSplitHeader}>
          <div data-sk-focus="text">
            <p
              className={`${styles.shEyebrow} mb-3`}
              style={{ color: "var(--color-accent, #ffd000)" }}
            >
              {eyebrow}
            </p>
            <h2
              className={`${styles.shDisplay} text-[clamp(38px,5.6cqw,82px)] font-semibold leading-[0.92] tracking-[-0.03em]`}
            >
              <AnimatedWords key={heading} text={heading} startDelay={40} stepMs={50} />
            </h2>
          </div>
          <div className="max-w-[380px] space-y-5">
            <p
              data-sk-focus="text"
              className="text-[15px] leading-[1.55]"
              style={{ color: "var(--color-muted, rgba(246,246,243,0.65))" }}
            >
              {subtext}
            </p>
            <a
              href={ctaHref}
              data-sk-btn="secondary"
              data-sk-focus="buttons"
              style={{
                borderColor: "var(--color-border, rgba(246,246,243,0.2))",
                color: "var(--color-text, #f6f6f3)",
                borderRadius: "min(var(--radius, 3px), 6px)",
              }}
              className={`${styles.shPill} inline-flex items-center justify-center border px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] transition-opacity hover:opacity-80`}
            >
              {ctaLabel}
            </a>
          </div>
        </div>

        {/* 7-Column Hairline Weekly Grid */}
        <div
          data-sk-focus="items"
          className={`${styles.shTimetableGrid} ${styles.shPanel}`}
          style={{ borderColor: "var(--color-border, rgba(246,246,243,0.16))" }}
        >
          {SHIFT_DAYS_ORDER.map((day) => {
            const sessions = activeSessions.filter(
              (s) => s.dayShort.toUpperCase() === day.short.toUpperCase()
            );
            const isToday = "isToday" in day && day.isToday;

            return (
              <div
                key={day.short}
                style={{ borderColor: "var(--color-border, rgba(246,246,243,0.16))" }}
                className="flex min-w-0 flex-col gap-2 border-b border-r p-2.5 last:border-b-0"
              >
                <div className="px-1.5 pt-1 pb-2">
                  <span
                    className={styles.shEyebrow}
                    style={{
                      color: isToday
                        ? "var(--color-accent, #ffd000)"
                        : "var(--color-muted, rgba(246,246,243,0.6))",
                    }}
                  >
                    {day.short}
                  </span>
                </div>

                {sessions.map((session) => (
                  <button
                    key={session.id}
                    type="button"
                    onClick={() => setSelectedSession(session)}
                    style={{
                      backgroundColor: "var(--color-surface, #171a1a)",
                      borderColor: "var(--color-border, transparent)",
                      borderRadius: "min(var(--radius, 3px), 6px)",
                    }}
                    className="group w-full cursor-pointer border p-3 text-left transition-opacity hover:opacity-90"
                  >
                    <p className="text-[14px] font-semibold tracking-[-0.01em]">
                      {session.time}
                    </p>
                    <p
                      className="mt-0.5 text-[13px] font-medium"
                      style={{ color: "var(--color-accent, #ffd000)" }}
                    >
                      {session.className}
                    </p>
                    <p
                      className="mt-1 text-[12px]"
                      style={{ color: "var(--color-muted, rgba(246,246,243,0.62))" }}
                    >
                      {session.coach}
                    </p>
                    {session.spotsLeft === 0 && (
                      <p
                        className="mt-2 text-[10px] font-semibold uppercase tracking-[0.08em]"
                        style={{ color: "var(--color-accent, #ffd000)" }}
                      >
                        Full · Waitlist
                      </p>
                    )}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Radix Booking Dialog */}
      <Dialog.Root open={Boolean(selectedSession)} onOpenChange={handleOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
          <Dialog.Content
            style={{
              backgroundColor: "var(--color-surface, #171a1a)",
              color: "var(--color-text, #f6f6f3)",
              borderColor: "var(--color-border, rgba(246,246,243,0.18))",
            }}
            className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-[4px] border p-7 shadow-2xl focus:outline-none"
          >
            {selectedSession && (
              <>
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p
                      className={`${styles.shEyebrow} mb-1.5`}
                      style={{ color: "var(--color-muted, rgba(246,246,243,0.65))" }}
                    >
                      {selectedSession.day} · {selectedSession.time} · {selectedSession.duration}
                    </p>
                    <Dialog.Title className={`${styles.shDisplay} text-[30px] font-semibold leading-none`}>
                      {selectedSession.className}
                    </Dialog.Title>
                    <Dialog.Description className="mt-2 text-[14px] opacity-75">
                      Coach: {selectedSession.coach} · {selectedSession.zone}
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close modal"
                      style={{ borderColor: "var(--color-border, rgba(246,246,243,0.2))" }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border cursor-pointer"
                    >
                      <span className="relative block h-3.5 w-3.5">
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-3.5 -translate-y-1/2 rotate-45 bg-current" />
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-3.5 -translate-y-1/2 -rotate-45 bg-current" />
                      </span>
                    </button>
                  </Dialog.Close>
                </div>

                {submitted ? (
                  <div
                    style={{
                      backgroundColor: "var(--color-bg, #0d0f0f)",
                      borderColor: "var(--color-border, rgba(246,246,243,0.16))",
                    }}
                    className="space-y-3 rounded-[4px] border p-5"
                  >
                    <p className={styles.shEyebrow}>
                      {selectedSession.spotsLeft === 0 ? "Waitlist confirmed" : "Spot reserved"}
                    </p>
                    <p className="text-[14px] leading-relaxed opacity-85">
                      Thanks, <strong>{name || "Member"}</strong>. Confirmation for{" "}
                      <strong>{selectedSession.className}</strong> on {selectedSession.day} at{" "}
                      {selectedSession.time} sent to <strong>{email || "your inbox"}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleOpenChange(false)}
                      style={{
                        backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
                        color: "var(--color-btn-text, #0d0f0f)",
                      }}
                      className="w-full rounded-[3px] py-3 text-[12px] font-semibold uppercase tracking-[0.06em]"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className={`${styles.shEyebrow} mb-1.5 block opacity-70`}>Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        style={{
                          backgroundColor: "var(--color-bg, #0d0f0f)",
                          borderColor: "var(--color-border, rgba(246,246,243,0.2))",
                        }}
                        className="h-[44px] w-full rounded-[3px] border px-3.5 text-[14px] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className={`${styles.shEyebrow} mb-1.5 block opacity-70`}>Email</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        style={{
                          backgroundColor: "var(--color-bg, #0d0f0f)",
                          borderColor: "var(--color-border, rgba(246,246,243,0.2))",
                        }}
                        className="h-[44px] w-full rounded-[3px] border px-3.5 text-[14px] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      style={{
                        backgroundColor: "var(--color-btn-bg, var(--color-accent, #ffd000))",
                        color: "var(--color-btn-text, #0d0f0f)",
                      }}
                      className="w-full rounded-[3px] py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] cursor-pointer"
                    >
                      {selectedSession.spotsLeft === 0 ? "Join waitlist" : "Reserve spot"}
                    </button>
                  </form>
                )}
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
