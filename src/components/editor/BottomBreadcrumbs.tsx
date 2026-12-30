"use client";

import React from "react";
import { CATEGORY_LABELS, getSectionById } from "@/registry/sectionRegistry";
import {
  EditorThemeMode,
  PageSectionInstance,
  SectionDropIndicator,
} from "@/types/shufflekit";
import { RedoIcon, UndoIcon } from "@/components/icons/ShuffleIcons";
import { PageStructurePopover } from "./PageStructurePopover";

interface BottomBreadcrumbsProps {
  theme: EditorThemeMode;
  sections: PageSectionInstance[];
  selectedSection: PageSectionInstance | null;
  selectedIndex: number;
  visibleCount: number;
  sectionCount: number;
  dropIndicator?: SectionDropIndicator | null;
  structurePopoverOpen: boolean;
  onStructurePopoverOpenChange: (open: boolean) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onClearSelection: () => void;
  onSelectAndScrollSection: (uid: string) => void;
  onMoveSection: (uid: string, dir: -1 | 1) => void;
  onShuffleSection: (uid: string) => void;
  onDuplicateSection: (uid: string) => void;
  onRemoveSection: (uid: string) => void;
  onToggleLockSection?: (uid: string) => void;
  onToggleHideSection?: (uid: string) => void;
  onShowAllSections?: () => void;
  onOpenLibrary: () => void;
  onStepSection?: (dir: -1 | 1) => void;
  onShuffleSelected?: () => void;
  onDuplicateSelected?: () => void;
  onRemoveSelected?: () => void;
}

export function BottomBreadcrumbs({
  theme,
  sections,
  selectedSection,
  selectedIndex,
  visibleCount,
  sectionCount,
  dropIndicator = null,
  structurePopoverOpen,
  onStructurePopoverOpenChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onClearSelection,
  onSelectAndScrollSection,
  onMoveSection,
  onShuffleSection,
  onDuplicateSection,
  onRemoveSection,
  onToggleLockSection,
  onToggleHideSection,
  onShowAllSections,
  onOpenLibrary,
  onStepSection,
  onShuffleSelected,
  onDuplicateSelected,
  onRemoveSelected,
}: BottomBreadcrumbsProps) {
  const isDark = theme === "dark";
  const entry = selectedSection ? getSectionById(selectedSection.sectionId) : undefined;

  const actionBtnCls = `inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors ${
    isDark
      ? "text-[#D4D4D4] hover:bg-[#2A2A2A] hover:text-white"
      : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#161E2E]"
  }`;

  return (
    <footer
      id="content-breadcrumbs"
      className={`flex h-[36px] shrink-0 items-center justify-between border-t px-3 text-[11px] font-medium select-none ${
        isDark
          ? "border-[#262626] bg-[#1D1D1D] text-[#A3A3A3]"
          : "border-[#E4EAEE] bg-white text-[#586E99]"
      }`}
    >
      {/* Left Section Breadcrumb Path (opens PageStructurePopover upwards) */}
      <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto no-scrollbar">
        <PageStructurePopover
          theme={theme}
          sections={sections}
          selectedSectionUid={selectedSection?.uid ?? null}
          dropIndicator={dropIndicator}
          open={structurePopoverOpen}
          onOpenChange={onStructurePopoverOpenChange}
          onSelectAndScroll={onSelectAndScrollSection}
          onMoveSection={onMoveSection}
          onShuffleSection={onShuffleSection}
          onDuplicateSection={onDuplicateSection}
          onRemoveSection={onRemoveSection}
          onToggleLock={onToggleLockSection}
          onToggleHide={onToggleHideSection}
          onShowAllSections={onShowAllSections}
          onOpenLibrary={onOpenLibrary}
          side="top"
          align="start"
          trigger={
            <button
              type="button"
              data-keep-selection="true"
              title="Open Page Sections Layout"
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-0.5 transition-colors ${
                !entry
                  ? isDark
                    ? "text-white font-semibold"
                    : "text-[#161E2E] font-semibold"
                  : isDark
                    ? "hover:bg-[#2A2A2A] hover:text-white"
                    : "hover:bg-[#F4F5F7] hover:text-[#161E2E]"
              }`}
            >
              <i className="icon-sidebar-icon-box text-[11px] text-[#3758F9]" />
              <span>page ({sectionCount} sections)</span>
            </button>
          }
        />

        {entry && (
          <>
            <span className="text-[10px] opacity-50">&gt;</span>
            <span className="whitespace-nowrap opacity-80">{CATEGORY_LABELS[entry.category]}</span>
            <span className="text-[10px] opacity-50">&gt;</span>
            <span
              className={`whitespace-nowrap font-semibold ${
                isDark ? "text-white" : "text-[#161E2E]"
              }`}
            >
              {entry.name}
            </span>
          </>
        )}
      </div>

      {/* Right Selected Section Quick Actions + Undo / Redo */}
      <div className="flex shrink-0 items-center gap-1 pl-3">
        {entry && selectedSection && (
          <div
            data-keep-selection="true"
            className="hidden md:flex items-center gap-0.5 mr-1.5 pr-2 border-r border-current/15"
          >
            {onStepSection && visibleCount > 1 && (
              <>
                <button
                  type="button"
                  disabled={selectedIndex <= 0}
                  onClick={() => onStepSection(-1)}
                  title="Select previous section (Alt + Up)"
                  aria-label="Previous section"
                  className={`${actionBtnCls} disabled:opacity-30`}
                >
                  ▲
                </button>
                <span className="px-1 text-[10.5px] font-semibold tabular-nums opacity-75">
                  {selectedIndex + 1}/{visibleCount}
                </span>
                <button
                  type="button"
                  disabled={selectedIndex >= visibleCount - 1}
                  onClick={() => onStepSection(1)}
                  title="Select next section (Alt + Down)"
                  aria-label="Next section"
                  className={`${actionBtnCls} disabled:opacity-30`}
                >
                  ▼
                </button>
              </>
            )}

            {onShuffleSelected && (
              <button
                type="button"
                onClick={onShuffleSelected}
                title="Swap this section variant"
                className={`${actionBtnCls} text-[#3758F9] hover:text-[#2847E0]`}
              >
                Shuffle
              </button>
            )}

            {onDuplicateSelected && (
              <button
                type="button"
                onClick={onDuplicateSelected}
                title="Duplicate selected section"
                className={actionBtnCls}
              >
                Duplicate
              </button>
            )}

            {onRemoveSelected && (
              <button
                type="button"
                onClick={onRemoveSelected}
                title="Delete selected section (Del)"
                className={`inline-flex items-center rounded px-2 py-1 text-[11px] font-semibold text-[#DF3C4B] transition-colors ${
                  isDark ? "hover:bg-[#DF3C4B]/15" : "hover:bg-[#FEE2E2]"
                }`}
              >
                Delete
              </button>
            )}

            <button
              type="button"
              onClick={onClearSelection}
              title="Deselect section (Esc)"
              aria-label="Clear selection"
              className={actionBtnCls}
            >
              ✕
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11.5px] transition-colors ${
            canUndo
              ? isDark
                ? "text-[#DFDFDF] hover:bg-[#2A2A2A]"
                : "text-[#586E99] hover:bg-[#F4F5F7] hover:text-[#161E2E]"
              : "cursor-not-allowed opacity-40"
          }`}
        >
          <UndoIcon />
          <span>Undo</span>
        </button>

        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Shift+Z)"
          className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11.5px] transition-colors ${
            canRedo
              ? isDark
                ? "text-[#DFDFDF] hover:bg-[#2A2A2A]"
                : "text-[#586E99] hover:bg-[#F4F5F7] hover:text-[#161E2E]"
              : "cursor-not-allowed opacity-40"
          }`}
        >
          <RedoIcon />
          <span>Redo</span>
        </button>
      </div>
    </footer>
  );
}
