"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Select from "@radix-ui/react-select";
import {
  CanvasSection,
  EditorPage,
  StyleThemeConfig,
  ThemeMode,
} from "@/types/editor";
import {
  CloseModalIcon,
  ModifyLookBrushIcon,
  TailwindSlidersIcon,
} from "@/components/icons/ShuffleIcons";
import { SectionRenderer } from "../canvas/SectionRenderer";

interface ModalsProps {
  theme: ThemeMode;
  activeModal: null | "change-styles" | "html" | "library";
  onClose: () => void;
  activePage: EditorPage;
  styleTheme: StyleThemeConfig;
  onUpdateStyleTheme: (next: StyleThemeConfig) => void;
  htmlSection: CanvasSection | null;
}

const ACCENT_PRESETS = [
  { name: "Flex Green", hex: "#22C55E", hover: "#16A34A", tint: "#DCFCE7" },
  { name: "Shuffle Blue", hex: "#3758F9", hover: "#2847E0", tint: "#EEF2FF" },
  { name: "Indigo Pulse", hex: "#6366F1", hover: "#4F46E5", tint: "#E0E7FF" },
  { name: "Amber Gold", hex: "#F59E0B", hover: "#D97706", tint: "#FEF3C7" },
  { name: "Rose Red", hex: "#E11D48", hover: "#BE123C", tint: "#FFE4E6" },
];

export function EditorModals({
  theme,
  activeModal,
  onClose,
  activePage,
  styleTheme,
  onUpdateStyleTheme,
  htmlSection,
}: ModalsProps) {
  const isDark = theme === "dark";
  const [styleView, setStyleView] = useState<"menu" | "modify" | "config">("menu");
  const [twTab, setTwTab] = useState<"general" | "typography" | "colors" | "containers" | "custom">("general");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const surfaceCls = isDark
    ? "bg-[#1D1D1D] text-[#DFDFDF] border border-[#2E2E2E]"
    : "bg-white text-[#161E2E]";

  const subCardCls = isDark
    ? "bg-[#262626] border-[#333333] hover:border-[#3758F9]"
    : "bg-[#F8FAFC] border-[#EEF1F4] hover:border-[#3758F9] hover:bg-[#F4F6FB]";

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1500);
  };

  const generatedMarkup = htmlSection
    ? `<section data-component="${htmlSection.componentId}" className="relative ${
        htmlSection.variant === "dark" ? "bg-coolGray-900 text-white" : "bg-white text-coolGray-900"
      } overflow-hidden">\n${Object.values(htmlSection.nodes)
        .map(
          (n) =>
            `  <${n.tag.toLowerCase()} className="${n.classes.join(" ")}">${n.text}</${n.tag.toLowerCase()}>`
        )
        .join("\n")}\n</section>`
    : "";

  const handleClose = () => {
    setStyleView("menu");
    onClose();
  };

  return (
    <Dialog.Root open={activeModal !== null} onOpenChange={(open) => !open && handleClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-[5px] animate-fade-in" />

        {/* CHANGE STYLES + FULL TAILWIND STYLES STUDIO */}
        {activeModal === "change-styles" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 overflow-hidden rounded-[16px] shadow-shuffle-modal focus:outline-none ${surfaceCls} ${
              styleView === "menu"
                ? "w-[92vw] max-w-[520px] p-6"
                : "flex h-[84vh] w-[92vw] max-w-[1120px] flex-col"
            }`}
          >
            {styleView === "menu" ? (
              <>
                <div className="mb-5 flex items-start justify-between">
                  <div>
                    <Dialog.Title className="text-[20px] font-bold">Change Styles</Dialog.Title>
                    <Dialog.Description className={`mt-1 text-[13.5px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                      What would you like to change?
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B] hover:bg-black/5">
                      <CloseModalIcon />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setStyleView("modify")}
                    className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all ${subCardCls}`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#3758F9] ${isDark ? "bg-[#1D1D1D]" : "bg-white shadow-sm"}`}>
                      <ModifyLookBrushIcon />
                    </span>
                    <div>
                      <p className="text-[14.5px] font-semibold">Modify look</p>
                      <p className={`mt-0.5 text-[13px] leading-snug ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                        Restyle elements across all pages at once, e.g. make every primary button look the same.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStyleView("config")}
                    className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all ${subCardCls}`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#3758F9] ${isDark ? "bg-[#1D1D1D]" : "bg-white shadow-sm"}`}>
                      <TailwindSlidersIcon />
                    </span>
                    <div>
                      <p className="text-[14.5px] font-semibold">Tailwind CSS config</p>
                      <p className={`mt-0.5 text-[13px] leading-snug ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                        Change theme values like colors, fonts and spacing, e.g. what text-blue-500 means.
                      </p>
                    </div>
                  </button>
                </div>
              </>
            ) : (
              /* Full Tailwind Styles Split Customizer (matches clean_05 background) */
              <>
                <div className={`flex shrink-0 flex-col border-b px-6 pt-5 ${isDark ? "border-[#2E2E2E]" : "border-[#E4EAEE]"}`}>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStyleView("menu")}
                        className="rounded-lg px-2 py-1 text-[12.5px] font-medium text-[#536387] hover:bg-black/5"
                      >
                        &larr;
                      </button>
                      <Dialog.Title className="text-[20px] font-bold">
                        {styleView === "modify" ? "Modify Look" : "Tailwind Styles"}
                      </Dialog.Title>
                      <Dialog.Description className="sr-only">
                        Customize Tailwind CSS configuration and visual tokens live.
                      </Dialog.Description>
                    </div>
                    <Dialog.Close asChild>
                      <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B] hover:bg-black/5">
                        <CloseModalIcon />
                      </button>
                    </Dialog.Close>
                  </div>

                  {/* Underline Navigation Tabs: General, Typography, Colors, Containers, Custom CSS */}
                  <div className="flex gap-6 text-[13.5px] font-medium">
                    {(
                      [
                        ["general", "General"],
                        ["typography", "Typography"],
                        ["colors", "Colors"],
                        ["containers", "Containers"],
                        ["custom", "Custom CSS"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setTwTab(id)}
                        className={`border-b-2 pb-2.5 transition-colors ${
                          twTab === id
                            ? "border-[#3758F9] text-[#3758F9] font-semibold"
                            : "border-transparent text-[#64748B] hover:text-[#161E2E]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Split Editor + Live Preview */}
                <div className="flex min-h-0 flex-1">
                  {/* Left Controls Column */}
                  <div className={`shuffle-scroll w-[340px] shrink-0 space-y-5 overflow-y-auto border-r p-6 ${isDark ? "border-[#2E2E2E]" : "border-[#E4EAEE]"}`}>
                    {twTab === "general" && (
                      <>
                        <div>
                          <p className="mb-3 text-[13px] font-bold">Body Colors</p>
                          <div className="space-y-3">
                            <div>
                              <label className="mb-1 block text-[12px] opacity-75">Background color</label>
                              <div className="flex items-center gap-2">
                                <input
                                  type="color"
                                  value={styleTheme.backgroundHex}
                                  onChange={(e) => onUpdateStyleTheme({ ...styleTheme, backgroundHex: e.target.value })}
                                  className="h-9 w-10 cursor-pointer rounded border border-[#CBD5E1]"
                                />
                                <input
                                  type="text"
                                  value={styleTheme.backgroundHex}
                                  onChange={(e) => onUpdateStyleTheme({ ...styleTheme, backgroundHex: e.target.value })}
                                  className={`flex-1 rounded-lg border px-3 py-1.5 font-mono text-[12.5px] ${isDark ? "border-[#333333] bg-[#262626]" : "border-[#E4EAEE] bg-[#F8FAFC]"}`}
                                />
                              </div>
                            </div>
                            <div>
                              <label className="mb-1 block text-[12px] opacity-75">Text color</label>
                              <div className="flex items-center gap-2">
                                <input
                                  type="color"
                                  value={styleTheme.textHex}
                                  onChange={(e) => onUpdateStyleTheme({ ...styleTheme, textHex: e.target.value })}
                                  className="h-9 w-10 cursor-pointer rounded border border-[#CBD5E1]"
                                />
                                <input
                                  type="text"
                                  value={styleTheme.textHex}
                                  onChange={(e) => onUpdateStyleTheme({ ...styleTheme, textHex: e.target.value })}
                                  className={`flex-1 rounded-lg border px-3 py-1.5 font-mono text-[12.5px] ${isDark ? "border-[#333333] bg-[#262626]" : "border-[#E4EAEE] bg-[#F8FAFC]"}`}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <p className="mb-2 text-[13px] font-bold">Button Radius</p>
                          <Select.Root
                            value={styleTheme.buttonRadius}
                            onValueChange={(val) => onUpdateStyleTheme({ ...styleTheme, buttonRadius: val })}
                          >
                            <Select.Trigger className={`flex h-9 w-full items-center justify-between rounded-lg border px-3 text-[13px] ${isDark ? "border-[#333333] bg-[#262626]" : "border-[#E4EAEE] bg-[#F8FAFC]"}`}>
                              <Select.Value />
                              <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#64748B]" />
                            </Select.Trigger>
                            <Select.Portal>
                              <Select.Content className={`z-[60] rounded-xl border p-1 shadow-shuffle-modal ${surfaceCls}`}>
                                <Select.Viewport>
                                  {[
                                    { value: "0px", label: "Sharp (0px)" },
                                    { value: "6px", label: "Flex Default (6px)" },
                                    { value: "12px", label: "Soft Rounded (12px)" },
                                    { value: "9999px", label: "Full Pill (9999px)" },
                                  ].map((opt) => (
                                    <Select.Item key={opt.value} value={opt.value} className="cursor-pointer rounded-lg px-3 py-2 text-[13px] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white">
                                      <Select.ItemText>{opt.label}</Select.ItemText>
                                    </Select.Item>
                                  ))}
                                </Select.Viewport>
                              </Select.Content>
                            </Select.Portal>
                          </Select.Root>
                        </div>
                      </>
                    )}

                    {twTab === "typography" && (
                      <div className="space-y-4">
                        <div>
                          <label className="mb-1.5 block text-[12px] font-semibold">Body Font Family</label>
                          <select
                            value={styleTheme.bodyFont}
                            onChange={(e) => onUpdateStyleTheme({ ...styleTheme, bodyFont: e.target.value })}
                            className={`h-9 w-full rounded-lg border px-3 text-[13px] ${isDark ? "border-[#333333] bg-[#262626]" : "border-[#E4EAEE] bg-[#F8FAFC]"}`}
                          >
                            <option value="Poppins">Poppins (Flex Default)</option>
                            <option value="Basier circle">Basier circle</option>
                            <option value="system-ui">System UI</option>
                            <option value="Georgia">Georgia Serif</option>
                          </select>
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[12px] font-semibold">Heading Font Family</label>
                          <select
                            value={styleTheme.headingFont}
                            onChange={(e) => onUpdateStyleTheme({ ...styleTheme, headingFont: e.target.value })}
                            className={`h-9 w-full rounded-lg border px-3 text-[13px] ${isDark ? "border-[#333333] bg-[#262626]" : "border-[#E4EAEE] bg-[#F8FAFC]"}`}
                          >
                            <option value="Poppins">Poppins (Flex Default)</option>
                            <option value="Basier circle">Basier circle</option>
                            <option value="system-ui">System UI</option>
                            <option value="Georgia">Georgia Serif</option>
                          </select>
                        </div>
                        <div>
                          <label className="mb-2 block text-[12px] font-semibold">Heading Scale</label>
                          <div className="grid grid-cols-3 gap-2">
                            {(["compact", "normal", "display"] as const).map((scale) => (
                              <button
                                key={scale}
                                type="button"
                                onClick={() => onUpdateStyleTheme({ ...styleTheme, headingScale: scale })}
                                className={`rounded-lg border py-2 text-[12px] font-medium capitalize ${
                                  styleTheme.headingScale === scale
                                    ? "border-[#3758F9] bg-[#3758F9] text-white"
                                    : isDark
                                      ? "border-[#333333] bg-[#262626]"
                                      : "border-[#E4EAEE] bg-[#F8FAFC]"
                                }`}
                              >
                                {scale}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {twTab === "colors" && (
                      <div>
                        <p className="mb-3 text-[13px] font-bold">Primary Brand Color</p>
                        <div className="space-y-2">
                          {ACCENT_PRESETS.map((preset) => (
                            <button
                              key={preset.name}
                              type="button"
                              onClick={() =>
                                onUpdateStyleTheme({
                                  ...styleTheme,
                                  accentHex: preset.hex,
                                  accentHoverHex: preset.hover,
                                  accentTintHex: preset.tint,
                                })
                              }
                              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-[13px] font-medium ${
                                styleTheme.accentHex === preset.hex
                                  ? "border-[#3758F9] ring-2 ring-[#3758F9]/20"
                                  : isDark
                                    ? "border-[#333333] bg-[#262626]"
                                    : "border-[#E4EAEE] bg-white"
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                <span className="h-4 w-4 rounded-full" style={{ backgroundColor: preset.hex }} />
                                <span>{preset.name}</span>
                              </span>
                              <span className="font-mono text-[11px] opacity-60">{preset.hex}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {twTab === "containers" && (
                      <div className="space-y-4">
                        <p className="text-[13px] font-bold">Responsive Container Max-Width</p>
                        {["1024px", "1140px", "1280px", "1440px"].map((w) => (
                          <button
                            key={w}
                            type="button"
                            onClick={() => onUpdateStyleTheme({ ...styleTheme, containerMaxWidth: w })}
                            className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-[13px] ${
                              styleTheme.containerMaxWidth === w
                                ? "border-[#3758F9] bg-[#EEF2FF] text-[#3758F9] font-semibold"
                                : isDark
                                  ? "border-[#333333] bg-[#262626]"
                                  : "border-[#E4EAEE] bg-[#F8FAFC]"
                            }`}
                          >
                            <span>Max Width</span>
                            <span className="font-mono">{w}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {twTab === "custom" && (
                      <div>
                        <label className="mb-2 block text-[12.5px] font-semibold">Custom CSS Rules</label>
                        <textarea
                          rows={10}
                          value={styleTheme.customCss}
                          onChange={(e) => onUpdateStyleTheme({ ...styleTheme, customCss: e.target.value })}
                          placeholder={".flex-canvas h1 {\n  letter-spacing: -0.03em;\n}"}
                          className="w-full rounded-lg border border-[#333333] bg-[#0F172A] p-3 font-mono text-[12px] text-[#E2E8F0] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {/* Right Live Preview Pane */}
                  <div className="shuffle-scroll flex-1 overflow-y-auto bg-[#F4F5F7] p-5">
                    <div className="overflow-hidden rounded-xl border border-[#E4EAEE] bg-white shadow-sm">
                      <div style={{ width: "1366px", transform: "scale(0.52)", transformOrigin: "top left" }}>
                        {activePage.sections.slice(0, 2).map((sec) => (
                          <SectionRenderer
                            key={sec.uid}
                            section={sec}
                            device="desktop"
                            selectedNodeId={null}
                            styleTheme={styleTheme}
                            readOnly
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`flex shrink-0 items-center justify-end gap-2 border-t px-6 py-3.5 ${isDark ? "border-[#2E2E2E]" : "border-[#E4EAEE]"}`}>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-lg bg-[#3758F9] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0]"
                  >
                    Save & Apply
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        )}

        {/* 5. HTML / JSX CODE MODAL */}
        {activeModal === "html" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[680px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <Dialog.Title className="text-[18px] font-bold">
                Component Code — {htmlSection?.title}
              </Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B]">
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>
            <pre className="shuffle-scroll max-h-[380px] overflow-auto rounded-xl bg-[#0F172A] p-4 font-mono text-[12px] leading-relaxed text-[#E2E8F0]">
              <code>{generatedMarkup}</code>
            </pre>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => copyText("html-code", generatedMarkup)}
                className="rounded-lg bg-[#3758F9] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0]"
              >
                {copiedId === "html-code" ? "Copied!" : "Copy Markup"}
              </button>
            </div>
          </Dialog.Content>
        )}

        {/* 6. UI LIBRARY MODAL */}
        {activeModal === "library" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[520px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <Dialog.Title className="text-[19px] font-bold">UI Library — Flex for Tailwind CSS</Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B]">
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>
            <Dialog.Description className={`mb-5 text-[13.5px] leading-relaxed ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
              All 51 Flex Landing &amp; Dashboard categories are unlocked in this workspace. Hover any category on the left sidebar to browse and drag components directly onto your canvas.
            </Dialog.Description>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg bg-[#3758F9] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0]"
              >
                Continue Editing
              </button>
            </div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
