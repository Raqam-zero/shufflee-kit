"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import * as Select from "@radix-ui/react-select";
import * as Tabs from "@radix-ui/react-tabs";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  CATEGORY_LABELS,
  NICHE_LABELS,
  getAvailableCategories,
  getAvailableNiches,
  getSectionById,
  getSectionsByCategory,
} from "@/registry/sectionRegistry";
import {
  EditorThemeMode,
  NichePack,
  PageSectionInstance,
  SavedTemplate,
  SectionCategory,
} from "@/types/shufflekit";
import { GridDeleteIcon, GridDuplicateIcon } from "@/components/icons/ShuffleIcons";

interface StructureRowProps {
  instance: PageSectionInstance;
  isSelected: boolean;
  isDark: boolean;
  onSelect: () => void;
  onToggleLock: () => void;
  onToggleHide: () => void;
}

function SortableStructureRow({
  instance,
  isSelected,
  isDark,
  onSelect,
  onToggleLock,
  onToggleHide,
}: StructureRowProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: `struct::${instance.uid}`,
  });

  const entry = getSectionById(instance.sectionId);
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : instance.hidden ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onSelect}
      className={`flex items-center gap-1.5 rounded-lg border px-2 py-2 text-[12.5px] transition-colors cursor-pointer ${
        isSelected
          ? "border-[#3758F9] bg-[#3758F9]/10 text-[#3758F9]"
          : isDark
            ? "border-[#2A2A2A] bg-[#242424] text-[#DFDFDF] hover:border-[#3A3A3A]"
            : "border-[#E4EAEE] bg-white text-[#161E2E] hover:border-[#CBD5E1]"
      }`}
    >
      <button
        type="button"
        aria-label="Drag to reorder section"
        {...attributes}
        {...listeners}
        onClick={(e) => e.stopPropagation()}
        className="cursor-grab active:cursor-grabbing px-0.5 text-[#94A3B8] hover:text-[#3758F9]"
      >
        <i className="icon-sidebar-drag-handler text-[11px]" />
      </button>

      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold leading-tight">
          {entry?.name ?? instance.sectionId}
        </p>
        <p className="truncate text-[10.5px] opacity-65 uppercase tracking-wider">
          {entry ? CATEGORY_LABELS[entry.category] : "Section"}
        </p>
      </div>

      <button
        type="button"
        aria-label={instance.locked ? "Unlock section" : "Lock section"}
        title={instance.locked ? "Unlock section" : "Lock section"}
        onClick={(e) => {
          e.stopPropagation();
          onToggleLock();
        }}
        className={`flex h-6 w-6 items-center justify-center rounded transition-colors ${
          instance.locked
            ? "bg-[#F59E0B]/15 text-[#F59E0B]"
            : "text-[#94A3B8] hover:bg-black/5 hover:text-[#161E2E]"
        }`}
      >
        <i className="icon-sidebar-ico-lock text-[11px]" />
      </button>

      <button
        type="button"
        aria-label={instance.hidden ? "Show section" : "Hide section"}
        title={instance.hidden ? "Show section" : "Hide section"}
        onClick={(e) => {
          e.stopPropagation();
          onToggleHide();
        }}
        className={`flex h-6 w-6 items-center justify-center rounded text-[11px] font-bold transition-colors ${
          instance.hidden
            ? "bg-[#DF3C4B]/15 text-[#DF3C4B]"
            : "text-[#94A3B8] hover:bg-black/5 hover:text-[#161E2E]"
        }`}
      >
        {instance.hidden ? "OFF" : "ON"}
      </button>
    </div>
  );
}

interface LeftSidebarProps {
  theme: EditorThemeMode;
  activeCategory: SectionCategory | null;
  nicheFilter: NichePack | "all";
  onChangeNicheFilter: (niche: NichePack | "all") => void;
  onHoverCategory: (category: SectionCategory) => void;
  onSelectCategory: (category: SectionCategory) => void;
  onLeaveSidebar: () => void;
  sections: PageSectionInstance[];
  selectedSectionUid: string | null;
  onSelectSection: (uid: string) => void;
  onToggleLockSection: (uid: string) => void;
  onToggleHideSection: (uid: string) => void;
  templates: SavedTemplate[];
  onSaveTemplate: (name: string) => void;
  onLoadTemplate: (id: string) => void;
  onDuplicateTemplate: (id: string) => void;
  onDeleteTemplate: (id: string) => void;
}

export function LeftSidebar({
  theme,
  activeCategory,
  nicheFilter,
  onChangeNicheFilter,
  onHoverCategory,
  onSelectCategory,
  onLeaveSidebar,
  sections,
  selectedSectionUid,
  onSelectSection,
  onToggleLockSection,
  onToggleHideSection,
  templates,
  onSaveTemplate,
  onLoadTemplate,
  onDuplicateTemplate,
  onDeleteTemplate,
}: LeftSidebarProps) {
  const isDark = theme === "dark";
  const [templateName, setTemplateName] = useState("");
  const categories = getAvailableCategories(nicheFilter);
  const niches = getAvailableNiches();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = templateName.trim();
    if (!cleaned) return;
    onSaveTemplate(cleaned);
    setTemplateName("");
  };

  return (
    <aside
      onMouseLeave={onLeaveSidebar}
      className={`components-menu relative flex h-full w-[260px] shrink-0 flex-col select-none transition-colors duration-150 ${
        isDark
          ? "bg-[#1D1D1D] text-[#DFDFDF] border-r border-[#262626]"
          : "bg-[#FBFBFB] text-[#212529] shadow-[0_1px_2px_rgba(166,175,195,0.25)] border-r border-[#EEF1F4]"
      }`}
    >
      {/* Brand Logo Header (260x83) */}
      <div
        className={`flex h-[83px] shrink-0 items-center justify-between pl-6 pr-4 border-b ${
          isDark ? "border-[#262626]" : "border-[#F4F5F7]"
        }`}
      >
        <Link href="/" className="inline-flex items-center gap-2 focus:outline-none">
          <Image
            src={
              isDark
                ? "/assets/brand/shuffle-logo-bg-and-white.svg"
                : "/assets/brand/shuffle-logo-bg.svg"
            }
            alt="ShuffleKit"
            width={110}
            height={36}
            unoptimized
            priority
            className="h-[34px] w-auto"
          />
          <span className="rounded bg-[#3758F9]/12 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#3758F9]">
            Kit
          </span>
        </Link>
      </div>

      {/* Left Panel Radix Tabs: Library | Structure | Templates */}
      <Tabs.Root defaultValue="library" className="flex min-h-0 flex-1 flex-col">
        <Tabs.List
          className={`grid shrink-0 grid-cols-3 border-b px-2 pt-2 ${
            isDark ? "border-[#262626]" : "border-[#EEF1F4]"
          }`}
        >
          {(
            [
              ["library", "Library"],
              ["structure", "Structure"],
              ["templates", "Templates"],
            ] as const
          ).map(([val, label]) => (
            <Tabs.Trigger
              key={val}
              value={val}
              className={`border-b-2 border-transparent pb-2 text-[12px] font-semibold transition-colors data-[state=active]:border-[#3758F9] data-[state=active]:text-[#3758F9] ${
                isDark ? "text-[#8C8C8C] hover:text-white" : "text-[#64748B] hover:text-[#161E2E]"
              }`}
            >
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {/* TAB 1: SECTION LIBRARY (Reads ONLY from SECTION_REGISTRY) */}
        <Tabs.Content value="library" className="shuffle-scroll flex-1 overflow-y-auto px-4 py-4">
          <div className="mb-4">
            <label
              className={`mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.05em] ${
                isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
              }`}
            >
              Niche Pack
            </label>
            <Select.Root
              value={nicheFilter}
              onValueChange={(v) => onChangeNicheFilter(v as NichePack | "all")}
            >
              <Select.Trigger
                aria-label="Filter by niche pack"
                className={`flex h-[34px] w-full items-center justify-between rounded-lg border px-3 text-[12.5px] font-medium focus:border-[#3758F9] focus:outline-none ${
                  isDark
                    ? "border-[#333333] bg-[#262626] text-white"
                    : "border-[#E4EAEE] bg-white text-[#161E2E]"
                }`}
              >
                <Select.Value />
                <Select.Icon>
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B]" />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content
                  position="popper"
                  sideOffset={4}
                  className={`z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border p-1 shadow-lg ${
                    isDark
                      ? "border-[#333333] bg-[#262626] text-white"
                      : "border-[#E4EAEE] bg-white text-[#161E2E]"
                  }`}
                >
                  <Select.Viewport>
                    <Select.Item
                      value="all"
                      className="flex cursor-pointer items-center rounded px-2.5 py-1.5 text-[12.5px] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                    >
                      <Select.ItemText>All Niche Packs</Select.ItemText>
                    </Select.Item>
                    {niches.map((niche) => (
                      <Select.Item
                        key={niche}
                        value={niche}
                        className="flex cursor-pointer items-center rounded px-2.5 py-1.5 text-[12.5px] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                      >
                        <Select.ItemText>{NICHE_LABELS[niche]}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>

          <Accordion.Root type="multiple" defaultValue={["registry-sections"]} className="space-y-2">
            <Accordion.Item value="registry-sections">
              <Accordion.Header>
                <Accordion.Trigger
                  className={`group flex w-full items-center justify-between py-2 text-left text-[12px] font-bold uppercase tracking-[0.04em] transition-colors ${
                    isDark ? "text-[#DFDFDF] hover:text-white" : "text-[#161E2E] hover:text-[#3758F9]"
                  }`}
                >
                  <span>Sections</span>
                  <i className="icon-sidebar-arrow-expand text-[9px] text-[#64748B] transition-transform duration-200 group-data-[state=closed]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden pb-2">
                <ul className="space-y-1">
                  {categories.map((cat) => {
                    const count = getSectionsByCategory(cat, nicheFilter).length;
                    const isActive = activeCategory === cat;
                    return (
                      <li key={cat}>
                        <button
                          type="button"
                          onMouseEnter={() => onHoverCategory(cat)}
                          onClick={() => onSelectCategory(cat)}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-[8px] text-left text-[13.5px] transition-colors duration-150 ${
                            isActive
                              ? isDark
                                ? "bg-[#303030] text-white font-semibold"
                                : "bg-[#EEF2FF] text-[#3758F9] font-semibold"
                              : isDark
                                ? "text-[#D4D4D4] hover:bg-[#262626] hover:text-white"
                                : "text-[#1E293B] hover:bg-[#F1F5F9]"
                          }`}
                        >
                          <span>{CATEGORY_LABELS[cat]}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                              isActive
                                ? "bg-[#3758F9] text-white"
                                : isDark
                                  ? "bg-[#2C2C2C] text-[#A3A3A3]"
                                  : "bg-[#EEF1F4] text-[#64748B]"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>

          <p
            className={`mt-4 rounded-lg border p-3 text-[11.5px] leading-relaxed ${
              isDark
                ? "border-[#2A2A2A] bg-[#222222] text-[#8C8C8C]"
                : "border-[#EEF1F4] bg-white text-[#64748B]"
            }`}
          >
            Hover any category to browse variants. Drag a variant onto the canvas or click to insert.
          </p>
        </Tabs.Content>

        {/* TAB 2: PAGE STRUCTURE (Mirrors canvas with drag, lock, hide) */}
        <Tabs.Content value="structure" className="shuffle-scroll flex-1 overflow-y-auto px-3 py-3">
          <p
            className={`mb-2.5 px-1 text-[10.5px] font-semibold uppercase tracking-[0.05em] ${
              isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
            }`}
          >
            Page Sections ({sections.length})
          </p>

          {sections.length === 0 ? (
            <p className="px-1 text-[12px] opacity-60">No sections on the page yet.</p>
          ) : (
            <SortableContext
              items={sections.map((s) => `struct::${s.uid}`)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {sections.map((sec) => (
                  <SortableStructureRow
                    key={sec.uid}
                    instance={sec}
                    isSelected={selectedSectionUid === sec.uid}
                    isDark={isDark}
                    onSelect={() => onSelectSection(sec.uid)}
                    onToggleLock={() => onToggleLockSection(sec.uid)}
                    onToggleHide={() => onToggleHideSection(sec.uid)}
                  />
                ))}
              </div>
            </SortableContext>
          )}
        </Tabs.Content>

        {/* TAB 3: SAVED TEMPLATES (localStorage) */}
        <Tabs.Content value="templates" className="shuffle-scroll flex-1 overflow-y-auto px-3 py-3">
          <form onSubmit={handleSave} className="mb-4 space-y-2">
            <label
              className={`block text-[10.5px] font-semibold uppercase tracking-[0.05em] ${
                isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
              }`}
            >
              Save Current Site
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g. Gym Dark Bold"
                className={`min-w-0 flex-1 rounded-lg border px-2.5 py-1.5 text-[12px] focus:border-[#3758F9] focus:outline-none ${
                  isDark
                    ? "border-[#333333] bg-[#262626] text-white"
                    : "border-[#E4EAEE] bg-white text-[#161E2E]"
                }`}
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-[#3758F9] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#2847E0]"
              >
                Save
              </button>
            </div>
          </form>

          <p
            className={`mb-2 text-[10.5px] font-semibold uppercase tracking-[0.05em] ${
              isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
            }`}
          >
            Saved Templates ({templates.length})
          </p>

          {templates.length === 0 ? (
            <p className="text-[12px] opacity-60">
              No saved templates yet. Save a combo above to reload it anytime.
            </p>
          ) : (
            <div className="space-y-2">
              {templates.map((tpl) => (
                <div
                  key={tpl.id}
                  className={`rounded-lg border p-2.5 ${
                    isDark
                      ? "border-[#2A2A2A] bg-[#242424]"
                      : "border-[#E4EAEE] bg-white"
                  }`}
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-semibold">{tpl.name}</p>
                      <p className="text-[10.5px] opacity-60">
                        {tpl.config.sections.length} sections &middot; {tpl.config.settings.themeId}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onLoadTemplate(tpl.id)}
                      className="flex-1 rounded-md bg-[#3758F9] py-1 text-[11.5px] font-semibold text-white hover:bg-[#2847E0]"
                    >
                      Load
                    </button>
                    <button
                      type="button"
                      aria-label={`Duplicate ${tpl.name}`}
                      onClick={() => onDuplicateTemplate(tpl.id)}
                      className={`flex h-7 w-7 items-center justify-center rounded-md border transition-colors ${
                        isDark
                          ? "border-[#333333] hover:bg-[#303030]"
                          : "border-[#E4EAEE] hover:bg-[#F4F5F7]"
                      }`}
                    >
                      <GridDuplicateIcon width={12} height={12} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${tpl.name}`}
                      onClick={() => onDeleteTemplate(tpl.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-md text-[#DF3C4B] hover:bg-[#DF3C4B]/10"
                    >
                      <GridDeleteIcon width={12} height={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Tabs.Content>
      </Tabs.Root>
    </aside>
  );
}
