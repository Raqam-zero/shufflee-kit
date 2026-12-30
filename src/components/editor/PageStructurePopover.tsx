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
  onOpenLibrary: () => void;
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
        opacity: isDragging ? 0.45 : 1,
      }}
      data-testid={`structure-row-${sec.uid}`}
      className="relative"
    >
      {/* Live Real-Time Insertion Line Inside Layout Popover */}
      {dropPosition === "above" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[4px] inset-x-0 z-20 flex items-center"
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3758F9] ring-2 ring-[#3758F9]/30" />
          <div className="h-[3px] flex-1 bg-[#3758F9]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3758F9] ring-2 ring-[#3758F9]/30" />
        </div>
      )}
      {dropPosition === "below" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[4px] inset-x-0 z-20 flex items-center"
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3758F9] ring-2 ring-[#3758F9]/30" />
          <div className="h-[3px] flex-1 bg-[#3758F9]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3758F9] ring-2 ring-[#3758F9]/30" />
        </div>
      )}

      <div
        onClick={onSelect}
        className={`group flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-2.5 py-2 transition-colors ${
          isSelected
            ? "border-[#3758F9] bg-[#3758F9]/10"
            : isDark
              ? "border-[#2F2F2F] bg-[#242424] hover:border-[#444] hover:bg-[#2B2B2B]"
              : "border-[#E4EAEE] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white"
        }`}
      >
        {/* Left: Drag Handle + Index + Category & Name */}
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            {...attributes}
            {...listeners}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Drag ${CATEGORY_LABELS[entry.category]}`}
            title="Drag to reorder"
            className={`flex h-6 w-5 shrink-0 cursor-grab items-center justify-center rounded active:cursor-grabbing ${
              isDark
                ? "text-[#7A7A7A] hover:bg-white/10 hover:text-white"
                : "text-[#94A3B8] hover:bg-black/5 hover:text-[#161E2E]"
            }`}
          >
            <i className="icon-sidebar-drag-handler text-[11px]" />
          </button>

          <span
            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold tabular-nums ${
              isSelected
                ? "bg-[#3758F9] text-white"
                : isDark
                  ? "bg-[#323232] text-[#A3A3A3]"
                  : "bg-[#E2E8F0] text-[#475569]"
            }`}
          >
            {index + 1}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span
                className={`truncate text-[12px] font-bold ${
                  isDark ? "text-[#F3F4F6]" : "text-[#161E2E]"
                }`}
              >
                {CATEGORY_LABELS[entry.category]}
              </span>
            </div>
            <p
              className={`truncate text-[10.5px] ${
                isDark ? "text-[#9CA3AF]" : "text-[#64748B]"
              }`}
            >
              {entry.name}
            </p>
          </div>
        </div>

        {/* Right: Quick Actions (Up, Down, Shuffle, Duplicate, Delete) */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex shrink-0 items-center gap-0.5"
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
  onOpenLibrary,
}: PageStructurePopoverProps) {
  const isDark = theme === "dark";
  const visible = sections.filter((s) => !s.hidden);

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>
        <button
          type="button"
          data-testid="page-layout-popover-trigger"
          title="Open Page Sections Layout"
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
            {visible.length}
          </span>
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="center"
          sideOffset={8}
          className={`z-50 w-[356px] max-w-[92vw] rounded-xl border p-3 shadow-2xl outline-none ${
            isDark
              ? "border-[#323232] bg-[#1E1E1E] text-[#F3F4F6]"
              : "border-[#E4EAEE] bg-white text-[#161E2E]"
          }`}
        >
          <div
            className={`mb-2.5 flex items-center justify-between border-b pb-2 ${
              isDark ? "border-[#2E2E2E]" : "border-[#EEF1F4]"
            }`}
          >
            <div>
              <h3 className="text-[12.5px] font-bold">Page Sections Layout</h3>
              <p className="text-[10.5px] opacity-65">
                Drag, move, jump to, or delete any section
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onOpenLibrary();
              }}
              className="rounded-md bg-[#3758F9] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#2847E0]"
            >
              + Add
            </button>
          </div>

          {visible.length === 0 ? (
            <div className="py-6 text-center text-[12px] opacity-65">
              No sections added yet. Drag or click from the sidebar to add sections.
            </div>
          ) : (
            <div className="shuffle-scroll max-h-[380px] space-y-1.5 overflow-y-auto pr-0.5">
              <SortableContext
                items={visible.map((s) => `struct::${s.uid}`)}
                strategy={verticalListSortingStrategy}
              >
                {visible.map((sec, idx) => (
                  <SortableStructureRow
                    key={sec.uid}
                    sec={sec}
                    index={idx}
                    total={visible.length}
                    isDark={isDark}
                    isSelected={selectedSectionUid === sec.uid}
                    dropPosition={
                      dropIndicator?.targetUid === `struct::${sec.uid}`
                        ? dropIndicator.position
                        : null
                    }
                    onSelect={() => {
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
            </div>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
