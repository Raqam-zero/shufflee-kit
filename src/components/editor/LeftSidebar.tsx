"use client";

import React from "react";
import {
  CATEGORY_LABELS,
  getAvailableCategories,
  getSectionsByCategory,
} from "@/registry/sectionRegistry";
import { EditorThemeMode, SectionCategory } from "@/types/shufflekit";

interface LeftSidebarProps {
  theme: EditorThemeMode;
  activeCategory: SectionCategory | null;
  onHoverCategory: (category: SectionCategory) => void;
  onSelectCategory: (category: SectionCategory) => void;
  onLeaveSidebar: () => void;
}

export function LeftSidebar({
  theme,
  activeCategory,
  onHoverCategory,
  onSelectCategory,
  onLeaveSidebar,
}: LeftSidebarProps) {
  const isDark = theme === "dark";
  const categories = getAvailableCategories("all");

  return (
    <aside
      onMouseLeave={onLeaveSidebar}
      className={`components-menu relative z-[205] flex h-full w-[196px] lg:w-[224px] xl:w-[244px] shrink-0 flex-col select-none ${
        isDark
          ? "bg-[#1D1D1D] text-[#DFDFDF] border-r border-[#262626]"
          : "bg-[#FBFBFB] text-[#212529] shadow-[0_1px_2px_rgba(166,175,195,0.2)] border-r border-[#EEF1F4]"
      }`}
    >
      {/* Top Header */}
      <div
        className={`flex h-[64px] shrink-0 items-center justify-between border-b px-4 ${
          isDark ? "border-[#262626]" : "border-[#EEF1F4]"
        }`}
      >
        <h2
          className={`text-[13px] font-bold uppercase tracking-[0.06em] ${
            isDark ? "text-[#E5E5E5]" : "text-[#334155]"
          }`}
        >
          Sections
        </h2>
        <span
          className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums ${
            isDark ? "bg-[#2A2A2A] text-[#A3A3A3]" : "bg-[#EEF2F6] text-[#64748B]"
          }`}
        >
          {categories.length}
        </span>
      </div>

      {/* Category List */}
      <div className="shuffle-scroll flex-1 overflow-y-auto px-3 py-3">
        <ul className="space-y-1">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const variantCount = getSectionsByCategory(cat, "all").length;
            return (
              <li key={cat}>
                <button
                  type="button"
                  onMouseEnter={() => onHoverCategory(cat)}
                  onClick={() => onSelectCategory(cat)}
                  className={`group flex w-full items-center justify-between rounded-lg px-2.5 py-[8px] text-left text-[13px] transition-colors duration-150 ${
                    isActive
                      ? isDark
                        ? "bg-[#3758F9]/18 text-white font-semibold"
                        : "bg-[#EEF2FF] text-[#3758F9] font-semibold"
                      : isDark
                        ? "text-[#D4D4D4] hover:bg-[#262626] hover:text-white"
                        : "text-[#1E293B] hover:bg-[#F1F5F9]"
                  }`}
                >
                  <span className="truncate">{CATEGORY_LABELS[cat]}</span>
                  <span
                    className={`ml-2 shrink-0 text-[10.5px] font-medium tabular-nums transition-opacity ${
                      isActive
                        ? "opacity-90"
                        : isDark
                          ? "text-[#737373] group-hover:text-[#A3A3A3]"
                          : "text-[#94A3B8] group-hover:text-[#64748B]"
                    }`}
                  >
                    {variantCount}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
