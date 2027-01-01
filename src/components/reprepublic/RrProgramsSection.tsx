"use client";

import React, { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ASSETS, PROGRAMS, type ProgramItem } from "./repRepublicData";
import { PlusCloseIcon, ProgramsTabIcon, StarFillIcon } from "./RepRepublicIcons";
import { RrCeoCard, RrRollingButton, RrVisualBreakImage } from "./RepRepublicPrimitives";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { useCanvasScroll } from "@/components/canvas/CanvasScrollContext";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./RepRepublic.module.css";

interface RrProgramsData {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  ceoLabel?: string;
  enrollLabel?: string;
  breakImage?: string;
  programs?: Array<{
    number?: string;
    title?: string;
    description?: string;
    meta?: string;
    trusted?: string;
  }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

function SortableProgramRow({
  program,
  rank,
}: {
  program: ProgramItem;
  rank: number;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: program.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 30 : 1,
    borderColor: isDragging
      ? "var(--color-accent, #ff4400)"
      : "var(--color-border, rgba(255,255,255,0.16))",
    backgroundColor: "var(--color-surface, #161616)",
    color: "var(--color-text, #f5f5f0)",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex cursor-grab items-center justify-between gap-4 rounded-[8px] border px-4 py-3 active:cursor-grabbing"
    >
      <div className="flex items-center gap-3">
        <span
          style={{
            backgroundColor: "var(--color-accent, #ff4400)",
            color: "var(--color-accent-contrast, #090909)",
          }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold"
        >
          {rank}
        </span>
        <div>
          <div className={`${styles.rrDisplay} text-[17px] font-semibold leading-tight`}>
            {program.title}
          </div>
          <div className="text-[12px] opacity-70">{program.meta}</div>
        </div>
      </div>
      <span className="text-[12px] font-medium uppercase tracking-wider opacity-60">
        Drag
      </span>
    </div>
  );
}

export function RrProgramsSection() {
  const sec = useSectionData<RrProgramsData>();

  const schemaPrograms: ProgramItem[] = React.useMemo(() => {
    if (Array.isArray(sec.programs) && sec.programs.length > 0) {
      return sec.programs.map((p, idx) => {
        const base = PROGRAMS[idx % PROGRAMS.length];
        return {
          id: `rr-prog-custom-${idx}`,
          number: str(p.number) ?? `0${idx + 1}`,
          title: str(p.title) ?? base.title,
          description: str(p.description) ?? base.description,
          meta: str(p.meta) ?? base.meta,
          trusted: str(p.trusted) ?? base.trusted,
          variant: idx % 2 === 0 ? "elevated" : "primary",
        };
      });
    }
    return PROGRAMS;
  }, [sec.programs]);

  const [orderedPrograms, setOrderedPrograms] = useState<ProgramItem[]>(schemaPrograms);
  useEffect(() => {
    setOrderedPrograms(schemaPrograms);
  }, [schemaPrograms]);

  const [plannerOpen, setPlannerOpen] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const { scrollContainerRef } = useCanvasScroll();
  const [deckProgress, setDeckProgress] = useState(0);

  const eyebrowText = str(sec.eyebrow) ?? "Programs";
  const headingText = str(sec.heading) ?? "Find Your Program";
  const subtextText =
    str(sec.subtext) ??
    "Inspire every member to reach their full potential through smart, safe, and high-energy training.";
  const ceoLabel = str(sec.ceoLabel) ?? "Ask CEO";
  const enrollLabel = str(sec.enrollLabel) ?? "Enroll Now";
  const breakImgSrc = str(sec.breakImage);
  const breakImage = breakImgSrc ? { ...ASSETS.marquee2, src: breakImgSrc } : ASSETS.marquee2;

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const containerEl = scrollContainerRef?.current ?? null;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const deck = deckRef.current;
      if (!deck) return;
      const rect = deck.getBoundingClientRect();
      const cRect = containerEl ? containerEl.getBoundingClientRect() : null;
      const vpTop = cRect ? cRect.top : 0;
      const vpHeight = cRect ? cRect.height : window.innerHeight || 900;
      const travel = Math.max(1, rect.height - vpHeight * 0.5);
      const passed = vpTop + 120 - rect.top;
      setDeckProgress(Math.max(0, Math.min(1, passed / travel)));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    const target: EventTarget = containerEl ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollContainerRef]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setOrderedPrograms((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  return (
    <div className={styles.rrRoot}>
      <section
        id="rr-programs"
        style={{
          backgroundColor: "var(--color-bg, #090909)",
          color: "var(--color-text, #f5f5f0)",
          paddingBlock: "clamp(48px, 6cqw, 88px)",
        }}
      >
        <div className={styles.rrContainer}>
          <div className={styles.rrSplitGrid}>
            {/* Left Sticky Column */}
            <div className={styles.rrSplitLeft}>
              <div className={styles.rrSplitSticky}>
                <div data-sk-focus="text">
                  <div
                    className={`${styles.rrBadge} inline-flex items-center gap-2 text-[15px] font-medium`}
                    style={{ color: "var(--color-accent, #ff4400)" }}
                  >
                    <ProgramsTabIcon className="h-5 w-5" />
                    <span>{eyebrowText}</span>
                  </div>

                  <h2
                    className={`${styles.rrDisplay} mt-3 text-[clamp(42px,5.8cqw,80px)] font-semibold leading-[0.95] tracking-[-0.04em]`}
                  >
                    <AnimatedWords key={headingText} text={headingText} startDelay={40} stepMs={45} />
                  </h2>

                  <p
                    className="mt-5 max-w-[380px] text-[16px] font-medium leading-[1.5]"
                    style={{ color: "var(--color-muted, #9a9a94)" }}
                  >
                    <AnimatedWords
                      key={subtextText}
                      text={subtextText}
                      startDelay={140}
                      stepMs={16}
                    />
                  </p>
                </div>

                <div className="mt-7 flex flex-col items-start gap-4">
                  <RrCeoCard label={ceoLabel} variant="surface" />

                  <Dialog.Root open={plannerOpen} onOpenChange={setPlannerOpen}>
                    <Dialog.Trigger asChild>
                      <button
                        type="button"
                        style={{ color: "var(--color-text, #f5f5f0)" }}
                        className="inline-flex items-center gap-2 text-[14px] font-medium underline opacity-80 underline-offset-4 transition-opacity hover:opacity-100 cursor-pointer"
                      >
                        Customize &amp; reorder your training stack
                      </button>
                    </Dialog.Trigger>
                    <Dialog.Portal>
                      <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs" />
                      <Dialog.Content
                        style={{
                          backgroundColor: "var(--color-bg, #090909)",
                          color: "var(--color-text, #f5f5f0)",
                          borderColor: "var(--color-border, rgba(255,255,255,0.18))",
                        }}
                        className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-32px)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-[12px] border p-6 shadow-2xl focus:outline-none"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Dialog.Title className={`${styles.rrDisplay} text-[26px] font-semibold leading-tight`}>
                              Prioritize Your Programs
                            </Dialog.Title>
                            <Dialog.Description className="mt-1 text-[14px] opacity-70">
                              Drag and drop programs in the order you want to tackle them.
                            </Dialog.Description>
                          </div>
                          <Dialog.Close asChild>
                            <button
                              type="button"
                              aria-label="Close program planner"
                              className="flex h-9 w-9 items-center justify-center rounded-[6px] opacity-80 hover:opacity-100"
                            >
                              <PlusCloseIcon className="h-5 w-5 rotate-45" />
                            </button>
                          </Dialog.Close>
                        </div>

                        <div className="mt-5 flex flex-col gap-2.5">
                          <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                          >
                            <SortableContext
                              items={orderedPrograms.map((p) => p.id)}
                              strategy={verticalListSortingStrategy}
                            >
                              {orderedPrograms.map((prog, index) => (
                                <SortableProgramRow key={prog.id} program={prog} rank={index + 1} />
                              ))}
                            </SortableContext>
                          </DndContext>
                        </div>

                        <div className="mt-6 flex items-center justify-end gap-3">
                          <Dialog.Close asChild>
                            <RrRollingButton variant="primary" className="h-10 px-5 text-[14px]">
                              Save Order
                            </RrRollingButton>
                          </Dialog.Close>
                        </div>
                      </Dialog.Content>
                    </Dialog.Portal>
                  </Dialog.Root>
                </div>
              </div>
            </div>

            {/* Right Sticky-Stacking Program Cards */}
            <div ref={deckRef} className={styles.rrSplitRight} data-sk-focus="items">
              {orderedPrograms.map((program, idx) => {
                const isElevated = program.variant === "elevated";
                const start = idx / orderedPrograms.length;
                const localP = Math.max(0, Math.min(1, (deckProgress - start) * 2.2));
                const stackScale = idx < orderedPrograms.length - 1 ? 1 - localP * 0.04 : 1;

                return (
                  <article
                    key={program.id}
                    style={{
                      top: `${88 + idx * 20}px`,
                      zIndex: idx + 1,
                      transform: stackScale < 0.999 ? `scale(${stackScale.toFixed(4)})` : undefined,
                      transformOrigin: "50% 0%",
                      transition: "transform 110ms ease-out",
                      backgroundColor: isElevated
                        ? "var(--color-surface, #161616)"
                        : "var(--color-bg, #090909)",
                      borderColor: "var(--color-border, rgba(255,255,255,0.16))",
                      borderRadius: "min(var(--radius, 10px), 12px)",
                      "--sk-elem-delay": `${idx * 70}ms`,
                    } as React.CSSProperties}
                    className={`${styles.rrCardStack} border p-6 shadow-[0_14px_36px_rgba(0,0,0,0.28)]`}
                  >
                    <div
                      className={styles.rrPanel}
                      style={{ "--sk-elem-delay": `${idx * 70}ms` } as React.CSSProperties}
                    >
                      <div
                        className="text-[15px] font-medium"
                        style={{ color: "var(--color-accent, #ff4400)" }}
                      >
                        {program.number}
                      </div>

                      <h3
                        className={`${styles.rrDisplay} mt-3 text-[clamp(28px,3.2cqw,44px)] font-semibold leading-[1.04] tracking-[-0.03em]`}
                      >
                        {program.title}
                      </h3>

                      <p
                        className="mt-4 max-w-[520px] text-[15px] font-medium leading-[1.5]"
                        style={{ color: "var(--color-muted, #9a9a94)" }}
                      >
                        {program.description}
                      </p>

                      <div className="mt-4 text-[15px] font-medium">{program.meta}</div>

                      <div
                        className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                        style={{ borderColor: "var(--color-border, rgba(255,255,255,0.14))" }}
                      >
                        <div>
                          <div
                            className="flex items-center gap-1"
                            style={{ color: "var(--color-accent, #ff4400)" }}
                          >
                            {[0, 1, 2, 3, 4].map((s) => (
                              <StarFillIcon key={s} className="h-[15px] w-[15px]" />
                            ))}
                          </div>
                          <div
                            className="mt-1.5 text-[14px] font-medium"
                            style={{ color: "var(--color-muted, #9a9a94)" }}
                          >
                            {program.trusted}
                          </div>
                        </div>

                        <div data-sk-focus="buttons">
                          <RrRollingButton variant="primary" href="#rr-footer" className="h-11 px-6">
                            {enrollLabel}
                          </RrRollingButton>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div data-sk-focus="media">
        <RrVisualBreakImage image={breakImage} />
      </div>
    </div>
  );
}
