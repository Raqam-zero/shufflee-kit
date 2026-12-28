"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import * as Select from "@radix-ui/react-select";
import * as Slider from "@radix-ui/react-slider";
import * as Tabs from "@radix-ui/react-tabs";
import {
  FONT_PAIRINGS,
  STRONGX_ANIMATIONS,
} from "@/lib/tokens";
import {
  CATEGORY_LABELS,
  getSectionById,
} from "@/registry/sectionRegistry";
import {
  EditorThemeMode,
  FontPairingId,
  PageSectionInstance,
  SiteContent,
  SiteSettings,
  StrongXAnimationId,
} from "@/types/shufflekit";
import { GridDeleteIcon, GridDuplicateIcon } from "@/components/icons/ShuffleIcons";
import { ThemeColorPickerCard } from "./ThemeColorPickerCard";

interface RightInspectorProps {
  theme: EditorThemeMode;
  settings: SiteSettings;
  content: SiteContent;
  selectedSection: PageSectionInstance | null;
  onUpdateSettings: (partial: Partial<SiteSettings>) => void;
  onUpdateContent: (partial: Partial<SiteContent>) => void;
  onUpdatePricingPlan: (
    planId: string,
    partial: Partial<SiteContent["pricingPlans"][number]>
  ) => void;
  onShuffleSection: (uid: string) => void;
  onDuplicateSection: (uid: string) => void;
  onRemoveSection: (uid: string) => void;
  onUpdateSectionPadding: (uid: string, paddingScale: "compact" | "normal" | "spacious") => void;
  onReplayAnimations: () => void;
}

export function RightInspector({
  theme,
  settings,
  content,
  selectedSection,
  onUpdateSettings,
  onUpdateContent,
  onUpdatePricingPlan,
  onShuffleSection,
  onDuplicateSection,
  onRemoveSection,
  onUpdateSectionPadding,
  onReplayAnimations,
}: RightInspectorProps) {
  const isDark = theme === "dark";
  const selectedEntry = selectedSection ? getSectionById(selectedSection.sectionId) : undefined;

  const inputCls = `w-full rounded-lg border px-2.5 py-1.5 text-[12px] focus:border-[#3758F9] focus:outline-none ${
    isDark
      ? "border-[#333333] bg-[#262626] text-white"
      : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E]"
  }`;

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
      <Tabs.Root defaultValue="site" className="flex min-h-0 flex-1 flex-col">
        {/* Two-Tab Header: Site | Section */}
        <Tabs.List
          className={`grid h-[56px] shrink-0 grid-cols-2 border-b px-3 ${
            isDark ? "border-[#262626]" : "border-[#EEF1F4]"
          }`}
        >
          <Tabs.Trigger
            value="site"
            className={`border-b-2 border-transparent text-[13px] font-semibold transition-colors data-[state=active]:border-[#3758F9] data-[state=active]:text-[#3758F9] ${
              isDark ? "text-[#8C8C8C] hover:text-white" : "text-[#64748B] hover:text-[#161E2E]"
            }`}
          >
            Site
          </Tabs.Trigger>
          <Tabs.Trigger
            value="section"
            className={`border-b-2 border-transparent text-[13px] font-semibold transition-colors data-[state=active]:border-[#3758F9] data-[state=active]:text-[#3758F9] ${
              isDark ? "text-[#8C8C8C] hover:text-white" : "text-[#64748B] hover:text-[#161E2E]"
            }`}
          >
            Section
          </Tabs.Trigger>
        </Tabs.List>

        {/* TAB 1: SITE GLOBAL TOKENS */}
        <Tabs.Content value="site" className="shuffle-scroll flex-1 overflow-y-auto px-4 py-4 space-y-4">
          <Accordion.Root
            type="multiple"
            defaultValue={["color-theme", "animations"]}
            className="space-y-3"
          >
            {/* Accordion 1: Custom Color Theme (Primary, Buttons, Background, Surface, Text) */}
            <Accordion.Item
              value="color-theme"
              className={`rounded-xl border ${
                isDark ? "border-[#2E2E2E] bg-[#222222]" : "border-[#E4EAEE] bg-[#F8FAFC]"
              }`}
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between px-3 py-2.5 text-left focus:outline-none">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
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
              <Accordion.Content className="px-2.5 pb-3 pt-1">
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

            {/* Radius & Section Padding Sliders */}
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex justify-between text-[11.5px]">
                  <span className="font-medium opacity-80">Corner Radius</span>
                  <span className="font-mono font-semibold">{settings.radius}px</span>
                </div>
                <Slider.Root
                  className="relative flex h-5 w-full touch-none items-center select-none"
                  min={0}
                  max={24}
                  step={2}
                  value={[settings.radius]}
                  onValueChange={([val]) => onUpdateSettings({ radius: val })}
                >
                  <Slider.Track className={`relative h-1.5 grow rounded-full ${isDark ? "bg-[#333333]" : "bg-[#E2E8F0]"}`}>
                    <Slider.Range className="absolute h-full rounded-full bg-[#3758F9]" />
                  </Slider.Track>
                  <Slider.Thumb
                    aria-label="Corner radius"
                    className="block h-3.5 w-3.5 rounded-full border border-[#3758F9] bg-white shadow focus:outline-none"
                  />
                </Slider.Root>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-[11.5px]">
                  <span className="font-medium opacity-80">Section Padding</span>
                  <span className="font-mono font-semibold">{settings.sectionPadding}px</span>
                </div>
                <Slider.Root
                  className="relative flex h-5 w-full touch-none items-center select-none"
                  min={40}
                  max={112}
                  step={8}
                  value={[settings.sectionPadding]}
                  onValueChange={([val]) => onUpdateSettings({ sectionPadding: val })}
                >
                  <Slider.Track className={`relative h-1.5 grow rounded-full ${isDark ? "bg-[#333333]" : "bg-[#E2E8F0]"}`}>
                    <Slider.Range className="absolute h-full rounded-full bg-[#3758F9]" />
                  </Slider.Track>
                  <Slider.Thumb
                    aria-label="Section padding"
                    className="block h-3.5 w-3.5 rounded-full border border-[#3758F9] bg-white shadow focus:outline-none"
                  />
                </Slider.Root>
              </div>
            </div>

            {/* Accordion 2: StrongX 3-Layer Animations (Text, Elements, Section) */}
            <Accordion.Item
              value="animations"
              className={`rounded-xl border ${
                isDark ? "border-[#2E2E2E] bg-[#222222]" : "border-[#E4EAEE] bg-[#F8FAFC]"
              }`}
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between px-3 py-2.5 text-left focus:outline-none">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                    Animations
                  </span>
                  <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B] transition-transform duration-200 group-data-[state=open]:rotate-0" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="space-y-3 px-3 pb-3 pt-1">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onReplayAnimations}
                    className="text-[11px] font-semibold text-[#3758F9] hover:underline"
                  >
                    Replay
                  </button>
                </div>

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
        </Tabs.Content>

        {/* TAB 2: SELECTED SECTION SETTINGS + CONTENT EDITOR */}
        <Tabs.Content value="section" className="shuffle-scroll flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {selectedSection && selectedEntry ? (
            <div
              className={`rounded-xl border p-3 ${
                isDark ? "border-[#2E2E2E] bg-[#242424]" : "border-[#E4EAEE] bg-[#F8FAFC]"
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#3758F9]">
                    {CATEGORY_LABELS[selectedEntry.category]}
                  </p>
                  <h3 className="truncate text-[13.5px] font-bold">{selectedEntry.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => onShuffleSection(selectedSection.uid)}
                  className="shrink-0 rounded-md bg-[#3758F9] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#2847E0]"
                >
                  Shuffle
                </button>
              </div>

              {/* Padding Scale */}
              <div className="mb-3">
                <span className={labelCls}>Vertical Spacing</span>
                <div className="grid grid-cols-3 gap-1">
                  {(["compact", "normal", "spacious"] as const).map((sc) => {
                    const active = (selectedSection.paddingScale ?? "normal") === sc;
                    return (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => onUpdateSectionPadding(selectedSection.uid, sc)}
                        className={`rounded py-1 text-[10.5px] font-semibold capitalize ${
                          active
                            ? "bg-[#3758F9] text-white"
                            : isDark
                              ? "bg-[#1D1D1D] text-[#A3A3A3]"
                              : "bg-white text-[#64748B]"
                        }`}
                      >
                        {sc}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Section Actions */}
              <div className="grid grid-cols-2 gap-1.5 text-[11.5px] font-medium">
                <button
                  type="button"
                  onClick={() => onDuplicateSection(selectedSection.uid)}
                  className={`inline-flex items-center justify-center gap-1 rounded-md border py-1.5 ${
                    isDark ? "border-[#333] bg-[#1D1D1D]" : "border-[#E4EAEE] bg-white"
                  }`}
                >
                  <GridDuplicateIcon width={11} height={11} />
                  <span>Duplicate</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveSection(selectedSection.uid)}
                  className="inline-flex items-center justify-center gap-1 rounded-md border border-[#DF3C4B]/30 bg-[#DF3C4B]/10 py-1.5 text-[#DF3C4B]"
                >
                  <GridDeleteIcon width={11} height={11} />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ) : (
            <p className={`rounded-lg border p-3 text-[12px] ${isDark ? "border-[#2E2E2E] text-[#8C8C8C]" : "border-[#EEF1F4] text-[#64748B]"}`}>
              Click any section on the canvas to adjust spacing, duplicate, or remove it.
            </p>
          )}

          {/* Shared Content Object Editor (persists across all variant swaps!) */}
          <div>
            <span className="mb-2 block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Site Content (Shared)
            </span>
            <Accordion.Root
              type="multiple"
              defaultValue={["brand", "hero"]}
              className={`divide-y ${isDark ? "divide-[#262626]" : "divide-[#EEF1F4]"}`}
            >
              <Accordion.Item value="brand" className="py-2.5">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                    <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                    <span>Brand &amp; Header</span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="space-y-2.5 pt-2.5">
                  <div>
                    <label className={labelCls}>Site Name</label>
                    <input
                      type="text"
                      value={content.siteName}
                      onChange={(e) => onUpdateContent({ siteName: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Tagline</label>
                    <input
                      type="text"
                      value={content.tagline}
                      onChange={(e) => onUpdateContent({ tagline: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Header CTA Label</label>
                    <input
                      type="text"
                      value={content.headerCtaLabel}
                      onChange={(e) => onUpdateContent({ headerCtaLabel: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                </Accordion.Content>
              </Accordion.Item>

              <Accordion.Item value="hero" className="py-2.5">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                    <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                    <span>Hero Copy</span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="space-y-2.5 pt-2.5">
                  <div>
                    <label className={labelCls}>Badge</label>
                    <input
                      type="text"
                      value={content.heroBadge}
                      onChange={(e) => onUpdateContent({ heroBadge: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Headline</label>
                    <textarea
                      rows={3}
                      value={content.heroHeadline}
                      onChange={(e) => onUpdateContent({ heroHeadline: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Subtext</label>
                    <textarea
                      rows={3}
                      value={content.heroSubtext}
                      onChange={(e) => onUpdateContent({ heroSubtext: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelCls}>Primary CTA</label>
                      <input
                        type="text"
                        value={content.heroPrimaryCta}
                        onChange={(e) => onUpdateContent({ heroPrimaryCta: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Secondary CTA</label>
                      <input
                        type="text"
                        value={content.heroSecondaryCta}
                        onChange={(e) => onUpdateContent({ heroSecondaryCta: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Item>

              <Accordion.Item value="pricing" className="py-2.5">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                    <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                    <span>Pricing Plans</span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="space-y-3 pt-2.5">
                  <div>
                    <label className={labelCls}>Pricing Headline</label>
                    <input
                      type="text"
                      value={content.pricingHeadline}
                      onChange={(e) => onUpdateContent({ pricingHeadline: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  {content.pricingPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`rounded-lg border p-2 space-y-1.5 ${
                        isDark ? "border-[#303030]" : "border-[#EEF1F4]"
                      }`}
                    >
                      <div className="grid grid-cols-3 gap-1.5">
                        <input
                          type="text"
                          value={plan.name}
                          onChange={(e) => onUpdatePricingPlan(plan.id, { name: e.target.value })}
                          className={`col-span-2 ${inputCls}`}
                        />
                        <input
                          type="text"
                          value={plan.price}
                          onChange={(e) => onUpdatePricingPlan(plan.id, { price: e.target.value })}
                          className={inputCls}
                        />
                      </div>
                      <input
                        type="text"
                        value={plan.ctaLabel}
                        onChange={(e) => onUpdatePricingPlan(plan.id, { ctaLabel: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  ))}
                </Accordion.Content>
              </Accordion.Item>

              <Accordion.Item value="footer" className="py-2.5">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                    <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                    <span>Footer Info</span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="space-y-2.5 pt-2.5">
                  <div>
                    <label className={labelCls}>Address</label>
                    <input
                      type="text"
                      value={content.footerAddress}
                      onChange={(e) => onUpdateContent({ footerAddress: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Email</label>
                    <input
                      type="text"
                      value={content.footerEmail}
                      onChange={(e) => onUpdateContent({ footerEmail: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Copyright</label>
                    <input
                      type="text"
                      value={content.footerCopyright}
                      onChange={(e) => onUpdateContent({ footerCopyright: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            </Accordion.Root>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </aside>
  );
}
