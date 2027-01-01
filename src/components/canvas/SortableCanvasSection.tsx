"use client";

import React from "react";
import Image from "next/image";
import { useSortable } from "@dnd-kit/sortable";
import { CATEGORY_LABELS, getSectionById, getSectionCurtainMeta } from "@/registry/sectionRegistry";
import {
  DevicePreset,
  InspectorFocusGroup,
  PageSectionInstance,
  SiteContent,
  StrongXAnimationId,
} from "@/types/shufflekit";
import { useCanvasScroll } from "@/components/canvas/CanvasScrollContext";
import { SectionDataProvider } from "@/context/SiteConfigContext";
import { MotionWrapper } from "@/components/sections/MotionWrapper";
import { GridDuplicateIcon } from "@/components/icons/ShuffleIcons";

function detectFocusGroup(target: HTMLElement | null, isHeader: boolean): InspectorFocusGroup {
  if (!target) return "all";
  const explicit = target.closest<HTMLElement>("[data-sk-focus]")?.dataset.skFocus;
  if (
    explicit === "text" ||
    explicit === "media" ||
    explicit === "buttons" ||
    explicit === "links" ||
    explicit === "items"
  ) {
    return explicit;
  }
  if (target.closest("video, iframe, img, picture")) return "media";
  if (target.closest("button, [data-sk-btn], [data-fm-cta]")) return "buttons";
  if (target.closest("nav, [data-fm-link]")) return "links";
  if (isHeader && target.closest("a")) return "links";
  if (target.closest("article")) return "items";
  if (target.closest("h1, h2, h3, h4, p, blockquote")) return "text";
  if (target.matches("[class*='heroStage'], [class*='heroSection'], section")) {
    return "media";
  }
  return "all";
}

interface SortableCanvasSectionProps {
  instance: PageSectionInstance;
  index: number;
  total: number;
  stickyHeaderHeight?: number;
  overlaidRole?: "header" | "hero";
  prevIsHeader?: boolean;
  allowSectionGap?: boolean;
  headerSticky?: boolean;
  libraryShiftPx?: number;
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
  onSelect: (focusGroup?: InspectorFocusGroup) => void;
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
  prevIsHeader: _prevIsHeader = false,
  allowSectionGap = false,
  headerSticky = false,
  libraryShiftPx = 0,
  hasAnySelection = false,
  gridPlacementStyle,
  device,
  isSelected,
  justAdded = false,
  dropPosition: _dropPosition = null,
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
  void _dropPosition;
  void _prevIsHeader;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: instance.uid,
  });
  const { zoomScale } = useCanvasScroll();

  const entry = getSectionById(instance.sectionId);
  if (!entry || instance.hidden) return null;

  const SectionComp = entry.component;
  const isMobile = device === "mobile";
  const isTablet = device === "tablet";
  const compact = isMobile || isTablet;
  const isHeaderSection = entry.category === "header";
  const curtain = getSectionCurtainMeta(
    instance.sectionId,
    index,
    stickyHeaderHeight,
    headerSticky
  );

  const safeZoom = Math.max(0.2, zoomScale || 1);
  const tx = !isDragging && transform ? Math.round((transform.x / safeZoom) * 10) / 10 : 0;
  const ty = !isDragging
    ? Math.round((((transform?.y ?? 0) / safeZoom) + libraryShiftPx) * 10) / 10
    : 0;
  const transformCss =
    tx !== 0 || ty !== 0 ? `translate3d(${tx}px, ${ty}px, 0)` : undefined;

  const baseZ = Number(curtain.style.zIndex ?? 10);
  const isNormalFlow = curtain.role === "normal" && !isHeaderSection;
  const style: React.CSSProperties = {
    ...(isDragging ? { position: "relative" } : isNormalFlow ? { position: "relative" } : curtain.style),
    ...(gridPlacementStyle ?? {}),
    transform: transformCss,
    transition: isDragging
      ? undefined
      : transition
        ? `${transition}, box-shadow 200ms ease, opacity 200ms ease`
        : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, opacity 200ms ease",
    zIndex: isDragging
      ? 20
      : isHeaderSection
        ? 46
        : isNormalFlow
          ? undefined
          : curtain.style.zIndex,
    opacity: isDragging ? 0.14 : 1,
  };

  const pillH = isMobile ? "h-[30px]" : isTablet ? "h-[38px]" : "h-[54px]";
  const iconBtnW = isMobile ? "w-[28px]" : isTablet ? "w-[36px]" : "w-[50px]";
  const iconSz = isMobile ? 14 : isTablet ? 17 : 22;
  const textSz = isMobile ? "text-[11.5px]" : isTablet ? "text-[13.5px]" : "text-[16px]";
  const catLabel = CATEGORY_LABELS[entry.category];
  const currentDensity = instance.paddingScale ?? "normal";
  const isPaddingAdjustable = !isHeaderSection && entry.category !== "hero";

  // Keep Hero's edit bar below an overlaid Header, otherwise flush at top like normal sections
  const headerTopOffsetClass =
    overlaidRole === "hero"
      ? isMobile
        ? "top-[74px]"
        : "top-[94px]"
      : "top-2.5";

  const leftPillBlock = (
    <div className={`pointer-events-auto flex items-center ${compact ? "gap-1.5" : "gap-2"}`}>
      <div
        className={`inline-flex ${pillH} items-center rounded-lg bg-[#3758F9] text-white shadow-lg transition-opacity duration-150 ${
          isMobile ? "px-1" : isTablet ? "px-1.5" : "px-2"
        } ${
          isAnyDragging
            ? isDragging
              ? "opacity-100 ring-2 ring-white/40"
              : "opacity-35"
            : isSelected
              ? "opacity-100"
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
            isMobile ? "px-1.5" : isTablet ? "gap-1.5 px-1.5" : "gap-2 px-2"
          }`}
        >
          <i
            className={`icon-sidebar-drag-handler ${
              isMobile ? "text-[12px]" : isTablet ? "text-[13px]" : "text-[15px]"
            } text-white/90`}
          />
          {!isMobile && (
            <span className={`font-bold tracking-wide whitespace-nowrap ${textSz}`}>
              {catLabel}
            </span>
          )}
        </button>

        <span
          className={`${compact ? "mx-0.5 h-3.5" : "mx-1 h-5"} w-px bg-white/25 transition-opacity ${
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
              ? "w-[26px] px-0"
              : isTablet
                ? `gap-1.5 px-2 ${textSz}`
                : `gap-2 px-3 ${textSz}`
          } ${isSelected ? "opacity-100" : "hidden group-hover/section:inline-flex"}`}
        >
          <Image src="/assets/editor/shuffle.svg" alt="" width={iconSz} height={iconSz} unoptimized />
          {!isMobile && <span>Shuffle</span>}
        </button>

        <span
          className={`${compact ? "mx-0.5 h-3.5" : "mx-1 h-5"} w-px bg-white/25 transition-opacity ${
            isSelected ? "opacity-100" : "opacity-0 group-hover/section:opacity-100"
          }`}
        />

        <button
          type="button"
          aria-label="Edit this section"
          title="Edit section content"
          onClick={() => onSelect("all")}
          className={`inline-flex h-[calc(100%-6px)] items-center justify-center rounded-md font-semibold text-white transition-all hover:bg-white/15 ${
            isMobile
              ? "px-1.5 text-[11px]"
              : isTablet
                ? `px-2 ${textSz}`
                : `px-2.5 ${textSz}`
          } ${isSelected ? "opacity-100" : "hidden group-hover/section:inline-flex"}`}
        >
          <span>Edit</span>
        </button>
      </div>
    </div>
  );

  const rightPillBlock = (
    <div
      className={`pointer-events-auto flex items-center transition-opacity duration-150 ${
        compact ? "gap-1.5" : "gap-2"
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
          className={`inline-flex ${pillH} items-center gap-1 rounded-lg bg-[#3758F9] ${
            isMobile ? "px-2" : isTablet ? "px-2.5" : "px-3"
          } ${textSz} font-bold text-white shadow-lg hover:bg-[#2847E0]`}
        >
          <span>+ Below</span>
        </button>
      )}

      <div
        className={`inline-flex ${pillH} items-center rounded-lg bg-[#3758F9] px-0.5 shadow-lg`}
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
        className={`flex ${pillH} ${iconBtnW} items-center justify-center rounded-lg bg-[#3758F9] text-white shadow-lg transition-colors hover:bg-[#2847E0]`}
      >
        <GridDuplicateIcon width={iconSz} height={iconSz} />
      </button>

      <button
        type="button"
        aria-label="Remove section"
        title="Remove section (Del)"
        onClick={onRemove}
        className={`flex ${pillH} ${iconBtnW} items-center justify-center rounded-lg bg-[#3758F9] text-white shadow-lg transition-colors hover:bg-[#DF3C4B]`}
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
        const focus = detectFocusGroup(e.target as HTMLElement | null, isHeaderSection);
        onSelect(focus);
      }}
      data-section-uid={instance.uid}
      data-section-id={instance.sectionId}
      data-sk-selected={isSelected ? "true" : "false"}
      data-sk-overlaid-header={overlaidRole === "header" ? "true" : undefined}
      data-sk-overlaid-hero={overlaidRole === "hero" ? "true" : undefined}
      data-sk-gap-eligible={allowSectionGap ? "true" : undefined}
      data-sk-density={currentDensity}
      data-sk-section-cat={entry.category}
      className={`group/section relative ${isDragging ? "cursor-grabbing" : "cursor-default"} ${
        justAdded ? "sk-just-added" : ""
      } ${
        isDragging
          ? "ring-[3px] ring-[#3758F9] shadow-[0_28px_64px_rgba(15,23,42,0.5)]"
          : isSelected
            ? "ring-[3px] ring-inset ring-[#60A5FA] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),inset_0_0_38px_rgba(59,130,246,0.24)]"
            : "hover:ring-2 hover:ring-inset hover:ring-[#60A5FA]/80"
      }`}
    >
      {/* Selected Corner Handles (always above section content & sticky headers) */}
      {isSelected && !isDragging && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[75]">
          <span className="absolute left-1 top-1 h-2.5 w-2.5 rounded-[2px] border border-white bg-[#3758F9] shadow" />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-[2px] border border-white bg-[#3758F9] shadow" />
          <span className="absolute bottom-1 left-1 h-2.5 w-2.5 rounded-[2px] border border-white bg-[#3758F9] shadow" />
          <span className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-[2px] border border-white bg-[#3758F9] shadow" />
        </div>
      )}

      {/* Header Edit Controls: Appear directly ON the Header on hover/select, matching normal sections */}
      {isHeaderSection ? (
        <div
          onClick={(e) => e.stopPropagation()}
          data-testid="section-hover-toolbar"
          className={`pointer-events-none absolute inset-0 z-[80] flex items-center justify-between transition-opacity duration-150 ${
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
        /* Normal Sections Floating Sticky Grab Label & Actions Bar — z-[80] keeps controllers ABOVE any sticky/scrolling Header */
        <div
          onClick={(e) => e.stopPropagation()}
          data-testid="section-hover-toolbar"
          className={`pointer-events-none absolute inset-0 z-[80] flex flex-col justify-between ${
            isMobile ? "p-2" : isTablet ? "p-2.5" : "p-3"
          }`}
        >
          <div
            className={`sticky ${headerTopOffsetClass} flex items-center justify-between ${
              isMobile ? "flex-nowrap gap-1.5" : isTablet ? "flex-nowrap gap-2" : "flex-wrap gap-2"
            } ${
              overlaidRole === "hero" && !isSelected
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
                  className="inline-flex items-center gap-0.5 rounded-lg border border-white/20 bg-[#0F172A]/95 p-1 text-[11.5px] font-semibold text-white shadow-xl backdrop-blur-md"
                >
                  <span className="px-2 text-[10px] uppercase tracking-wider text-white/60">
                    Spacing
                  </span>
                  {DENSITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onCyclePadding(opt.id)}
                      className={`rounded-md px-2.5 py-1 transition-colors ${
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
                  className="inline-flex h-[34px] items-center gap-1.5 rounded-full border border-white/25 bg-[#3758F9] px-3.5 text-[12px] font-bold text-white shadow-[0_8px_24px_rgba(55,88,249,0.5)] transition-transform hover:scale-[1.03] hover:bg-[#2847E0]"
                >
                  <span>+ Add Section Below</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Interactive Canvas Preview (elements respond to clicks/hover just like Preview while controllers stay at z-[80]) */}
      <div
        style={isNormalFlow ? { position: "relative", zIndex: baseZ } : undefined}
        onClick={(e) => {
          const target = e.target as HTMLElement | null;
          const anchor = target?.closest("a");
          if (!anchor) return;
          const href = anchor.getAttribute("href") ?? "";
          e.preventDefault();
          if (href.startsWith("#") && href.length > 1) {
            const rawId = href.slice(1);
            const escapedId =
              typeof CSS !== "undefined" && typeof CSS.escape === "function"
                ? CSS.escape(rawId)
                : rawId;
            const dest = e.currentTarget
              .closest(".sk-canvas")
              ?.querySelector(`#${escapedId}`);
            if (dest) {
              dest.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        }}
        className={`transition-opacity duration-200 ${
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
          <SectionDataProvider data={instance.data}>
            <SectionComp
              content={content}
              compact={compact}
              isMobile={isMobile}
              paddingScale={instance.paddingScale}
            />
          </SectionDataProvider>
        </MotionWrapper>
      </div>
    </div>
  );
}
