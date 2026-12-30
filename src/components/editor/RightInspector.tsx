"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import * as Select from "@radix-ui/react-select";
import {
  BUTTON_SHAPES,
  BUTTON_VARIANTS,
  FONT_PAIRINGS,
  STRONGX_ANIMATIONS,
} from "@/lib/tokens";
import {
  ButtonShapeId,
  ButtonVariantId,
  EditorThemeMode,
  FontPairingId,
  SiteSettings,
  StrongXAnimationId,
} from "@/types/shufflekit";
import { ThemeColorPickerCard } from "./ThemeColorPickerCard";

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
          defaultValue={["color-theme", "animations"]}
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

          {/* Unified Button System (3 Variants + Shape) */}
          <div>
            <span className="mb-2 block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Buttons (Site-Wide)
            </span>
            <div className="space-y-2.5">
              <div>
                <span className={labelCls}>Variant</span>
                <div className="grid grid-cols-3 gap-1">
                  {BUTTON_VARIANTS.map((v) => {
                    const active = (settings.buttonVariant ?? "primary") === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        data-testid={`btn-variant-${v.id}`}
                        onClick={() => onUpdateSettings({ buttonVariant: v.id as ButtonVariantId })}
                        className={`h-[30px] rounded-md text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-[#3758F9] text-white"
                            : isDark
                            ? "border border-[#333333] bg-[#262626] text-[#A3A3A3] hover:text-white"
                            : "border border-[#E4EAEE] bg-[#F8FAFC] text-[#475569] hover:text-[#161E2E]"
                        }`}
                      >
                        {v.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className={labelCls}>Shape</span>
                <div className="grid grid-cols-3 gap-1">
                  {BUTTON_SHAPES.map((s) => {
                    const active = (settings.buttonShape ?? "pill") === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        data-testid={`btn-shape-${s.id}`}
                        onClick={() => onUpdateSettings({ buttonShape: s.id as ButtonShapeId })}
                        className={`h-[30px] rounded-md text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-[#3758F9] text-white"
                            : isDark
                            ? "border border-[#333333] bg-[#262626] text-[#A3A3A3] hover:text-white"
                            : "border border-[#E4EAEE] bg-[#F8FAFC] text-[#475569] hover:text-[#161E2E]"
                        }`}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Accordion 2: StrongX 3-Layer Animations (Text, Elements, Section) */}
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
