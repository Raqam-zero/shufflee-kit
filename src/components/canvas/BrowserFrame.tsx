"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { buildTokenStyle, computeHeroHeaderOffset, getCanvasButtonDataAttrs } from "@/lib/tokens";
import { getSectionById, getSectionCurtainMeta } from "@/registry/sectionRegistry";
import {
  DevicePreset,
  EditorThemeMode,
  PageSectionInstance,
  SectionDropIndicator,
  SiteContent,
  SiteSettings,
} from "@/types/shufflekit";
import {
  DesktopScreenIcon,
  LargeScreenIcon,
  MobileScreenIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";
import { SortableCanvasSection } from "./SortableCanvasSection";
import { CanvasScrollProvider } from "./CanvasScrollContext";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import { PageStructurePopover } from "@/components/editor/PageStructurePopover";
import { PagesPopover } from "@/components/editor/PagesPopover";
import { SitePage } from "@/types/shufflekit";

interface BrowserFrameProps {
  theme: EditorThemeMode;
  device: DevicePreset;
  sections: PageSectionInstance[];
  pages: SitePage[];
  activePageId: string;
  pagesPopoverOpen: boolean;
  onPagesPopoverOpenChange: (open: boolean) => void;
  onSwitchPage: (pageId: string) => void;
  onAddPage: (filename?: string) => void;
  onDuplicatePage: (pageId: string) => void;
  onRenamePage: (pageId: string, filename: string) => void;
  onDeletePage: (pageId: string) => void;
  selectedSectionUid: string | null;
  justAddedUid?: string | null;
  dropIndicator: SectionDropIndicator | null;
  isAnyDragging: boolean;
  settings: SiteSettings;
  content: SiteContent;
  replayKey: number;
  hasHydrated?: boolean;
  isDraggingFromLibrary: boolean;
  onChangeDevice: (device: DevicePreset) => void;
  onSelectSection: (uid: string | null) => void;
  onSelectAndScrollSection?: (uid: string) => void;
  onShuffleSection: (uid: string) => void;
  onMoveSection: (uid: string, dir: -1 | 1) => void;
  onDuplicateSection: (uid: string) => void;
  onRemoveSection: (uid: string) => void;
  onShowAllSections?: () => void;
  onAddSectionBelow?: (uid: string) => void;
  onUpdateSectionPadding?: (uid: string, paddingScale: "compact" | "normal" | "spacious") => void;
  onBuildStarterPage?: () => void;
  onOpenGenerate?: () => void;
  onOpenLibrary: () => void;
}

const DEVICE_META: { id: DevicePreset; label: string; hint: string; virtualWidth: number }[] = [
  { id: "large", label: "Large Extended", hint: "Extended widescreen (100%)", virtualWidth: 1680 },
  { id: "desktop", label: "Desktop", hint: "1366px viewport", virtualWidth: 1366 },
  { id: "tablet", label: "Tablet", hint: "790px viewport", virtualWidth: 790 },
  { id: "mobile", label: "Mobile", hint: "390px viewport", virtualWidth: 390 },
];

export function BrowserFrame({
  theme,
  device,
  sections,
  pages,
  activePageId,
  pagesPopoverOpen,
  onPagesPopoverOpenChange,
  onSwitchPage,
  onAddPage,
  onDuplicatePage,
  onRenamePage,
  onDeletePage,
  selectedSectionUid,
  justAddedUid = null,
  dropIndicator,
  isAnyDragging,
  settings,
  content,
  replayKey,
  hasHydrated = true,
  isDraggingFromLibrary,
  onChangeDevice,
  onSelectSection,
  onSelectAndScrollSection,
  onShuffleSection,
  onMoveSection,
  onDuplicateSection,
  onRemoveSection,
  onShowAllSections,
  onAddSectionBelow,
  onUpdateSectionPadding,
  onBuildStarterPage,
  onOpenGenerate,
  onOpenLibrary,
}: BrowserFrameProps) {
  const rawFilename =
    (pages.find((p) => p.id === activePageId) ?? pages[0])?.filename ?? "index";
  const activeFilename = rawFilename.trim().replace(/\.html?$/i, "") || "index";
  const isDark = theme === "dark";
  const [addPagesOpen, setAddPagesOpen] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(849);
  const [viewportHeight, setViewportHeight] = useState(740);

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: "canvas-drop-zone",
  });

  const targetVirtualWidth =
    DEVICE_META.find((d) => d.id === device)?.virtualWidth ?? 1366;

  const visibleSections = useMemo(() => sections.filter((s) => !s.hidden), [sections]);
  const isEmptyState = visibleSections.length === 0;

  useEffect(() => {
    if (!justAddedUid) return;
    const raf = requestAnimationFrame(() => {
      const el = viewportRef.current?.querySelector(
        `[data-section-uid="${justAddedUid}"]`
      ) as HTMLElement | null;
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [justAddedUid]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0) setContainerWidth(rect.width);
      if (rect && rect.height > 0) setViewportHeight(rect.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [hasHydrated, isEmptyState]);

  const isFramedNarrow = device === "tablet" || device === "mobile";
  const scale = isFramedNarrow
    ? Math.min(1, (containerWidth - 40) / targetVirtualWidth)
    : Math.min(1, containerWidth / targetVirtualWidth);

  const baseTokenStyle = useMemo(() => buildTokenStyle(settings), [settings]);
  const tokenStyle = useMemo(() => {
    if (device === "large") {
      return {
        ...baseTokenStyle,
        "--container-max": "100%",
        "--container-width": "100%",
      } as React.CSSProperties;
    }
    return baseTokenStyle;
  }, [baseTokenStyle, device]);

  const scaledWidth = Math.round(targetVirtualWidth * scale);
  const rawStageHeight = Math.max(520, Math.round(viewportHeight / Math.max(0.2, scale)));
  const unzoomedStageHeight =
    device === "mobile"
      ? Math.min(844, Math.max(667, rawStageHeight))
      : device === "tablet"
        ? Math.min(1024, Math.max(700, rawStageHeight))
        : rawStageHeight;
  const overlayMode = settings.headerOverlay ?? "stacked";
  const hasOverlayHeader = useMemo(() => {
    if (overlayMode === "stacked" || visibleSections.length < 2) return false;
    return getSectionById(visibleSections[0].sectionId)?.category === "header";
  }, [overlayMode, visibleSections]);

  const heroHeaderOffset = useMemo(
    () =>
      computeHeroHeaderOffset(
        sections,
        targetVirtualWidth,
        hasOverlayHeader ? overlayMode : "stacked"
      ),
    [sections, targetVirtualWidth, hasOverlayHeader, overlayMode]
  );

  return (
    <Tooltip.Provider delayDuration={200}>
      <div className="browser isolate relative z-0 flex min-h-0 flex-1 flex-col px-5 pb-4">
        <div
          className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-[12px] ${
            isDark
              ? "bg-[#1F1F1F] border border-[#2C2C2C] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
              : "bg-white shadow-shuffle-card"
          }`}
        >
          {/* Browser Address Bar (52px height, centered PagesPopover tab matching reference) */}
          <div
            className={`grid h-[52px] shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b px-4 ${
              isDark ? "border-[#2E2E2E] bg-[#242424]" : "border-[#EEF1F4] bg-white"
            }`}
          >
            {/* Traffic Lights */}
            <div className="flex items-center gap-[8px] justify-self-start">
              <span className="h-[10px] w-[10px] rounded-full bg-[#FF5F56]" />
              <span className="h-[10px] w-[10px] rounded-full bg-[#FFBD2E]" />
              <span className="h-[10px] w-[10px] rounded-full bg-[#27C93F]" />
            </div>

            {/* Centered Page & Sections Bar (index + [v] sections + [+] pages) */}
            <div className="justify-self-center">
              <div
                className={`relative flex h-[36px] w-[220px] sm:w-[290px] lg:w-[340px] xl:w-[376px] items-center rounded-[8px] border ${
                  isDark
                    ? "border-[#303030] bg-[#1B1B1B] text-[#E5E5E5] shadow-[0_1px_6px_rgba(0,0,0,0.4)]"
                    : "border-[#ECEFF4] bg-white text-[#161E2E] shadow-[0_1px_5px_rgba(15,23,42,0.07)]"
                }`}
              >
                <PageStructurePopover
                  theme={theme}
                  sections={sections}
                  selectedSectionUid={selectedSectionUid}
                  dropIndicator={dropIndicator}
                  open={pagesPopoverOpen}
                  onOpenChange={(next) => {
                    if (next) setAddPagesOpen(false);
                    onPagesPopoverOpenChange(next);
                  }}
                  onSelectAndScroll={(uid) => {
                    if (onSelectAndScrollSection) {
                      onSelectAndScrollSection(uid);
                    } else {
                      onSelectSection(uid);
                    }
                  }}
                  onMoveSection={onMoveSection}
                  onShuffleSection={onShuffleSection}
                  onDuplicateSection={onDuplicateSection}
                  onRemoveSection={onRemoveSection}
                  onShowAllSections={onShowAllSections}
                  onOpenLibrary={onOpenLibrary}
                  side="bottom"
                  align="center"
                  trigger={
                    <button
                      type="button"
                      data-testid="page-layout-popover-trigger"
                      data-keep-selection="true"
                      title="Page sections"
                      className="relative flex h-full w-full items-center justify-center px-[68px] text-[13px] font-medium focus:outline-none"
                    >
                      <span className="truncate font-medium tracking-[-0.005em]">
                        {activeFilename}
                      </span>
                      <span
                        className={`absolute right-[34px] top-1/2 inline-flex h-[26px] w-[26px] -translate-y-1/2 items-center justify-center rounded-[6px] border transition-colors ${
                          pagesPopoverOpen
                            ? "border-[#3758F9]/60 bg-[#3758F9]/10 text-[#3758F9]"
                            : isDark
                              ? "border-[#363636] bg-[#262626] text-[#A3A3A3]"
                              : "border-[#E2E8F0]/80 bg-[#F4F6FA] text-[#536387]"
                        }`}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          className={`transition-transform duration-150 ${
                            pagesPopoverOpen ? "rotate-180" : ""
                          }`}
                        >
                          <path
                            d="M6 9l6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                  }
                />

                <PagesPopover
                  theme={theme}
                  pages={pages}
                  activePageId={activePageId}
                  open={addPagesOpen}
                  onOpenChange={(next) => {
                    if (next) onPagesPopoverOpenChange(false);
                    setAddPagesOpen(next);
                  }}
                  onSwitchPage={onSwitchPage}
                  onAddPage={onAddPage}
                  onDuplicatePage={onDuplicatePage}
                  onRenamePage={onRenamePage}
                  onDeletePage={onDeletePage}
                  side="bottom"
                  align="end"
                  alignOffset={-6}
                  trigger={
                    <button
                      type="button"
                      data-testid="add-pages-popover-trigger"
                      data-keep-selection="true"
                      title="Pages & add page"
                      aria-label="Pages & add page"
                      className={`absolute right-1.5 top-1/2 z-10 inline-flex h-[26px] w-[26px] -translate-y-1/2 items-center justify-center rounded-[6px] border transition-colors focus:outline-none ${
                        addPagesOpen
                          ? "border-[#3758F9]/60 bg-[#3758F9]/10 text-[#3758F9]"
                          : isDark
                            ? "border-[#363636] bg-[#262626] text-[#A3A3A3] hover:text-white"
                            : "border-[#E2E8F0]/80 bg-[#F4F6FA] text-[#536387] hover:text-[#161E2E]"
                      }`}
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M8 3.25V12.75M3.25 8H12.75"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  }
                />
              </div>
            </div>

            {/* Responsive Device Toggles */}
            <div className="flex items-center gap-2.5 justify-self-end" id="address-bar__media">
              {DEVICE_META.map((item) => {
                const isActive = device === item.id;
                return (
                  <Tooltip.Root key={item.id}>
                    <Tooltip.Trigger asChild>
                      <button
                        type="button"
                        onClick={() => onChangeDevice(item.id)}
                        aria-label={`${item.label} preview`}
                        aria-pressed={isActive}
                        className={`flex items-center justify-center rounded p-1 transition-colors ${
                          isActive
                            ? "text-[#3758F9]"
                            : isDark
                              ? "text-[#6E6E6E] hover:text-[#DFDFDF]"
                              : "text-[#94A3B8] hover:text-[#536387]"
                        }`}
                      >
                        {item.id === "large" && <LargeScreenIcon className="h-[19px] w-auto" />}
                        {item.id === "desktop" && <DesktopScreenIcon className="h-[19px] w-auto" />}
                        {item.id === "tablet" && <TabletScreenIcon className="h-[19px] w-auto" />}
                        {item.id === "mobile" && <MobileScreenIcon className="h-[19px] w-auto" />}
                      </button>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content sideOffset={6} className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1.5 text-[11px] text-white shadow-md">
                        <strong className="mr-1.5 font-semibold">{item.label}</strong>
                        <span className="opacity-80">{item.hint}</span>
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
                );
              })}
            </div>
          </div>

          {/* Preview Viewport */}
          {visibleSections.length === 0 ? (
            !hasHydrated ? (
              <div
                ref={(node) => {
                  viewportRef.current = node;
                  setDropRef(node);
                }}
                className={`flex flex-1 ${isDark ? "bg-[#1A1A1A]" : "bg-white"}`}
              />
            ) : (
              <div
                ref={(node) => {
                  viewportRef.current = node;
                  setDropRef(node);
                }}
                onClick={() => onSelectSection(null)}
                data-testid="empty-canvas-state"
                className={`relative flex flex-1 flex-col items-center justify-center overflow-hidden p-8 text-center select-none ${
                  isDark ? "bg-[#1A1A1A] text-white" : "bg-white text-[#161E2E]"
                } ${
                  isOver || isDraggingFromLibrary
                    ? "ring-2 ring-inset ring-[#3758F9]/80"
                    : ""
                }`}
              >
                <video
                  poster="/assets/info/drag-drop.jpg"
                  muted
                  playsInline
                  autoPlay
                  loop
                  src="/assets/info/drag-drop.mp4"
                  className="mb-4 h-[116px] w-auto rounded-lg"
                />
                {isDraggingFromLibrary || isOver ? (
                  <p className="text-[22px] font-bold text-[#3758F9] animate-pulse">
                    Drop it here! :)
                  </p>
                ) : sections.length > 0 ? (
                  <>
                    <h3 className="mb-2 text-[22px] font-bold">
                      All {sections.length} sections are currently hidden
                    </h3>
                    <p className={`mb-5 max-w-[440px] text-[14.5px] leading-relaxed ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                      Unhide your sections to view and edit them on the canvas, or add a new section.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      {onShowAllSections && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onShowAllSections();
                          }}
                          className="rounded-lg bg-[#3758F9] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#2847E0]"
                        >
                          Show All Sections
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenLibrary();
                        }}
                        className={`rounded-lg border px-4 py-2.5 text-[13.5px] font-semibold ${
                          isDark
                            ? "border-[#333333] bg-[#242424] hover:bg-[#2D2D2D]"
                            : "border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#EEF1F4]"
                        }`}
                      >
                        Browse Sections
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="mb-2 text-[22px] font-bold">
                      Assemble your next client site.
                    </h3>
                    <p className={`mb-5 max-w-[440px] text-[14.5px] leading-relaxed ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                      Drag or click any section from the Sections sidebar on the left, or start with a full starter page in one click.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenLibrary();
                        }}
                        className="rounded-lg bg-[#3758F9] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#2847E0]"
                      >
                        Browse Sections
                      </button>
                      {onBuildStarterPage && (
                        <button
                          type="button"
                          data-testid="quick-starter-page-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onBuildStarterPage();
                          }}
                          className={`rounded-lg border px-4 py-2.5 text-[13.5px] font-semibold transition-colors ${
                            isDark
                              ? "border-[#333333] bg-[#242424] text-white hover:bg-[#2E2E2E]"
                              : "border-[#CBD5E1] bg-[#F8FAFC] text-[#161E2E] hover:bg-[#EEF1F4]"
                          }`}
                        >
                          Quick Starter Page
                        </button>
                      )}
                      {onOpenGenerate && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenGenerate();
                          }}
                          className={`rounded-lg border px-4 py-2.5 text-[13.5px] font-semibold transition-colors ${
                            isDark
                              ? "border-[#333333] bg-[#242424] text-white hover:bg-[#2E2E2E]"
                              : "border-[#CBD5E1] bg-[#F8FAFC] text-[#161E2E] hover:bg-[#EEF1F4]"
                          }`}
                        >
                          Batch Generate
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          ) : (
            <div
              ref={viewportRef}
              onClick={() => onSelectSection(null)}
              className={`shuffle-scroll relative flex flex-1 items-start justify-center overflow-y-auto overflow-x-hidden transition-colors duration-300 ${
                isFramedNarrow
                  ? isDark
                    ? "bg-[#161616] py-5"
                    : "bg-[#EEF1F4] py-5"
                  : ""
              }`}
              style={!isFramedNarrow ? { backgroundColor: "var(--color-bg, #FFFFFF)", ...tokenStyle } : undefined}
            >
              <div
                ref={setDropRef}
                {...getCanvasButtonDataAttrs(settings)}
                data-header-overlay={hasOverlayHeader ? overlayMode : "stacked"}
                data-header-sticky={(settings.headerSticky ?? false) ? "true" : "false"}
                data-sk-divider={settings.sectionDivider ?? "none"}
                data-sk-custom-py={settings.sectionPadding !== 88 ? "true" : undefined}
                style={{
                  width: `${scaledWidth}px`,
                  "--sk-stage-h": `${unzoomedStageHeight}px`,
                  "--sk-header-h": `${heroHeaderOffset}px`,
                  ...tokenStyle,
                } as React.CSSProperties}
                className={`sk-canvas relative shrink-0 overflow-clip transition-[width,border-radius,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isFramedNarrow ? "rounded-lg shadow-lg" : ""
                } ${
                  isOver || isDraggingFromLibrary
                    ? "ring-2 ring-inset ring-[#3758F9]/80"
                    : ""
                }`}
              >
                <div
                  ref={contentRef}
                  className="transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${targetVirtualWidth}px`,
                    zoom: scale,
                    containerType: "inline-size",
                    containerName: "sk-viewport",
                  }}
                >
                  <SiteConfigProvider content={content} settings={settings}>
                    <CanvasScrollProvider scrollContainerRef={viewportRef} zoomScale={scale}>
                      <SortableContext
                        items={visibleSections.map((s) => s.uid)}
                        strategy={verticalListSortingStrategy}
                      >
                        {(() => {
                          const headerSticky = settings.headerSticky ?? false;
                          const libraryInsertSlot = (() => {
                            if (!isDraggingFromLibrary || !dropIndicator) return null;
                            const targetIdx = visibleSections.findIndex(
                              (s) => s.uid === dropIndicator.targetUid
                            );
                            if (targetIdx < 0) return null;
                            return dropIndicator.position === "above" ? targetIdx : targetIdx + 1;
                          })();

                          const renderSectionItem = (
                            sec: PageSectionInstance,
                            idx: number,
                            overlaidRole?: "header" | "hero",
                            gridPlacementStyle?: React.CSSProperties
                          ) => {
                            const precedingRr =
                              headerSticky &&
                              !hasOverlayHeader &&
                              visibleSections.slice(0, idx).some((s) => s.sectionId === "rr-header-1");
                            const precedingHs =
                              headerSticky &&
                              !hasOverlayHeader &&
                              visibleSections
                                .slice(0, idx)
                                .some(
                                  (s) =>
                                    s.sectionId === "sx-header-1" ||
                                    s.sectionId === "sx-header-2" ||
                                    s.sectionId === "hs-header-1" ||
                                    s.sectionId === "sh-header-1" ||
                                    s.sectionId.startsWith("fm-header-")
                                );
                            const stickyHeaderHeight = precedingRr ? 64 : precedingHs ? 72 : 0;
                            const prevSec = idx > 0 ? visibleSections[idx - 1] : null;
                            const currEntry = getSectionById(sec.sectionId);
                            const prevEntry = prevSec
                              ? getSectionById(prevSec.sectionId)
                              : undefined;
                            const prevIsHeader = prevEntry?.category === "header";
                            const currCurtain = getSectionCurtainMeta(
                              sec.sectionId,
                              idx,
                              stickyHeaderHeight,
                              headerSticky
                            );
                            const prevCurtain = prevSec
                              ? getSectionCurtainMeta(
                                  prevSec.sectionId,
                                  idx - 1,
                                  stickyHeaderHeight,
                                  headerSticky
                                )
                              : null;
                            const allowSectionGap =
                              idx > 0 &&
                              currEntry?.category !== "header" &&
                              !prevIsHeader &&
                              currCurtain.role === "normal" &&
                              prevCurtain?.role === "normal";

                            const libraryShiftPx =
                              libraryInsertSlot !== null && idx >= libraryInsertSlot ? 116 : 0;

                            return (
                              <SortableCanvasSection
                                key={sec.uid}
                                instance={sec}
                                index={idx}
                                total={visibleSections.length}
                                stickyHeaderHeight={stickyHeaderHeight}
                                overlaidRole={overlaidRole}
                                prevIsHeader={prevIsHeader}
                                allowSectionGap={allowSectionGap}
                                headerSticky={headerSticky}
                                libraryShiftPx={libraryShiftPx}
                                hasAnySelection={Boolean(selectedSectionUid)}
                                gridPlacementStyle={gridPlacementStyle}
                                device={device}
                                isSelected={selectedSectionUid === sec.uid}
                                justAdded={justAddedUid === sec.uid}
                                dropPosition={
                                  dropIndicator?.targetUid === sec.uid
                                    ? dropIndicator.position
                                    : null
                                }
                                isAnyDragging={isAnyDragging}
                                content={content}
                                textAnimation={settings.textAnimation}
                                elementsAnimation={settings.elementsAnimation}
                                sectionAnimation={settings.sectionAnimation}
                                replayKey={replayKey}
                                onSelect={() => onSelectSection(sec.uid)}
                                onShuffleSection={() => onShuffleSection(sec.uid)}
                                onMoveSection={(dir) => onMoveSection(sec.uid, dir)}
                                onDuplicate={() => onDuplicateSection(sec.uid)}
                                onRemove={() => onRemoveSection(sec.uid)}
                                onAddBelow={
                                  onAddSectionBelow ? () => onAddSectionBelow(sec.uid) : undefined
                                }
                                onCyclePadding={
                                  onUpdateSectionPadding
                                    ? (density) => onUpdateSectionPadding(sec.uid, density)
                                    : undefined
                                }
                              />
                            );
                          };

                          if (hasOverlayHeader && visibleSections.length >= 2) {
                            return (
                              <div className="relative grid grid-cols-1">
                                <div style={{ gridRow: 1, gridColumn: 1 }} className="min-w-0">
                                  {renderSectionItem(visibleSections[1], 1, "hero")}
                                  {visibleSections.slice(2).map((sec, offset) =>
                                    renderSectionItem(sec, offset + 2)
                                  )}
                                </div>
                                {renderSectionItem(visibleSections[0], 0, "header", {
                                  gridRow: 1,
                                  gridColumn: 1,
                                  alignSelf: "start",
                                })}
                              </div>
                            );
                          }

                          return visibleSections.map((sec, idx) => renderSectionItem(sec, idx));
                        })()}
                      </SortableContext>
                    </CanvasScrollProvider>
                  </SiteConfigProvider>

                  {isDraggingFromLibrary && (
                    <div
                      className={`mx-8 my-6 flex items-center justify-center rounded-xl border-2 border-dashed py-10 text-[20px] font-semibold transition-colors ${
                        isOver
                          ? "border-[#3758F9] bg-[#EEF2FF] text-[#3758F9]"
                          : "border-[#CBD5E1] bg-white/90 text-[#536387]"
                      }`}
                    >
                      Drop section variant here to append to page
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Tooltip.Provider>
  );
}
