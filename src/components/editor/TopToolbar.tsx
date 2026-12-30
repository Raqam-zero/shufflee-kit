"use client";

import React from "react";
import Image from "next/image";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Tooltip from "@radix-ui/react-tooltip";
import { EditorThemeMode, ShuffleProject } from "@/types/shufflekit";
import {
  HtmlFormatIcon,
  JsxFormatIcon,
  LaravelFormatIcon,
  NextJsFormatIcon,
  PugFormatIcon,
  SymfonyFormatIcon,
} from "@/components/icons/ShuffleIcons";

interface TopToolbarProps {
  theme: EditorThemeMode;
  projects: ShuffleProject[];
  activeProject: ShuffleProject | null;
  onChangeTheme: (theme: EditorThemeMode) => void;
  onShuffleAll: () => void;
  onReplayAnimations: () => void;
  onPreviewNewTab: () => void;
  onOpenExport: () => void;
  onOpenNewProject: () => void;
  onOpenEditProject: (project: ShuffleProject) => void;
  onOpenAllProjects: () => void;
  onSwitchProject: (projectId: string) => void;
  onOpenGenerate: () => void;
}

const EXPORT_FORMATS = [
  { id: "tsx", label: "Next.js (TSX)", Icon: NextJsFormatIcon },
  { id: "jsx", label: "Next.js (JSX)", Icon: JsxFormatIcon },
  { id: "html", label: "Static HTML", Icon: HtmlFormatIcon },
  { id: "pug", label: "Pug", Icon: PugFormatIcon },
  { id: "laravel", label: "Laravel Blade", Icon: LaravelFormatIcon },
  { id: "symfony", label: "Symfony Twig", Icon: SymfonyFormatIcon },
] as const;

export function TopToolbar({
  theme,
  projects,
  activeProject,
  onChangeTheme,
  onShuffleAll,
  onReplayAnimations,
  onPreviewNewTab,
  onOpenExport,
  onOpenNewProject,
  onOpenEditProject,
  onOpenAllProjects,
  onSwitchProject,
  onOpenGenerate,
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
      <header className="main__menu flex h-[83px] shrink-0 items-center gap-2 px-4 xl:px-5">
        {/* Editor Shell Theme Switcher */}
        <div
          className={`inline-flex shrink-0 items-center rounded-[12px] p-1 ${pillContainerCls}`}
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
                className={`flex h-[34px] w-[32px] items-center justify-center rounded-[8px] ${
                  theme === "light" ? pillBtnActiveCls : pillBtnIdleCls
                }`}
              >
                <Image
                  src={isDark ? "/assets/icons/light-on-gray.svg" : "/assets/icons/light-on-light.svg"}
                  alt=""
                  width={15}
                  height={15}
                  unoptimized
                />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content sideOffset={6} className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md">
                Light shell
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
                className={`flex h-[34px] w-[32px] items-center justify-center rounded-[8px] ${
                  theme === "dark" ? pillBtnActiveCls : pillBtnIdleCls
                }`}
              >
                <Image
                  src={isDark ? "/assets/icons/dark-on-gray.svg" : "/assets/icons/dark-on-light.svg"}
                  alt=""
                  width={15}
                  height={15}
                  unoptimized
                />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content sideOffset={6} className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md">
                Dark shell
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </div>

        {/* Project Switcher Dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              data-testid="project-switcher-trigger"
              className={`inline-flex h-[42px] max-w-[175px] shrink-0 items-center gap-2 rounded-[12px] px-3 text-[13px] font-semibold transition-colors ${pillContainerCls} ${
                isDark ? "text-[#E5E5E5] hover:text-white" : "text-[#161E2E] hover:text-[#3758F9]"
              }`}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/10"
                style={{
                  backgroundColor:
                    activeProject?.config.settings.customTheme?.accent ?? "#3758F9",
                }}
              />
              <span className="truncate">
                {activeProject ? activeProject.name : "Projects"}
              </span>
              {projects.length > 0 && (
                <span className="shrink-0 rounded-full bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#3758F9]">
                  {projects.length}
                </span>
              )}
              <i className="icon-sidebar-arrow-expand rotate-180 shrink-0 text-[8px] opacity-60" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="start"
              sideOffset={8}
              className={`animate-dropdown-in z-50 w-72 rounded-xl border p-1.5 shadow-shuffle-modal ${
                isDark
                  ? "border-[#303030] bg-[#1F1F1F] text-[#DFDFDF]"
                  : "border-[#E4EAEE] bg-white text-[#161E2E]"
              }`}
            >
              <DropdownMenu.Item
                data-testid="menu-new-project"
                onSelect={onOpenNewProject}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-[12.5px] font-semibold outline-none transition-colors ${
                  isDark
                    ? "text-[#93C5FD] hover:bg-[#2C2C2C]"
                    : "text-[#3758F9] hover:bg-[#F4F5F7]"
                }`}
              >
                <span>+ New Project</span>
                <span className="text-[10.5px] opacity-70">Setup details</span>
              </DropdownMenu.Item>

              {activeProject && (
                <DropdownMenu.Item
                  data-testid="menu-edit-project"
                  onSelect={() => onOpenEditProject(activeProject)}
                  className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-[12.5px] font-medium outline-none transition-colors ${
                    isDark ? "hover:bg-[#2C2C2C]" : "hover:bg-[#F4F5F7]"
                  }`}
                >
                  <span>Edit Project Details</span>
                  <span className="text-[10.5px] opacity-60">Info &amp; notes</span>
                </DropdownMenu.Item>
              )}

              <DropdownMenu.Item
                data-testid="menu-all-projects"
                onSelect={onOpenAllProjects}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-[12.5px] font-medium outline-none transition-colors ${
                  isDark ? "hover:bg-[#2C2C2C]" : "hover:bg-[#F4F5F7]"
                }`}
              >
                <span>Manage All Projects</span>
                <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#3758F9]">
                  {projects.length}
                </span>
              </DropdownMenu.Item>

              {projects.length > 0 && (
                <>
                  <DropdownMenu.Separator
                    className={`my-1 h-px ${isDark ? "bg-[#303030]" : "bg-[#E2E8F0]"}`}
                  />
                  <div className="max-h-56 overflow-y-auto py-0.5">
                    {projects.map((proj) => {
                      const isActive = proj.id === activeProject?.id;
                      const accent = proj.config.settings.customTheme?.accent ?? "#3758F9";
                      return (
                        <DropdownMenu.Item
                          key={proj.id}
                          onSelect={() => onSwitchProject(proj.id)}
                          className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-[12.5px] outline-none transition-colors ${
                            isActive
                              ? "bg-[#3758F9]/12 font-semibold text-[#3758F9]"
                              : isDark
                              ? "hover:bg-[#2C2C2C]"
                              : "hover:bg-[#F4F5F7]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: accent }}
                            />
                            <span className="truncate">{proj.name}</span>
                          </div>
                          <span className="shrink-0 text-[10.5px] opacity-60">
                            {proj.config.sections.length}s
                          </span>
                        </DropdownMenu.Item>
                      );
                    })}
                  </div>
                </>
              )}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        {/* Generate Multi-Website Button */}
        <button
          type="button"
          data-testid="open-generate-btn"
          onClick={onOpenGenerate}
          className={`inline-flex h-[42px] shrink-0 items-center gap-1.5 rounded-[12px] border px-3.5 text-[13px] font-semibold transition-colors ${
            isDark
              ? "border-[#3B82F6]/40 bg-[#1E293B] text-[#93C5FD] hover:bg-[#26354C]"
              : "border-[#3758F9]/25 bg-[#EEF2FF] text-[#3758F9] hover:bg-[#E0E7FF]"
          }`}
        >
          <svg
            viewBox="0 0 18 18"
            fill="none"
            className="h-3.5 w-3.5 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M9 1.75L10.65 6.35L15.25 8L10.65 9.65L9 14.25L7.35 9.65L2.75 8L7.35 6.35L9 1.75Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          <span>Generate</span>
        </button>

        {/* Shuffle All Primary Action */}
        <button
          type="button"
          onClick={onShuffleAll}
          className="inline-flex h-[42px] shrink-0 items-center gap-2 rounded-[12px] bg-[#3758F9] px-3.5 text-[13px] font-semibold text-white shadow-[0_2px_8px_rgba(55,88,249,0.28)] transition-colors hover:bg-[#2847E0]"
        >
          <Image src="/assets/editor/shuffle.svg" alt="" width={14} height={14} unoptimized />
          <span className="hidden 2xl:inline">Shuffle All</span>
          <span className="2xl:hidden">Shuffle</span>
        </button>

        {/* Replay Animations Button */}
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <button
              type="button"
              onClick={onReplayAnimations}
              aria-label="Replay animations"
              className={`inline-flex h-[42px] shrink-0 items-center gap-2 rounded-[12px] px-3 text-[13px] font-medium transition-colors ${pillContainerCls} ${
                isDark ? "text-[#DFDFDF] hover:text-white" : "text-[#161E2E] hover:text-[#3758F9]"
              }`}
            >
              <i className="icon-history text-[14px]" />
              <span className="hidden 2xl:inline">Replay</span>
            </button>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content sideOffset={6} className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md">
              Replay animations
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        {/* Right-aligned Preview + Export / Import Group */}
        <div className="ml-auto flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onPreviewNewTab}
            className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors ${
              isDark ? "text-[#DFDFDF] hover:text-white" : "text-[#3758F9] hover:text-[#2847E0]"
            }`}
          >
            <span>
              Preview<span className="hidden 2xl:inline"> in new tab</span>
            </span>
            <i className="icon-link-ext text-[13px]" />
          </button>

          {/* Export Group Pill */}
          <div className={`inline-flex h-[42px] items-center rounded-[12px] p-1 ${pillContainerCls}`}>
            <button
              type="button"
              onClick={onOpenExport}
              className="inline-flex h-[34px] items-center rounded-[8px] bg-[#3758F9] px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2847E0]"
            >
              Export
            </button>

            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  aria-label="Export formats"
                  className={`ml-1 flex h-[34px] items-center gap-1.5 rounded-[8px] px-2 text-[12px] font-semibold transition-colors ${
                    isDark ? "text-[#DFDFDF] hover:bg-[#333333]" : "text-[#536387] hover:bg-[#F4F5F7]"
                  }`}
                >
                  <NextJsFormatIcon width={14} height={14} />
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px]" />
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
                  {EXPORT_FORMATS.map(({ id, label, Icon }) => (
                    <DropdownMenu.Item
                      key={id}
                      onSelect={(e) => e.preventDefault()}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] font-medium outline-none transition-colors ${
                        isDark
                          ? "text-[#DFDFDF] hover:bg-[#2C2C2C] hover:text-white"
                          : "text-[#161E2E] hover:bg-[#F4F5F7]"
                      }`}
                    >
                      <Icon width={14} height={14} />
                      <span>{label}</span>
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        </div>
      </header>
    </Tooltip.Provider>
  );
}
