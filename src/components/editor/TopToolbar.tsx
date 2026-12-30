"use client";

import React, { useState } from "react";
import Image from "next/image";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Tooltip from "@radix-ui/react-tooltip";
import { EditorThemeMode, ShuffleProject } from "@/types/shufflekit";
import {
  BrowserViewIcon,
  FigmaProviderIcon,
  GitProviderIcon,
  GridDeleteIcon,
  GridViewIcon,
  HostingProviderIcon,
  HtmlFormatIcon,
  JsxFormatIcon,
  LaravelFormatIcon,
  NextJsFormatIcon,
  OpenTabIcon,
  PugFormatIcon,
  SshProviderIcon,
  SymfonyFormatIcon,
  TailwindSlidersIcon,
  ToolsAgentIcon,
  ZipProviderIcon,
} from "@/components/icons/ShuffleIcons";

export type EditorViewMode = "browser" | "grid";

interface TopToolbarProps {
  theme: EditorThemeMode;
  viewMode: EditorViewMode;
  hasSections?: boolean;
  projects: ShuffleProject[];
  activeProject: ShuffleProject | null;
  onChangeTheme: (theme: EditorThemeMode) => void;
  onChangeViewMode: (mode: EditorViewMode) => void;
  onShuffleAll: () => void;
  onReplayAnimations: () => void;
  onClearAll: () => void;
  onPreviewNewTab: () => void;
  onOpenExport: () => void;
  onOpenNewProject: () => void;
  onOpenEditProject: (project: ShuffleProject) => void;
  onOpenAllProjects: () => void;
  onSwitchProject: (projectId: string) => void;
  onOpenGenerate: () => void;
  onOpenMobileInspector?: () => void;
}

const EXPORT_FORMATS = [
  {
    id: "tsx",
    label: "Next.js (TSX)",
    description: "React components in TypeScript",
    Icon: NextJsFormatIcon,
    available: true,
  },
  {
    id: "jsx",
    label: "Next.js (JSX)",
    description: "React components in JavaScript",
    Icon: JsxFormatIcon,
    available: false,
  },
  {
    id: "html",
    label: "HTML",
    description: "Static files ready for web deployment",
    Icon: HtmlFormatIcon,
    available: false,
  },
  {
    id: "pug",
    label: "Pug",
    description: "Clean, indented templates",
    Icon: PugFormatIcon,
    available: false,
  },
  {
    id: "laravel",
    label: "Laravel",
    description: "PHP project with Blade templates",
    Icon: LaravelFormatIcon,
    available: false,
  },
  {
    id: "symfony",
    label: "Symfony",
    description: "PHP project with Twig templates",
    Icon: SymfonyFormatIcon,
    available: false,
  },
] as const;

const EXPORT_DESTINATIONS = [
  {
    id: "zip",
    label: "ZIP archive",
    description: "Download all files to your device",
    Icon: ZipProviderIcon,
    available: true,
  },
  {
    id: "git",
    label: "Git repository",
    description: "Push code to your connected repo",
    Icon: GitProviderIcon,
    available: false,
  },
  {
    id: "ssh",
    label: "SSH server",
    description: "Deploy directly to your own server",
    Icon: SshProviderIcon,
    available: false,
  },
  {
    id: "hosting",
    label: "Shuffle hosting",
    description: "Publish instantly with a public URL",
    Icon: HostingProviderIcon,
    available: false,
  },
  {
    id: "figma",
    label: "Figma",
    description: "Send your pages to Figma",
    Icon: FigmaProviderIcon,
    available: false,
  },
] as const;

type FormatId = (typeof EXPORT_FORMATS)[number]["id"];
type DestinationId = (typeof EXPORT_DESTINATIONS)[number]["id"];

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TopToolbar({
  theme,
  viewMode,
  hasSections = false,
  projects,
  activeProject,
  onChangeTheme,
  onChangeViewMode,
  onShuffleAll,
  onReplayAnimations,
  onClearAll,
  onPreviewNewTab,
  onOpenExport,
  onOpenNewProject,
  onOpenEditProject,
  onOpenAllProjects,
  onSwitchProject,
  onOpenGenerate,
  onOpenMobileInspector,
}: TopToolbarProps) {
  const isDark = theme === "dark";
  const [selectedFormat, setSelectedFormat] = useState<FormatId>("tsx");
  const [selectedDestination, setSelectedDestination] = useState<DestinationId>("zip");

  const activeFormatMeta =
    EXPORT_FORMATS.find((f) => f.id === selectedFormat) ?? EXPORT_FORMATS[0];
  const activeDestMeta =
    EXPORT_DESTINATIONS.find((d) => d.id === selectedDestination) ??
    EXPORT_DESTINATIONS[0];

  const pillSurfaceCls = isDark
    ? "border border-[#2B2B2B] bg-[#212121] shadow-[0_2px_6px_rgba(0,0,0,0.32)]"
    : "border border-[#EAEEF2]/90 bg-white shadow-[0_2px_6px_rgba(15,23,42,0.06)]";

  const segmentBtnActiveCls = isDark
    ? "bg-[#525252] text-[#E5E5E5]"
    : "bg-[#F4F6FA] text-[#3758F9]";

  const segmentBtnIdleCls = isDark
    ? "text-[#5E5E5E] hover:text-[#D4D4D4]"
    : "text-[#64748B] hover:text-[#161E2E]";

  const exportSubTriggerCls = isDark
    ? "border border-[#2E2E2E] bg-[#191919] text-[#B5B5B5] hover:bg-[#262626]"
    : "border border-[#ECEFF4] bg-[#FAFBFD] text-[#475569] hover:bg-[#F1F5F9]";

  return (
    <Tooltip.Provider delayDuration={250}>
      <header className="main__menu flex h-[64px] shrink-0 items-center justify-between gap-3 px-5">
        {/* Left Reference Pill Cluster: [Light/Dark] [Browser/Grid] [Tools] */}
        <div className="flex shrink-0 items-center gap-2.5">
          {/* 1. Light / Dark Mode Pill */}
          <div
            className={`inline-flex h-[40px] shrink-0 items-center gap-0.5 rounded-[11px] p-[4px] ${pillSurfaceCls}`}
            role="group"
            aria-label="Editor shell theme"
          >
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  type="button"
                  onClick={() => onChangeTheme("light")}
                  aria-label="Light mode"
                  aria-pressed={theme === "light"}
                  className={`flex h-[32px] w-[34px] items-center justify-center rounded-[7px] transition-colors ${
                    theme === "light" ? segmentBtnActiveCls : segmentBtnIdleCls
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
                  className={`flex h-[32px] w-[34px] items-center justify-center rounded-[7px] transition-colors ${
                    theme === "dark" ? segmentBtnActiveCls : segmentBtnIdleCls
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

          {/* 2. Browser / Grid View Mode Switcher */}
          <div
            className={`inline-flex h-[40px] shrink-0 items-center gap-0.5 rounded-[11px] p-[4px] ${pillSurfaceCls}`}
            role="group"
            aria-label="Editor view mode"
          >
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  type="button"
                  data-testid="view-mode-browser"
                  onClick={() => onChangeViewMode("browser")}
                  aria-label="Browser view"
                  aria-pressed={viewMode === "browser"}
                  className={`flex h-[32px] w-[34px] items-center justify-center rounded-[7px] transition-colors ${
                    viewMode === "browser" ? segmentBtnActiveCls : segmentBtnIdleCls
                  }`}
                >
                  <BrowserViewIcon width={17} height={17} />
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
                  data-testid="view-mode-grid"
                  onClick={() => onChangeViewMode("grid")}
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                  className={`flex h-[32px] w-[34px] items-center justify-center rounded-[7px] transition-colors ${
                    viewMode === "grid" ? segmentBtnActiveCls : segmentBtnIdleCls
                  }`}
                >
                  <GridViewIcon width={16} height={16} />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  sideOffset={6}
                  className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
                >
                  Projects &amp; Pages grid
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          </div>

          {/* 3. Tools / Quick ShuffleKit Actions Menu */}
          <DropdownMenu.Root>
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <DropdownMenu.Trigger asChild>
                  <button
                    type="button"
                    data-testid="tools-menu-trigger"
                    aria-label="Tools and quick actions"
                    className={`flex h-[40px] w-[42px] shrink-0 items-center justify-center rounded-[11px] p-[4px] transition-colors ${pillSurfaceCls} ${
                      isDark ? "hover:bg-[#2A2A2A]" : "hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <span
                      className={`flex h-full w-full items-center justify-center rounded-[7px] transition-colors ${
                        isDark ? "bg-[#525252]" : ""
                      }`}
                    >
                      <ToolsAgentIcon
                        width={20}
                        height={20}
                        tone={isDark ? "dark" : "light"}
                      />
                    </span>
                  </button>
                </DropdownMenu.Trigger>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  sideOffset={6}
                  className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
                >
                  Quick actions &amp; projects
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="start"
                sideOffset={8}
                className={`animate-dropdown-in z-[110] w-[310px] rounded-[16px] border p-2 shadow-[0_14px_40px_rgba(15,23,42,0.14)] outline-none ${
                  isDark
                    ? "border-[#303030] bg-[#1F1F1F] text-[#E5E5E5]"
                    : "border-[#E6EBF0] bg-white text-[#0F172A]"
                }`}
              >
                <div className="px-2.5 pt-1 pb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[#8B95A5]">
                  SHUFFLEKIT TOOLS
                </div>

                <DropdownMenu.Item
                  onSelect={onShuffleAll}
                  className={`flex cursor-pointer items-center gap-3 rounded-[11px] px-2.5 py-2 outline-none transition-colors ${
                    isDark ? "hover:bg-[#2A2A2A]" : "hover:bg-[#EEF2FF]"
                  }`}
                >
                  <span
                    className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#3758F9] text-white shadow-xs`}
                  >
                    <Image src="/assets/editor/shuffle.svg" alt="" width={15} height={15} unoptimized />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold leading-tight">Shuffle All</div>
                    <div className={`mt-0.5 text-[11.5px] ${isDark ? "text-[#9CA3AF]" : "text-[#64748B]"}`}>
                      Randomize every unlocked section
                    </div>
                  </div>
                </DropdownMenu.Item>

                <DropdownMenu.Item
                  data-testid="open-generate-btn"
                  onSelect={onOpenGenerate}
                  className={`flex cursor-pointer items-center gap-3 rounded-[11px] px-2.5 py-2 outline-none transition-colors ${
                    isDark ? "hover:bg-[#2A2A2A]" : "hover:bg-[#F8FAFC]"
                  }`}
                >
                  <span
                    className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] ${
                      isDark ? "bg-[#2A2A2A] text-[#60A5FA]" : "bg-[#F4F6FA] text-[#3758F9]"
                    }`}
                  >
                    <GridViewIcon width={16} height={16} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold leading-tight">Generate Websites</div>
                    <div className={`mt-0.5 text-[11.5px] ${isDark ? "text-[#9CA3AF]" : "text-[#64748B]"}`}>
                      Create multiple distinct client sites
                    </div>
                  </div>
                </DropdownMenu.Item>

                <DropdownMenu.Item
                  onSelect={onReplayAnimations}
                  className={`flex cursor-pointer items-center gap-3 rounded-[11px] px-2.5 py-2 outline-none transition-colors ${
                    isDark ? "hover:bg-[#2A2A2A]" : "hover:bg-[#F8FAFC]"
                  }`}
                >
                  <span
                    className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] ${
                      isDark ? "bg-[#2A2A2A] text-[#A3A3A3]" : "bg-[#F4F6FA] text-[#475569]"
                    }`}
                  >
                    <i className="icon-history text-[15px]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold leading-tight">Replay Animations</div>
                    <div className={`mt-0.5 text-[11.5px] ${isDark ? "text-[#9CA3AF]" : "text-[#64748B]"}`}>
                      Re-trigger entrance reveals on canvas
                    </div>
                  </div>
                </DropdownMenu.Item>

                <DropdownMenu.Item
                  data-testid="tools-clear-all-btn"
                  disabled={!hasSections}
                  onSelect={onClearAll}
                  className={`flex cursor-pointer items-center gap-3 rounded-[11px] px-2.5 py-2 outline-none transition-colors data-[disabled]:cursor-not-allowed data-[disabled]:opacity-45 ${
                    isDark ? "hover:bg-[#EF4444]/15" : "hover:bg-[#FEF2F2]"
                  }`}
                >
                  <span
                    className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] ${
                      isDark ? "bg-[#EF4444]/15 text-[#F87171]" : "bg-[#FEE2E2] text-[#DC2626]"
                    }`}
                  >
                    <GridDeleteIcon width={16} height={16} />
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`text-[13.5px] font-semibold leading-tight ${
                        isDark ? "text-[#FCA5A5]" : "text-[#DC2626]"
                      }`}
                    >
                      Clear All
                    </div>
                    <div className={`mt-0.5 text-[11.5px] ${isDark ? "text-[#9CA3AF]" : "text-[#64748B]"}`}>
                      Remove all sections from canvas
                    </div>
                  </div>
                </DropdownMenu.Item>

                <DropdownMenu.Separator
                  className={`my-1.5 h-px ${isDark ? "bg-[#2E2E2E]" : "bg-[#EEF1F4]"}`}
                />

                <div className="flex items-center justify-between px-2.5 pt-1 pb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#8B95A5]">
                    PROJECTS ({projects.length})
                  </span>
                  <button
                    type="button"
                    onClick={onOpenNewProject}
                    className="text-[11px] font-semibold text-[#3758F9] hover:underline"
                  >
                    + New Project
                  </button>
                </div>

                {activeProject && (
                  <DropdownMenu.Item
                    onSelect={() => onOpenEditProject(activeProject)}
                    className={`flex cursor-pointer items-center justify-between rounded-[9px] px-2.5 py-1.5 text-[12px] outline-none ${
                      isDark ? "hover:bg-[#2A2A2A]" : "hover:bg-[#F4F6FA]"
                    }`}
                  >
                    <span className="font-medium">Edit &ldquo;{activeProject.name}&rdquo;</span>
                    <span className="text-[10.5px] opacity-60">Details</span>
                  </DropdownMenu.Item>
                )}

                <DropdownMenu.Item
                  onSelect={onOpenAllProjects}
                  className={`flex cursor-pointer items-center justify-between rounded-[9px] px-2.5 py-1.5 text-[12px] font-medium outline-none ${
                    isDark ? "hover:bg-[#2A2A2A]" : "hover:bg-[#F4F6FA]"
                  }`}
                >
                  <span>Manage All Projects</span>
                  <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#3758F9]">
                    {projects.length}
                  </span>
                </DropdownMenu.Item>

                {projects.length > 0 && (
                  <div className="mt-1 max-h-40 space-y-0.5 overflow-y-auto pt-0.5">
                    {projects.map((proj) => {
                      const isActive = proj.id === activeProject?.id;
                      const accent = proj.config.settings.customTheme?.accent ?? "#3758F9";
                      return (
                        <DropdownMenu.Item
                          key={proj.id}
                          onSelect={() => onSwitchProject(proj.id)}
                          className={`flex cursor-pointer items-center justify-between gap-2 rounded-[9px] px-2.5 py-1.5 text-[12px] outline-none transition-colors ${
                            isActive
                              ? isDark
                                ? "bg-[#525252] font-semibold text-white"
                                : "bg-[#3758F9]/12 font-semibold text-[#3758F9]"
                              : isDark
                                ? "hover:bg-[#2F2F2F]"
                                : "hover:bg-[#F4F6FA]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: accent }}
                            />
                            <span className="truncate">{proj.name}</span>
                          </span>
                          <span className="shrink-0 text-[10.5px] opacity-60">
                            {proj.config.sections.length}s
                          </span>
                        </DropdownMenu.Item>
                      );
                    })}
                  </div>
                )}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>

        {/* Right Reference Cluster: Preview in new tab + [Export project | (Format) v | (Destination) v] */}
        <div className="flex shrink-0 items-center gap-4">
          {onOpenMobileInspector && (
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  type="button"
                  onClick={onOpenMobileInspector}
                  aria-label="Open site style inspector"
                  className={`lg:hidden flex h-[40px] w-[40px] items-center justify-center rounded-[11px] transition-colors ${pillSurfaceCls}`}
                >
                  <TailwindSlidersIcon width={16} height={16} className="text-[#3758F9]" />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  sideOffset={6}
                  className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
                >
                  Customize Theme, Layout, Buttons &amp; Motion
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          )}

          {/* Clean Borderless Link: Preview in new tab [external link icon] */}
          <button
            type="button"
            data-testid="preview-new-tab-btn"
            onClick={onPreviewNewTab}
            aria-label="Preview in new tab"
            className={`inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-medium transition-colors ${
              isDark
                ? "text-[#F3F4F6] hover:text-white"
                : "text-[#3758F9] hover:text-[#2847E0]"
            }`}
          >
            <span className="hidden sm:inline">Preview in new tab</span>
            <span className="sm:hidden">Preview</span>
            <OpenTabIcon width={16} height={16} />
          </button>

          {/* Unified Export Pill: [Export project] [Format v] [Destination v] (No history/clock button) */}
          <div
            className={`inline-flex h-[40px] shrink-0 items-center gap-1 rounded-[11px] p-[4px] ${pillSurfaceCls}`}
          >
            <button
              type="button"
              data-testid="export-project-btn"
              onClick={onOpenExport}
              className="inline-flex h-[32px] items-center rounded-[7px] bg-[#3758F9] px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2847E0]"
            >
              Export project
            </button>

            {/* Export Format Dropdown (Next.js TSX / JSX / HTML / Pug / Laravel / Symfony) */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  data-testid="export-format-trigger"
                  aria-label="Export format"
                  className={`inline-flex h-[32px] items-center gap-1.5 rounded-[7px] transition-colors ${
                    isDark ? "pl-1 pr-2" : "px-2"
                  } text-[12px] font-semibold ${exportSubTriggerCls}`}
                >
                  <span
                    className={
                      isDark
                        ? "flex h-[24px] w-[24px] items-center justify-center rounded-[6px] bg-[#525252] text-[#E5E5E5]"
                        : "inline-flex items-center justify-center text-[#3758F9]"
                    }
                  >
                    <activeFormatMeta.Icon width={isDark ? 15 : 17} height={isDark ? 15 : 17} />
                  </span>
                  <ChevronDown className={isDark ? "text-[#A3A3A3]" : "opacity-75"} />
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={10}
                  className={`animate-dropdown-in z-[110] w-[320px] rounded-[16px] border p-2 shadow-[0_14px_40px_rgba(15,23,42,0.14)] outline-none ${
                    isDark
                      ? "border-[#323232] bg-[#242424] text-[#E5E5E5]"
                      : "border-[#E6EBF0] bg-white text-[#0F172A]"
                  }`}
                >
                  <div className="px-2.5 pt-1.5 pb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[#8B95A5]">
                    EXPORT FORMAT
                  </div>

                  {EXPORT_FORMATS.map(({ id, label, description, Icon, available }) => {
                    const isSelected = selectedFormat === id;
                    return (
                      <DropdownMenu.Item
                        key={id}
                        disabled={!available}
                        onSelect={(e) => {
                          e.preventDefault();
                          if (available) setSelectedFormat(id);
                        }}
                        className={`flex items-center gap-3 rounded-[11px] px-2.5 py-2 outline-none transition-colors ${
                          !available
                            ? "cursor-not-allowed opacity-45"
                            : isSelected
                              ? isDark
                                ? "cursor-pointer bg-[#525252]"
                                : "cursor-pointer bg-[#EEF2FF]"
                              : isDark
                                ? "cursor-pointer hover:bg-[#323232]"
                                : "cursor-pointer hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span
                          className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] ${
                            isSelected
                              ? isDark
                                ? "bg-[#1B1B1B] text-[#E5E5E5]"
                                : "bg-white text-[#3758F9] shadow-[0_1px_4px_rgba(15,23,42,0.08)]"
                              : isDark
                                ? "bg-[#141414] text-[#D4D4D4]"
                                : "bg-[#F4F6FA] text-[#475569]"
                          }`}
                        >
                          <Icon width={19} height={19} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[14px] font-semibold leading-tight">
                              {label}
                            </span>
                            {available ? (
                              <span className="rounded bg-[#10B981]/15 px-1.5 py-0.5 text-[9.5px] font-bold uppercase text-[#10B981]">
                                Active
                              </span>
                            ) : (
                              <span className="rounded bg-black/10 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase opacity-70 dark:bg-white/10">
                                Soon
                              </span>
                            )}
                          </div>
                          <div
                            className={`mt-0.5 text-[12px] leading-snug ${
                              isDark
                                ? isSelected
                                  ? "text-[#D4D4D4]"
                                  : "text-[#8C8C8C]"
                                : "text-[#64748B]"
                            }`}
                          >
                            {description}
                          </div>
                        </div>
                      </DropdownMenu.Item>
                    );
                  })}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            {/* Export Destination Dropdown (ZIP / Git / SSH / Shuffle hosting / Figma) */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  data-testid="export-destination-trigger"
                  aria-label="Export destination"
                  className={`inline-flex h-[32px] items-center gap-1.5 rounded-[7px] transition-colors ${
                    isDark ? "pl-1 pr-2" : "px-2"
                  } text-[12px] font-semibold ${exportSubTriggerCls}`}
                >
                  <span
                    className={
                      isDark
                        ? "flex h-[24px] w-[24px] items-center justify-center rounded-[6px] bg-[#525252] text-[#E5E5E5]"
                        : "inline-flex items-center justify-center text-[#3758F9]"
                    }
                  >
                    <activeDestMeta.Icon width={isDark ? 14 : 16} height={isDark ? 14 : 16} />
                  </span>
                  <ChevronDown className={isDark ? "text-[#A3A3A3]" : "opacity-75"} />
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={10}
                  className={`animate-dropdown-in z-[110] w-[320px] rounded-[16px] border p-2 shadow-[0_14px_40px_rgba(15,23,42,0.14)] outline-none ${
                    isDark
                      ? "border-[#323232] bg-[#242424] text-[#E5E5E5]"
                      : "border-[#E6EBF0] bg-white text-[#0F172A]"
                  }`}
                >
                  <div className="px-2.5 pt-1.5 pb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[#8B95A5]">
                    DESTINATION
                  </div>

                  {EXPORT_DESTINATIONS.map(({ id, label, description, Icon, available }) => {
                    const isSelected = selectedDestination === id;
                    return (
                      <DropdownMenu.Item
                        key={id}
                        disabled={!available}
                        onSelect={(e) => {
                          e.preventDefault();
                          if (available) setSelectedDestination(id);
                        }}
                        className={`flex items-center gap-3 rounded-[11px] px-2.5 py-2 outline-none transition-colors ${
                          !available
                            ? "cursor-not-allowed opacity-45"
                            : isSelected
                              ? isDark
                                ? "cursor-pointer bg-[#525252]"
                                : "cursor-pointer bg-[#EEF2FF]"
                              : isDark
                                ? "cursor-pointer hover:bg-[#323232]"
                                : "cursor-pointer hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span
                          className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] ${
                            isSelected
                              ? isDark
                                ? "bg-[#1B1B1B] text-[#E5E5E5]"
                                : "bg-white text-[#3758F9] shadow-[0_1px_4px_rgba(15,23,42,0.08)]"
                              : isDark
                                ? "bg-[#141414] text-[#D4D4D4]"
                                : "bg-[#F4F6FA] text-[#475569]"
                          }`}
                        >
                          <Icon width={17} height={17} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[14px] font-semibold leading-tight">
                              {label}
                            </span>
                            {available ? (
                              <span className="rounded bg-[#10B981]/15 px-1.5 py-0.5 text-[9.5px] font-bold uppercase text-[#10B981]">
                                Active
                              </span>
                            ) : (
                              <span className="rounded bg-black/10 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase opacity-70 dark:bg-white/10">
                                Soon
                              </span>
                            )}
                          </div>
                          <div
                            className={`mt-0.5 text-[12px] leading-snug ${
                              isDark
                                ? isSelected
                                  ? "text-[#D4D4D4]"
                                  : "text-[#8C8C8C]"
                                : "text-[#64748B]"
                            }`}
                          >
                            {description}
                          </div>
                        </div>
                      </DropdownMenu.Item>
                    );
                  })}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        </div>
      </header>
    </Tooltip.Provider>
  );
}
