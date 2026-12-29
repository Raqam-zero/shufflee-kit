"use client";

import React from "react";
import Image from "next/image";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CATEGORY_LABELS, getSectionById, getSectionCurtainMeta } from "@/registry/sectionRegistry";
import {
  DevicePreset,
  PageSectionInstance,
  SiteContent,
  StrongXAnimationId,
} from "@/types/shufflekit";
import { MotionWrapper } from "@/components/sections/MotionWrapper";
import { GridDuplicateIcon } from "@/components/icons/ShuffleIcons";

interface SortableCanvasSectionProps {
  instance: PageSectionInstance;
  index: number;
  total: number;
  stickyHeaderHeight?: number;
  device: DevicePreset;
  isSelected: boolean;
  content: SiteContent;
  textAnimation: StrongXAnimationId;
  elementsAnimation: StrongXAnimationId;
  sectionAnimation: StrongXAnimationId;
  replayKey: number;
  onSelect: () => void;
  onShuffleSection: () => void;
  onMoveSection: (dir: -1 | 1) => void;
  onDuplicate: () => void;
  onRemove: () => void;
}

export function SortableCanvasSection({
  instance,
  index,
  total,
  stickyHeaderHeight = 0,
  device,
  isSelected,
  content,
  textAnimation,
  elementsAnimation,
  sectionAnimation,
  replayKey,
  onSelect,
  onShuffleSection,
  onMoveSection,
  onDuplicate,
  onRemove,
}: SortableCanvasSectionProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: instance.uid,
  });

  const entry = getSectionById(instance.sectionId);
  if (!entry || instance.hidden) return null;

  const SectionComp = entry.component;
  const isMobile = device === "mobile";
  const isTablet = device === "tablet";
  const compact = isMobile || isTablet;
  const curtain = getSectionCurtainMeta(instance.sectionId, index, stickyHeaderHeight);

  const style: React.CSSProperties = {
    ...(isDragging ? {} : curtain.style),
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 40 : curtain.style.zIndex,
    opacity: isDragging ? 0.65 : 1,
  };

  const pillH = isMobile ? "h-[26px]" : isTablet ? "h-[30px]" : "h-[46px]";
  const iconBtnW = isMobile ? "w-[26px]" : isTablet ? "w-[30px]" : "w-[44px]";
  const iconSz = isMobile ? 12 : isTablet ? 14 : 20;
  const textSz = isMobile ? "text-[11px]" : isTablet ? "text-[11.5px]" : "text-[15px]";

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      data-section-uid={instance.uid}
      data-section-id={instance.sectionId}
      className={`group/section cursor-default transition-shadow ${
        isSelected
          ? "ring-2 ring-inset ring-[#3758F9]"
          : "hover:ring-2 hover:ring-inset hover:ring-[#3758F9]/60"
      }`}
    >
      {/* Full-Width Floating Section Toolbar (icons-only on mobile, compact on tablet, full on desktop) */}
      <div
        onClick={(e) => e.stopPropagation()}
        data-testid="section-hover-toolbar"
        className={`pointer-events-none absolute z-30 flex items-center justify-between transition-opacity duration-150 ${
          isMobile
            ? "inset-x-2 top-2 flex-nowrap gap-1"
            : isTablet
              ? "inset-x-2.5 top-2.5 flex-nowrap gap-1.5"
              : "inset-x-3 top-3 flex-wrap gap-2"
        } ${
          isSelected
            ? "opacity-100"
            : "opacity-0 group-hover/section:opacity-100"
        }`}
      >
        {/* Top-Left Pill: Drag Handle + (Category on tablet/desktop) + Shuffle */}
        <div className={`pointer-events-auto flex items-center ${compact ? "gap-1" : "gap-2"}`}>
          <div
            className={`inline-flex ${pillH} items-center rounded-lg bg-[#3758F9] text-white shadow-lg ${
              isMobile ? "px-1" : isTablet ? "px-1.5" : "px-2"
            }`}
          >
            <button
              type="button"
              {...attributes}
              {...listeners}
              aria-label="Drag to reorder section"
              title="Drag to reorder section"
              className={`flex h-full cursor-grab items-center rounded focus:outline-none active:cursor-grabbing ${
                isMobile ? "px-1.5" : isTablet ? "gap-1.5 px-1.5" : "gap-2 px-2"
              }`}
            >
              <i
                className={`icon-sidebar-drag-handler ${
                  isMobile ? "text-[11px]" : isTablet ? "text-[12px]" : "text-[15px]"
                } text-white/85`}
              />
              {!isMobile && (
                <span className={`font-bold tracking-wide ${textSz}`}>
                  {CATEGORY_LABELS[entry.category]}
                </span>
              )}
            </button>

            <span className={`${compact ? "mx-0.5 h-3.5" : "mx-1 h-5"} w-px bg-white/25`} />

            <button
              type="button"
              aria-label="Shuffle this section"
              title="Shuffle this section"
              onClick={onShuffleSection}
              className={`inline-flex h-[calc(100%-6px)] items-center justify-center rounded-md font-semibold text-white transition-colors hover:bg-white/15 ${
                isMobile
                  ? "w-[24px] px-0"
                  : isTablet
                    ? `gap-1.5 px-2 ${textSz}`
                    : `gap-2 px-3 ${textSz}`
              }`}
            >
              <Image src="/assets/editor/shuffle.svg" alt="" width={iconSz} height={iconSz} unoptimized />
              {!isMobile && <span>Shuffle</span>}
            </button>
          </div>
        </div>

        {/* Top-Right Pills: Down / Up, Duplicate, Trash */}
        <div className={`pointer-events-auto flex items-center ${compact ? "gap-1" : "gap-2"}`}>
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
        <MotionWrapper
          textAnimation={textAnimation}
          elementsAnimation={elementsAnimation}
          sectionAnimation={sectionAnimation}
          replayKey={replayKey}
          immediate={index <= 1}
          opaqueShell={curtain.role === "normal"}
        >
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
