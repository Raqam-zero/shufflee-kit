"use client";

import React from "react";
import Image from "next/image";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Tooltip from "@radix-ui/react-tooltip";
import { EditorThemeMode } from "@/types/shufflekit";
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
  onChangeTheme: (theme: EditorThemeMode) => void;
  onShuffleAll: () => void;
  onReplayAnimations: () => void;
  onPreviewNewTab: () => void;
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
  onChangeTheme,
  onShuffleAll,
  onReplayAnimations,
  onPreviewNewTab,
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
        {/* Editor Shell Theme Switcher */}
        <div
          className={`inline-flex items-center rounded-[12px] p-1 ${pillContainerCls}`}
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
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-[8px] ${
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
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-[8px] ${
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
              <Tooltip.Content sideOffset={6} className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1 text-[11px] font-medium text-white shadow-md">
                Dark shell
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </div>

        {/* Shuffle All Primary Action */}
        <button
          type="button"
          onClick={onShuffleAll}
          className="inline-flex h-[42px] items-center gap-2 rounded-[12px] bg-[#3758F9] px-4 text-[13.5px] font-semibold text-white shadow-[0_2px_8px_rgba(55,88,249,0.28)] transition-colors hover:bg-[#2847E0]"
        >
          <Image src="/assets/editor/shuffle.svg" alt="" width={14} height={14} unoptimized />
          <span>Shuffle All</span>
        </button>

        {/* Replay Animations Button */}
        <button
          type="button"
          onClick={onReplayAnimations}
          className={`inline-flex h-[42px] items-center gap-2 rounded-[12px] px-3.5 text-[13px] font-medium transition-colors ${pillContainerCls} ${
            isDark ? "text-[#DFDFDF] hover:text-white" : "text-[#161E2E] hover:text-[#3758F9]"
          }`}
        >
          <i className="icon-history text-[14px]" />
          <span className="hidden xl:inline">Replay animations</span>
          <span className="xl:hidden">Replay</span>
        </button>

        {/* Right-aligned Preview + Export / Import Group */}
        <div className="ml-auto flex items-center gap-3">
          <button
            type="button"
            onClick={onPreviewNewTab}
            className={`inline-flex items-center gap-1.5 text-[13.5px] font-medium transition-colors ${
              isDark ? "text-[#DFDFDF] hover:text-white" : "text-[#3758F9] hover:text-[#2847E0]"
            }`}
          >
            <span>
              Preview<span className="hidden xl:inline"> in new tab</span>
            </span>
            <i className="icon-link-ext text-[13px]" />
          </button>

          {/* Export Group Pill */}
          <div className={`inline-flex h-[42px] items-center rounded-[12px] p-1 ${pillContainerCls}`}>
            <button
              type="button"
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
