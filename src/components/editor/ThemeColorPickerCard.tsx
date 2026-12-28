"use client";

import React, { useState } from "react";
import { ColorPicker, ColorPickerPanel } from "@/components/reui/color-picker";
import { Card, CardContent } from "@/components/ui/card";
import { resolveActiveTheme } from "@/lib/tokens";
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
  const [activeRole, setActiveRole] = useState<ThemeColorRole>("accent");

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

  const activeValue =
    activeRole === "button"
      ? (currentTheme.button ?? currentTheme.accent)
      : currentTheme[activeRole];

  const handleColorChange = (nextColor: string | null) => {
    if (!nextColor) return;
    const next: CustomThemeColors = {
      ...currentTheme,
      [activeRole]: nextColor,
    };
    if (activeRole === "accent" && !settings.customTheme?.button) {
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
    <Card size="sm" className="w-full shadow-none">
      <CardContent className="space-y-2.5 px-2.5">
        {/* Theme Color Roles: Primary, Buttons, Background, Surface, Text */}
        <div className="grid grid-cols-2 gap-1">
          {ROLE_LABELS.map((role, idx) => {
            const selected = activeRole === role.id;
            const roleColor =
              role.id === "button"
                ? (currentTheme.button ?? currentTheme.accent)
                : currentTheme[role.id];
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setActiveRole(role.id)}
                title={`Customize ${role.label} color`}
                className={`flex items-center gap-1.5 rounded-md border px-2 py-1 text-[10.5px] font-semibold transition-colors ${
                  idx === ROLE_LABELS.length - 1 ? "col-span-2" : ""
                } ${
                  selected
                    ? "border-[#3758F9] bg-[#3758F9]/12 text-[#3758F9]"
                    : isDarkEditor
                      ? "border-[#333333] bg-[#1F1F1F] text-[#B5B5B5] hover:border-[#4A4A4A]"
                      : "border-[#E4EAEE] bg-white text-[#475569] hover:border-[#CBD5E1]"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                  style={{ backgroundColor: roleColor }}
                />
                <span className="truncate">{role.label}</span>
              </button>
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

        {/* ReUI @reui/c-color-picker-1 Inline Panel */}
        <ColorPicker
          value={activeValue}
          onValueChange={handleColorChange}
          alpha
          swatches={SWATCHES}
          aria-label={`Color theme ${activeRole}`}
        >
          <ColorPickerPanel className="w-full max-w-full [&_[data-slot=color-picker-swatches]]:[--color-picker-swatch-size:1.25rem]" />
        </ColorPicker>
      </CardContent>
    </Card>
  );
}
