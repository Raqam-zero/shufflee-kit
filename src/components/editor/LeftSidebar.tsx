"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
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
      className={`components-menu relative flex h-full w-[260px] shrink-0 flex-col select-none transition-colors duration-150 ${
        isDark
          ? "bg-[#1D1D1D] text-[#DFDFDF] border-r border-[#262626]"
          : "bg-[#FBFBFB] text-[#212529] shadow-[0_1px_2px_rgba(166,175,195,0.25)] border-r border-[#EEF1F4]"
      }`}
    >
      {/* Brand Logo Header (260x83) */}
      <div
        className={`flex h-[83px] shrink-0 items-center pl-6 pr-4 border-b ${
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

      {/* Radix UI Accordion — SECTIONS Only */}
      <div className="shuffle-scroll flex-1 overflow-y-auto px-4 py-4">
        <Accordion.Root type="multiple" defaultValue={["registry-sections"]}>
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
                  const count = getSectionsByCategory(cat, "all").length;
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
      </div>
    </aside>
  );
}
