"use client";

import React, { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import * as Select from "@radix-ui/react-select";
import { EditorThemeMode, SitePage } from "@/types/shufflekit";
import { HeaderNavLinkOption, normalizePageSlug } from "@/lib/headerNavLinks";
import {
  GridDuplicateIcon,
  PageSettingsGearIcon,
} from "@/components/icons/ShuffleIcons";

export interface PagesPanelContentProps {
  theme: EditorThemeMode;
  pages: SitePage[];
  activePageId: string;
  headerLinks?: HeaderNavLinkOption[];
  onSwitchPage: (pageId: string) => void;
  onAddPage: (filename?: string) => void;
  onDuplicatePage: (pageId: string) => void;
  onRenamePage: (pageId: string, filename: string) => void;
  onDeletePage: (pageId: string) => void;
  onClose: () => void;
}

interface PagesPopoverProps extends Omit<PagesPanelContentProps, "onClose"> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: React.ReactNode;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  alignOffset?: number;
}

function formatPageLabel(filename: string): string {
  return filename.trim().replace(/\.html?$/i, "") || "index";
}

/** List-plus glyph matching PageStructurePopover's footer row icon */
export function AddPageListIcon({ className }: { className?: string }) {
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

export function PagesPanelContent({
  theme,
  pages,
  activePageId,
  headerLinks = [],
  onSwitchPage,
  onAddPage,
  onDuplicatePage,
  onRenamePage,
  onDeletePage,
  onClose,
}: PagesPanelContentProps) {
  const isDark = theme === "dark";
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState("");
  const [addingNew, setAddingNew] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<string>("__custom__");
  const [newPageName, setNewPageName] = useState("");

  const existingSlugs = new Set(
    pages.map((p) => normalizePageSlug(p.filename))
  );

  const getSuggestedPageName = () => {
    const existing = new Set(
      pages.map((p) => formatPageLabel(p.filename).toLowerCase())
    );
    let num = pages.length + 1;
    while (existing.has(`page-${num}`)) num++;
    return `page-${num}`;
  };

  const openAddMode = () => {
    setEditingPageId(null);
    setNewPageName("");
    const firstUnused = headerLinks.find((h) => !existingSlugs.has(h.slug));
    setSelectedChoice(firstUnused ? firstUnused.slug : "__custom__");
    setAddingNew(true);
  };

  const handleOpenSettings = (e: React.MouseEvent, page: SitePage) => {
    e.stopPropagation();
    setAddingNew(false);
    setEditingPageId(page.id);
    setDraftName(formatPageLabel(page.filename));
  };

  const commitRename = (pageId: string) => {
    const clean = formatPageLabel(draftName);
    if (draftName.trim() && clean) {
      onRenamePage(pageId, clean);
    }
    setEditingPageId(null);
  };

  const commitAddPage = () => {
    const chosen =
      headerLinks.length > 0 && selectedChoice !== "__custom__"
        ? selectedChoice
        : newPageName.trim().replace(/\.html?$/i, "");
    onAddPage(chosen || undefined);
    setNewPageName("");
    setAddingNew(false);
    onClose();
  };

  return (
    <>
      {/* Pages List (matching PageStructurePopover row layout) */}
      <div className="shuffle-scroll max-h-[300px] space-y-0.5 overflow-y-auto p-1.5">
            {pages.map((page, index) => {
              const isEditing = editingPageId === page.id;
              const isActive = page.id === activePageId;
              const label = formatPageLabel(page.filename);
              const secCount = page.sections.length;

              if (isEditing) {
                return (
                  <div
                    key={page.id}
                    className={`flex min-h-[42px] items-center gap-1.5 rounded-[7px] px-2.5 py-1.5 ${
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
                    <button
                      type="button"
                      onClick={() => setEditingPageId(null)}
                      className={`rounded-md px-2 py-1 text-[11.5px] font-medium ${
                        isDark
                          ? "text-[#A3A3A3] hover:bg-white/10"
                          : "text-[#64748B] hover:bg-black/5"
                      }`}
                    >
                      Cancel
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={page.id}
                  data-testid={`page-row-${page.id}`}
                  onClick={() => {
                    onSwitchPage(page.id);
                    onClose();
                  }}
                  className={`group/page-row flex min-h-[42px] cursor-pointer items-center justify-between gap-2 rounded-[7px] px-2.5 py-1.5 transition-colors ${
                    isActive
                      ? isDark
                        ? "bg-[#2A2A2A]"
                        : "bg-[#F4F6FA]"
                      : isDark
                        ? "hover:bg-[#2A2A2A]"
                        : "hover:bg-[#F4F6FA]"
                  }`}
                >
                  {/* Left: Index Badge + Page Name & Section Count */}
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold tabular-nums ${
                        isActive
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
                            isActive ? "font-semibold" : "font-medium"
                          } ${isDark ? "text-[#F3F4F6]" : "text-[#161E2E]"}`}
                        >
                          {label}
                        </span>
                        {isActive && (
                          <span className="shrink-0 rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[9.5px] font-bold text-[#3758F9]">
                            Active
                          </span>
                        )}
                      </div>
                      <p
                        className={`truncate text-[10.5px] leading-tight ${
                          isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                        }`}
                      >
                        {secCount === 0
                          ? "Empty page"
                          : `${secCount} section${secCount === 1 ? "" : "s"}`}
                      </p>
                    </div>
                  </div>

                  {/* Right Hover Action Icons: Rename, Duplicate, Delete (matching PageStructurePopover) */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity duration-150 group-hover/page-row:opacity-100 focus-within:opacity-100"
                  >
                    <button
                      type="button"
                      data-testid={`page-settings-${page.id}`}
                      onClick={(e) => handleOpenSettings(e, page)}
                      title="Rename page"
                      aria-label={`Rename ${label}`}
                      className={`flex h-6 w-6 items-center justify-center transition-colors focus:outline-none ${
                        isDark
                          ? "text-[#9CA3AF] hover:text-[#3758F9]"
                          : "text-[#64748B] hover:text-[#3758F9]"
                      }`}
                    >
                      <PageSettingsGearIcon width={13} height={13} />
                    </button>

                    <button
                      type="button"
                      data-testid={`page-duplicate-${page.id}`}
                      onClick={() => onDuplicatePage(page.id)}
                      title="Duplicate page"
                      aria-label={`Duplicate ${label}`}
                      className={`flex h-6 w-6 items-center justify-center transition-colors focus:outline-none ${
                        isDark
                          ? "text-[#9CA3AF] hover:text-[#3758F9]"
                          : "text-[#64748B] hover:text-[#3758F9]"
                      }`}
                    >
                      <GridDuplicateIcon width={12} height={12} />
                    </button>

                    {pages.length > 1 && (
                      <button
                        type="button"
                        data-testid={`page-delete-${page.id}`}
                        onClick={() => onDeletePage(page.id)}
                        title="Delete page"
                        aria-label={`Delete ${label}`}
                        className={`flex h-6 w-6 items-center justify-center transition-colors focus:outline-none ${
                          isDark
                            ? "text-[#9CA3AF] hover:text-[#EF4444]"
                            : "text-[#64748B] hover:text-[#EF4444]"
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
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hairline Divider */}
          <div className={`h-px ${isDark ? "bg-[#2E2E2E]" : "bg-[#EEF1F4]"}`} />

          {/* Bottom Add Page Action (Select from Header & Footer Links + Custom Page option) */}
          {addingNew ? (
            <div className="space-y-2 p-2.5">
              {headerLinks.length > 0 && (() => {
                const headerGroup = headerLinks.filter(
                  (item) => item.source !== "footer"
                );
                const footerGroup = headerLinks.filter(
                  (item) => item.source === "footer"
                );

                const renderOption = (item: HeaderNavLinkOption) => {
                  const alreadyAdded = existingSlugs.has(item.slug);
                  return (
                    <Select.Item
                      key={item.slug}
                      value={item.slug}
                      disabled={alreadyAdded}
                      className="flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1.5 text-[12px] outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-45 data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                    >
                      <span className="truncate font-medium">
                        <Select.ItemText>{item.label}</Select.ItemText>
                      </span>
                      <span className="shrink-0 text-[10px] opacity-70">
                        {alreadyAdded
                          ? "Added"
                          : item.slug === "index"
                            ? "/"
                            : `/${item.slug}`}
                      </span>
                    </Select.Item>
                  );
                };

                return (
                  <div>
                    <Select.Root
                      value={selectedChoice}
                      onValueChange={(val) => setSelectedChoice(val)}
                    >
                      <Select.Trigger
                        data-testid="add-page-select-trigger"
                        aria-label="Choose page from navigation links or custom"
                        className={`flex h-[32px] w-full items-center justify-between rounded-md border px-2.5 text-[12.5px] font-medium focus:border-[#3758F9] focus:outline-none ${
                          isDark
                            ? "border-[#3D3D3D] bg-[#141414] text-white"
                            : "border-[#CBD5E1] bg-[#F8FAFC] text-[#161E2E]"
                        }`}
                      >
                        <Select.Value placeholder="Choose page link or custom..." />
                        <Select.Icon>
                          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path
                              d="M4 6l4 4 4-4"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Select.Icon>
                      </Select.Trigger>
                      <Select.Portal>
                        <Select.Content
                          position="popper"
                          sideOffset={4}
                          className={`z-[140] max-h-[260px] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border p-1 shadow-xl ${
                            isDark
                              ? "border-[#333333] bg-[#242424] text-white"
                              : "border-[#E4EAEE] bg-white text-[#161E2E]"
                          }`}
                        >
                          <Select.Viewport className="shuffle-scroll max-h-[250px] overflow-y-auto">
                            {headerGroup.length > 0 && (
                              <Select.Group>
                                <Select.Label
                                  className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${
                                    isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                                  }`}
                                >
                                  Header Links
                                </Select.Label>
                                {headerGroup.map(renderOption)}
                              </Select.Group>
                            )}

                            {headerGroup.length > 0 && footerGroup.length > 0 && (
                              <Select.Separator
                                className={`my-1 h-px ${
                                  isDark ? "bg-[#333333]" : "bg-[#EEF1F4]"
                                }`}
                              />
                            )}

                            {footerGroup.length > 0 && (
                              <Select.Group>
                                <Select.Label
                                  className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${
                                    isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                                  }`}
                                >
                                  Footer Links
                                </Select.Label>
                                {footerGroup.map(renderOption)}
                              </Select.Group>
                            )}

                            <Select.Separator
                              className={`my-1 h-px ${
                                isDark ? "bg-[#333333]" : "bg-[#EEF1F4]"
                              }`}
                            />
                            <Select.Item
                              value="__custom__"
                              className="flex cursor-pointer items-center justify-between rounded px-2 py-1.5 text-[12px] font-semibold text-[#3758F9] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                            >
                              <Select.ItemText>+ Custom page...</Select.ItemText>
                            </Select.Item>
                          </Select.Viewport>
                        </Select.Content>
                      </Select.Portal>
                    </Select.Root>
                  </div>
                );
              })()}

              {(headerLinks.length === 0 || selectedChoice === "__custom__") && (
                <input
                  type="text"
                  data-testid="custom-page-name-input"
                  value={newPageName}
                  autoFocus
                  placeholder={getSuggestedPageName()}
                  onChange={(e) => setNewPageName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitAddPage();
                    if (e.key === "Escape") {
                      setAddingNew(false);
                      setNewPageName("");
                    }
                  }}
                  className={`h-[30px] w-full rounded-md border px-2.5 text-[12.5px] font-medium focus:border-[#3758F9] focus:outline-none ${
                    isDark
                      ? "border-[#3D3D3D] bg-[#141414] text-white placeholder:text-[#737373]"
                      : "border-[#CBD5E1] bg-[#F8FAFC] text-[#161E2E] placeholder:text-[#94A3B8]"
                  }`}
                />
              )}

              <div className="flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setAddingNew(false);
                    setNewPageName("");
                  }}
                  className={`h-[28px] rounded-md px-2.5 text-[11.5px] font-medium ${
                    isDark
                      ? "text-[#A3A3A3] hover:bg-white/10"
                      : "text-[#64748B] hover:bg-black/5"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  data-testid="confirm-add-page-btn"
                  onClick={commitAddPage}
                  className="h-[28px] rounded-md bg-[#3758F9] px-3 text-[12px] font-semibold text-white hover:bg-[#2847E0]"
                >
                  Add
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              data-testid="add-page-btn"
              onClick={openAddMode}
              className={`flex h-[46px] w-full items-center justify-center gap-2 text-[13.5px] font-medium transition-colors ${
                isDark
                  ? "text-[#E5E5E5] hover:bg-[#262626]"
                  : "text-[#161E2E] hover:bg-[#F8FAFC]"
              }`}
            >
              <AddPageListIcon />
              <span>Add page</span>
            </button>
          )}
    </>
  );
}

export function PagesPopover({
  theme,
  pages,
  activePageId,
  headerLinks,
  open,
  onOpenChange,
  onSwitchPage,
  onAddPage,
  onDuplicatePage,
  onRenamePage,
  onDeletePage,
  trigger,
  side = "bottom",
  align = "center",
  alignOffset = 0,
}: PagesPopoverProps) {
  const isDark = theme === "dark";
  const activePage = pages.find((p) => p.id === activePageId) ?? pages[0];
  const activeName = formatPageLabel(activePage?.filename ?? "index");

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>
        {trigger ?? (
          <button
            type="button"
            data-testid="add-pages-popover-trigger"
            title="Pages"
            className={`inline-flex h-[26px] w-[26px] items-center justify-center rounded-[6px] border transition-colors focus:outline-none ${
              isDark
                ? "border-[#363636] bg-[#262626] text-[#A3A3A3] hover:text-white"
                : "border-[#E2E8F0]/80 bg-[#F4F6FA] text-[#536387] hover:text-[#161E2E]"
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 3.25V12.75M3.25 8H12.75"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="sr-only">{activeName}</span>
          </button>
        )}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          side={side}
          align={align}
          alignOffset={alignOffset}
          sideOffset={6}
          onOpenAutoFocus={(e) => e.preventDefault()}
          data-keep-selection="true"
          data-testid="pages-dropdown-popover"
          className={`z-[110] w-[300px] sm:w-[340px] xl:w-[376px] max-w-[94vw] overflow-hidden rounded-[10px] border p-0 outline-none ${
            isDark
              ? "border-[#303030] bg-[#1F1F1F] text-[#E5E5E5] shadow-[0_14px_36px_rgba(0,0,0,0.45)]"
              : "border-[#EAEEF2] bg-white text-[#161E2E] shadow-[0_10px_30px_rgba(15,23,42,0.10)]"
          }`}
        >
          <PagesPanelContent
            theme={theme}
            pages={pages}
            activePageId={activePageId}
            headerLinks={headerLinks}
            onSwitchPage={onSwitchPage}
            onAddPage={onAddPage}
            onDuplicatePage={onDuplicatePage}
            onRenamePage={onRenamePage}
            onDeletePage={onDeletePage}
            onClose={() => onOpenChange(false)}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
