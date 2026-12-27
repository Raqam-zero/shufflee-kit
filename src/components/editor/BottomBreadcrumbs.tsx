"use client";

import React from "react";
import * as Popover from "@radix-ui/react-popover";
import { CanvasSection, EditableNode, ThemeMode } from "@/types/editor";
import { RedoIcon, UndoIcon } from "@/components/icons/ShuffleIcons";

interface BottomBreadcrumbsProps {
  theme: ThemeMode;
  selectedNode: EditableNode | null;
  sections: CanvasSection[];
  selectedSectionUid: string | null;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onClearSelection: () => void;
  onSelectElement: (sectionUid: string, nodeId: string) => void;
}

export function BottomBreadcrumbs({
  theme,
  selectedNode,
  sections,
  selectedSectionUid,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onClearSelection,
  onSelectElement,
}: BottomBreadcrumbsProps) {
  const isDark = theme === "dark";

  const trail = selectedNode
    ? selectedNode.breadcrumbPath
    : [{ tag: "body", iconType: "box" as const }];

  return (
    <footer
      id="content-breadcrumbs"
      className={`flex h-[32px] shrink-0 items-center justify-between border-t px-3 text-[11px] font-medium select-none transition-colors duration-150 ${
        isDark
          ? "border-[#262626] bg-[#1D1D1D] text-[#A3A3A3]"
          : "border-[#E4EAEE] bg-white text-[#586E99]"
      }`}
    >
      {/* Left DOM Breadcrumb Path */}
      <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto">
        {trail.map((crumb, idx) => {
          const isLast = idx === trail.length - 1;
          return (
            <React.Fragment key={`${crumb.tag}-${idx}`}>
              {idx > 0 && <span className="text-[10px] opacity-50">&gt;</span>}
              <button
                type="button"
                onClick={idx === 0 ? onClearSelection : undefined}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-1 py-0.5 transition-colors ${
                  isLast
                    ? isDark
                      ? "text-white font-semibold"
                      : "text-[#161E2E] font-semibold"
                    : isDark
                      ? "hover:bg-[#2A2A2A] hover:text-white"
                      : "hover:bg-[#F4F5F7] hover:text-[#161E2E]"
                }`}
              >
                {crumb.iconType === "section" ? (
                  <>
                    <i className="icon-sidebar-icon-box text-[11px] text-[#3758F9]" />
                    <i className="icon-sidebar-icon-editable text-[11px] text-[#F59E0B]" />
                  </>
                ) : crumb.iconType === "text" ? (
                  <>
                    <i className="icon-sidebar-icon-text text-[11px] text-[#3758F9]" />
                    <i className="icon-sidebar-icon-editable text-[11px] text-[#F59E0B]" />
                  </>
                ) : crumb.iconType === "image" ? (
                  <i className="icon-sidebar-icon-image text-[11px] text-[#3758F9]" />
                ) : (
                  <i className="icon-sidebar-icon-box text-[11px] text-[#3758F9]" />
                )}
                <span>{crumb.tag}</span>
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* Right Undo / Redo + DOM Tree Trigger */}
      <div className="flex shrink-0 items-center gap-2 pl-3">
        <div
          className={`flex items-center border-r pr-2.5 ${
            isDark ? "border-[#2E2E2E]" : "border-[#E4EAEE]"
          }`}
        >
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo the last action"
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
            title="Redo the last action"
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

        {/* DOM Tree Inspector Popover */}
        <Popover.Root>
          <Popover.Trigger asChild>
            <button
              type="button"
              aria-label="Toggle DOM tree"
              className={`flex h-6 w-6 items-center justify-center rounded transition-colors ${
                isDark
                  ? "text-[#3758F9] hover:bg-[#2A2A2A]"
                  : "text-[#3758F9] hover:bg-[#EEF2FF]"
              }`}
            >
              <i className="icon-sidebar-icon-dom text-[14px]" />
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              align="end"
              side="top"
              sideOffset={10}
              className={`animate-dropdown-in z-50 max-h-80 w-72 overflow-y-auto rounded-xl border p-3 shadow-shuffle-modal shuffle-scroll ${
                isDark
                  ? "border-[#303030] bg-[#1F1F1F] text-[#DFDFDF]"
                  : "border-[#E4EAEE] bg-white text-[#161E2E]"
              }`}
            >
              <div className="mb-2 flex items-center justify-between border-b pb-2 border-current/10">
                <span className="text-[12px] font-semibold">DOM Tree</span>
                <span className="text-[11px] opacity-60">{sections.length} section(s)</span>
              </div>
              <div className="space-y-1.5 text-[12px]">
                {sections.map((sec, idx) => (
                  <div key={sec.uid} className="space-y-0.5">
                    <div className="flex items-center gap-1.5 font-semibold text-[#3758F9]">
                      <i className="icon-sidebar-icon-box text-[11px]" />
                      <span>
                        section[{idx + 1}] — {sec.title}
                      </span>
                    </div>
                    <div className="ml-3.5 space-y-0.5 border-l border-current/15 pl-2.5">
                      {Object.values(sec.nodes).map((node) => {
                        const isSelected =
                          selectedSectionUid === sec.uid && selectedNode?.id === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => onSelectElement(sec.uid, node.id)}
                            className={`flex w-full items-center gap-1.5 rounded px-1.5 py-1 text-left transition-colors ${
                              isSelected
                                ? "bg-[#3758F9] text-white"
                                : isDark
                                  ? "hover:bg-[#2C2C2C]"
                                  : "hover:bg-[#F4F5F7]"
                            }`}
                          >
                            <span className="font-mono text-[10px] uppercase opacity-75">
                              {node.tag}
                            </span>
                            <span className="truncate">{node.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </footer>
  );
}
