"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  CATEGORY_LABELS,
  getSectionsByCategory,
} from "@/registry/sectionRegistry";
import { buildTokenStyle, getCanvasButtonDataAttrs } from "@/lib/tokens";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import {
  EditorThemeMode,
  NichePack,
  SectionCategory,
  SectionRegistryEntry,
  SiteContent,
  SiteSettings,
} from "@/types/shufflekit";

interface DraggableVariantCardProps {
  entry: SectionRegistryEntry;
  isDark: boolean;
  settings: SiteSettings;
  content: SiteContent;
  onInsert: (entry: SectionRegistryEntry) => void;
}

const VIRTUAL_PREVIEW_WIDTH = 1200;
const MAX_PREVIEW_HEIGHT = 260;

export interface SectionCardPreviewProps {
  entry: SectionRegistryEntry;
  isDark: boolean;
  settings: SiteSettings;
  content: SiteContent;
  isDragging?: boolean;
  isOverlay?: boolean;
}

export function SectionCardPreview({
  entry,
  isDark,
  settings,
  content,
  isDragging = false,
  isOverlay = false,
}: SectionCardPreviewProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [boxWidth, setBoxWidth] = useState(394);
  const [naturalHeight, setNaturalHeight] = useState(entry.category === "header" ? 90 : 720);

  useEffect(() => {
    const boxEl = boxRef.current;
    const innerEl = contentRef.current;
    if (!boxEl || !innerEl) return;

    const ro = new ResizeObserver(() => {
      const w = boxEl.clientWidth;
      const h = innerEl.scrollHeight || innerEl.getBoundingClientRect().height;
      if (w > 0) setBoxWidth(w);
      if (h > 0) setNaturalHeight(h);
    });
    ro.observe(boxEl);
    ro.observe(innerEl);
    return () => ro.disconnect();
  }, []);

  const SectionComp = entry.component;
  const tokenStyle = useMemo(() => buildTokenStyle(settings), [settings]);

  const widthScale = boxWidth / VIRTUAL_PREVIEW_WIDTH;
  const heightScale = MAX_PREVIEW_HEIGHT / Math.max(1, naturalHeight);
  const containScale = Math.min(widthScale, heightScale);
  const scaledWidth = Math.round(VIRTUAL_PREVIEW_WIDTH * containScale);
  const scaledHeight = Math.max(
    entry.category === "header" ? 48 : 110,
    Math.ceil(naturalHeight * containScale)
  );

  return (
    <div
      className={`group relative rounded-[10px] border p-1.5 transition-colors duration-150 ${
        isOverlay
          ? "w-[410px] border-[#3758F9] shadow-2xl cursor-grabbing"
          : isDragging
            ? "opacity-45 border-[#3758F9]"
            : ""
      } ${
        isDark
          ? "border-[#2E2E2E] bg-[#242424] hover:border-[#3758F9]"
          : "border-[#E4EAEE] bg-white hover:border-[#3758F9] shadow-[0_2px_8px_rgba(15,23,42,0.05)]"
      }`}
    >
      {/* Live Token-Skinned Miniature Preview Container (object-contain fit) */}
      <div
        ref={boxRef}
        className="flex w-full items-center justify-center overflow-hidden rounded-[6px]"
        style={{
          ...tokenStyle,
          backgroundColor: "var(--color-bg, #000000)",
          height: `${scaledHeight}px`,
        }}
      >
        <div
          className="relative overflow-hidden"
          style={{
            width: `${scaledWidth}px`,
            height: `${Math.ceil(naturalHeight * containScale)}px`,
          }}
        >
          <div
            ref={contentRef}
            {...getCanvasButtonDataAttrs(settings)}
            className="sk-canvas pointer-events-none select-none"
            style={{
              ...tokenStyle,
              width: `${VIRTUAL_PREVIEW_WIDTH}px`,
              transform: `scale(${containScale})`,
              transformOrigin: "top left",
              containerType: "inline-size",
              containerName: "sk-viewport",
            }}
          >
            <SiteConfigProvider content={content} settings={settings}>
              <SectionComp content={content} compact={false} isMobile={false} paddingScale="compact" />
            </SiteConfigProvider>
          </div>
        </div>
      </div>

      {/* Metadata footer */}
      <div className="mt-2 flex items-center justify-between gap-2 px-1">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-semibold">{entry.thumbnailLabel}</p>
        </div>
      </div>
    </div>
  );
}

function DraggableVariantCard({
  entry,
  isDark,
  settings,
  content,
  onInsert,
}: DraggableVariantCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `registry:${entry.id}`,
    data: { type: "registry-item", entry },
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onInsert(entry)}
      className="cursor-grab active:cursor-grabbing"
    >
      <SectionCardPreview
        entry={entry}
        isDark={isDark}
        settings={settings}
        content={content}
        isDragging={isDragging}
      />
    </div>
  );
}

interface ComponentDrawerProps {
  theme: EditorThemeMode;
  activeCategory: SectionCategory | null;
  nicheFilter: NichePack | "all";
  settings: SiteSettings;
  content: SiteContent;
  insertContextLabel?: string;
  onClearInsertContext?: () => void;
  onMouseEnterDrawer: () => void;
  onMouseLeaveDrawer: () => void;
  onClose: () => void;
  onInsertSection: (entry: SectionRegistryEntry) => void;
}

export function ComponentDrawer({
  theme,
  activeCategory,
  nicheFilter,
  settings,
  content,
  insertContextLabel,
  onClearInsertContext,
  onMouseEnterDrawer,
  onMouseLeaveDrawer,
  onClose,
  onInsertSection,
}: ComponentDrawerProps) {
  const isDark = theme === "dark";

  const entries = useMemo(() => {
    if (!activeCategory) return [];
    return getSectionsByCategory(activeCategory, nicheFilter);
  }, [activeCategory, nicheFilter]);

  const isOpen = Boolean(activeCategory);
  const categoryLabel = activeCategory ? CATEGORY_LABELS[activeCategory] : "";

  return (
    <Sheet open={isOpen} modal={false} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        id="components-preview-wrapper"
        side="left"
        onBackdropClick={onClose}
        onMouseEnter={onMouseEnterDrawer}
        onMouseLeave={onMouseLeaveDrawer}
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={onClose}
        closeButtonClassName={
          isDark
            ? "text-[#A3A3A3] hover:bg-[#2A2A2A] hover:text-white"
            : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#161E2E]"
        }
        className={`!z-[200] !left-[196px] lg:!left-[224px] xl:!left-[244px] !w-[min(440px,calc(100vw-196px))] lg:!w-[min(460px,calc(100vw-224px))] xl:!w-[min(460px,calc(100vw-244px))] !max-w-none shadow-shuffle-drawer ${
          isDark
            ? "border-[#2E2E2E] bg-[#1D1D1D] text-[#DFDFDF]"
            : "border-[#E4EAEE] bg-white text-[#161E2E]"
        }`}
      >
        <SheetHeader className="shrink-0 pr-8">
          <SheetTitle
            className={`text-[18px] font-bold ${isDark ? "text-white" : "text-[#161E2E]"}`}
          >
            {categoryLabel || "Sections"}
          </SheetTitle>
          <SheetDescription className={`text-[13px] ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
            Drag onto canvas or click to add
          </SheetDescription>
          {insertContextLabel && (
            <div className="mt-2 flex items-center justify-between rounded-lg border border-[#3758F9]/30 bg-[#3758F9]/10 px-2.5 py-1.5 text-[11.5px] font-semibold text-[#3758F9]">
              <span>Inserting {insertContextLabel}</span>
              {onClearInsertContext && (
                <button
                  type="button"
                  onClick={onClearInsertContext}
                  className="rounded px-1.5 py-0.5 text-[10.5px] hover:bg-[#3758F9]/15"
                >
                  Append instead
                </button>
              )}
            </div>
          )}
        </SheetHeader>

        <div className="no-scrollbar flex-1 overflow-y-auto px-0.5 py-1">
          {entries.length === 0 ? (
            <div
              className={`rounded-xl border border-dashed px-4 py-10 text-center text-[13px] ${
                isDark
                  ? "border-[#333333] bg-[#242424] text-[#8C8C8C]"
                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]"
              }`}
            >
              No sections in this category yet.
            </div>
          ) : (
            <div className="space-y-3.5">
              {entries.map((entry) => (
                <DraggableVariantCard
                  key={entry.id}
                  entry={entry}
                  isDark={isDark}
                  settings={settings}
                  content={content}
                  onInsert={onInsertSection}
                />
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
