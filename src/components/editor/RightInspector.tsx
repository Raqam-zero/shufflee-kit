"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import * as Select from "@radix-ui/react-select";
import * as Slider from "@radix-ui/react-slider";
import {
  FONT_PAIRINGS,
  HEADER_OVERLAY_PRESETS,
  STRONGX_ANIMATIONS,
} from "@/lib/tokens";
import {
  EditorThemeMode,
  FontPairingId,
  HeaderOverlayStyleId,
  SiteSettings,
  StrongXAnimationId,
} from "@/types/shufflekit";
import { ThemeColorPickerCard } from "./ThemeColorPickerCard";
import { ButtonCustomizerCard } from "./ButtonCustomizerCard";

interface RightInspectorProps {
  theme: EditorThemeMode;
  settings: SiteSettings;
  onUpdateSettings: (partial: Partial<SiteSettings>) => void;
  onReplayAnimations: () => void;
}

export function RightInspector({
  theme,
  settings,
  onUpdateSettings,
  onReplayAnimations,
}: RightInspectorProps) {
  const isDark = theme === "dark";

  const labelCls = `mb-1 block text-[11px] font-medium ${
    isDark ? "text-[#A3A3A3]" : "text-[#64748B]"
  }`;

  return (
    <aside
      id="content-sidebar-menu"
      className={`hidden lg:flex h-full w-[260px] shrink-0 flex-col border-l ${
        isDark
          ? "border-[#262626] bg-[#1D1D1D] text-[#DFDFDF]"
          : "border-[#E4EAEE] bg-white text-[#161E2E]"
      }`}
    >
      <div className="shuffle-scroll flex-1 overflow-y-auto px-4 py-4">
        <Accordion.Root
          type="multiple"
          defaultValue={["color-theme", "layout", "buttons", "animations"]}
          className="space-y-4"
        >
          {/* Accordion 1: Custom Color Theme (Primary, Buttons, Background, Surface, Text) */}
          <Accordion.Item value="color-theme">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between py-1 text-left outline-none focus:outline-none focus-visible:outline-none">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                  Color Theme
                </span>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{
                        backgroundColor: settings.customTheme?.accent ?? "#efd915",
                      }}
                    />
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{
                        backgroundColor:
                          settings.customTheme?.button ??
                          settings.customTheme?.accent ??
                          "#efd915",
                      }}
                    />
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{
                        backgroundColor: settings.customTheme?.bg ?? "#000000",
                      }}
                    />
                  </span>
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B] transition-transform duration-200 group-data-[state=open]:rotate-0" />
                </div>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2">
              {settings.customTheme && (
                <div className="mb-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ customTheme: undefined, themeId: "strongx" })}
                    className="text-[10.5px] font-semibold text-[#3758F9] hover:underline"
                  >
                    Reset colors
                  </button>
                </div>
              )}
              <ThemeColorPickerCard
                editorTheme={theme}
                settings={settings}
                onUpdateSettings={onUpdateSettings}
              />
            </Accordion.Content>
          </Accordion.Item>

          {/* Font Pairing Selector */}
          <div>
            <span className="mb-2 block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Font Pairing
            </span>
            <Select.Root
              value={settings.fontPairingId}
              onValueChange={(v) => onUpdateSettings({ fontPairingId: v as FontPairingId })}
            >
              <Select.Trigger
                aria-label="Font pairing"
                className={`flex h-[36px] w-full items-center justify-between rounded-lg border px-3 text-[12.5px] font-medium focus:border-[#3758F9] focus:outline-none ${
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
                    {FONT_PAIRINGS.map((fp) => (
                      <Select.Item
                        key={fp.id}
                        value={fp.id}
                        className="flex cursor-pointer flex-col rounded px-2.5 py-1.5 text-[12px] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                      >
                        <Select.ItemText>{fp.name}</Select.ItemText>
                        <span className="text-[10px] opacity-70">
                          Heading: {fp.headingLabel} · Body: {fp.bodyLabel}
                        </span>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>

          {/* Accordion 1.5: Site-Wide Horizontal Padding + Header Overlay Mode */}
          <Accordion.Item value="layout">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between py-1 text-left outline-none focus:outline-none focus-visible:outline-none">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                  Layout &amp; Header
                </span>
                <span className="flex items-center gap-2">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums ${
                      isDark ? "bg-[#262626] text-[#DFDFDF]" : "bg-[#EEF1F4] text-[#161E2E]"
                    }`}
                  >
                    {settings.horizontalPadding ?? 32}px
                  </span>
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B] transition-transform duration-200 group-data-[state=open]:rotate-0" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="space-y-3 pt-2">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className={labelCls}>Hero Header Style</span>
                  {(settings.headerOverlay ?? "stacked") !== "stacked" && (
                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ headerOverlay: "stacked" })}
                      className="text-[10.5px] font-semibold text-[#3758F9] hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {HEADER_OVERLAY_PRESETS.map((preset) => {
                    const active = (settings.headerOverlay ?? "stacked") === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        data-testid={`header-overlay-opt-${preset.id}`}
                        onClick={() =>
                          onUpdateSettings({ headerOverlay: preset.id as HeaderOverlayStyleId })
                        }
                        className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
                          active
                            ? "border-[#3758F9] bg-[#3758F9]/12 text-[#3758F9]"
                            : isDark
                              ? "border-[#333333] bg-[#262626] text-[#DFDFDF] hover:border-[#444444]"
                              : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:border-[#CBD5E1]"
                        }`}
                      >
                        <span className="text-[11.5px] font-semibold leading-tight">
                          {preset.name}
                        </span>
                        <span className="text-[10px] opacity-70">{preset.hint}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className={labelCls}>Horizontal Margin</span>
                {(settings.horizontalPadding ?? 32) !== 32 && (
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ horizontalPadding: 32 })}
                    className="text-[10.5px] font-semibold text-[#3758F9] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
              <Slider.Root
                value={[settings.horizontalPadding ?? 32]}
                min={0}
                max={120}
                step={4}
                aria-label="Site horizontal padding"
                onValueChange={([val]) =>
                  onUpdateSettings({ horizontalPadding: val })
                }
                className="relative flex h-5 w-full touch-none select-none items-center"
              >
                <Slider.Track
                  className={`relative h-[5px] grow rounded-full ${
                    isDark ? "bg-[#333333]" : "bg-[#E2E8F0]"
                  }`}
                >
                  <Slider.Range className="absolute h-full rounded-full bg-[#3758F9]" />
                </Slider.Track>
                <Slider.Thumb
                  className="block h-4 w-4 rounded-full border-2 border-[#3758F9] bg-white shadow focus:outline-none focus:ring-2 focus:ring-[#3758F9]/30"
                />
              </Slider.Root>
              <div className="grid grid-cols-5 gap-1">
                {[0, 24, 48, 80, 120].map((preset) => {
                  const active = (settings.horizontalPadding ?? 32) === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onUpdateSettings({ horizontalPadding: preset })}
                      className={`h-[26px] rounded-md border text-[10.5px] font-semibold tabular-nums transition-colors ${
                        active
                          ? "border-[#3758F9] bg-[#3758F9]/15 text-[#3758F9]"
                          : isDark
                            ? "border-[#333333] bg-[#262626] text-[#A3A3A3] hover:text-white"
                            : "border-[#E4EAEE] bg-[#F8FAFC] text-[#536387] hover:text-[#161E2E]"
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* Accordion 2: Independent 3-Role Button Customizer */}
          <Accordion.Item value="buttons">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between py-1 text-left outline-none focus:outline-none focus-visible:outline-none">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                  Buttons (3 Variants)
                </span>
                <span className="flex items-center gap-2">
                  {settings.buttonSystem && (
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onUpdateSettings({ buttonSystem: undefined });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          onUpdateSettings({ buttonSystem: undefined });
                        }
                      }}
                      className="text-[11px] font-semibold text-[#3758F9] hover:underline"
                    >
                      Reset
                    </span>
                  )}
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B] transition-transform duration-200 group-data-[state=open]:rotate-0" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2">
              <ButtonCustomizerCard
                editorTheme={theme}
                settings={settings}
                onUpdateSettings={onUpdateSettings}
              />
            </Accordion.Content>
          </Accordion.Item>

          {/* Accordion 3: StrongX 3-Layer Animations (Text, Elements, Section) */}
          <Accordion.Item value="animations">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between py-1 text-left outline-none focus:outline-none focus-visible:outline-none">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                  Animations
                </span>
                <span className="flex items-center gap-2">
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onReplayAnimations();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        onReplayAnimations();
                      }
                    }}
                    className="text-[11px] font-semibold text-[#3758F9] hover:underline"
                  >
                    Replay
                  </span>
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B] transition-transform duration-200 group-data-[state=open]:rotate-0" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="space-y-3 pt-2">

              {(
                [
                  {
                    key: "textAnimation",
                    label: "Text Animation",
                    value: settings.textAnimation,
                  },
                  {
                    key: "elementsAnimation",
                    label: "Elements Animation",
                    value: settings.elementsAnimation,
                  },
                  {
                    key: "sectionAnimation",
                    label: "Section Animation",
                    value: settings.sectionAnimation,
                  },
                ] as const
              ).map((layer) => (
                <div key={layer.key}>
                  <span className={labelCls}>{layer.label}</span>
                  <Select.Root
                    value={layer.value}
                    onValueChange={(v) =>
                      onUpdateSettings({ [layer.key]: v as StrongXAnimationId })
                    }
                  >
                    <Select.Trigger
                      aria-label={layer.label}
                      className={`flex h-[36px] w-full items-center justify-between rounded-lg border px-3 text-[12.5px] font-medium focus:border-[#3758F9] focus:outline-none ${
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
                          {STRONGX_ANIMATIONS.map((anim) => (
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
              ))}
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </div>
    </aside>
  );
}
