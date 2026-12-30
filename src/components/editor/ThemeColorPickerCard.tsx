"use client";

import React, { useState } from "react";
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerPanel,
} from "@/components/reui/color-picker";
import { PopoverTrigger } from "@/components/ui/popover";
import {
  computeContrastColor,
  ensureContrastColor,
  getContrastRatio,
  getRelativeLuminance,
  mixColors,
  resolveActiveTheme,
} from "@/lib/tokens";
import {
  CustomThemeColors,
  EditorThemeMode,
  SiteSettings,
  ThemeColorRole,
} from "@/types/shufflekit";

const SWATCHES = [
  "#efd915",
  "#c8ff2e",
  "#e11d48",
  "#d4a359",
  "#2563eb",
  "#10b981",
  "#8b5cf6",
  "#f97316",
];

const ROLE_LABELS: { id: ThemeColorRole; label: string }[] = [
  { id: "accent", label: "Primary" },
  { id: "button", label: "Buttons" },
  { id: "bg", label: "Background" },
  { id: "surface", label: "Surface" },
  { id: "text", label: "Text" },
];

interface ThemeColorPickerCardProps {
  editorTheme: EditorThemeMode;
  settings: SiteSettings;
  onUpdateSettings: (partial: Partial<SiteSettings>) => void;
}

export function ThemeColorPickerCard({
  editorTheme,
  settings,
  onUpdateSettings,
}: ThemeColorPickerCardProps) {
  const isDarkEditor = editorTheme === "dark";
  const [openRole, setOpenRole] = useState<ThemeColorRole | null>(null);

  const resolved = resolveActiveTheme(settings);
  const currentTheme: CustomThemeColors = {
    mode: resolved.mode,
    bg: resolved.tokens.bg,
    surface: resolved.tokens.surface,
    text: resolved.tokens.text,
    muted: resolved.tokens.muted,
    accent: resolved.tokens.accent,
    button: resolved.tokens.button,
  };

  const textBgRatio = getContrastRatio(currentTheme.text, currentTheme.bg);
  const accentBgRatio = getContrastRatio(
    ensureContrastColor(currentTheme.accent, currentTheme.bg, 4.5),
    currentTheme.bg
  );
  const buttonColor = currentTheme.button ?? currentTheme.accent;
  const btnRatio = getContrastRatio(
    computeContrastColor(buttonColor),
    buttonColor
  );

  const handleColorChange = (roleId: ThemeColorRole, nextColor: string | null) => {
    if (!nextColor) return;
    const next: CustomThemeColors = {
      ...currentTheme,
      [roleId]: nextColor,
    };

    if (roleId === "bg") {
      const lum = getRelativeLuminance(nextColor);
      const isLightNext = lum > 0.35;
      next.mode = isLightNext ? "light" : "dark";
      if (getContrastRatio(next.text, nextColor) < 4.5) {
        next.text = isLightNext ? "#111318" : "#ffffff";
      }
      if (getContrastRatio(next.surface, nextColor) < 1.05) {
        next.surface = isLightNext ? "#ffffff" : mixColors("#ffffff", nextColor, 0.08);
      }
      next.muted = mixColors(next.text, nextColor, 0.68);
    } else if (roleId === "text") {
      next.text = ensureContrastColor(nextColor, next.bg, 4.5);
      next.muted = mixColors(next.text, next.bg, 0.68);
    } else if (roleId === "accent" && !settings.customTheme?.button) {
      next.button = nextColor;
    }

    onUpdateSettings({ customTheme: next });
  };

  const handleModeSwitch = (nextMode: "dark" | "light") => {
    if (nextMode === currentTheme.mode) return;
    const next: CustomThemeColors =
      nextMode === "dark"
        ? {
            mode: "dark",
            bg: "#000000",
            surface: "#1a1a1a",
            text: "#ffffff",
            muted: "#989898",
            accent: currentTheme.accent,
            button: currentTheme.button,
          }
        : {
            mode: "light",
            bg: "#FAFAFA",
            surface: "#FFFFFF",
            text: "#111318",
            muted: "#525866",
            accent: currentTheme.accent,
            button: currentTheme.button,
          };
    onUpdateSettings({ customTheme: next });
  };

  return (
    <div className="space-y-2.5">
        {/* Live WCAG Contrast Telemetry Strip */}
        <div
          className={`flex items-center justify-between rounded-md border px-2 py-1 text-[10px] font-semibold ${
            isDarkEditor
              ? "border-[#2D2D2D] bg-[#161616] text-[#A3A3A3]"
              : "border-[#E4EAEE] bg-[#F8FAFC] text-[#64748B]"
          }`}
          data-testid="wcag-theme-status"
        >
          <span>Contrast Guard</span>
          <span className="flex items-center gap-1.5 font-mono">
            <span className="text-emerald-500">Tx {textBgRatio.toFixed(1)}:1</span>
            <span>·</span>
            <span className="text-emerald-500">Ac {accentBgRatio.toFixed(1)}:1</span>
            <span>·</span>
            <span className="text-emerald-500">Btn {btnRatio.toFixed(1)}:1</span>
          </span>
        </div>
        {/* Theme Color Role Cards: click any card to open its ColorPicker Popover */}
        <div className="space-y-1.5">
          {ROLE_LABELS.map((role) => {
            const isOpen = openRole === role.id;
            const roleColor =
              role.id === "button"
                ? (currentTheme.button ?? currentTheme.accent)
                : currentTheme[role.id];

            return (
              <ColorPicker
                key={role.id}
                value={roleColor}
                onValueChange={(nextColor) => handleColorChange(role.id, nextColor)}
                open={isOpen}
                onOpenChange={(next) =>
                  setOpenRole((prev) =>
                    next ? role.id : prev === role.id ? null : prev
                  )
                }
                alpha
                swatches={SWATCHES}
                aria-label={`${role.label} color`}
              >
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    data-color-role={role.id}
                    title={`Customize ${role.label} color`}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                      isOpen
                        ? "border-[#3758F9] bg-[#3758F9]/12 text-[#3758F9]"
                        : isDarkEditor
                          ? "border-[#333333] bg-[#1F1F1F] text-[#E5E5E5] hover:border-[#4A4A4A]"
                          : "border-[#E4EAEE] bg-white text-[#1E293B] hover:border-[#CBD5E1]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-4 w-4 shrink-0 rounded border border-black/15 shadow-sm"
                        style={{ backgroundColor: roleColor }}
                      />
                      <span className="truncate text-[11.5px] font-semibold">
                        {role.label}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase opacity-70">
                      {roleColor}
                    </span>
                  </button>
                </PopoverTrigger>

                <ColorPickerContent
                  side="left"
                  align="start"
                  sideOffset={12}
                  collisionPadding={12}
                  onInteractOutside={(event) => {
                    const target = event.target as HTMLElement | null;
                    if (target?.closest?.("[data-color-role]")) {
                      event.preventDefault();
                    }
                  }}
                  className={`w-[272px] p-3 ${
                    isDarkEditor
                      ? "dark-mode bg-[#262626] text-white ring-[#3A3A3A]"
                      : "bg-white text-[#161E2E] ring-[#E4EAEE]"
                  }`}
                >
                  <div
                    className={`mb-1 flex items-center justify-between border-b pb-2 ${
                      isDarkEditor ? "border-[#363636]" : "border-[#EEF1F4]"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-[11.5px] font-semibold">
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: roleColor }}
                      />
                      {role.label}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase opacity-70">
                      {roleColor}
                    </span>
                  </div>
                  <ColorPickerPanel className="w-full max-w-full [&_[data-slot=color-picker-swatches]]:[--color-picker-swatch-size:1.35rem]" />
                </ColorPickerContent>
              </ColorPicker>
            );
          })}
        </div>

        {/* Light / Dark Base Mode Toggle */}
        <div
          className={`grid grid-cols-2 rounded-md border p-0.5 text-[10.5px] font-semibold ${
            isDarkEditor
              ? "border-[#333333] bg-[#1A1A1A]"
              : "border-[#E4EAEE] bg-white"
          }`}
        >
          <button
            type="button"
            onClick={() => handleModeSwitch("dark")}
            className={`rounded py-1 transition-colors ${
              currentTheme.mode === "dark"
                ? "bg-[#3758F9] text-white"
                : isDarkEditor
                  ? "text-[#9A9A9A] hover:text-white"
                  : "text-[#64748B] hover:text-[#161E2E]"
            }`}
          >
            Dark Base
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch("light")}
            className={`rounded py-1 transition-colors ${
              currentTheme.mode === "light"
                ? "bg-[#3758F9] text-white"
                : isDarkEditor
                  ? "text-[#9A9A9A] hover:text-white"
                  : "text-[#64748B] hover:text-[#161E2E]"
            }`}
          >
            Light Base
          </button>
        </div>
      </div>
  );
}
