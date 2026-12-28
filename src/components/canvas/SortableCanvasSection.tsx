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
import { GridDeleteIcon, GridDuplicateIcon } from "@/components/icons/ShuffleIcons";

interface SortableCanvasSectionProps {
  instance: PageSectionInstance;
  device: DevicePreset;
  isSelected: boolean;
  content: SiteContent;
  animationPreset: AnimationPreset;
  replayKey: number;
  onSelect: () => void;
  onShuffleSection: () => void;
  onToggleLock: () => void;
  onDuplicate: () => void;
  onToggleHide: () => void;
  onRemove: () => void;
}

export function SortableCanvasSection({
  instance,
  device,
  isSelected,
  content,
  animationPreset,
  replayKey,
  onSelect,
  onShuffleSection,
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
      className={`group/section relative transition-shadow ${
        isSelected
          ? "ring-2 ring-inset ring-[#3758F9]"
          : "hover:ring-2 hover:ring-inset hover:ring-[#3758F9]/60"
      }`}
    >
      {/* Floating Section Controls (Shuffle, Lock, Duplicate, Hide, Remove, Drag) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`pointer-events-auto absolute left-3 top-3 z-30 flex items-center gap-1 rounded-lg bg-[#161E2E]/95 px-2 py-1 text-white shadow-lg backdrop-blur-sm transition-opacity duration-150 ${
          isSelected || instance.locked
            ? "opacity-100"
            : "opacity-0 group-hover/section:opacity-100"
        }`}
      >
        {/* Drag Handle */}
        <button
          type="button"
          aria-label="Drag section to reorder"
          title="Drag to reorder"
          {...attributes}
          {...listeners}
          className="flex h-6 w-6 cursor-grab active:cursor-grabbing items-center justify-center rounded text-white/75 hover:bg-white/15 hover:text-white"
        >
          <i className="icon-sidebar-drag-handler text-[11px]" />
        </button>

        {/* Section Name Pill */}
        <span className="max-w-[160px] truncate px-1 text-[11px] font-semibold tracking-wide text-white/90">
          {CATEGORY_LABELS[entry.category]}: {entry.name}
        </span>

        <span className="mx-0.5 h-3.5 w-px bg-white/20" />

        {/* Shuffle This Section Only */}
        <button
          type="button"
          aria-label="Shuffle this section"
          title="Shuffle this section variant"
          onClick={onShuffleSection}
          className="inline-flex h-6 items-center gap-1 rounded bg-[#3758F9] px-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#2847E0]"
        >
          <Image src="/assets/editor/shuffle.svg" alt="" width={11} height={11} unoptimized />
          <span>Shuffle</span>
        </button>

        {/* Lock / Unlock */}
        <button
          type="button"
          aria-label={instance.locked ? "Unlock section" : "Lock section"}
          title={instance.locked ? "Unlock section" : "Lock section (protects from Shuffle All)"}
          onClick={onToggleLock}
          className={`inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] font-semibold transition-colors ${
            instance.locked
              ? "bg-[#F59E0B] text-[#161E2E]"
              : "text-white/80 hover:bg-white/15 hover:text-white"
          }`}
        >
          <i className="icon-sidebar-ico-lock text-[10px]" />
          <span>{instance.locked ? "Locked" : "Lock"}</span>
        </button>

        {/* Duplicate */}
        <button
          type="button"
          aria-label="Duplicate section"
          title="Duplicate section"
          onClick={onDuplicate}
          className="flex h-6 w-6 items-center justify-center rounded text-white/80 hover:bg-white/15 hover:text-white"
        >
          <GridDuplicateIcon width={12} height={12} />
        </button>

        {/* Hide (Eye) */}
        <button
          type="button"
          aria-label="Hide section"
          title="Hide section"
          onClick={onToggleHide}
          className="inline-flex h-6 items-center justify-center rounded px-1.5 text-[10.5px] font-semibold text-white/80 hover:bg-white/15 hover:text-white"
        >
          Hide
        </button>

        {/* Remove */}
        <button
          type="button"
          aria-label="Remove section"
          title="Remove section"
          onClick={onRemove}
          className="flex h-6 w-6 items-center justify-center rounded text-[#FCA5A5] hover:bg-[#DF3C4B] hover:text-white"
        >
          <GridDeleteIcon width={12} height={12} />
        </button>
      </div>

      {/* Token-Driven Section inside Unified MotionWrapper */}
      <MotionWrapper preset={animationPreset} replayKey={replayKey}>
        <SectionComp
          content={content}
          compact={compact}
          isMobile={isMobile}
          paddingScale={instance.paddingScale}
        />
      </MotionWrapper>
    </div>
  );
}
