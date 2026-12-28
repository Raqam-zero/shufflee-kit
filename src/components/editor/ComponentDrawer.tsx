"use client";

import React, { useMemo } from "react";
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
import { buildTokenStyle } from "@/lib/tokens";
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

  const SectionComp = entry.component;
  const tokenStyle = useMemo(() => buildTokenStyle(settings), [settings]);

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onInsert(entry)}
      className={`group relative cursor-grab active:cursor-grabbing rounded-[10px] border p-2 transition-all duration-150 ${
        isDragging ? "opacity-45 ring-2 ring-[#3758F9]" : ""
      } ${
        isDark
          ? "border-[#2E2E2E] bg-[#242424] hover:border-[#3758F9] hover:ring-2 hover:ring-[#3758F9]"
          : "border-[#E4EAEE] bg-white hover:border-[#3758F9] hover:ring-2 hover:ring-[#3758F9] shadow-[0_2px_8px_rgba(15,23,42,0.05)]"
      }`}
    >
      {/* Live Token-Skinned Miniature Preview Container */}
      <div
        className="w-full overflow-hidden rounded-[6px] border"
        style={{
          borderColor: isDark ? "#333333" : "#E2E8F0",
          height: entry.category === "header" ? "64px" : "150px",
        }}
      >
        <div
          className="sk-canvas pointer-events-none select-none"
          style={{
            ...tokenStyle,
            width: "1200px",
            transform: "scale(0.365)",
            transformOrigin: "top left",
          }}
        >
          <SectionComp content={content} compact={false} isMobile={false} paddingScale="compact" />
        </div>
      </div>

      {/* Metadata footer */}
      <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-semibold">{entry.thumbnailLabel}</p>
        </div>
      </div>
    </div>
  );
}

interface ComponentDrawerProps {
  theme: EditorThemeMode;
  activeCategory: SectionCategory | null;
  nicheFilter: NichePack | "all";
  settings: SiteSettings;
  content: SiteContent;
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
        className={`!left-[260px] !w-[min(460px,calc(100vw-260px))] !max-w-none shadow-shuffle-drawer ${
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
        </SheetHeader>

        <div className="shuffle-scroll flex-1 overflow-y-auto pr-1">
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
