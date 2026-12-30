"use client";

import React from "react";
import { CATEGORY_LABELS, getSectionById } from "@/registry/sectionRegistry";
import { EditorThemeMode, PageSectionInstance } from "@/types/shufflekit";
import { RedoIcon, UndoIcon } from "@/components/icons/ShuffleIcons";

interface BottomBreadcrumbsProps {
  theme: EditorThemeMode;
  selectedSection: PageSectionInstance | null;
  sectionCount: number;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onClearSelection: () => void;
  onToggleLayout?: () => void;
}

export function BottomBreadcrumbs({
  theme,
  selectedSection,
  sectionCount,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onClearSelection,
  onToggleLayout,
}: BottomBreadcrumbsProps) {
  const isDark = theme === "dark";
  const entry = selectedSection ? getSectionById(selectedSection.sectionId) : undefined;

  return (
    <footer
      id="content-breadcrumbs"
      className={`flex h-[32px] shrink-0 items-center justify-between border-t px-3 text-[11px] font-medium select-none ${
        isDark
          ? "border-[#262626] bg-[#1D1D1D] text-[#A3A3A3]"
          : "border-[#E4EAEE] bg-white text-[#586E99]"
      }`}
    >
      {/* Left Section Breadcrumb Path */}
      <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto">
        <button
          type="button"
          onClick={() => {
            onClearSelection();
            if (sectionCount > 0) onToggleLayout?.();
          }}
          title="Open Page Sections Layout"
          className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-1 py-0.5 transition-colors ${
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

      {/* Right Undo / Redo */}
      <div className="flex shrink-0 items-center gap-1 pl-3">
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
