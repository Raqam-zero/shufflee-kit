"use client";

import React from "react";
import Image from "next/image";
import * as Popover from "@radix-ui/react-popover";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CATEGORY_LABELS, getSectionById } from "@/registry/sectionRegistry";
import {
  EditorThemeMode,
  PageSectionInstance,
  SectionDropIndicator,
} from "@/types/shufflekit";
import { GridDuplicateIcon } from "@/components/icons/ShuffleIcons";

interface PageStructurePopoverProps {
  theme: EditorThemeMode;
  sections: PageSectionInstance[];
  selectedSectionUid: string | null;
  dropIndicator: SectionDropIndicator | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectAndScroll: (uid: string) => void;
  onMoveSection: (uid: string, dir: -1 | 1) => void;
  onShuffleSection: (uid: string) => void;
  onDuplicateSection: (uid: string) => void;
  onRemoveSection: (uid: string) => void;
  onToggleLock?: (uid: string) => void;
  onToggleHide?: (uid: string) => void;
  onShowAllSections?: () => void;
  onOpenLibrary: () => void;
  trigger?: React.ReactNode;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
}

/** List-plus glyph matching Shuffle's footer row icon */
function AddSectionListIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2.5 4.25H8.5M2.5 8H7.5M2.5 11.75H7.5M12 5.5V10.5M9.5 8H14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SortableStructureRow({
  sec,
  index,
  total,
  isDark,
  isSelected,
  dropPosition,
  onSelect,
  onMove,
  onShuffle,
  onDuplicate,
  onRemove,
}: {
  sec: PageSectionInstance;
  index: number;
  total: number;
  isDark: boolean;
  isSelected: boolean;
  dropPosition: "above" | "below" | null;
  onSelect: () => void;
  onMove: (dir: -1 | 1) => void;
  onShuffle: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id: `struct::${sec.uid}`,
      data: { type: "structure-item", uid: sec.uid },
    });

  const entry = getSectionById(sec.sectionId);
  if (!entry) return null;

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : sec.hidden ? 0.55 : 1,
      }}
      data-testid={`structure-row-${sec.uid}`}
      className="relative"
    >
      {dropPosition === "above" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[3px] inset-x-0 z-20 flex items-center"
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3758F9] ring-2 ring-[#3758F9]/30" />
          <div className="h-[3px] flex-1 bg-[#3758F9]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3758F9] ring-2 ring-[#3758F9]/30" />
        </div>
      )}
      {dropPosition === "below" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3px] inset-x-0 z-20 flex items-center"
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3758F9] ring-2 ring-[#3758F9]/30" />
          <div className="h-[3px] flex-1 bg-[#3758F9]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3758F9] ring-2 ring-[#3758F9]/30" />
        </div>
      )}

      <div
        onClick={onSelect}
        className={`group/sec-row flex min-h-[42px] cursor-pointer items-center justify-between gap-2 rounded-[7px] px-2.5 py-1.5 transition-colors ${
          isSelected
            ? isDark
              ? "bg-[#2A2A2A]"
              : "bg-[#F4F6FA]"
            : isDark
              ? "hover:bg-[#2A2A2A]"
              : "hover:bg-[#F4F6FA]"
        }`}
      >
        {/* Left: Drag Handle + Index + Category & Variant Name */}
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            {...attributes}
            {...listeners}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Drag ${CATEGORY_LABELS[entry.category]}`}
            title="Drag to reorder"
            className={`flex h-6 w-4 shrink-0 cursor-grab items-center justify-center rounded focus:outline-none active:cursor-grabbing ${
              isDark
                ? "text-[#6E6E6E] hover:text-white"
                : "text-[#94A3B8] hover:text-[#161E2E]"
            }`}
          >
            <i className="icon-sidebar-drag-handler text-[11px]" />
          </button>

          <span
            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold tabular-nums ${
              isSelected
                ? "bg-[#3758F9] text-white"
                : isDark
                  ? "bg-[#2E2E2E] text-[#A3A3A3]"
                  : "bg-[#E9EDF4] text-[#475569]"
            }`}
          >
            {index + 1}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span
                className={`truncate text-[13px] leading-tight ${
                  isSelected ? "font-semibold" : "font-medium"
                } ${isDark ? "text-[#F3F4F6]" : "text-[#161E2E]"}`}
              >
                {CATEGORY_LABELS[entry.category]}
              </span>
              {sec.hidden && (
                <span className="shrink-0 rounded bg-amber-500/20 px-1 py-0.5 text-[9px] font-bold uppercase text-amber-500">
                  Hidden
                </span>
              )}
            </div>
            <p
              className={`truncate text-[10.5px] leading-tight ${
                isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
              }`}
            >
              {entry.name}
            </p>
          </div>
        </div>

        {/* Right Hover Action Icons: Up, Down, Shuffle, Duplicate, Delete */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity duration-150 group-hover/sec-row:opacity-100 focus-within:opacity-100"
        >

          <button
            type="button"
            disabled={index <= 0}
            onClick={() => onMove(-1)}
            aria-label="Move up"
            title="Move up"
            className={`flex h-6 w-6 items-center justify-center rounded transition-colors disabled:opacity-30 ${
              isDark
                ? "text-[#9CA3AF] hover:bg-white/10 hover:text-white"
                : "text-[#64748B] hover:bg-black/5 hover:text-[#161E2E]"
            }`}
          >
            <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                d="M7 11V3M7 3L3.5 6.5M7 3L10.5 6.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            disabled={index >= total - 1}
            onClick={() => onMove(1)}
            aria-label="Move down"
            title="Move down"
            className={`flex h-6 w-6 items-center justify-center rounded transition-colors disabled:opacity-30 ${
              isDark
                ? "text-[#9CA3AF] hover:bg-white/10 hover:text-white"
                : "text-[#64748B] hover:bg-black/5 hover:text-[#161E2E]"
            }`}
          >
            <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                d="M7 3V11M7 11L3.5 7.5M7 11L10.5 7.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={onShuffle}
            aria-label="Shuffle variant"
            title="Shuffle variant"
            className={`flex h-6 w-6 items-center justify-center rounded transition-colors ${
              isDark
                ? "text-[#9CA3AF] hover:bg-[#3758F9]/20 hover:text-[#60A5FA]"
                : "text-[#64748B] hover:bg-[#3758F9]/10 hover:text-[#3758F9]"
            }`}
          >
            <Image
              src="/assets/editor/shuffle.svg"
              alt=""
              width={12}
              height={12}
              unoptimized
              className={isDark ? "" : "invert opacity-70"}
            />
          </button>

          <button
            type="button"
            onClick={onDuplicate}
            aria-label="Duplicate section"
            title="Duplicate section"
            className={`flex h-6 w-6 items-center justify-center rounded transition-colors ${
              isDark
                ? "text-[#9CA3AF] hover:bg-white/10 hover:text-white"
                : "text-[#64748B] hover:bg-black/5 hover:text-[#161E2E]"
            }`}
          >
            <GridDuplicateIcon width={12} height={12} />
          </button>

          <button
            type="button"
            onClick={onRemove}
            aria-label="Delete section"
            title="Delete section"
            className={`flex h-6 w-6 items-center justify-center rounded transition-colors ${
              isDark
                ? "text-[#9CA3AF] hover:bg-[#EF4444]/20 hover:text-[#F87171]"
                : "text-[#64748B] hover:bg-[#FEE2E2] hover:text-[#DC2626]"
            }`}
          >
            <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                d="M2.5 3.8H11.5M5.2 3.8V2.5C5.2 2.1 5.5 1.8 5.9 1.8H8.1C8.5 1.8 8.8 2.1 8.8 2.5V3.8M10.2 3.8V11.2C10.2 11.8 9.7 12.2 9.2 12.2H4.8C4.3 12.2 3.8 11.8 3.8 11.2V3.8"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export function PageStructurePopover({
  theme,
  sections,
  selectedSectionUid,
  dropIndicator,
  open,
  onOpenChange,
  onSelectAndScroll,
  onMoveSection,
  onShuffleSection,
  onDuplicateSection,
  onRemoveSection,
  onToggleHide,
  onShowAllSections,
  onOpenLibrary,
  trigger,
  side = "bottom",
  align = "center",
}: PageStructurePopoverProps) {
  const isDark = theme === "dark";
  const hiddenCount = sections.filter((s) => s.hidden).length;

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>
        {trigger ?? (
          <button
            type="button"
            data-testid="page-layout-popover-trigger"
            data-keep-selection="true"
            title="Open Page Sections"
            className={`inline-flex h-[30px] items-center gap-1.5 rounded-lg border px-2.5 text-[11.5px] font-semibold transition-colors ${
              open
                ? "border-[#3758F9] bg-[#3758F9]/12 text-[#3758F9]"
                : isDark
                  ? "border-[#333333] bg-[#1A1A1A] text-[#DFDFDF] hover:border-[#4A4A4A]"
                  : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:border-[#CBD5E1]"
            }`}
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 text-[#3758F9]" aria-hidden="true">
              <path
                d="M8 2L14 5.2L8 8.4L2 5.2L8 2Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M2 8.2L8 11.4L14 8.2"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 11.2L8 14.4L14 11.2"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Layout</span>
            <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[#3758F9]">
              {sections.length}
            </span>
          </button>
        )}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          side={side}
          align={align}
          sideOffset={6}
          onOpenAutoFocus={(e) => e.preventDefault()}
          data-keep-selection="true"
          data-testid="sections-dropdown-popover"
          className={`z-[110] w-[300px] sm:w-[340px] xl:w-[376px] max-w-[94vw] overflow-hidden rounded-[10px] border p-0 outline-none ${
            isDark
              ? "border-[#303030] bg-[#1F1F1F] text-[#E5E5E5] shadow-[0_14px_36px_rgba(0,0,0,0.45)]"
              : "border-[#EAEEF2] bg-white text-[#161E2E] shadow-[0_10px_30px_rgba(15,23,42,0.10)]"
          }`}
        >
          {sections.length === 0 ? (
            <div
              className={`px-4 py-5 text-center text-[12.5px] ${
                isDark ? "text-[#9CA3AF]" : "text-[#64748B]"
              }`}
            >
              No sections added yet
            </div>
          ) : (
            <div className="shuffle-scroll max-h-[300px] space-y-0.5 overflow-y-auto p-1.5">
              <SortableContext
                items={sections.map((s) => `struct::${s.uid}`)}
                strategy={verticalListSortingStrategy}
              >
                {sections.map((sec, idx) => (
                  <SortableStructureRow
                    key={sec.uid}
                    sec={sec}
                    index={idx}
                    total={sections.length}
                    isDark={isDark}
                    isSelected={selectedSectionUid === sec.uid}
                    dropPosition={
                      dropIndicator?.targetUid === `struct::${sec.uid}`
                        ? dropIndicator.position
                        : null
                    }
                    onSelect={() => {
                      if (sec.hidden && onToggleHide) onToggleHide(sec.uid);
                      onSelectAndScroll(sec.uid);
                      onOpenChange(false);
                    }}
                    onMove={(dir) => onMoveSection(sec.uid, dir)}
                    onShuffle={() => onShuffleSection(sec.uid)}
                    onDuplicate={() => onDuplicateSection(sec.uid)}
                    onRemove={() => onRemoveSection(sec.uid)}
                  />
                ))}
              </SortableContext>

              {hiddenCount > 0 && onShowAllSections && (
                <div className="px-2 pt-1">
                  <button
                    type="button"
                    onClick={onShowAllSections}
                    className="w-full rounded-md bg-amber-500/12 py-1 text-[11px] font-semibold text-amber-500 hover:bg-amber-500/20"
                  >
                    Show {hiddenCount} hidden section{hiddenCount > 1 ? "s" : ""}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Hairline Divider */}
          <div className={`h-px ${isDark ? "bg-[#2E2E2E]" : "bg-[#EEF1F4]"}`} />

          {/* Centered Add section Footer Button */}
          <button
            type="button"
            data-testid="add-section-popover-btn"
            onClick={() => {
              onOpenChange(false);
              onOpenLibrary();
            }}
            className={`flex h-[46px] w-full items-center justify-center gap-2 text-[13.5px] font-medium transition-colors ${
              isDark
                ? "text-[#E5E5E5] hover:bg-[#262626]"
                : "text-[#161E2E] hover:bg-[#F8FAFC]"
            }`}
          >
            <AddSectionListIcon />
            <span>Add section</span>
          </button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
