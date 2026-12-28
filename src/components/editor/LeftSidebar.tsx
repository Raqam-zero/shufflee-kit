"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import { SIDEBAR_GROUPS } from "@/data/catalog";
import { ThemeMode, ViewMode } from "@/types/editor";
import {
  AiStarsIcon,
  BrowserViewIcon,
  InfoCircleIcon,
  PaintBrushIcon,
} from "@/components/icons/ShuffleIcons";

interface LeftSidebarProps {
  theme: ThemeMode;
  viewMode: ViewMode;
  activeCategory: string | null;
  onHoverCategory: (categoryId: string) => void;
  onSelectCategory: (categoryId: string) => void;
  onLeaveSidebar: () => void;
  onBackToBrowser: () => void;
  onOpenGuide: () => void;
  onOpenAiAgent: () => void;
  onOpenChangeStyles: () => void;
  onOpenLibraryModal: () => void;
}

export function LeftSidebar({
  theme,
  viewMode,
  activeCategory,
  onHoverCategory,
  onSelectCategory,
  onLeaveSidebar,
  onBackToBrowser,
  onOpenGuide,
  onOpenAiAgent,
  onOpenChangeStyles,
  onOpenLibraryModal,
}: LeftSidebarProps) {
  const isDark = theme === "dark";
  const isGrid = viewMode === "grid";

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
        className={`flex h-[83px] shrink-0 items-center pl-8 pr-4 border-b ${
          isDark ? "border-[#262626]" : "border-[#F4F5F7]"
        }`}
      >
        <Link href="/" className="inline-flex items-center focus:outline-none">
          <Image
            src={
              isDark
                ? "/assets/brand/shuffle-logo-bg-and-white.svg"
                : "/assets/brand/shuffle-logo-bg.svg"
            }
            alt="Shuffle"
            width={118}
            height={40}
            unoptimized
            priority
            className="h-[40px] w-auto"
          />
        </Link>
      </div>

      {/* Scrollable Category List */}
      <div className="relative flex min-h-0 flex-1 flex-col">
        <div
          className={`shuffle-scroll flex-1 overflow-y-auto px-4 py-4 transition-opacity duration-200 ${
            isGrid ? "pointer-events-none opacity-15" : "opacity-100"
          }`}
        >
          {/* UI LIBRARY */}
          <div className="mb-4 px-2">
            <p
              className={`mb-2.5 text-[11px] font-semibold uppercase tracking-[0.04em] ${
                isDark ? "text-[#6B7280]" : "text-[#64748B]"
              }`}
            >
              UI LIBRARY
            </p>
            <div className="flex items-center gap-3 pl-2">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  isDark ? "bg-[#262626]" : "bg-[#F1F5F9]"
                }`}
              >
                <Image
                  src="/assets/brand/flex-sign-green.svg"
                  alt="Flex"
                  width={22}
                  height={22}
                  unoptimized
                />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="flex items-baseline gap-1.5">
                  <span className={`text-[15px] font-semibold ${isDark ? "text-white" : "text-[#161E2E]"}`}>
                    Flex
                  </span>
                  <button
                    type="button"
                    onClick={onOpenLibraryModal}
                    className={`text-[12px] underline decoration-1 underline-offset-2 transition-colors ${
                      isDark
                        ? "text-[#9CA3AF] hover:text-white"
                        : "text-[#536387] hover:text-[#161E2E]"
                    }`}
                  >
                    (change)
                  </button>
                </div>
                <p className={`mt-0.5 text-[12px] ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                  for Tailwind CSS
                </p>
              </div>
            </div>
          </div>

          {/* PRIVATE */}
          <div className="mb-4 px-2">
            <p
              className={`mb-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] ${
                isDark ? "text-[#6B7280]" : "text-[#64748B]"
              }`}
            >
              PRIVATE
            </p>
            <button
              type="button"
              onMouseEnter={() => onHoverCategory("custom-components")}
              onClick={() => onSelectCategory("custom-components")}
              className={`flex w-full items-center rounded-lg px-2.5 py-2 text-left text-[13.5px] font-normal transition-colors duration-150 ${
                activeCategory === "custom-components"
                  ? isDark
                    ? "bg-[#303030] text-white font-medium"
                    : "bg-[#F1F5F9] text-[#161E2E] font-medium"
                  : isDark
                    ? "text-[#DFDFDF] hover:bg-[#262626]"
                    : "text-[#1E293B] hover:bg-[#F1F5F9]"
              }`}
            >
              Custom Components
            </button>
          </div>

          {/* LANDING & DASHBOARD Radix Accordions */}
          <Accordion.Root type="multiple" defaultValue={["landing"]} className="space-y-2 px-2">
            {SIDEBAR_GROUPS.map((group) => (
              <Accordion.Item key={group.id} value={group.id}>
                <Accordion.Header>
                  <Accordion.Trigger
                    className={`group flex w-full items-center justify-between py-2 text-left text-[13px] font-bold uppercase tracking-[0.02em] transition-colors ${
                      isDark ? "text-[#DFDFDF] hover:text-white" : "text-[#161E2E] hover:text-[#3758F9]"
                    }`}
                  >
                    <span>{group.title}</span>
                    <i
                      className={`icon-sidebar-arrow-expand text-[10px] transition-transform duration-200 group-data-[state=closed]:rotate-180 ${
                        isDark ? "text-[#8C8C8C]" : "text-[#536387]"
                      }`}
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden pb-2">
                  {group.subgroups.map((sub) => (
                    <div key={sub.label} className="mb-3 last:mb-0">
                      <p
                        className={`mb-1.5 mt-1 text-[10.5px] font-semibold uppercase tracking-[0.05em] ${
                          isDark ? "text-[#606060]" : "text-[#64748B]"
                        }`}
                      >
                        {sub.label}
                      </p>
                      <ul className="space-y-0.5">
                        {sub.items.map((item) => {
                          const isActive = activeCategory === item.id;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => onHoverCategory(item.id)}
                                onClick={() => onSelectCategory(item.id)}
                                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-[7px] text-left text-[13.5px] transition-colors duration-150 ${
                                  isActive
                                    ? isDark
                                      ? "bg-[#303030] text-white font-medium"
                                      : "bg-[#F1F5F9] text-[#161E2E] font-medium"
                                    : isDark
                                      ? "text-[#D4D4D4] hover:bg-[#262626] hover:text-white"
                                      : "text-[#1E293B] hover:bg-[#F1F5F9]"
                                }`}
                              >
                                <span>{item.label}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>

        {/* Grid View Left Sidebar Notice matching clean_01_grid_view.png */}
        {isGrid && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
            <BrowserViewIcon
              width={20}
              height={20}
              className={`mb-3 ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}
            />
            <p className={`mb-3 text-[13px] leading-relaxed ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
              Components can only be added in the Browser view.
            </p>
            <button
              type="button"
              onClick={onBackToBrowser}
              className="text-[13px] font-semibold text-[#3758F9] hover:underline"
            >
              Back to Browser view
            </button>
          </div>
        )}
      </div>

      {/* Pinned Bottom CTAs (All unlocked — no paywall/subscription gates) */}
      <div
        className={`shrink-0 space-y-2.5 px-3.5 py-3.5 border-t ${
          isDark ? "border-[#262626] bg-[#1D1D1D]" : "border-[#EEF1F4] bg-[#FBFBFB]"
        }`}
      >
        <button
          type="button"
          onClick={onOpenGuide}
          className={`flex h-[38px] w-full items-center justify-center gap-2 rounded-[10px] text-[13px] font-medium transition-all duration-150 ${
            isDark
              ? "border border-[#383838] bg-[#262626] text-[#DFDFDF] hover:bg-[#303030]"
              : "border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#3758F9] hover:text-[#3758F9]"
          }`}
        >
          <InfoCircleIcon width={15} height={15} />
          <span>Editor Guide</span>
        </button>

        <button
          type="button"
          onClick={onOpenAiAgent}
          className={`flex h-[38px] w-full items-center justify-center gap-2 rounded-[10px] text-[13px] font-medium transition-all duration-150 ${
            isDark
              ? "bg-[#3758F9] text-white hover:bg-[#2847E0]"
              : "border border-[#3758F9] bg-white text-[#3758F9] hover:bg-[#3758F9] hover:text-white"
          }`}
        >
          <AiStarsIcon width={14} height={14} />
          <span>AI Agent</span>
        </button>

        <button
          type="button"
          onClick={onOpenChangeStyles}
          className={`flex h-[38px] w-full items-center justify-center gap-2 rounded-[10px] text-[13px] font-medium transition-all duration-150 ${
            isDark
              ? "bg-[#3758F9] text-white hover:bg-[#2847E0]"
              : "border border-[#3758F9] bg-white text-[#3758F9] hover:bg-[#3758F9] hover:text-white"
          }`}
        >
          <PaintBrushIcon width={14} height={14} />
          <span>Change Styles</span>
        </button>
      </div>
    </aside>
  );
}
