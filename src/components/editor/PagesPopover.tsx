"use client";

import React, { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { EditorThemeMode, SitePage } from "@/types/shufflekit";
import { DuplicatePageIcon, PageSettingsGearIcon } from "@/components/icons/ShuffleIcons";

interface PagesPopoverProps {
  theme: EditorThemeMode;
  pages: SitePage[];
  activePageId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSwitchPage: (pageId: string) => void;
  onAddPage: (filename?: string) => void;
  onDuplicatePage: (pageId: string) => void;
  onRenamePage: (pageId: string, filename: string) => void;
  onDeletePage: (pageId: string) => void;
}

/** List-plus glyph matching Shuffle's "Add a page" row icon */
function AddPageListIcon({ className }: { className?: string }) {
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

export function PagesPopover({
  theme,
  pages,
  activePageId,
  open,
  onOpenChange,
  onSwitchPage,
  onAddPage,
  onDuplicatePage,
  onRenamePage,
  onDeletePage,
}: PagesPopoverProps) {
  const isDark = theme === "dark";
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState("");

  const activePage = pages.find((p) => p.id === activePageId) ?? pages[0];
  const activeFilename = activePage?.filename ?? "index.html";

  const handleOpenSettings = (e: React.MouseEvent, page: SitePage) => {
    e.stopPropagation();
    setEditingPageId(page.id);
    setDraftName(page.filename);
  };

  const commitRename = (pageId: string) => {
    if (draftName.trim()) {
      onRenamePage(pageId, draftName);
    }
    setEditingPageId(null);
  };

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) setEditingPageId(null);
        onOpenChange(next);
      }}
    >
      <Popover.Trigger asChild>
        <button
          type="button"
          data-testid="page-layout-popover-trigger"
          title="Pages"
          className={`relative flex h-[36px] w-[220px] sm:w-[290px] lg:w-[340px] xl:w-[376px] items-center justify-center rounded-[8px] border px-3 text-[13px] font-medium focus:outline-none ${
            isDark
              ? "border-[#303030] bg-[#1B1B1B] text-[#E5E5E5] shadow-[0_1px_6px_rgba(0,0,0,0.4)]"
              : "border-[#ECEFF4] bg-white text-[#161E2E] shadow-[0_1px_5px_rgba(15,23,42,0.07)]"
          }`}
        >
          <span className="truncate px-14 font-medium tracking-[-0.005em]">
            {activeFilename}
          </span>
          <span className="absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center gap-0.5">
            {!open && (
              <span
                className={`inline-flex h-[26px] w-[26px] items-center justify-center rounded-[6px] ${
                  isDark
                    ? "bg-[#2A2A2A] text-[#A3A3A3]"
                    : "bg-[#EEF1F5] text-[#536387]"
                }`}
              >
                <PageSettingsGearIcon width={14} height={14} />
              </span>
            )}
            <span
              className={`inline-flex h-[26px] ${
                open ? "w-[26px] rounded-[6px]" : "w-[20px]"
              } items-center justify-center transition-transform duration-150 ${
                open
                  ? isDark
                    ? "bg-[#2A2A2A] text-[#E5E5E5]"
                    : "bg-[#EEF1F5] text-[#475569]"
                  : isDark
                    ? "text-[#A3A3A3]"
                    : "text-[#536387]"
              }`}
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
              >
                <path
                  d="M3 4.5L6 7.5L9 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="center"
          sideOffset={6}
          data-testid="pages-dropdown-popover"
          className={`z-[110] w-[220px] sm:w-[290px] lg:w-[340px] xl:w-[376px] overflow-hidden rounded-[10px] border outline-none ${
            isDark
              ? "border-[#303030] bg-[#1F1F1F] text-[#E5E5E5] shadow-[0_14px_36px_rgba(0,0,0,0.45)]"
              : "border-[#EAEEF2] bg-white text-[#161E2E] shadow-[0_10px_30px_rgba(15,23,42,0.10)]"
          }`}
        >
          {/* Pages List */}
          <div className="shuffle-scroll max-h-[260px] space-y-0.5 overflow-y-auto p-1.5">
            {pages.map((page) => {
              const isEditing = editingPageId === page.id;
              const isActive = page.id === activePageId;

              if (isEditing) {
                return (
                  <div
                    key={page.id}
                    className={`flex items-center gap-1.5 rounded-[7px] px-2.5 py-1.5 ${
                      isDark ? "bg-[#2A2A2A]" : "bg-[#F4F6FA]"
                    }`}
                  >
                    <input
                      type="text"
                      value={draftName}
                      autoFocus
                      onChange={(e) => setDraftName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") commitRename(page.id);
                        if (e.key === "Escape") setEditingPageId(null);
                      }}
                      className={`h-[28px] min-w-0 flex-1 rounded-md border px-2 text-[12.5px] font-medium focus:border-[#3758F9] focus:outline-none ${
                        isDark
                          ? "border-[#3D3D3D] bg-[#1A1A1A] text-white"
                          : "border-[#CBD5E1] bg-white text-[#161E2E]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => commitRename(page.id)}
                      className="rounded-md bg-[#3758F9] px-2.5 py-1 text-[11.5px] font-semibold text-white hover:bg-[#2847E0]"
                    >
                      Save
                    </button>
                    {pages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          onDeletePage(page.id);
                          setEditingPageId(null);
                        }}
                        title="Delete page"
                        className={`rounded-md px-2 py-1 text-[11.5px] font-semibold ${
                          isDark
                            ? "text-[#F87171] hover:bg-[#EF4444]/15"
                            : "text-[#DC2626] hover:bg-[#FEE2E2]"
                        }`}
                      >
                        Del
                      </button>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={page.id}
                  data-testid={`page-row-${page.id}`}
                  onClick={() => {
                    onSwitchPage(page.id);
                    onOpenChange(false);
                  }}
                  className={`group/page-row flex h-[40px] cursor-pointer items-center justify-between rounded-[7px] px-3 transition-colors ${
                    isDark
                      ? "hover:bg-[#2A2A2A]"
                      : "hover:bg-[#F4F6FA]"
                  }`}
                >
                  <span
                    className={`truncate text-[13.5px] ${
                      isActive ? "font-semibold" : "font-medium"
                    }`}
                  >
                    {page.filename}
                  </span>

                  {/* Hover Action Icons: Gear (settings) + Duplicate Page */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover/page-row:opacity-100"
                  >
                    <button
                      type="button"
                      data-testid={`page-settings-${page.id}`}
                      onClick={(e) => handleOpenSettings(e, page)}
                      title="Page settings"
                      aria-label={`Settings for ${page.filename}`}
                      className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                        isDark
                          ? "text-[#9CA3AF] hover:bg-white/10 hover:text-white"
                          : "text-[#64748B] hover:bg-white hover:text-[#161E2E]"
                      }`}
                    >
                      <PageSettingsGearIcon width={15} height={15} />
                    </button>
                    <button
                      type="button"
                      data-testid={`page-duplicate-${page.id}`}
                      onClick={() => onDuplicatePage(page.id)}
                      title="Duplicate page"
                      aria-label={`Duplicate ${page.filename}`}
                      className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                        isDark
                          ? "text-[#9CA3AF] hover:bg-white/10 hover:text-white"
                          : "text-[#64748B] hover:bg-white hover:text-[#161E2E]"
                      }`}
                    >
                      <DuplicatePageIcon width={13} height={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hairline Divider */}
          <div className={`h-px ${isDark ? "bg-[#2E2E2E]" : "bg-[#EEF1F4]"}`} />

          {/* Centered Add a page Button */}
          <button
            type="button"
            data-testid="add-page-btn"
            onClick={() => {
              onAddPage();
              onOpenChange(false);
            }}
            className={`flex h-[46px] w-full items-center justify-center gap-2 text-[13.5px] font-medium transition-colors ${
              isDark
                ? "text-[#E5E5E5] hover:bg-[#262626]"
                : "text-[#161E2E] hover:bg-[#F8FAFC]"
            }`}
          >
            <AddPageListIcon />
            <span>Add a page</span>
          </button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
