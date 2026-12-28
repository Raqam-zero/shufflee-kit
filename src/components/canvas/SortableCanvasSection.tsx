"use client";

import React from "react";
import Image from "next/image";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CATEGORY_LABELS, getSectionById } from "@/registry/sectionRegistry";
import {
  AnimationPreset,
  DevicePreset,
  PageSectionInstance,
  SiteContent,
} from "@/types/shufflekit";
import { MotionWrapper } from "@/components/sections/MotionWrapper";
import { GridDuplicateIcon } from "@/components/icons/ShuffleIcons";

interface SortableCanvasSectionProps {
  instance: PageSectionInstance;
  index: number;
  total: number;
  device: DevicePreset;
  isSelected: boolean;
  content: SiteContent;
  animationPreset: AnimationPreset;
  replayKey: number;
  onSelect: () => void;
  onShuffleSection: () => void;
  onMoveSection: (dir: -1 | 1) => void;
  onToggleLock: () => void;
  onDuplicate: () => void;
  onToggleHide: () => void;
  onRemove: () => void;
}

export function SortableCanvasSection({
  instance,
  index,
  total,
  device,
  isSelected,
  content,
  animationPreset,
  replayKey,
  onSelect,
  onShuffleSection,
  onMoveSection,
  onToggleLock,
  onDuplicate,
  onToggleHide,
  onRemove,
}: SortableCanvasSectionProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: instance.uid,
  });

  const entry = getSectionById(instance.sectionId);
  if (!entry || instance.hidden) return null;

  const SectionComp = entry.component;
  const isMobile = device === "mobile";
  const compact = device === "mobile" || device === "tablet";

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 40 : undefined,
    opacity: isDragging ? 0.65 : 1,
  };

  const pillH = isMobile ? "h-[26px]" : "h-[46px]";
  const iconBtnW = isMobile ? "w-[26px]" : "w-[44px]";
  const iconSz = isMobile ? 12 : 20;
  const textSz = isMobile ? "text-[11px]" : "text-[15px]";

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      data-section-uid={instance.uid}
      data-section-id={instance.sectionId}
      className={`group/section relative cursor-grab active:cursor-grabbing transition-shadow ${
        isSelected
          ? "ring-2 ring-inset ring-[#3758F9]"
          : "hover:ring-2 hover:ring-inset hover:ring-[#3758F9]/60"
      }`}
    >
      {/* Full-Width Floating Section Toolbar (compact icons-only on mobile, full labeled bar on desktop) */}
      <div
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        data-testid="section-hover-toolbar"
        className={`pointer-events-none absolute z-30 flex items-center justify-between transition-opacity duration-150 ${
          isMobile ? "inset-x-2 top-2 flex-nowrap gap-1" : "inset-x-3 top-3 flex-wrap gap-2"
        } ${
          isSelected || instance.locked
            ? "opacity-100"
            : "opacity-0 group-hover/section:opacity-100"
        }`}
      >
        {/* Top-Left Pills: Drag + (Category on desktop) + Shuffle + Lock */}
        <div className={`pointer-events-auto flex items-center ${isMobile ? "gap-1" : "gap-2"}`}>
          <div
            className={`inline-flex ${pillH} items-center rounded-lg bg-[#3758F9] text-white shadow-lg ${
              isMobile ? "px-1" : "px-2"
            }`}
          >
            <span className={`flex items-center ${isMobile ? "px-1.5" : "gap-2 px-2"}`}>
              <i
                className={`icon-sidebar-drag-handler ${
                  isMobile ? "text-[11px]" : "text-[15px]"
                } text-white/85`}
              />
              {!isMobile && (
                <span className={`font-bold tracking-wide ${textSz}`}>
                  {CATEGORY_LABELS[entry.category]}
                </span>
              )}
            </span>

            <span className={`${isMobile ? "mx-0.5 h-3.5" : "mx-1 h-5"} w-px bg-white/25`} />

            <button
              type="button"
              aria-label="Shuffle this section"
              title="Shuffle this section"
              onClick={onShuffleSection}
              className={`inline-flex h-[calc(100%-6px)] items-center justify-center rounded-md font-semibold text-white transition-colors hover:bg-white/15 ${
                isMobile ? "w-[24px] px-0" : `gap-2 px-3 ${textSz}`
              }`}
            >
              <Image src="/assets/editor/shuffle.svg" alt="" width={iconSz} height={iconSz} unoptimized />
              {!isMobile && <span>Shuffle</span>}
            </button>
          </div>

          <button
            type="button"
            aria-label={instance.locked ? "Unlock section" : "Lock section"}
            title={instance.locked ? "Unlock section" : "Lock section (protects from Shuffle All)"}
            onClick={onToggleLock}
            className={`inline-flex ${pillH} items-center justify-center rounded-lg font-bold uppercase tracking-wide text-white shadow-lg transition-colors ${
              isMobile ? "w-[26px] px-0" : `gap-2 px-3.5 ${textSz}`
            } ${
              instance.locked
                ? "bg-[#22C55E] hover:bg-[#16A34A]"
                : "bg-[#F59E0B] hover:bg-[#D97706]"
            }`}
          >
            <i className={`icon-sidebar-ico-lock ${isMobile ? "text-[11px]" : "text-[15px]"}`} />
            {!isMobile && <span>{instance.locked ? "Locked" : "Lock"}</span>}
          </button>
        </div>

        {/* Top-Right Pills: Down / Up, Duplicate, Hide, Trash */}
        <div className={`pointer-events-auto flex items-center ${isMobile ? "gap-1" : "gap-2"}`}>
          <div className={`inline-flex ${pillH} items-center rounded-lg bg-[#3758F9] px-0.5 shadow-lg`}>
            <button
              type="button"
              disabled={index >= total - 1}
              onClick={() => onMoveSection(1)}
              aria-label="Move down"
              title="Move down"
              className={`flex h-[calc(100%-6px)] ${iconBtnW} items-center justify-center rounded-md text-white hover:bg-white/15 disabled:opacity-40`}
            >
              <Image src="/assets/editor/arrow-down.svg" alt="" width={iconSz} height={iconSz} unoptimized />
            </button>
            <button
              type="button"
              disabled={index <= 0}
              onClick={() => onMoveSection(-1)}
              aria-label="Move up"
              title="Move up"
              className={`flex h-[calc(100%-6px)] ${iconBtnW} items-center justify-center rounded-md text-white hover:bg-white/15 disabled:opacity-40`}
            >
              <Image src="/assets/editor/arrow-up.svg" alt="" width={iconSz} height={iconSz} unoptimized />
            </button>
          </div>

          <button
            type="button"
            aria-label="Duplicate section"
            title="Duplicate section"
            onClick={onDuplicate}
            className={`flex ${pillH} ${iconBtnW} items-center justify-center rounded-lg bg-[#3758F9] text-white shadow-lg transition-colors hover:bg-[#2847E0]`}
          >
            <GridDuplicateIcon width={iconSz} height={iconSz} />
          </button>

          <button
            type="button"
            aria-label="Hide section"
            title="Hide section"
            onClick={onToggleHide}
            className={`inline-flex ${pillH} items-center justify-center rounded-lg bg-[#3758F9] font-bold text-white shadow-lg transition-colors hover:bg-[#2847E0] ${
              isMobile ? "w-[26px] px-0" : `px-3.5 ${textSz}`
            }`}
          >
            {isMobile ? (
              <svg
                width={iconSz}
                height={iconSz}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                <line x1="2" x2="22" y1="2" y2="22" />
              </svg>
            ) : (
              "Hide"
            )}
          </button>

          <button
            type="button"
            aria-label="Remove section"
            title="Remove section"
            onClick={onRemove}
            className={`flex ${pillH} ${iconBtnW} items-center justify-center rounded-lg bg-[#3758F9] text-white shadow-lg transition-colors hover:bg-[#DF3C4B]`}
          >
            <Image src="/assets/editor/trash.svg" alt="" width={iconSz} height={iconSz} unoptimized />
          </button>
        </div>
      </div>

      {/* Non-interactive Canvas Preview (no clicks/links/actions inside the editor canvas) */}
      <div className="pointer-events-none select-none">
        <MotionWrapper preset={animationPreset} replayKey={replayKey}>
          <SectionComp
            content={content}
            compact={compact}
            isMobile={isMobile}
            paddingScale={instance.paddingScale}
          />
        </MotionWrapper>
      </div>
    </div>
  );
}
