"use client";

import React from "react";
import Image from "next/image";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Tooltip from "@radix-ui/react-tooltip";
import { EditorThemeMode, ShuffleProject } from "@/types/shufflekit";
import {
  GridViewIcon,
  HtmlFormatIcon,
  JsxFormatIcon,
  LaravelFormatIcon,
  NextJsFormatIcon,
  PugFormatIcon,
  SymfonyFormatIcon,
  TailwindSlidersIcon,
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
  onOpenMobileInspector?: () => void;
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
  onOpenMobileInspector,
}: TopToolbarProps) {
  const isDark = theme === "dark";

  const surfaceCls = isDark
    ? "border border-[#2E2E2E] bg-[#242424]"
    : "border border-[#E4EAEE] bg-white shadow-[0_1px_2px_rgba(166,175,195,0.18)]";

  const pillBtnActiveCls = isDark
    ? "bg-[#383838] text-white"
    : "bg-[#F4F5F7] text-[#3758F9]";

  const pillBtnIdleCls = isDark
    ? "text-[#8C8C8C] hover:text-white"
    : "text-[#536387] hover:text-[#161E2E]";

  const secondaryActionCls = `inline-flex h-[36px] xl:h-[38px] shrink-0 items-center gap-1.5 rounded-[10px] px-2.5 xl:px-3 text-[12px] xl:text-[12.5px] font-semibold transition-colors ${surfaceCls} ${
    isDark
      ? "text-[#E5E5E5] hover:border-[#404040] hover:bg-[#2B2B2B]"
      : "text-[#161E2E] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
  }`;

  return (
    <Tooltip.Provider delayDuration={250}>
      <header className="main__menu flex h-[64px] shrink-0 items-center gap-1.5 xl:gap-2 px-3 xl:px-5">
        {/* Editor Shell Theme Switcher */}
        <div
          className={`inline-flex h-[36px] xl:h-[38px] shrink-0 items-center rounded-[10px] p-1 ${surfaceCls}`}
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
                className={`flex h-[26px] xl:h-[28px] w-[28px] xl:w-[30px] items-center justify-center rounded-[7px] transition-colors ${
                  theme === "light" ? pillBtnActiveCls : pillBtnIdleCls
                }`}
              >
                <Image
                  src={isDark ? "/assets/icons/light-on-gray.svg" : "/assets/icons/light-on-light.svg"}
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
              >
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
                className={`flex h-[26px] xl:h-[28px] w-[28px] xl:w-[30px] items-center justify-center rounded-[7px] transition-colors ${
                  theme === "dark" ? pillBtnActiveCls : pillBtnIdleCls
                }`}
              >
                <Image
                  src={isDark ? "/assets/icons/dark-on-gray.svg" : "/assets/icons/dark-on-light.svg"}
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
              >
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
              className={`inline-flex h-[36px] xl:h-[38px] max-w-[118px] lg:max-w-[168px] shrink-0 items-center gap-1.5 xl:gap-2 rounded-[10px] px-2.5 xl:px-3 text-[12px] xl:text-[12.5px] font-semibold transition-colors ${surfaceCls} ${
                isDark
                  ? "text-[#E5E5E5] hover:border-[#404040]"
                  : "text-[#161E2E] hover:border-[#CBD5E1]"
              }`}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                style={{
                  backgroundColor:
                    activeProject?.config.settings.customTheme?.accent ?? "#3758F9",
                }}
              />
              <span className="truncate">
                {activeProject ? activeProject.name : "Projects"}
              </span>
              {projects.length > 0 && (
                <span className="hidden lg:inline-flex shrink-0 rounded-full bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#3758F9]">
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

        <span
          aria-hidden="true"
          className={`hidden xl:inline-block h-5 w-px shrink-0 ${
            isDark ? "bg-[#2E2E2E]" : "bg-[#E2E8F0]"
          }`}
        />

        {/* Shuffle All Primary Action */}
        <button
          type="button"
          onClick={onShuffleAll}
          className="inline-flex h-[36px] xl:h-[38px] shrink-0 items-center gap-1.5 xl:gap-2 rounded-[10px] bg-[#3758F9] px-3 xl:px-3.5 text-[12px] xl:text-[12.5px] font-semibold text-white shadow-[0_2px_6px_rgba(55,88,249,0.24)] transition-colors hover:bg-[#2847E0]"
        >
          <Image src="/assets/editor/shuffle.svg" alt="" width={13} height={13} unoptimized />
          <span className="hidden xl:inline">Shuffle All</span>
          <span className="xl:hidden">Shuffle</span>
        </button>

        {/* Batch Generate Multi-Website Button (clean system style, no AI sparkle icon) */}
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <button
              type="button"
              data-testid="open-generate-btn"
              onClick={onOpenGenerate}
              aria-label="Generate multi-website batch"
              className={secondaryActionCls}
            >
              <GridViewIcon width={14} height={14} className="text-[#3758F9]" />
              <span className="hidden lg:inline">Generate</span>
            </button>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              sideOffset={6}
              className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
            >
              Generate multi-website batch
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        {/* Replay Animations Button */}
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <button
              type="button"
              onClick={onReplayAnimations}
              aria-label="Replay animations"
              className={secondaryActionCls}
            >
              <i className="icon-history text-[13px] opacity-80" />
              <span className="hidden lg:inline">Replay</span>
            </button>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              sideOffset={6}
              className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
            >
              Replay section animations
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        {/* Right-aligned Responsive Customize + Preview + Export Group */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 xl:gap-2">
          {onOpenMobileInspector && (
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  type="button"
                  onClick={onOpenMobileInspector}
                  aria-label="Open site style inspector"
                  className={`lg:hidden ${secondaryActionCls}`}
                >
                  <TailwindSlidersIcon width={15} height={15} className="text-[#3758F9]" />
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

          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                type="button"
                onClick={onPreviewNewTab}
                aria-label="Preview in new tab"
                className={secondaryActionCls}
              >
                <span className="hidden lg:inline">Preview</span>
                <i className="icon-link-ext text-[12px] text-[#3758F9]" />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
              >
                Open preview in new tab
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>

          {/* Export Group Pill */}
          <div className={`inline-flex h-[36px] xl:h-[38px] items-center rounded-[10px] p-1 ${surfaceCls}`}>
            <button
              type="button"
              onClick={onOpenExport}
              className="inline-flex h-[26px] xl:h-[28px] items-center rounded-[7px] bg-[#3758F9] px-2.5 xl:px-3 text-[12px] xl:text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2847E0]"
            >
              Export
            </button>

            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  aria-label="Export formats"
                  className={`hidden sm:flex ml-0.5 h-[26px] xl:h-[28px] items-center gap-1 rounded-[7px] px-1.5 xl:px-2 text-[12px] font-semibold transition-colors ${
                    isDark ? "text-[#DFDFDF] hover:bg-[#333333]" : "text-[#536387] hover:bg-[#F4F5F7]"
                  }`}
                >
                  <NextJsFormatIcon width={13} height={13} />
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
