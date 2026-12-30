"use client";

import React from "react";
import Image from "next/image";
import { useSortable } from "@dnd-kit/sortable";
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
  overlaidRole?: "header" | "hero";
  prevIsHeader?: boolean;
  hasAnySelection?: boolean;
  gridPlacementStyle?: React.CSSProperties;
  device: DevicePreset;
  isSelected: boolean;
  justAdded?: boolean;
  dropPosition?: "above" | "below" | null;
  isAnyDragging?: boolean;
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
  onAddBelow?: () => void;
  onCyclePadding?: (next: "compact" | "normal" | "spacious") => void;
}

const DENSITY_OPTIONS: { id: "compact" | "normal" | "spacious"; label: string }[] = [
  { id: "compact", label: "Compact" },
  { id: "normal", label: "Normal" },
  { id: "spacious", label: "Spacious" },
];

export function SortableCanvasSection({
  instance,
  index,
  total,
  stickyHeaderHeight = 0,
  overlaidRole,
  prevIsHeader = false,
  hasAnySelection = false,
  gridPlacementStyle,
  device,
  isSelected,
  justAdded = false,
  dropPosition = null,
  isAnyDragging = false,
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
  onAddBelow,
  onCyclePadding,
}: SortableCanvasSectionProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useSortable({
    id: instance.uid,
  });

  const entry = getSectionById(instance.sectionId);
  if (!entry || instance.hidden) return null;

  const SectionComp = entry.component;
  const isMobile = device === "mobile";
  const isTablet = device === "tablet";
  const compact = isMobile || isTablet;
  const isHeaderSection = entry.category === "header";
  const curtain = getSectionCurtainMeta(instance.sectionId, index, stickyHeaderHeight);

  const baseZ = Number(curtain.style.zIndex ?? 10);
  const style: React.CSSProperties = {
    ...(isDragging ? {} : curtain.style),
    ...(gridPlacementStyle ?? {}),
    zIndex: isDragging
      ? 55
      : isHeaderSection
        ? 46
        : isSelected
          ? Math.max(baseZ, 28)
          : curtain.style.zIndex,
    opacity: isDragging ? 0.38 : 1,
  };

  const pillH = isMobile ? "h-[24px]" : isTablet ? "h-[28px]" : "h-[32px]";
  const iconBtnW = isMobile ? "w-[24px]" : isTablet ? "w-[28px]" : "w-[32px]";
  const iconSz = isMobile ? 11 : isTablet ? 13 : 15;
  const textSz = isMobile ? "text-[10.5px]" : isTablet ? "text-[11px]" : "text-[12px]";
  const catLabel = CATEGORY_LABELS[entry.category];
  const currentDensity = instance.paddingScale ?? "normal";
  const isPaddingAdjustable = !isHeaderSection && entry.category !== "hero";

  // Keep Header's edit bar cleanly tucked BELOW the header so it never covers logos/links/buttons inside Header!
  const headerTopOffsetClass =
    overlaidRole === "hero"
      ? isMobile
        ? "top-[74px]"
        : "top-[94px]"
      : prevIsHeader
        ? isMobile
          ? "top-[36px]"
          : "top-[46px]"
        : "top-2.5";

  const leftPillBlock = (
    <div className={`pointer-events-auto flex items-center ${compact ? "gap-1" : "gap-2"}`}>
      <div
        className={`inline-flex ${pillH} items-center rounded-lg border border-white/25 bg-[#3758F9] text-white shadow-[0_6px_18px_rgba(15,23,42,0.42)] transition-opacity duration-150 ${
          isMobile ? "px-1" : isTablet ? "px-1.5" : "px-2"
        } ${
          isAnyDragging
            ? isDragging
              ? "opacity-100"
              : "opacity-35"
            : isSelected
              ? "opacity-100 ring-1 ring-white/40"
              : isHeaderSection
                ? "opacity-90 group-hover/section:opacity-100"
                : "opacity-85 group-hover/section:opacity-100"
        }`}
      >
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag ${catLabel} section to reorder`}
          title={`Drag ${catLabel} up or down`}
          className={`flex h-full cursor-grab items-center rounded focus:outline-none active:cursor-grabbing ${
            isMobile ? "gap-1 px-1" : isTablet ? "gap-1.5 px-1.5" : "gap-2 px-1.5"
          }`}
        >
          <i
            className={`icon-sidebar-drag-handler ${
              isMobile ? "text-[10px]" : isTablet ? "text-[11px]" : "text-[12px]"
            } text-white/90`}
          />
          <span className={`font-bold tracking-wide whitespace-nowrap ${textSz}`}>
            {catLabel}
          </span>
          {isSelected && !compact && (
            <span className="max-w-[160px] truncate rounded bg-white/20 px-1.5 py-0.5 text-[10.5px] font-medium text-white">
              {entry.name}
            </span>
          )}
          {instance.locked && (
            <span
              title="Locked — excluded from Shuffle All"
              className="rounded bg-black/30 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white"
            >
              Locked
            </span>
          )}
        </button>

        <span
          className={`${compact ? "mx-0.5 h-3.5" : "mx-1 h-4"} w-px bg-white/25 transition-opacity ${
            isSelected ? "opacity-100" : "opacity-0 group-hover/section:opacity-100"
          }`}
        />

        <button
          type="button"
          aria-label="Shuffle this section"
          title="Shuffle this section variant"
          onClick={onShuffleSection}
          className={`inline-flex h-[calc(100%-6px)] items-center justify-center rounded-md font-semibold text-white transition-all hover:bg-white/15 ${
            isMobile
              ? "w-[24px] px-0"
              : isTablet
                ? `gap-1 px-1.5 ${textSz}`
                : `gap-1.5 px-2 ${textSz}`
          } ${isSelected ? "opacity-100" : "hidden group-hover/section:inline-flex"}`}
        >
          <Image src="/assets/editor/shuffle.svg" alt="" width={iconSz} height={iconSz} unoptimized />
          {!isMobile && <span>Shuffle</span>}
        </button>
      </div>
    </div>
  );

  const rightPillBlock = (
    <div
      className={`pointer-events-auto flex items-center transition-opacity duration-150 ${
        compact ? "gap-1" : "gap-1.5"
      } ${
        isAnyDragging
          ? "opacity-0 pointer-events-none"
          : isSelected
            ? "opacity-100"
            : "opacity-0 group-hover/section:opacity-100"
      }`}
    >
      {isHeaderSection && onAddBelow && (
        <button
          type="button"
          data-testid={`add-below-${instance.uid}`}
          onClick={onAddBelow}
          title="Add section below header"
          className={`inline-flex ${pillH} items-center gap-1 rounded-lg border border-white/25 bg-[#3758F9] px-2.5 text-[11px] font-bold text-white shadow-[0_6px_18px_rgba(15,23,42,0.42)] hover:bg-[#2847E0]`}
        >
          <span>+ Below</span>
        </button>
      )}

      <div
        className={`inline-flex ${pillH} items-center rounded-lg border border-white/25 bg-[#3758F9] px-0.5 shadow-[0_6px_18px_rgba(15,23,42,0.42)]`}
      >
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
        className={`flex ${pillH} ${iconBtnW} items-center justify-center rounded-lg border border-white/25 bg-[#3758F9] text-white shadow-[0_6px_18px_rgba(15,23,42,0.42)] transition-colors hover:bg-[#2847E0]`}
      >
        <GridDuplicateIcon width={iconSz} height={iconSz} />
      </button>

      <button
        type="button"
        aria-label="Remove section"
        title="Remove section (Del)"
        onClick={onRemove}
        className={`flex ${pillH} ${iconBtnW} items-center justify-center rounded-lg border border-white/25 bg-[#3758F9] text-white shadow-[0_6px_18px_rgba(15,23,42,0.42)] transition-colors hover:bg-[#DF3C4B]`}
      >
        <Image src="/assets/editor/trash.svg" alt="" width={iconSz} height={iconSz} unoptimized />
      </button>
    </div>
  );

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
      data-sk-selected={isSelected ? "true" : "false"}
      data-sk-overlaid-header={overlaidRole === "header" ? "true" : undefined}
      data-sk-overlaid-hero={overlaidRole === "hero" ? "true" : undefined}
      data-sk-density={currentDensity}
      data-sk-section-cat={entry.category}
      className={`group/section relative cursor-default transition-[box-shadow,opacity] duration-200 ${
        justAdded ? "sk-just-added" : ""
      } ${
        isDragging
          ? "outline-2 outline-dashed -outline-offset-2 outline-[#3758F9]"
          : isSelected
            ? "ring-[3px] ring-inset ring-[#60A5FA] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),inset_0_0_38px_rgba(59,130,246,0.24)]"
            : "hover:ring-2 hover:ring-inset hover:ring-[#60A5FA]/80"
      }`}
    >
      {/* Selected Corner Handles (Figma/Framer style — pops unmistakably in Dark & Light modes) */}
      {isSelected && !isDragging && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40">
          <span className="absolute left-1 top-1 h-2.5 w-2.5 rounded-[2px] border border-white bg-[#3758F9] shadow" />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-[2px] border border-white bg-[#3758F9] shadow" />
          <span className="absolute bottom-1 left-1 h-2.5 w-2.5 rounded-[2px] border border-white bg-[#3758F9] shadow" />
          <span className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-[2px] border border-white bg-[#3758F9] shadow" />
        </div>
      )}

      {/* Real-Time Insertion Line Indicator (Above / Below) */}
      {dropPosition === "above" && (
        <div
          data-testid={`drop-indicator-${instance.uid}-above`}
          className="pointer-events-none absolute inset-x-0 top-0 z-50"
        >
          <div className="h-10 w-full bg-gradient-to-b from-[#3758F9]/25 to-transparent" />
          <div className="absolute -top-[3px] inset-x-0 flex items-center">
            <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#3758F9] ring-4 ring-[#3758F9]/25 shadow-md" />
            <div className="h-[5px] flex-1 bg-[#3758F9] shadow-[0_0_14px_rgba(55,88,249,0.75)]" />
            <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#3758F9] ring-4 ring-[#3758F9]/25 shadow-md" />
          </div>
          <div className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full bg-[#3758F9] px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-lg whitespace-nowrap">
            ↓ Drop above {catLabel}
          </div>
        </div>
      )}

      {dropPosition === "below" && (
        <div
          data-testid={`drop-indicator-${instance.uid}-below`}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-50"
        >
          <div className="h-10 w-full bg-gradient-to-t from-[#3758F9]/25 to-transparent" />
          <div className="absolute -bottom-[3px] inset-x-0 flex items-center">
            <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#3758F9] ring-4 ring-[#3758F9]/25 shadow-md" />
            <div className="h-[5px] flex-1 bg-[#3758F9] shadow-[0_0_14px_rgba(55,88,249,0.75)]" />
            <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#3758F9] ring-4 ring-[#3758F9]/25 shadow-md" />
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#3758F9] px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-lg whitespace-nowrap">
            ↑ Drop below {catLabel}
          </div>
        </div>
      )}

      {/* Header Edit Controls: Always hang BELOW the Header so Logo, Nav Links, and CTA remain 100% unobstructed */}
      {isHeaderSection ? (
        <div
          onClick={(e) => e.stopPropagation()}
          data-testid="section-hover-toolbar"
          className={`pointer-events-none absolute inset-x-0 top-full z-40 flex items-center justify-between pt-1.5 transition-opacity duration-150 ${
            isMobile ? "px-2" : isTablet ? "px-2.5" : "px-3"
          } ${
            isSelected
              ? "opacity-100"
              : "opacity-0 group-hover/section:opacity-100"
          }`}
        >
          {leftPillBlock}
          {rightPillBlock}
        </div>
      ) : (
        /* Normal Sections Floating Sticky Grab Label & Actions Bar */
        <div
          onClick={(e) => e.stopPropagation()}
          data-testid="section-hover-toolbar"
          className={`pointer-events-none absolute inset-0 z-30 flex flex-col justify-between ${
            isMobile ? "p-2" : isTablet ? "p-2.5" : "p-3"
          }`}
        >
          <div
            className={`sticky ${headerTopOffsetClass} flex items-center justify-between ${
              isMobile ? "flex-nowrap gap-1" : isTablet ? "flex-nowrap gap-1.5" : "flex-wrap gap-2"
            } ${
              prevIsHeader && !isSelected
                ? "opacity-0 group-hover/section:opacity-100 transition-opacity duration-150"
                : ""
            }`}
          >
            {leftPillBlock}
            {rightPillBlock}
          </div>

          {/* Bottom Selected Quick Bar: Spacing Density + Add Section Below */}
          {isSelected && !isAnyDragging && (
            <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2 pt-4">
              {isPaddingAdjustable && onCyclePadding ? (
                <div
                  data-testid={`density-bar-${instance.uid}`}
                  className="inline-flex items-center gap-0.5 rounded-lg border border-white/20 bg-[#0F172A]/95 p-0.5 text-[10.5px] font-semibold text-white shadow-xl backdrop-blur-md"
                >
                  <span className="px-1.5 text-[9.5px] uppercase tracking-wider text-white/60">
                    Spacing
                  </span>
                  {DENSITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onCyclePadding(opt.id)}
                      className={`rounded-md px-2 py-0.5 transition-colors ${
                        currentDensity === opt.id
                          ? "bg-[#3758F9] text-white"
                          : "text-white/75 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              ) : (
                <span />
              )}

              {onAddBelow && (
                <button
                  type="button"
                  data-testid={`add-below-${instance.uid}`}
                  onClick={onAddBelow}
                  className="inline-flex h-[28px] items-center gap-1.5 rounded-full border border-white/25 bg-[#3758F9] px-3 text-[11px] font-bold text-white shadow-[0_6px_18px_rgba(55,88,249,0.5)] transition-transform hover:scale-[1.03] hover:bg-[#2847E0]"
                >
                  <span>+ Add Section Below</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Non-interactive Canvas Preview (dims unselected siblings slightly so Selected pops cleanly in Dark & Light mode) */}
      <div
        className={`pointer-events-none select-none transition-opacity duration-200 ${
          hasAnySelection && !isSelected && !isAnyDragging
            ? "opacity-60 group-hover/section:opacity-90"
            : "opacity-100"
        }`}
      >
        <MotionWrapper
          textAnimation={textAnimation}
          elementsAnimation={elementsAnimation}
          sectionAnimation={sectionAnimation}
          replayKey={replayKey}
          immediate={index <= 1}
          opaqueShell={curtain.role === "normal"}
          density={currentDensity}
          sectionCategory={entry.category}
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
