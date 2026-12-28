"use client";

import React, { useMemo } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useDraggable } from "@dnd-kit/core";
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
        <div className="flex shrink-0 items-center gap-1">
          {entry.styleTags.map((tag) => (
            <span
              key={tag}
              className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase ${
                isDark ? "bg-[#303030] text-[#A3A3A3]" : "bg-[#F1F5F9] text-[#64748B]"
              }`}
            >
              {tag}
            </span>
          ))}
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
    <Dialog.Root open={isOpen} modal={false} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        {isOpen && (
          <div
            onClick={onClose}
            className="fixed inset-y-0 left-[260px] right-0 z-30 bg-[#0F172A]/20 animate-fade-in"
          />
        )}

        <Dialog.Content
          id="components-preview-wrapper"
          onMouseEnter={onMouseEnterDrawer}
          onMouseLeave={onMouseLeaveDrawer}
          onInteractOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={onClose}
          style={{
            animation: "drawerSlideIn 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
          className={`fixed inset-y-0 left-[260px] z-40 flex w-[min(490px,calc(100vw-260px))] flex-col border-r shadow-shuffle-drawer transition-colors duration-150 focus:outline-none ${
            isDark
              ? "border-[#2E2E2E] bg-[#191919] text-[#DFDFDF]"
              : "border-[#E4EAEE] bg-[#F4F5F7] text-[#161E2E]"
          }`}
        >
          <Dialog.Title className="sr-only">{categoryLabel || "Section Variants"}</Dialog.Title>
          <Dialog.Description className="sr-only">
            Drag or click a section variant from the registry to add it to the canvas.
          </Dialog.Description>

          <div className="flex shrink-0 items-center justify-between px-6 pb-3 pt-6">
            <div>
              <h2 className={`text-[20px] font-bold tracking-tight ${isDark ? "text-white" : "text-[#161E2E]"}`}>
                {categoryLabel}
              </h2>
              <p className={`text-[12px] ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                {entries.length} variants &middot; Drag onto canvas or click to add
              </p>
            </div>
          </div>

          <div className="shuffle-scroll flex-1 overflow-y-auto px-6 pb-6">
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
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
