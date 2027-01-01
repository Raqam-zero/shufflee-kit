"use client";

import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Select from "@radix-ui/react-select";
import * as Slider from "@radix-ui/react-slider";
import {
  DEFAULT_SITE_SETTINGS,
  HEADER_OVERLAY_PRESETS,
  STRONGX_ANIMATIONS,
} from "@/lib/tokens";
import {
  EditorThemeMode,
  FontPairingId,
  HeaderOverlayStyleId,
  InspectorFocusGroup,
  PageSectionInstance,
  SiteSettings,
  StrongXAnimationId,
} from "@/types/shufflekit";
import { CloseModalIcon } from "@/components/icons/ShuffleIcons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ThemeColorPickerCard } from "./ThemeColorPickerCard";
import { ButtonCustomizerCard } from "./ButtonCustomizerCard";
import { SectionContentInspector } from "./SectionContentInspector";
import { FontPairingSelect } from "./FontPairingSelect";

interface RightInspectorProps {
  theme: EditorThemeMode;
  settings: SiteSettings;
  selectedSection: PageSectionInstance | null;
  focusGroup: InspectorFocusGroup;
  focusSignal: number;
  onUpdateSettings: (partial: Partial<SiteSettings>) => void;
  onPreviewFontPairing?: (previewId: FontPairingId | null) => void;
  onUpdateSectionData: (uid: string, patch: Record<string, unknown>) => void;
  onResetSectionData: (uid: string) => void;
  onReplayAnimations: () => void;
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
}

const OVERLAY_BADGES: Record<HeaderOverlayStyleId, string> = {
  stacked: "Solid",
  transparent: "Clear",
  "frosted-glass": "Glass",
  "top-scrim": "Fade",
  "floating-pill": "Pill",
};

function SectionIcon({
  kind,
}: {
  kind: "colors" | "fonts" | "buttons" | "header" | "spacing" | "motion";
}) {
  if (kind === "colors") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="6.2" cy="6.6" r="1" fill="currentColor" />
        <circle cx="9.8" cy="6.6" r="1" fill="currentColor" />
        <circle cx="8" cy="9.8" r="1" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "fonts") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          d="M3.25 4V3h9.5v1M8 3v10M5.75 13h4.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "buttons") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <rect x="2" y="5" width="12" height="6" rx="3" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5.5 8h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "header") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <rect x="2.25" y="2.5" width="11.5" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M2.25 6h11.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (kind === "spacing") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          d="M2.5 3.5v9M13.5 3.5v9M5.5 8h5M7 6.5L5.5 8 7 9.5M9 6.5L10.5 8 9 9.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path
        d="M5.25 3.75L12 8l-6.75 4.25V3.75Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeaderOverlayMiniSchematic({
  id,
  active,
}: {
  id: HeaderOverlayStyleId;
  active: boolean;
}) {
  const stroke = active ? "#3758F9" : "currentColor";
  return (
    <svg viewBox="0 0 28 20" fill="none" className="h-5 w-7 shrink-0 opacity-85" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="26"
        height="18"
        rx="3"
        stroke={stroke}
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      {id === "stacked" && (
        <rect x="2" y="2" width="24" height="4.5" rx="1" fill={stroke} fillOpacity="0.8" />
      )}
      {id === "transparent" && (
        <line
          x1="4"
          y1="4.5"
          x2="24"
          y2="4.5"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="4 2"
        />
      )}
      {id === "frosted-glass" && (
        <rect
          x="2"
          y="2"
          width="24"
          height="5"
          rx="1"
          fill={stroke}
          fillOpacity="0.28"
          stroke={stroke}
          strokeOpacity="0.6"
          strokeWidth="0.9"
        />
      )}
      {id === "top-scrim" && (
        <path d="M2 2h24v6H2z" fill={stroke} fillOpacity="0.38" />
      )}
      {id === "floating-pill" && (
        <rect
          x="4"
          y="3"
          width="20"
          height="4.2"
          rx="2.1"
          fill={stroke}
          fillOpacity="0.35"
          stroke={stroke}
          strokeWidth="1"
        />
      )}
    </svg>
  );
}

function AccordionResetButton({
  onClick,
  label = "Reset",
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="rounded px-1.5 py-0.5 text-[10.5px] font-semibold text-[#3758F9] transition-colors hover:bg-[#3758F9]/12 hover:underline"
    >
      {label}
    </button>
  );
}

function InspectorBody({
  theme,
  settings,
  selectedSection,
  focusGroup,
  focusSignal,
  activeTab,
  onTabChange,
  onUpdateSettings,
  onPreviewFontPairing,
  onUpdateSectionData,
  onResetSectionData,
  onReplayAnimations,
  activeAccordion,
  onAccordionChange,
  showCloseButton = false,
  onClose,
}: {
  theme: EditorThemeMode;
  settings: SiteSettings;
  selectedSection: PageSectionInstance | null;
  focusGroup: InspectorFocusGroup;
  focusSignal: number;
  activeTab: "section" | "styles";
  onTabChange: (tab: "section" | "styles") => void;
  onUpdateSettings: (partial: Partial<SiteSettings>) => void;
  onPreviewFontPairing?: (previewId: FontPairingId | null) => void;
  onUpdateSectionData: (uid: string, patch: Record<string, unknown>) => void;
  onResetSectionData: (uid: string) => void;
  onReplayAnimations: () => void;
  activeAccordion: string;
  onAccordionChange: (value: string) => void;
  showCloseButton?: boolean;
  onClose?: () => void;
}) {
  const isDark = theme === "dark";

  const hasFontReset = settings.fontPairingId !== DEFAULT_SITE_SETTINGS.fontPairingId;
  const hasHeaderReset =
    (settings.headerOverlay ?? "stacked") !== "stacked" ||
    Boolean(settings.headerSticky);
  const hasSpacingReset =
    (settings.horizontalPadding ?? 32) !== 32 ||
    (settings.sectionGap ?? 0) !== 0 ||
    (settings.sectionPadding ?? 88) !== 88 ||
    (settings.sectionDivider ?? "none") !== "none" ||
    (settings.containerWidth ?? 1600) !== 1600;
  const hasMotionReset =
    settings.textAnimation !== DEFAULT_SITE_SETTINGS.textAnimation ||
    settings.elementsAnimation !== DEFAULT_SITE_SETTINGS.elementsAnimation ||
    settings.sectionAnimation !== DEFAULT_SITE_SETTINGS.sectionAnimation;

  const itemBorderCls = isDark ? "border-[#262626]" : "border-[#EEF1F4]";
  const triggerCls = isDark
    ? "text-[#E5E5E5] hover:bg-[#242424]/70"
    : "text-[#161E2E] hover:bg-[#F8FAFC]";

  const showSectionEditor = Boolean(selectedSection && activeTab === "section");

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Top Header (64px matching TopToolbar & LeftSidebar) */}
      <div
        className={`flex h-[64px] shrink-0 items-center justify-between gap-2 border-b px-3 ${
          isDark ? "border-[#262626]" : "border-[#EEF1F4]"
        }`}
      >
        {selectedSection ? (
          <div
            role="tablist"
            aria-label="Inspector mode"
            className={`grid flex-1 grid-cols-2 rounded-lg p-0.5 ${
              isDark ? "bg-[#262626]" : "bg-[#F1F5F9]"
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "section"}
              data-testid="inspector-tab-section"
              onClick={() => onTabChange("section")}
              className={`flex h-[30px] items-center justify-center gap-1.5 rounded-md text-[11.5px] font-bold transition-colors ${
                activeTab === "section"
                  ? isDark
                    ? "bg-[#3758F9] text-white shadow-sm"
                    : "bg-white text-[#3758F9] shadow-sm"
                  : isDark
                    ? "text-[#A3A3A3] hover:text-white"
                    : "text-[#64748B] hover:text-[#161E2E]"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-85" />
              <span>Section</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "styles"}
              data-testid="inspector-tab-styles"
              onClick={() => onTabChange("styles")}
              className={`flex h-[30px] items-center justify-center rounded-md text-[11.5px] font-bold transition-colors ${
                activeTab === "styles"
                  ? isDark
                    ? "bg-[#383838] text-white shadow-sm"
                    : "bg-white text-[#161E2E] shadow-sm"
                  : isDark
                    ? "text-[#A3A3A3] hover:text-white"
                    : "text-[#64748B] hover:text-[#161E2E]"
              }`}
            >
              <span>Site Styles</span>
            </button>
          </div>
        ) : (
          <h2
            className={`px-1 text-[13px] font-bold uppercase tracking-[0.06em] ${
              isDark ? "text-[#E5E5E5]" : "text-[#334155]"
            }`}
          >
            Site Styles
          </h2>
        )}

        {showCloseButton && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
              isDark
                ? "text-[#A3A3A3] hover:bg-[#2A2A2A] hover:text-white"
                : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#161E2E]"
            }`}
          >
            <CloseModalIcon width={15} height={15} />
          </button>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="shuffle-scroll flex-1 overflow-y-auto">
        {showSectionEditor && selectedSection ? (
          <SectionContentInspector
            theme={theme}
            instance={selectedSection}
            focusGroup={focusGroup}
            focusSignal={focusSignal}
            onUpdateData={onUpdateSectionData}
            onResetData={onResetSectionData}
            onSwitchToStyles={() => onTabChange("styles")}
          />
        ) : (
        <Accordion
          type="single"
          collapsible
          value={activeAccordion}
          onValueChange={onAccordionChange}
        >
          {/* 1. COLOR PALETTE & CONTRAST (Active by default) */}
          <AccordionItem value="color-palette" className={itemBorderCls}>
            <AccordionTrigger
              data-testid="right-inspector-accordion-color-palette"
              className={triggerCls}
              action={
                settings.customTheme ||
                settings.themeId !== DEFAULT_SITE_SETTINGS.themeId ? (
                  <AccordionResetButton
                    onClick={() =>
                      onUpdateSettings({
                        customTheme: undefined,
                        themeId: DEFAULT_SITE_SETTINGS.themeId,
                      })
                    }
                  />
                ) : undefined
              }
            >
              <SectionIcon kind="colors" />
              <span className="truncate">Color Palette &amp; Contrast</span>
            </AccordionTrigger>
            <AccordionContent>
              <ThemeColorPickerCard
                editorTheme={theme}
                settings={settings}
                onUpdateSettings={onUpdateSettings}
              />
            </AccordionContent>
          </AccordionItem>

          {/* 2. FONT PAIRING */}
          <AccordionItem value="font-pairing" className={itemBorderCls}>
            <AccordionTrigger
              data-testid="right-inspector-accordion-font-pairing"
              className={triggerCls}
              action={
                hasFontReset ? (
                  <AccordionResetButton
                    onClick={() =>
                      onUpdateSettings({
                        fontPairingId: DEFAULT_SITE_SETTINGS.fontPairingId,
                      })
                    }
                  />
                ) : undefined
              }
            >
              <SectionIcon kind="fonts" />
              <span className="truncate">Font Pairing</span>
            </AccordionTrigger>
            <AccordionContent>
              <FontPairingSelect
                theme={theme}
                value={settings.fontPairingId}
                onChange={(v) => onUpdateSettings({ fontPairingId: v })}
                onPreview={onPreviewFontPairing}
              />
            </AccordionContent>
          </AccordionItem>

          {/* 3. BUTTONS (3 ROLES) */}
          <AccordionItem value="buttons" className={itemBorderCls}>
            <AccordionTrigger
              data-testid="right-inspector-accordion-buttons"
              className={triggerCls}
              action={
                settings.buttonSystem ? (
                  <AccordionResetButton
                    onClick={() => onUpdateSettings({ buttonSystem: undefined })}
                  />
                ) : undefined
              }
            >
              <SectionIcon kind="buttons" />
              <span className="truncate">Buttons</span>
            </AccordionTrigger>
            <AccordionContent>
              <ButtonCustomizerCard
                editorTheme={theme}
                settings={settings}
                onUpdateSettings={onUpdateSettings}
              />
            </AccordionContent>
          </AccordionItem>

          {/* 4. HEADER & NAVIGATION */}
          <AccordionItem value="header-layout" className={itemBorderCls}>
            <AccordionTrigger
              data-testid="right-inspector-accordion-header-layout"
              className={triggerCls}
              action={
                hasHeaderReset ? (
                  <AccordionResetButton
                    onClick={() =>
                      onUpdateSettings({
                        headerOverlay: "stacked",
                        headerSticky: false,
                      })
                    }
                  />
                ) : undefined
              }
            >
              <SectionIcon kind="header" />
              <span className="truncate">Header &amp; Navigation</span>
            </AccordionTrigger>
            <AccordionContent className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
                    Hero Header Placement
                  </span>
                </div>
                <div className="space-y-1.5">
                  {HEADER_OVERLAY_PRESETS.map((preset) => {
                    const active = (settings.headerOverlay ?? "stacked") === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        title={preset.hint}
                        data-testid={`header-overlay-opt-${preset.id}`}
                        onClick={() =>
                          onUpdateSettings({
                            headerOverlay: preset.id as HeaderOverlayStyleId,
                          })
                        }
                        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                          active
                            ? "border-[#3758F9] bg-[#3758F9]/12 text-[#3758F9]"
                            : isDark
                              ? "border-[#303030] bg-[#222222] text-[#E5E5E5] hover:border-[#444444]"
                              : "border-[#E4EAEE] bg-white text-[#161E2E] hover:border-[#CBD5E1]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <HeaderOverlayMiniSchematic id={preset.id} active={active} />
                          <span className="truncate text-[11.5px] font-semibold">
                            {preset.name}
                          </span>
                        </span>
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide ${
                            active
                              ? "bg-[#3758F9] text-white"
                              : isDark
                                ? "bg-[#2F2F2F] text-[#A3A3A3]"
                                : "bg-[#F1F5F9] text-[#64748B]"
                          }`}
                        >
                          {OVERLAY_BADGES[preset.id]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
                    Navbar Scroll Behavior
                  </span>
                  <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[10.5px] font-bold text-[#3758F9]">
                    {(settings.headerSticky ?? false) ? "Sticky" : "Scrolls Away"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    {
                      sticky: false,
                      label: "Scrolls Away",
                      hint: "Scrolls normally with page",
                    },
                    {
                      sticky: true,
                      label: "Sticky (Pinned)",
                      hint: "Follows scroll down the whole page",
                    },
                  ].map((opt) => {
                    const active = (settings.headerSticky ?? false) === opt.sticky;
                    return (
                      <button
                        key={String(opt.sticky)}
                        type="button"
                        title={opt.hint}
                        data-testid={`header-sticky-${opt.sticky}`}
                        onClick={() => onUpdateSettings({ headerSticky: opt.sticky })}
                        className={`h-[32px] rounded-md border px-2 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? "border-[#3758F9] bg-[#3758F9] text-white"
                            : isDark
                              ? "border-[#303030] bg-[#222222] text-[#A3A3A3] hover:text-white"
                              : "border-[#E4EAEE] bg-white text-[#536387] hover:text-[#161E2E]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* 5. SPACING & LAYOUT */}
          <AccordionItem value="spacing-layout" className={itemBorderCls}>
            <AccordionTrigger
              data-testid="right-inspector-accordion-spacing-layout"
              className={triggerCls}
              action={
                hasSpacingReset ? (
                  <AccordionResetButton
                    onClick={() =>
                      onUpdateSettings({
                        horizontalPadding: 32,
                        sectionGap: 0,
                        sectionPadding: 88,
                        sectionDivider: "none",
                        containerWidth: 1600,
                      })
                    }
                  />
                ) : undefined
              }
            >
              <SectionIcon kind="spacing" />
              <span className="truncate">Spacing &amp; Layout</span>
            </AccordionTrigger>
            <AccordionContent className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
                    Horizontal Margin
                  </span>
                  <div className="flex items-center gap-2">
                    {(settings.horizontalPadding ?? 32) !== 32 && (
                      <button
                        type="button"
                        onClick={() => onUpdateSettings({ horizontalPadding: 32 })}
                        className="text-[10.5px] font-semibold text-[#3758F9] hover:underline"
                      >
                        Reset
                      </button>
                    )}
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums ${
                        isDark ? "bg-[#2A2A2A] text-white" : "bg-[#E2E8F0] text-[#161E2E]"
                      }`}
                    >
                      {settings.horizontalPadding ?? 32}px
                    </span>
                  </div>
                </div>

                <Slider.Root
                  value={[settings.horizontalPadding ?? 32]}
                  min={0}
                  max={120}
                  step={4}
                  aria-label="Site horizontal padding"
                  onValueChange={([val]) => onUpdateSettings({ horizontalPadding: val })}
                  className="relative my-2 flex h-5 w-full touch-none select-none items-center"
                >
                  <Slider.Track
                    className={`relative h-[5px] grow rounded-full ${
                      isDark ? "bg-[#333333]" : "bg-[#E2E8F0]"
                    }`}
                  >
                    <Slider.Range className="absolute h-full rounded-full bg-[#3758F9]" />
                  </Slider.Track>
                  <Slider.Thumb className="block h-4 w-4 rounded-full border-2 border-[#3758F9] bg-white shadow focus:outline-none focus:ring-2 focus:ring-[#3758F9]/30" />
                </Slider.Root>

                <div className="mt-2 grid grid-cols-5 gap-1">
                  {[0, 24, 48, 80, 120].map((preset) => {
                    const active = (settings.horizontalPadding ?? 32) === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => onUpdateSettings({ horizontalPadding: preset })}
                        className={`h-[28px] rounded-md border text-[11px] font-semibold tabular-nums transition-colors ${
                          active
                            ? "border-[#3758F9] bg-[#3758F9] text-white"
                            : isDark
                              ? "border-[#303030] bg-[#222222] text-[#A3A3A3] hover:text-white"
                              : "border-[#E4EAEE] bg-white text-[#536387] hover:text-[#161E2E]"
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
                    Section White Space
                  </span>
                  <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-[#3758F9]">
                    {settings.sectionGap ?? 0}px
                  </span>
                </div>
                <p className={`mb-2 text-[11px] leading-snug ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                  Logical breathing room between sections (skips Header→Hero &amp; sticky stacks).
                </p>

                <Slider.Root
                  min={0}
                  max={96}
                  step={4}
                  value={[settings.sectionGap ?? 0]}
                  onValueChange={([val]) => onUpdateSettings({ sectionGap: val })}
                  className="relative my-2 flex h-5 w-full touch-none select-none items-center"
                >
                  <Slider.Track
                    className={`relative h-[5px] grow rounded-full ${
                      isDark ? "bg-[#333333]" : "bg-[#E2E8F0]"
                    }`}
                  >
                    <Slider.Range className="absolute h-full rounded-full bg-[#3758F9]" />
                  </Slider.Track>
                  <Slider.Thumb className="block h-4 w-4 rounded-full border-2 border-[#3758F9] bg-white shadow focus:outline-none focus:ring-2 focus:ring-[#3758F9]/30" />
                </Slider.Root>

                <div className="mt-2 grid grid-cols-4 gap-1">
                  {[
                    { val: 0, label: "Flush" },
                    { val: 24, label: "Subtle" },
                    { val: 48, label: "Airy" },
                    { val: 72, label: "Wide" },
                  ].map((preset) => {
                    const active = (settings.sectionGap ?? 0) === preset.val;
                    return (
                      <button
                        key={preset.val}
                        type="button"
                        data-testid={`section-gap-${preset.val}`}
                        onClick={() => onUpdateSettings({ sectionGap: preset.val })}
                        className={`h-[28px] rounded-md border text-[11px] font-semibold transition-colors ${
                          active
                            ? "border-[#3758F9] bg-[#3758F9] text-white"
                            : isDark
                              ? "border-[#303030] bg-[#222222] text-[#A3A3A3] hover:text-white"
                              : "border-[#E4EAEE] bg-white text-[#536387] hover:text-[#161E2E]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
                    Section Vertical Padding
                  </span>
                  <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-[#3758F9]">
                    {settings.sectionPadding === 88 ? "Native" : `${settings.sectionPadding}px`}
                  </span>
                </div>
                <p className={`mb-2 text-[11px] leading-snug ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                  Uniform top/bottom rhythm across content blocks (preserves Hero &amp; per-section overrides).
                </p>

                <Slider.Root
                  min={40}
                  max={144}
                  step={4}
                  value={[settings.sectionPadding ?? 88]}
                  onValueChange={([val]) => onUpdateSettings({ sectionPadding: val })}
                  className="relative my-2 flex h-5 w-full touch-none select-none items-center"
                >
                  <Slider.Track
                    className={`relative h-[5px] grow rounded-full ${
                      isDark ? "bg-[#333333]" : "bg-[#E2E8F0]"
                    }`}
                  >
                    <Slider.Range className="absolute h-full rounded-full bg-[#3758F9]" />
                  </Slider.Track>
                  <Slider.Thumb className="block h-4 w-4 rounded-full border-2 border-[#3758F9] bg-white shadow focus:outline-none focus:ring-2 focus:ring-[#3758F9]/30" />
                </Slider.Root>

                <div className="mt-2 grid grid-cols-3 gap-1">
                  {[
                    { val: 52, label: "Tight" },
                    { val: 88, label: "Native" },
                    { val: 124, label: "Spacious" },
                  ].map((preset) => {
                    const active = (settings.sectionPadding ?? 88) === preset.val;
                    return (
                      <button
                        key={preset.val}
                        type="button"
                        data-testid={`section-padding-${preset.val}`}
                        onClick={() => onUpdateSettings({ sectionPadding: preset.val })}
                        className={`h-[28px] rounded-md border text-[11px] font-semibold transition-colors ${
                          active
                            ? "border-[#3758F9] bg-[#3758F9] text-white"
                            : isDark
                              ? "border-[#303030] bg-[#222222] text-[#A3A3A3] hover:text-white"
                              : "border-[#E4EAEE] bg-white text-[#536387] hover:text-[#161E2E]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className={`mb-1 block text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
                  Section Separation
                </span>
                <p className={`mb-2 text-[11px] leading-snug ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                  How adjacent bands transition down the page.
                </p>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      { id: "none", label: "Seamless" },
                      { id: "hairline", label: "Hairline" },
                      { id: "framed", label: "Framed" },
                    ] as const
                  ).map((opt) => {
                    const active = (settings.sectionDivider ?? "none") === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-testid={`section-divider-${opt.id}`}
                        onClick={() => onUpdateSettings({ sectionDivider: opt.id })}
                        className={`h-[30px] rounded-md border text-[11.5px] font-semibold transition-colors ${
                          active
                            ? "border-[#3758F9] bg-[#3758F9] text-white"
                            : isDark
                              ? "border-[#303030] bg-[#222222] text-[#A3A3A3] hover:text-white"
                              : "border-[#E4EAEE] bg-white text-[#536387] hover:text-[#161E2E]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className={`text-[11.5px] font-semibold ${isDark ? "text-[#D4D4D4]" : "text-[#334155]"}`}>
                    Content Max Width
                  </span>
                  <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-[#3758F9]">
                    {(settings.containerWidth ?? 1600) >= 1600
                      ? "Full (1600px)"
                      : `${settings.containerWidth}px`}
                  </span>
                </div>
                <p className={`mb-2 text-[11px] leading-snug ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                  Constrains inner columns across wide displays while keeping backgrounds full-bleed.
                </p>

                <Slider.Root
                  min={1000}
                  max={1600}
                  step={20}
                  value={[settings.containerWidth ?? 1600]}
                  onValueChange={([val]) => onUpdateSettings({ containerWidth: val })}
                  className="relative my-2 flex h-5 w-full touch-none select-none items-center"
                >
                  <Slider.Track
                    className={`relative h-[5px] grow rounded-full ${
                      isDark ? "bg-[#333333]" : "bg-[#E2E8F0]"
                    }`}
                  >
                    <Slider.Range className="absolute h-full rounded-full bg-[#3758F9]" />
                  </Slider.Track>
                  <Slider.Thumb className="block h-4 w-4 rounded-full border-2 border-[#3758F9] bg-white shadow focus:outline-none focus:ring-2 focus:ring-[#3758F9]/30" />
                </Slider.Root>

                <div className="mt-2 grid grid-cols-4 gap-1">
                  {[
                    { val: 1120, label: "1120" },
                    { val: 1280, label: "1280" },
                    { val: 1440, label: "1440" },
                    { val: 1600, label: "Full" },
                  ].map((preset) => {
                    const active = (settings.containerWidth ?? 1600) === preset.val;
                    return (
                      <button
                        key={preset.val}
                        type="button"
                        data-testid={`container-width-${preset.val}`}
                        onClick={() => onUpdateSettings({ containerWidth: preset.val })}
                        className={`h-[28px] rounded-md border text-[11px] font-semibold tabular-nums transition-colors ${
                          active
                            ? "border-[#3758F9] bg-[#3758F9] text-white"
                            : isDark
                              ? "border-[#303030] bg-[#222222] text-[#A3A3A3] hover:text-white"
                              : "border-[#E4EAEE] bg-white text-[#536387] hover:text-[#161E2E]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* 6. MOTION & ANIMATIONS */}
          <AccordionItem value="motion" className={itemBorderCls}>
            <AccordionTrigger
              data-testid="right-inspector-accordion-motion"
              className={triggerCls}
              action={
                hasMotionReset ? (
                  <AccordionResetButton
                    onClick={() =>
                      onUpdateSettings({
                        textAnimation: DEFAULT_SITE_SETTINGS.textAnimation,
                        elementsAnimation: DEFAULT_SITE_SETTINGS.elementsAnimation,
                        sectionAnimation: DEFAULT_SITE_SETTINGS.sectionAnimation,
                      })
                    }
                  />
                ) : undefined
              }
            >
              <SectionIcon kind="motion" />
              <span className="truncate">Motion &amp; Animations</span>
            </AccordionTrigger>
            <AccordionContent className="space-y-4">
              {(
                [
                  {
                    key: "textAnimation",
                    label: "Text Reveal",
                    hint: "Headlines & word-by-word motion",
                    value: settings.textAnimation,
                  },
                  {
                    key: "elementsAnimation",
                    label: "Elements Reveal",
                    hint: "Badges, cards & inner UI items",
                    value: settings.elementsAnimation,
                  },
                  {
                    key: "sectionAnimation",
                    label: "Section Entrance",
                    hint: "Whole section scroll transition",
                    value: settings.sectionAnimation,
                  },
                ] as const
              ).map((layer) => (
                <div key={layer.key}>
                  <span className={`block text-[11.5px] font-semibold leading-tight ${isDark ? "text-[#E5E5E5]" : "text-[#161E2E]"}`}>
                    {layer.label}
                  </span>
                  <span
                    className={`mb-2 mt-0.5 block text-[11px] leading-tight ${
                      isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                    }`}
                  >
                    {layer.hint}
                  </span>
                  <Select.Root
                    value={layer.value}
                    onValueChange={(v) =>
                      onUpdateSettings({ [layer.key]: v as StrongXAnimationId })
                    }
                  >
                    <Select.Trigger
                      aria-label={layer.label}
                      className={`flex h-[36px] w-full items-center justify-between rounded-lg border px-3 text-[12px] font-semibold focus:border-[#3758F9] focus:outline-none ${
                        isDark
                          ? "border-[#333333] bg-[#242424] text-white"
                          : "border-[#E4EAEE] bg-white text-[#161E2E]"
                      }`}
                    >
                      <Select.Value />
                      <Select.Icon>
                        <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B]" />
                      </Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.Content
                        data-keep-selection="true"
                        position="popper"
                        sideOffset={4}
                        className={`z-[90] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border p-1 shadow-lg ${
                          isDark
                            ? "border-[#333333] bg-[#242424] text-white"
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

              <button
                type="button"
                onClick={onReplayAnimations}
                className="flex h-[38px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#3758F9] px-4 text-[12.5px] font-semibold text-white shadow-[0_2px_6px_rgba(55,88,249,0.24)] transition-colors hover:bg-[#2847E0]"
              >
                <i className="icon-history text-[13px]" />
                <span>Replay All Animations</span>
              </button>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        )}
      </div>
    </div>
  );
}

export function RightInspector({
  theme,
  settings,
  selectedSection,
  focusGroup,
  focusSignal,
  onUpdateSettings,
  onPreviewFontPairing,
  onUpdateSectionData,
  onResetSectionData,
  onReplayAnimations,
  mobileOpen = false,
  onMobileOpenChange,
}: RightInspectorProps) {
  const isDark = theme === "dark";
  const [activeAccordion, setActiveAccordion] = useState<string>("color-palette");
  const [activeTab, setActiveTab] = useState<"section" | "styles">("styles");

  useEffect(() => {
    if (selectedSection) {
      setActiveTab("section");
    } else {
      setActiveTab("styles");
    }
  }, [selectedSection?.uid, focusSignal, selectedSection]);

  return (
    <>
      {/* Desktop Inspector Rail */}
      <aside
        id="content-sidebar-menu"
        data-keep-selection="true"
        className={`hidden lg:flex h-full w-[276px] xl:w-[292px] shrink-0 flex-col border-l ${
          isDark
            ? "border-[#262626] bg-[#1D1D1D] text-[#DFDFDF]"
            : "border-[#E4EAEE] bg-white text-[#161E2E]"
        }`}
      >
        <InspectorBody
          theme={theme}
          settings={settings}
          selectedSection={selectedSection}
          focusGroup={focusGroup}
          focusSignal={focusSignal}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onUpdateSettings={onUpdateSettings}
          onPreviewFontPairing={onPreviewFontPairing}
          onUpdateSectionData={onUpdateSectionData}
          onResetSectionData={onResetSectionData}
          onReplayAnimations={onReplayAnimations}
          activeAccordion={activeAccordion}
          onAccordionChange={setActiveAccordion}
        />
      </aside>

      {/* Responsive Tablet Drawer (< lg) */}
      <Dialog.Root open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#0F172A]/40 backdrop-blur-[2px] lg:hidden animate-fade-in" />
          <Dialog.Content
            data-keep-selection="true"
            aria-label="Site Inspector"
            className={`fixed inset-y-0 right-0 z-[75] flex w-[308px] max-w-[90vw] flex-col border-l shadow-2xl focus:outline-none lg:hidden ${
              isDark
                ? "border-[#262626] bg-[#1D1D1D] text-[#DFDFDF]"
                : "border-[#E4EAEE] bg-white text-[#161E2E]"
            }`}
          >
            <Dialog.Title className="sr-only">Site Inspector</Dialog.Title>
            <InspectorBody
              theme={theme}
              settings={settings}
              selectedSection={selectedSection}
              focusGroup={focusGroup}
              focusSignal={focusSignal}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onUpdateSettings={onUpdateSettings}
              onPreviewFontPairing={onPreviewFontPairing}
              onUpdateSectionData={onUpdateSectionData}
              onResetSectionData={onResetSectionData}
              onReplayAnimations={onReplayAnimations}
              activeAccordion={activeAccordion}
              onAccordionChange={setActiveAccordion}
              showCloseButton
              onClose={() => onMobileOpenChange?.(false)}
            />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
