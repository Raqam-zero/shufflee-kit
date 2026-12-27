"use client";

import React from "react";
import Image from "next/image";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Popover from "@radix-ui/react-popover";
import * as Tooltip from "@radix-ui/react-tooltip";
import {
  ExportFormat,
  ExportProvider,
  ThemeMode,
  ViewMode,
} from "@/types/editor";
import {
  BrowserViewIcon,
  GitProviderIcon,
  GridViewIcon,
  JsxFormatIcon,
  NextJsFormatIcon,
  ToolsAgentIcon,
  ZipProviderIcon,
} from "@/components/icons/ShuffleIcons";

interface TopToolbarProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  exportFormat: ExportFormat;
  onChangeExportFormat: (fmt: ExportFormat) => void;
  exportProvider: ExportProvider;
  onChangeExportProvider: (provider: ExportProvider) => void;
  onOpenTools: () => void;
  onExportProject: () => void;
  onPreviewNewTab: () => void;
  historyCount: number;
  onRestoreInitial: () => void;
}

const FORMAT_OPTIONS: { id: ExportFormat; label: string; badge: string }[] = [
  { id: "tsx", label: "Next.js (TSX)", badge: "Recommended" },
  { id: "jsx", label: "React (JSX)", badge: "CRA / Vite" },
  { id: "html", label: "HTML / Tailwind", badge: "Static" },
];

const PROVIDER_OPTIONS: { id: ExportProvider; label: string; desc: string }[] = [
  { id: "zip", label: "ZIP archive", desc: "Download full source bundle" },
  { id: "github", label: "GitHub repository", desc: "Push branch directly to GitHub" },
];

export function TopToolbar({
  theme,
  onChangeTheme,
  viewMode,
  onChangeViewMode,
  exportFormat,
  onChangeExportFormat,
  exportProvider,
  onChangeExportProvider,
  onOpenTools,
  onExportProject,
  onPreviewNewTab,
  historyCount,
  onRestoreInitial,
}: TopToolbarProps) {
  const isDark = theme === "dark";

  const pillContainerCls = isDark
    ? "bg-[#262626] border border-[#303030]"
    : "bg-white shadow-[0_1px_2px_rgba(166,175,195,0.25)]";

  const pillBtnActiveCls = isDark
    ? "bg-[#383838] text-white"
    : "bg-[#F4F5F7] text-[#3758F9]";

  const pillBtnIdleCls = isDark
    ? "text-[#8C8C8C] hover:text-white"
    : "text-[#536387] hover:text-[#161E2E]";

  return (
    <Tooltip.Provider delayDuration={250}>
      <header className="main__menu flex h-[83px] shrink-0 items-center gap-3 px-5">
        {/* Theme Switcher Pill */}
        <div
          className={`inline-flex items-center rounded-[12px] p-1 ${pillContainerCls}`}
          role="group"
          aria-label="Editor color theme"
        >
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                type="button"
                onClick={() => onChangeTheme("light")}
                aria-label="Light mode"
                aria-pressed={theme === "light"}
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-[8px] transition-colors duration-150 ${
                  theme === "light" ? pillBtnActiveCls : pillBtnIdleCls
                }`}
              >
                <Image
                  src={isDark ? "/assets/icons/light-on-gray.svg" : "/assets/icons/light-on-light.svg"}
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
              >
                Light mode
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>

          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                type="button"
                onClick={() => onChangeTheme("dark")}
                aria-label="Dark mode"
                aria-pressed={theme === "dark"}
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-[8px] transition-colors duration-150 ${
                  theme === "dark" ? pillBtnActiveCls : pillBtnIdleCls
                }`}
              >
                <Image
                  src={isDark ? "/assets/icons/dark-on-gray.svg" : "/assets/icons/dark-on-light.svg"}
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
              >
                Dark mode
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </div>

        {/* View Mode Switcher (Browser / Grid) */}
        <div
          className={`inline-flex items-center rounded-[12px] p-1 ${pillContainerCls}`}
          role="group"
          aria-label="Preview mode"
        >
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                type="button"
                onClick={() => onChangeViewMode("browser")}
                aria-label="Browser view"
                aria-pressed={viewMode === "browser"}
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-[8px] transition-colors duration-150 ${
                  viewMode === "browser" ? pillBtnActiveCls : pillBtnIdleCls
                }`}
              >
                <BrowserViewIcon />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
              >
                Browser view
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>

          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                type="button"
                onClick={() => onChangeViewMode("grid")}
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-[8px] transition-colors duration-150 ${
                  viewMode === "grid" ? pillBtnActiveCls : pillBtnIdleCls
                }`}
              >
                <GridViewIcon />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
              >
                Pages Grid view
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </div>

        {/* Tools Button */}
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <button
              type="button"
              onClick={onOpenTools}
              aria-label="Tools"
              className={`flex h-[42px] w-[42px] items-center justify-center rounded-[12px] transition-colors duration-150 ${
                isDark
                  ? "bg-[#262626] border border-[#303030] hover:bg-[#303030]"
                  : "bg-white shadow-[0_1px_2px_rgba(166,175,195,0.25)] hover:bg-[#F8FAFC]"
              }`}
            >
              <ToolsAgentIcon />
            </button>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              sideOffset={6}
              className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
            >
              Tools & Coding Agents
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        {/* Right-aligned Preview, Export Group, and History */}
        <div className="ml-auto flex items-center gap-3.5">
          <button
            type="button"
            onClick={onPreviewNewTab}
            className={`inline-flex items-center gap-1.5 text-[13.5px] font-medium transition-colors ${
              isDark
                ? "text-[#DFDFDF] hover:text-white"
                : "text-[#3758F9] hover:text-[#2847E0]"
            }`}
          >
            <span>
              Preview<span className="hidden xl:inline"> in new tab</span>
            </span>
            <i className="icon-link-ext text-[13px]" />
          </button>

          {/* Export Group Pill */}
          <div className={`inline-flex items-center gap-1.5 rounded-[12px] p-1 ${pillContainerCls}`}>
            <button
              type="button"
              onClick={onExportProject}
              className="inline-flex h-[34px] items-center justify-center rounded-[8px] bg-[#3758F9] px-3.5 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#2847E0]"
            >
              Export project
            </button>

            {/* Export Format Radix Dropdown */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  aria-label="Select export format"
                  className={`inline-flex h-[28px] items-center gap-1 rounded-[7px] px-1.5 transition-colors ${
                    isDark
                      ? "bg-[#1D1D1D] text-[#DFDFDF] hover:bg-[#303030]"
                      : "bg-[#F4F5F7] text-[#3758F9] hover:bg-[#EAECEF]"
                  }`}
                >
                  <span
                    className={`flex h-[22px] w-[22px] items-center justify-center rounded-md ${
                      isDark ? "bg-[#2C2C2C] text-white" : "bg-white text-[#3758F9] shadow-sm"
                    }`}
                  >
                    {exportFormat === "tsx" ? (
                      <NextJsFormatIcon width={14} height={14} />
                    ) : (
                      <JsxFormatIcon width={14} height={14} />
                    )}
                  </span>
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#536387]" />
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={8}
                  className={`animate-dropdown-in z-50 w-52 rounded-xl border p-1.5 shadow-shuffle-modal ${
                    isDark
                      ? "border-[#303030] bg-[#1F1F1F] text-[#DFDFDF]"
                      : "border-[#E4EAEE] bg-white text-[#161E2E]"
                  }`}
                >
                  <DropdownMenu.Label className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Export Format
                  </DropdownMenu.Label>
                  {FORMAT_OPTIONS.map((opt) => (
                    <DropdownMenu.Item
                      key={opt.id}
                      onSelect={() => onChangeExportFormat(opt.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-[13px] outline-none transition-colors ${
                        exportFormat === opt.id
                          ? isDark
                            ? "bg-[#303030] text-white font-medium"
                            : "bg-[#EEF2FF] text-[#3758F9] font-medium"
                          : isDark
                            ? "hover:bg-[#2A2A2A]"
                            : "hover:bg-[#F4F5F7]"
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="text-[11px] opacity-65">{opt.badge}</span>
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            {/* Export Destination Radix Dropdown */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  aria-label="Select export destination"
                  className={`inline-flex h-[28px] items-center gap-1 rounded-[7px] px-1.5 transition-colors ${
                    isDark
                      ? "bg-[#1D1D1D] text-[#DFDFDF] hover:bg-[#303030]"
                      : "bg-[#F4F5F7] text-[#3758F9] hover:bg-[#EAECEF]"
                  }`}
                >
                  <span
                    className={`flex h-[22px] w-[22px] items-center justify-center rounded-md ${
                      isDark ? "bg-[#2C2C2C] text-white" : "bg-white text-[#3758F9] shadow-sm"
                    }`}
                  >
                    {exportProvider === "zip" ? (
                      <ZipProviderIcon width={13} height={13} />
                    ) : (
                      <GitProviderIcon width={12} height={12} />
                    )}
                  </span>
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#536387]" />
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={8}
                  className={`animate-dropdown-in z-50 w-56 rounded-xl border p-1.5 shadow-shuffle-modal ${
                    isDark
                      ? "border-[#303030] bg-[#1F1F1F] text-[#DFDFDF]"
                      : "border-[#E4EAEE] bg-white text-[#161E2E]"
                  }`}
                >
                  <DropdownMenu.Label className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Destination
                  </DropdownMenu.Label>
                  {PROVIDER_OPTIONS.map((opt) => (
                    <DropdownMenu.Item
                      key={opt.id}
                      onSelect={() => onChangeExportProvider(opt.id)}
                      className={`flex cursor-pointer flex-col rounded-lg px-2.5 py-2 outline-none transition-colors ${
                        exportProvider === opt.id
                          ? isDark
                            ? "bg-[#303030] text-white"
                            : "bg-[#EEF2FF] text-[#3758F9]"
                          : isDark
                            ? "hover:bg-[#2A2A2A]"
                            : "hover:bg-[#F4F5F7]"
                      }`}
                    >
                      <span className="text-[13px] font-medium">{opt.label}</span>
                      <span className="text-[11px] opacity-70">{opt.desc}</span>
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>

          {/* Version History Radix Popover */}
          <Popover.Root>
            <Popover.Trigger asChild>
              <button
                type="button"
                aria-label="Project history"
                className={`flex h-[42px] w-[42px] items-center justify-center rounded-[12px] transition-colors duration-150 ${
                  isDark
                    ? "bg-[#262626] border border-[#303030] text-[#DFDFDF] hover:bg-[#303030]"
                    : "bg-white text-[#536387] shadow-[0_1px_2px_rgba(166,175,195,0.25)] hover:text-[#161E2E]"
                }`}
              >
                <i className="icon-history text-[16px]" />
              </button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                align="end"
                sideOffset={8}
                className={`animate-dropdown-in z-50 w-72 rounded-xl border p-4 shadow-shuffle-modal ${
                  isDark
                    ? "border-[#303030] bg-[#1F1F1F] text-[#DFDFDF]"
                    : "border-[#E4EAEE] bg-white text-[#161E2E]"
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="text-[14px] font-semibold">Version History</h4>
                  <span className="rounded-full bg-[#3758F9]/15 px-2 py-0.5 text-[11px] font-medium text-[#3758F9]">
                    {historyCount} snapshots
                  </span>
                </div>
                <p className="mb-3 text-[12px] opacity-75">
                  Every canvas edit, component insertion, and class update is tracked automatically.
                </p>
                <button
                  type="button"
                  onClick={onRestoreInitial}
                  className={`w-full rounded-lg border px-3 py-2 text-[12.5px] font-medium transition-colors ${
                    isDark
                      ? "border-[#383838] bg-[#262626] hover:bg-[#303030]"
                      : "border-[#E4EAEE] bg-[#F8FAFC] hover:bg-[#EEF2FF] hover:text-[#3758F9]"
                  }`}
                >
                  Reset to initial Flex template
                </button>
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </div>
      </header>
    </Tooltip.Provider>
  );
}
