"use client";

import React, { useState } from "react";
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
  SitePage,
} from "@/types/shufflekit";
import { GridDuplicateIcon } from "@/components/icons/ShuffleIcons";
import { getHeaderNavLinksForCanvas } from "@/lib/headerNavLinks";
import { AddPageListIcon, PagesPanelContent } from "./PagesPopover";

interface PageStructurePopoverProps {
  theme: EditorThemeMode;
  sections: PageSectionInstance[];
  pages?: SitePage[];
  activePageId?: string;
  onSwitchPage?: (pageId: string) => void;
  onAddPage?: (filename?: string) => void;
  onDuplicatePage?: (pageId: string) => void;
  onRenamePage?: (pageId: string, filename: string) => void;
  onDeletePage?: (pageId: string) => void;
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

/** Exact shuffle.svg paths with currentColor fill so hover turns #3758F9 cleanly */
function ShuffleGlyph({ className }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.40615 3.406C4.14362 3.04975 3.72177 2.84357 3.28118 2.84357H0.468749C0.206218 2.84357 0 3.04979 0 3.31232V5.18725C0 5.44972 0.206218 5.656 0.468749 5.656H2.57806L4.03115 7.59656L5.63424 5.04662L4.40615 3.406Z"
        fill="currentColor"
      />
      <path
        d="M15.8308 3.88417C15.8214 3.88417 15.8214 3.8748 15.812 3.8748L12.0621 1.06239C11.7405 0.826552 11.3121 1.06705 11.3121 1.43743V2.84364H8.90595C8.05402 2.84364 7.71852 3.51548 7.68724 3.54673C5.43215 7.1257 3.8134 9.68453 3.41237 10.3434H0.468749C0.206218 10.3434 0 10.5496 0 10.8121V12.6871C0 12.9495 0.206218 13.1558 0.468749 13.1558H4.21862C4.6648 13.1558 5.14433 12.9377 5.41861 12.4808C5.42793 12.4714 5.42793 12.4621 5.43733 12.4527C5.45705 12.4214 9.52523 5.96307 9.7122 5.65604H11.3121V7.06226C11.3121 7.43229 11.7404 7.67326 12.0621 7.43723L15.812 4.62483C15.8213 4.62483 15.8213 4.61551 15.8308 4.61551C16.0561 4.42758 16.0567 4.07245 15.8308 3.88417Z"
        fill="currentColor"
      />
      <path
        d="M15.812 11.3745L12.0903 8.59025L12.0621 8.56209C11.7405 8.32625 11.3122 8.56675 11.3122 8.93712V10.3433H9.60907L8.66223 9.08709L7.0592 11.637L7.78102 12.5932C8.04355 12.9495 8.46539 13.1557 8.90598 13.1557H11.3122V14.5619C11.3122 14.9498 11.7657 15.1675 12.0621 14.9369L15.812 12.1245C16.062 11.9515 16.0626 11.548 15.812 11.3745Z"
        fill="currentColor"
      />
    </svg>
  );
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
            className={`flex h-6 w-6 items-center justify-center transition-colors focus:outline-none disabled:pointer-events-none disabled:opacity-30 ${
              isDark
                ? "text-[#9CA3AF] hover:text-[#3758F9]"
                : "text-[#64748B] hover:text-[#3758F9]"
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
            className={`flex h-6 w-6 items-center justify-center transition-colors focus:outline-none disabled:pointer-events-none disabled:opacity-30 ${
              isDark
                ? "text-[#9CA3AF] hover:text-[#3758F9]"
                : "text-[#64748B] hover:text-[#3758F9]"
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
            className={`flex h-6 w-6 items-center justify-center transition-colors focus:outline-none ${
              isDark
                ? "text-[#9CA3AF] hover:text-[#3758F9]"
                : "text-[#64748B] hover:text-[#3758F9]"
            }`}
          >
            <ShuffleGlyph />
          </button>

          <button
            type="button"
            onClick={onDuplicate}
            aria-label="Duplicate section"
            title="Duplicate section"
            className={`flex h-6 w-6 items-center justify-center transition-colors focus:outline-none ${
              isDark
                ? "text-[#9CA3AF] hover:text-[#3758F9]"
                : "text-[#64748B] hover:text-[#3758F9]"
            }`}
          >
            <GridDuplicateIcon width={12} height={12} />
          </button>

          <button
            type="button"
            onClick={onRemove}
            aria-label="Delete section"
            title="Delete section"
            className={`flex h-6 w-6 items-center justify-center transition-colors focus:outline-none ${
              isDark
                ? "text-[#9CA3AF] hover:text-[#3758F9]"
                : "text-[#64748B] hover:text-[#3758F9]"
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
  pages,
  activePageId,
  onSwitchPage,
  onAddPage,
  onDuplicatePage,
  onRenamePage,
  onDeletePage,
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
  const hasPagesSupport = Boolean(
    pages &&
      activePageId &&
      onSwitchPage &&
      onAddPage &&
      onDuplicatePage &&
      onRenamePage &&
      onDeletePage
  );
  const [activeView, setActiveView] = useState<"menu" | "pages" | "sections">("menu");

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setActiveView("menu");
    }
    onOpenChange(next);
  };

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <Popover.Trigger asChild>
        {trigger ?? (
          <button
            type="button"
            data-testid="page-layout-popover-trigger"
            data-keep-selection="true"
            title="Open Page & Sections"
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
          {hasPagesSupport && activeView === "menu" ? (
            <div>
              <button
                type="button"
                data-testid="menu-add-pages-btn"
                onClick={() => setActiveView("pages")}
                className={`group flex h-[48px] w-full items-center justify-between px-3.5 text-[13.5px] font-medium transition-colors ${
                  isDark
                    ? "text-[#E5E5E5] hover:bg-[#262626]"
                    : "text-[#161E2E] hover:bg-[#F8FAFC]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <AddPageListIcon
                    className={
                      isDark
                        ? "text-[#9CA3AF] group-hover:text-[#3758F9]"
                        : "text-[#64748B] group-hover:text-[#3758F9]"
                    }
                  />
                  <span>Add pages</span>
                </span>
                <span className="flex items-center gap-2">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      isDark
                        ? "bg-[#2C2C2C] text-[#A3A3A3]"
                        : "bg-[#EEF1F4] text-[#475569]"
                    }`}
                  >
                    {pages?.length ?? 1}
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className={isDark ? "text-[#6E6E6E]" : "text-[#94A3B8]"}
                  >
                    <path
                      d="M6 4L10 8L6 12"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              <div className={`h-px ${isDark ? "bg-[#2E2E2E]" : "bg-[#EEF1F4]"}`} />

              <button
                type="button"
                data-testid="menu-sections-btn"
                onClick={() => setActiveView("sections")}
                className={`group flex h-[48px] w-full items-center justify-between px-3.5 text-[13.5px] font-medium transition-colors ${
                  isDark
                    ? "text-[#E5E5E5] hover:bg-[#262626]"
                    : "text-[#161E2E] hover:bg-[#F8FAFC]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <AddSectionListIcon
                    className={
                      isDark
                        ? "text-[#9CA3AF] group-hover:text-[#3758F9]"
                        : "text-[#64748B] group-hover:text-[#3758F9]"
                    }
                  />
                  <span>Sections</span>
                </span>
                <span className="flex items-center gap-2">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      isDark
                        ? "bg-[#2C2C2C] text-[#A3A3A3]"
                        : "bg-[#EEF1F4] text-[#475569]"
                    }`}
                  >
                    {sections.length}
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className={isDark ? "text-[#6E6E6E]" : "text-[#94A3B8]"}
                  >
                    <path
                      d="M6 4L10 8L6 12"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>
          ) : hasPagesSupport && activeView === "pages" ? (
            <>
              <div
                className={`grid h-[38px] grid-cols-[1fr_auto_1fr] items-center border-b px-2.5 ${
                  isDark ? "border-[#2E2E2E]" : "border-[#EEF1F4]"
                }`}
              >
                <button
                  type="button"
                  data-testid="popover-back-to-menu-btn"
                  onClick={() => setActiveView("menu")}
                  className={`inline-flex items-center gap-1 justify-self-start rounded-md px-1.5 py-1 text-[11.5px] font-medium transition-colors ${
                    isDark
                      ? "text-[#A3A3A3] hover:bg-[#2A2A2A] hover:text-white"
                      : "text-[#536387] hover:bg-[#F4F6FA] hover:text-[#161E2E]"
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M10 4L6 8L10 12"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Back</span>
                </button>
                <span className="justify-self-center text-[12px] font-semibold">
                  Pages
                </span>
                <span
                  className={`justify-self-end rounded px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                    isDark
                      ? "bg-[#2C2C2C] text-[#A3A3A3]"
                      : "bg-[#EEF1F4] text-[#475569]"
                  }`}
                >
                  {pages?.length ?? 1}
                </span>
              </div>
              <PagesPanelContent
                theme={theme}
                pages={pages!}
                activePageId={activePageId!}
                headerLinks={getHeaderNavLinksForCanvas(sections, pages)}
                onSwitchPage={onSwitchPage!}
                onAddPage={onAddPage!}
                onDuplicatePage={onDuplicatePage!}
                onRenamePage={onRenamePage!}
                onDeletePage={onDeletePage!}
                onClose={() => handleOpenChange(false)}
              />
            </>
          ) : (
            <>
              {hasPagesSupport && (
                <div
                  className={`grid h-[38px] grid-cols-[1fr_auto_1fr] items-center border-b px-2.5 ${
                    isDark ? "border-[#2E2E2E]" : "border-[#EEF1F4]"
                  }`}
                >
                  <button
                    type="button"
                    data-testid="popover-back-to-menu-btn"
                    onClick={() => setActiveView("menu")}
                    className={`inline-flex items-center gap-1 justify-self-start rounded-md px-1.5 py-1 text-[11.5px] font-medium transition-colors ${
                      isDark
                        ? "text-[#A3A3A3] hover:bg-[#2A2A2A] hover:text-white"
                        : "text-[#536387] hover:bg-[#F4F6FA] hover:text-[#161E2E]"
                    }`}
                  >
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M10 4L6 8L10 12"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Back</span>
                  </button>
                  <span className="justify-self-center text-[12px] font-semibold">
                    Sections
                  </span>
                  <span
                    className={`justify-self-end rounded px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      isDark
                        ? "bg-[#2C2C2C] text-[#A3A3A3]"
                        : "bg-[#EEF1F4] text-[#475569]"
                    }`}
                  >
                    {sections.length}
                  </span>
                </div>
              )}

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
                          handleOpenChange(false);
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
                  handleOpenChange(false);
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
            </>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
