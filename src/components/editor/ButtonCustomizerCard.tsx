"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as Select from "@radix-ui/react-select";
import * as Switch from "@radix-ui/react-switch";
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerPanel,
} from "@/components/reui/color-picker";
import { PopoverTrigger } from "@/components/ui/popover";
import {
  BUTTON_HOVER_ANIMS,
  BUTTON_SHADOWS,
  BUTTON_SHAPES,
  BUTTON_TEXT_CASES,
  BUTTON_VARIANTS,
  BUTTON_WEIGHTS,
  buildTokenStyle,
  computeContrastColor,
  ensureContrastColor,
  getCanvasButtonDataAttrs,
  getContrastRatio,
  resolveActiveTheme,
  resolveButtonSystem,
} from "@/lib/tokens";
import {
  ButtonHoverAnimId,
  ButtonShadowId,
  ButtonShapeId,
  ButtonTextCaseId,
  ButtonVariantId,
  ButtonWeightId,
  EditorThemeMode,
  SingleButtonStyle,
  SiteSettings,
} from "@/types/shufflekit";

const SWATCHES = [
  "#efd915",
  "#c8ff2e",
  "#ff5a1f",
  "#e11d48",
  "#2563eb",
  "#10b981",
  "#ffffff",
  "#000000",
];

interface ButtonCustomizerCardProps {
  editorTheme: EditorThemeMode;
  settings: SiteSettings;
  onUpdateSettings: (partial: Partial<SiteSettings>) => void;
}

export function ButtonCustomizerCard({
  editorTheme,
  settings,
  onUpdateSettings,
}: ButtonCustomizerCardProps) {
  const isDark = editorTheme === "dark";
  const [activeRole, setActiveRole] = useState<ButtonVariantId>("primary");
  const [openColorKey, setOpenColorKey] = useState<"bg" | "text" | "border" | null>(
    null
  );

  const buttonSystem = useMemo(() => resolveButtonSystem(settings), [settings]);
  const roleStyle = buttonSystem[activeRole];
  const activeRoleMeta =
    BUTTON_VARIANTS.find((v) => v.id === activeRole) ?? BUTTON_VARIANTS[0];
  const activeTheme = useMemo(() => resolveActiveTheme(settings), [settings]);
  const tokenStyle = useMemo(() => buildTokenStyle(settings), [settings]);
  const animAttrs = useMemo(() => getCanvasButtonDataAttrs(settings), [settings]);

  const effectiveButtonBg =
    roleStyle.bg === "transparent" ? activeTheme.tokens.bg : roleStyle.bg;
  const buttonContrastRatio = getContrastRatio(roleStyle.text, effectiveButtonBg);

  const latestSystemRef = useRef(buttonSystem);
  useEffect(() => {
    latestSystemRef.current = buttonSystem;
  }, [buttonSystem]);

  const updateRole = (patch: Partial<SingleButtonStyle>) => {
    const currentSys = latestSystemRef.current;
    const merged: SingleButtonStyle = {
      ...currentSys[activeRole],
      ...patch,
    };
    const nextEffBg = merged.bg === "transparent" ? activeTheme.tokens.bg : merged.bg;
    if (patch.bg !== undefined && patch.text === undefined) {
      if (getContrastRatio(merged.text, nextEffBg) < 4.5) {
        merged.text = computeContrastColor(nextEffBg);
      }
    } else if (patch.text !== undefined) {
      merged.text = ensureContrastColor(patch.text, nextEffBg, 4.5);
    }
    const nextSystem = {
      ...currentSys,
      [activeRole]: merged,
    };
    latestSystemRef.current = nextSystem;
    onUpdateSettings({ buttonSystem: nextSystem });
  };

  const labelCls = `mb-1.5 block text-[11.5px] font-semibold ${
    isDark ? "text-[#E5E5E5]" : "text-[#161E2E]"
  }`;

  const pillGroupBtn = (selected: boolean) =>
    `h-[28px] rounded-md text-[11px] font-semibold transition-colors ${
      selected
        ? "bg-[#3758F9] text-white"
        : isDark
        ? "border border-[#333333] bg-[#262626] text-[#A3A3A3] hover:text-white"
        : "border border-[#E4EAEE] bg-[#F8FAFC] text-[#475569] hover:text-[#161E2E]"
    }`;

  const previewLabel =
    activeRole === "primary"
      ? "Primary Action"
      : activeRole === "secondary"
      ? "Secondary CTA"
      : activeRole === "tertiary"
      ? "Tertiary Link"
      : activeRole === "header"
      ? "Join Today"
      : activeRole === "pill"
      ? "Strength Training"
      : "";

  const isUnified = roleStyle.enabled !== false;

  return (
    <div className="space-y-3">
      {/* 6-Role Button Type Selector (3x2 grid) */}
      <div
        className={`grid grid-cols-3 gap-1 rounded-lg p-1 ${
          isDark ? "bg-[#141414] border border-[#2C2C2C]" : "bg-[#F1F5F9]"
        }`}
      >
        {BUTTON_VARIANTS.map((v) => {
          const selected = activeRole === v.id;
          const roleUnified = buttonSystem[v.id].enabled !== false;
          return (
            <button
              key={v.id}
              type="button"
              data-testid={`btn-role-tab-${v.id}`}
              onClick={() => {
                setActiveRole(v.id);
                setOpenColorKey(null);
              }}
              className={`flex h-[28px] items-center justify-center gap-1.5 rounded-md px-1.5 text-[11px] font-semibold transition-colors ${
                selected
                  ? isDark
                    ? "bg-[#3758F9] text-white shadow-sm"
                    : "bg-white text-[#161E2E] shadow-sm"
                  : isDark
                  ? "text-[#8C8C8C] hover:text-white"
                  : "text-[#64748B] hover:text-[#161E2E]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  roleUnified
                    ? selected && isDark
                      ? "bg-emerald-300"
                      : "bg-emerald-500"
                    : "bg-slate-400/50"
                }`}
                title={roleUnified ? "Unified across site" : "Not unified"}
              />
              <span className="truncate">{v.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Unify Across Site Toggle + Section Coverage */}
      <div
        className={`rounded-lg border p-2.5 ${
          isDark
            ? "border-[#2D2D2D] bg-[#1A1A1A]"
            : "border-[#E4EAEE] bg-[#F8FAFC]"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className={`text-[12px] font-semibold ${
                  isDark ? "text-white" : "text-[#161E2E]"
                }`}
              >
                {activeRoleMeta.label}
              </span>
            </div>
            <p
              className={`mt-0.5 text-[10.5px] leading-snug ${
                isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
              }`}
            >
              {activeRoleMeta.desc}
            </p>
          </div>
          <Switch.Root
            checked={isUnified}
            onCheckedChange={(checked) => updateRole({ enabled: checked })}
            aria-label={`Unify ${activeRoleMeta.label} across site`}
            data-testid={`btn-unify-toggle-${activeRole}`}
            className={`relative h-[20px] w-[36px] shrink-0 cursor-pointer rounded-full transition-colors ${
              isUnified
                ? "bg-[#3758F9]"
                : isDark
                ? "bg-[#333333]"
                : "bg-[#CBD5E1]"
            }`}
          >
            <Switch.Thumb className="block h-[16px] w-[16px] translate-x-[2px] rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-[18px]" />
          </Switch.Root>
        </div>

        {/* Section coverage pills */}
        <div className="mt-2 flex flex-wrap items-center gap-1">
          <span
            className={`text-[9.5px] font-semibold uppercase tracking-wider ${
              isDark ? "text-[#737373]" : "text-[#94A3B8]"
            }`}
          >
            Sections:
          </span>
          {activeRoleMeta.usedIn.map((sec) => (
            <span
              key={sec}
              className={`rounded px-1.5 py-0.5 text-[9.5px] font-medium ${
                isDark
                  ? "bg-[#262626] text-[#A3A3A3]"
                  : "bg-white text-[#475569] border border-[#E2E8F0]"
              }`}
            >
              {sec}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Live Hover Preview Box */}
      <div
        {...animAttrs}
        style={tokenStyle}
        className="sk-canvas relative flex min-h-[68px] items-center justify-center rounded-lg border border-black/10 p-3 dark:border-white/10"
      >
        <span
          className="absolute right-1.5 top-1 rounded px-1 py-0.5 font-mono text-[9.5px] font-semibold"
          style={{
            backgroundColor: "var(--color-surface)",
            color:
              buttonContrastRatio >= 4.5
                ? "#10b981"
                : buttonContrastRatio >= 3.0
                ? "#f59e0b"
                : "#ef4444",
          }}
        >
          {buttonContrastRatio.toFixed(1)}:1 {buttonContrastRatio >= 4.5 ? "AA" : "UI"}
        </span>
        {activeRole === "icon" ? (
          <button
            type="button"
            data-sk-btn="icon"
            data-testid={`btn-live-preview-${activeRole}`}
            aria-label="Preview icon button"
            className="inline-flex h-10 w-10 items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            data-sk-btn={activeRole}
            data-testid={`btn-live-preview-${activeRole}`}
            className={`inline-flex items-center gap-2 cursor-pointer ${
              activeRole === "pill"
                ? "px-3.5 py-1.5 text-[11.5px]"
                : activeRole === "header"
                ? "px-3.5 py-1.5 text-[12px]"
                : "px-4 py-2 text-[12px]"
            }`}
          >
            <span>{previewLabel}</span>
            {activeRole !== "pill" &&
              (roleStyle.hoverAnim === "circle-badge" ? (
                <span
                  data-sk-btn-badge=""
                  style={{
                    backgroundColor: roleStyle.text,
                    color:
                      roleStyle.bg === "transparent" ? "var(--color-bg)" : roleStyle.bg,
                  }}
                  className="inline-flex h-5 w-5 items-center justify-center text-[10px]"
                >
                  <svg viewBox="0 0 14 14" fill="none" className="h-3 w-3" aria-hidden="true">
                    <path
                      d="M3 11L11 3M11 3H5.5M11 3V8.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              ) : (
                <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                  <path
                    d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ))}
          </button>
        )}
      </div>

      {/* Fill, Text & Border Color Pickers */}
      <div className="space-y-1.5">
        {(
          [
            { key: "bg", label: "Fill Color", value: roleStyle.bg },
            { key: "text", label: "Text Color", value: roleStyle.text },
            { key: "border", label: "Border Color", value: roleStyle.border },
          ] as const
        ).map((item) => {
          const isOpen = openColorKey === item.key;
          const pickerValue = item.value === "transparent" ? "#000000" : item.value;
          return (
            <ColorPicker
              key={item.key}
              value={pickerValue}
              swatches={SWATCHES}
              open={isOpen}
              onOpenChange={(open) => setOpenColorKey(open ? item.key : null)}
              onValueChange={(nextColor) => {
                if (!nextColor) return;
                updateRole({ [item.key]: nextColor });
              }}
            >
              <PopoverTrigger asChild>
                <button
                  type="button"
                  data-testid={`btn-color-${activeRole}-${item.key}`}
                  className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
                    isOpen
                      ? "border-[#3758F9]"
                      : isDark
                      ? "border-[#303030] bg-[#242424] hover:border-[#404040]"
                      : "border-[#E4EAEE] bg-[#F8FAFC] hover:border-[#CBD5E1]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-4 w-4 shrink-0 rounded border border-black/15"
                      style={{
                        backgroundColor:
                          item.value === "transparent" ? "transparent" : item.value,
                        backgroundImage:
                          item.value === "transparent"
                            ? "linear-gradient(45deg, #cbd5e1 25%, transparent 25%, transparent 75%, #cbd5e1 75%), linear-gradient(45deg, #cbd5e1 25%, transparent 25%, transparent 75%, #cbd5e1 75%)"
                            : undefined,
                        backgroundSize: "6px 6px",
                        backgroundPosition: "0 0, 3px 3px",
                      }}
                    />
                    <span className="text-[11.5px] font-medium">{item.label}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase text-[#64748B]">
                    {item.value === "transparent" ? "none" : item.value}
                  </span>
                </button>
              </PopoverTrigger>
              <ColorPickerContent
                align="end"
                side="left"
                sideOffset={10}
                className={`w-[264px] p-3 ${
                  isDark
                    ? "dark-mode bg-[#262626] text-white ring-[#3A3A3A]"
                    : "bg-white text-[#161E2E] ring-[#E4EAEE]"
                }`}
              >
                <ColorPickerPanel className="w-full max-w-full [&_[data-slot=color-picker-swatches]]:[--color-picker-swatch-size:1.35rem]" />
                {item.key === "bg" && (
                  <button
                    type="button"
                    onClick={() => {
                      updateRole({ bg: "transparent" });
                      setOpenColorKey(null);
                    }}
                    className="mt-2 w-full rounded-md border border-black/10 py-1 text-[11px] font-semibold text-[#64748B] hover:bg-black/5 dark:border-white/10"
                  >
                    Use Transparent Fill
                  </button>
                )}
              </ColorPickerContent>
            </ColorPicker>
          );
        })}
      </div>

      {/* Shape (Pill / Rounded / Sharp) */}
      <div>
        <span className={labelCls}>Shape</span>
        <div className="grid grid-cols-3 gap-1">
          {BUTTON_SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              data-testid={`btn-shape-${s.id}`}
              onClick={() => updateRole({ shape: s.id as ButtonShapeId })}
              className={pillGroupBtn(roleStyle.shape === s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Border Width */}
      <div>
        <span className={labelCls}>Border Width</span>
        <div className="grid grid-cols-4 gap-1">
          {([0, 1, 1.5, 2] as const).map((bw) => (
            <button
              key={bw}
              type="button"
              data-testid={`btn-border-${bw}`}
              onClick={() => updateRole({ borderWidth: bw })}
              className={pillGroupBtn(roleStyle.borderWidth === bw)}
            >
              {bw === 0 ? "None" : `${bw}px`}
            </button>
          ))}
        </div>
      </div>

      {/* Typography: Weight & Text Case (hidden for icon-only buttons) */}
      {activeRole !== "icon" && (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className={labelCls}>Weight</span>
            <div className="grid grid-cols-3 gap-1">
              {BUTTON_WEIGHTS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  data-testid={`btn-weight-${w.id}`}
                  onClick={() => updateRole({ fontWeight: w.id as ButtonWeightId })}
                  className={pillGroupBtn((roleStyle.fontWeight ?? "600") === w.id)}
                >
                  {w.id}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className={labelCls}>Text Case</span>
            <div className="grid grid-cols-2 gap-1">
              {BUTTON_TEXT_CASES.map((tc) => (
                <button
                  key={tc.id}
                  type="button"
                  data-testid={`btn-case-${tc.id}`}
                  onClick={() => updateRole({ textCase: tc.id as ButtonTextCaseId })}
                  className={pillGroupBtn((roleStyle.textCase ?? "normal") === tc.id)}
                >
                  {tc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Shadow / Elevation */}
      <div>
        <span className={labelCls}>Shadow</span>
        <div className="grid grid-cols-4 gap-1">
          {BUTTON_SHADOWS.map((sh) => (
            <button
              key={sh.id}
              type="button"
              data-testid={`btn-shadow-${sh.id}`}
              onClick={() => updateRole({ shadow: sh.id as ButtonShadowId })}
              className={pillGroupBtn((roleStyle.shadow ?? "none") === sh.id)}
            >
              {sh.label}
            </button>
          ))}
        </div>
      </div>

      {/* Per-Role Hover Animation */}
      <div>
        <span className={labelCls}>Hover Animation</span>
        <Select.Root
          value={roleStyle.hoverAnim}
          onValueChange={(v) => updateRole({ hoverAnim: v as ButtonHoverAnimId })}
        >
          <Select.Trigger
            aria-label={`${activeRole} hover animation`}
            data-testid={`btn-anim-select-${activeRole}`}
            className={`flex h-[34px] w-full items-center justify-between rounded-lg border px-3 text-[12px] font-medium focus:border-[#3758F9] focus:outline-none ${
              isDark
                ? "border-[#333333] bg-[#262626] text-white"
                : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E]"
            }`}
          >
            <Select.Value />
            <Select.Icon>
              <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B]" />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={4}
              className={`z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border p-1 shadow-lg ${
                isDark
                  ? "border-[#333333] bg-[#262626] text-white"
                  : "border-[#E4EAEE] bg-white text-[#161E2E]"
              }`}
            >
              <Select.Viewport>
                {BUTTON_HOVER_ANIMS.map((anim) => (
                  <Select.Item
                    key={anim.id}
                    value={anim.id}
                    className="flex cursor-pointer flex-col rounded px-2.5 py-1.5 text-[12px] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                  >
                    <Select.ItemText>{anim.label}</Select.ItemText>
                    <span className="text-[10px] opacity-70">{anim.desc}</span>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>
    </div>
  );
}
