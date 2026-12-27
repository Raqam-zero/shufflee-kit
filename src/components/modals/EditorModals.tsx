"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import * as Select from "@radix-ui/react-select";
import {
  CanvasSection,
  ExportFormat,
  StyleThemeConfig,
  ThemeMode,
} from "@/types/editor";
import {
  AiStarsIcon,
  BrowserViewIcon,
  CloseModalIcon,
  GridViewIcon,
  ModifyLookBrushIcon,
  TailwindSlidersIcon,
} from "@/components/icons/ShuffleIcons";

interface ModalsProps {
  theme: ThemeMode;
  activeModal:
    | null
    | "onboarding"
    | "change-styles"
    | "tools"
    | "html"
    | "ai-agent"
    | "account"
    | "library";
  onClose: () => void;
  styleTheme: StyleThemeConfig;
  onUpdateStyleTheme: (next: StyleThemeConfig) => void;
  htmlSection: CanvasSection | null;
  exportFormat: ExportFormat;
  onApplyAiPreset: (preset: "saas" | "fintech" | "agency") => void;
  onTriggerDownload: () => void;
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
  styleTheme,
  onUpdateStyleTheme,
  htmlSection,
  exportFormat,
  onApplyAiPreset,
  onTriggerDownload,
}: ModalsProps) {
  const isDark = theme === "dark";
  const [styleView, setStyleView] = useState<"menu" | "modify" | "config">("menu");
  const [aiPrompt, setAiPrompt] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);

  const surfaceCls = isDark
    ? "bg-[#1D1D1D] text-[#DFDFDF] border border-[#2E2E2E]"
    : "bg-white text-[#161E2E]";

  const subCardCls = isDark
    ? "bg-[#262626] border-[#333333] hover:border-[#3758F9]"
    : "bg-[#F8FAFC] border-[#EEF1F4] hover:border-[#3758F9] hover:bg-[#F4F6FB]";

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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-[5px] animate-fade-in" />

        {/* 1. Change Styles Modal (matches 10_change_styles_modal.png) */}
        {activeModal === "change-styles" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[520px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-5 flex items-start justify-between">
              <div>
                <Dialog.Title className="text-[20px] font-bold">
                  {styleView === "menu"
                    ? "Change Styles"
                    : styleView === "modify"
                      ? "Modify look"
                      : "Tailwind CSS config"}
                </Dialog.Title>
                <Dialog.Description className={`mt-1 text-[13.5px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                  {styleView === "menu"
                    ? "What would you like to change?"
                    : "Changes apply live across every Flex component on the canvas."}
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="rounded-lg p-1 text-[#64748B] hover:bg-black/5"
                >
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>

            {styleView === "menu" ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setStyleView("modify")}
                  className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all ${subCardCls}`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#3758F9] ${
                      isDark ? "bg-[#1D1D1D]" : "bg-white shadow-sm"
                    }`}
                  >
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
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#3758F9] ${
                      isDark ? "bg-[#1D1D1D]" : "bg-white shadow-sm"
                    }`}
                  >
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
            ) : (
              <div className="space-y-5">
                {/* Brand Accent Color Picker */}
                <div>
                  <label className="mb-2 block text-[12.5px] font-semibold">
                    Primary Brand Accent
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ACCENT_PRESETS.map((preset) => {
                      const active = styleTheme.accentHex === preset.hex;
                      return (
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
                          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-all ${
                            active
                              ? "border-[#3758F9] ring-2 ring-[#3758F9]/25"
                              : isDark
                                ? "border-[#333333] bg-[#262626]"
                                : "border-[#E4EAEE] bg-white"
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full"
                            style={{ backgroundColor: preset.hex }}
                          />
                          <span>{preset.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Button Border Radius Radix Select */}
                <div>
                  <label className="mb-2 block text-[12.5px] font-semibold">
                    Button Border Radius
                  </label>
                  <Select.Root
                    value={styleTheme.buttonRadius}
                    onValueChange={(val) =>
                      onUpdateStyleTheme({ ...styleTheme, buttonRadius: val })
                    }
                  >
                    <Select.Trigger
                      className={`flex h-10 w-full items-center justify-between rounded-lg border px-3 text-[13px] ${
                        isDark
                          ? "border-[#333333] bg-[#262626] text-white"
                          : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E]"
                      }`}
                    >
                      <Select.Value />
                      <i className="icon-sidebar-arrow-expand text-[9px] text-[#64748B]" />
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.Content
                        className={`z-[60] overflow-hidden rounded-xl border p-1 shadow-shuffle-modal ${surfaceCls}`}
                      >
                        <Select.Viewport>
                          {[
                            { value: "0px", label: "Sharp (0px)" },
                            { value: "6px", label: "Flex Default (6px)" },
                            { value: "12px", label: "Soft Rounded (12px)" },
                            { value: "9999px", label: "Full Pill (9999px)" },
                          ].map((opt) => (
                            <Select.Item
                              key={opt.value}
                              value={opt.value}
                              className="cursor-pointer rounded-lg px-3 py-2 text-[13px] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                            >
                              <Select.ItemText>{opt.label}</Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.Viewport>
                      </Select.Content>
                    </Select.Portal>
                  </Select.Root>
                </div>

                {/* Heading Scale */}
                <div>
                  <label className="mb-2 block text-[12.5px] font-semibold">
                    Typography Display Scale
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["compact", "normal", "display"] as const).map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        onClick={() =>
                          onUpdateStyleTheme({ ...styleTheme, headingScale: scale })
                        }
                        className={`rounded-lg border py-2 text-[12.5px] font-medium capitalize transition-colors ${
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

                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStyleView("menu")}
                    className="rounded-lg px-3 py-2 text-[13px] font-medium text-[#536387] hover:bg-black/5"
                  >
                    &larr; Back
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-lg bg-[#3758F9] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0]"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </Dialog.Content>
        )}

        {/* 2. Tools Modal ("Get more out of Shuffle" with Radix Tabs) */}
        {activeModal === "tools" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[620px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <Dialog.Title className="text-[20px] font-bold">
                  Get more out of Shuffle
                </Dialog.Title>
                <Dialog.Description className={`mt-0.5 text-[13px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                  Export your project cleanly or integrate directly with your coding workflow.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B] hover:bg-black/5">
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>

            <Tabs.Root defaultValue="agents">
              <Tabs.List
                className={`mb-4 inline-flex rounded-xl p-1 ${
                  isDark ? "bg-[#262626]" : "bg-[#F4F5F7]"
                }`}
              >
                {[
                  { id: "agents", label: "Coding Agents" },
                  { id: "explore", label: "Explore designs" },
                  { id: "shortcuts", label: "Shortcuts" },
                ].map((tab) => (
                  <Tabs.Trigger
                    key={tab.id}
                    value={tab.id}
                    className={`rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors data-[state=active]:bg-[#3758F9] data-[state=active]:text-white ${
                      isDark ? "text-[#A3A3A3]" : "text-[#536387]"
                    }`}
                  >
                    {tab.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              <Tabs.Content value="agents" className="space-y-3">
                <div className={`rounded-xl border p-4 ${subCardCls}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[14px] font-semibold">Download {exportFormat.toUpperCase()} Source</p>
                      <p className={`text-[12.5px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                        Export your active Flex page as clean Tailwind CSS + Next.js code.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onTriggerDownload}
                      className="rounded-lg bg-[#3758F9] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#2847E0]"
                    >
                      Download
                    </button>
                  </div>
                </div>
                <div className={`rounded-xl border p-4 ${subCardCls}`}>
                  <p className="text-[14px] font-semibold">DESIGN.md Ready</p>
                  <p className={`mt-1 text-[12.5px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                    Design tokens, Basier Circle + Poppins typography, and Flex Tailwind classes are synchronized for coding agents.
                  </p>
                </div>
              </Tabs.Content>

              <Tabs.Content value="explore" className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: "Flex UI", desc: "Tailwind CSS SaaS Landing & Dashboard" },
                    { name: "Zospace", desc: "Bold startup marketing templates" },
                    { name: "Metis", desc: "Minimalist product & agency blocks" },
                    { name: "Artemis", desc: "Analytics dashboard components" },
                  ].map((lib) => (
                    <div key={lib.name} className={`rounded-xl border p-3.5 ${subCardCls}`}>
                      <p className="text-[13.5px] font-semibold">{lib.name}</p>
                      <p className={`mt-0.5 text-[12px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                        {lib.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </Tabs.Content>

              <Tabs.Content value="shortcuts" className="space-y-2 text-[13px]">
                {[
                  ["Undo last action", "Ctrl / Cmd + Z"],
                  ["Redo action", "Ctrl / Cmd + Shift + Z"],
                  ["Deselect element", "Escape"],
                  ["Toggle Drag Mode", "Section toolbar button"],
                ].map(([label, keys]) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${subCardCls}`}
                  >
                    <span>{label}</span>
                    <kbd className="rounded bg-black/10 px-2 py-0.5 font-mono text-[11.5px]">
                      {keys}
                    </kbd>
                  </div>
                ))}
              </Tabs.Content>
            </Tabs.Root>
          </Dialog.Content>
        )}

        {/* 3. Onboarding Modal ("ADDING PAGES — Build the complete site") */}
        {activeModal === "onboarding" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[740px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-4 flex items-center justify-between border-b pb-4 border-current/10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#3758F9]">
                  <GridViewIcon width={20} height={20} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    ADDING PAGES
                  </p>
                  <Dialog.Title className="text-[18px] font-bold">
                    Build the complete site
                  </Dialog.Title>
                </div>
              </div>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B] hover:bg-black/5">
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>

            <Dialog.Description className={`mb-5 text-[14px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
              Your project starts with a home page. Add the rest from either view, both show the same pages.
            </Dialog.Description>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className={`rounded-xl border p-4 ${subCardCls}`}>
                <div className="mb-2 flex items-center gap-2 font-semibold">
                  <BrowserViewIcon width={15} height={15} className="text-[#3758F9]" />
                  <span>From the Browser view</span>
                </div>
                <p className="mb-3 text-[12px] opacity-70">One page at a time</p>
                <ol className="space-y-2 text-[12.5px]">
                  <li>1. Click the page name in the bar above your design</li>
                  <li>2. Choose <strong>Add a page</strong> and name it</li>
                  <li>3. Build it with components, just like your first page</li>
                </ol>
              </div>
              <div className={`rounded-xl border p-4 ${subCardCls}`}>
                <div className="mb-2 flex items-center gap-2 font-semibold">
                  <GridViewIcon width={15} height={15} className="text-[#3758F9]" />
                  <span>From the Grid view</span>
                </div>
                <p className="mb-3 text-[12px] opacity-70">Your whole site at a glance</p>
                <ol className="space-y-2 text-[12.5px]">
                  <li>1. Switch to <strong>Grid</strong> at the top of the editor</li>
                  <li>2. Click <strong>Add page</strong> and name it</li>
                  <li>3. See every page side by side, click one to edit it</li>
                </ol>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between pt-3">
              <span className="text-[12.5px] opacity-75">
                Switch views any time with Browser / Grid
              </span>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg bg-[#3758F9] px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#2847E0]"
              >
                Got it
              </button>
            </div>
          </Dialog.Content>
        )}

        {/* 4. HTML Source Code Modal */}
        {activeModal === "html" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[660px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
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
            <pre className="shuffle-scroll max-h-[360px] overflow-auto rounded-xl bg-[#0F172A] p-4 font-mono text-[12px] leading-relaxed text-[#E2E8F0]">
              <code>{generatedMarkup}</code>
            </pre>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(generatedMarkup).catch(() => {});
                  setCopiedCode(true);
                  setTimeout(() => setCopiedCode(false), 1500);
                }}
                className="rounded-lg bg-[#3758F9] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0]"
              >
                {copiedCode ? "Copied!" : "Copy JSX"}
              </button>
            </div>
          </Dialog.Content>
        )}

        {/* 5. AI Agent Modal */}
        {activeModal === "ai-agent" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[540px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#3758F9]">
                  <AiStarsIcon width={16} height={16} />
                </span>
                <Dialog.Title className="text-[18px] font-bold">AI Agent</Dialog.Title>
              </div>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B]">
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>

            <Dialog.Description className={`mb-4 text-[13px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
              Choose an instant AI copy & theme preset or describe how you want to tailor the hero section:
            </Dialog.Description>

            <div className="mb-4 grid grid-cols-3 gap-2.5">
              {[
                { id: "saas" as const, label: "SaaS Platform", sub: "Flex default" },
                { id: "fintech" as const, label: "Fintech App", sub: "Dark + Blue" },
                { id: "agency" as const, label: "Design Studio", sub: "Warm Indigo" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onApplyAiPreset(p.id);
                    handleClose();
                  }}
                  className={`rounded-xl border p-3 text-left transition-all ${subCardCls}`}
                >
                  <p className="text-[13px] font-semibold">{p.label}</p>
                  <p className="text-[11px] opacity-65">{p.sub}</p>
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g. Rewrite headline for a B2B developer API..."
                className={`flex-1 rounded-lg border px-3 py-2 text-[13px] focus:border-[#3758F9] focus:outline-none ${
                  isDark
                    ? "border-[#333333] bg-[#262626] text-white"
                    : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E]"
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  onApplyAiPreset("fintech");
                  setAiPrompt("");
                  handleClose();
                }}
                className="rounded-lg bg-[#3758F9] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0]"
              >
                Apply
              </button>
            </div>
          </Dialog.Content>
        )}

        {/* 6. Create Account / Library Modal */}
        {(activeModal === "account" || activeModal === "library") && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[460px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <Dialog.Title className="text-[19px] font-bold">
                {activeModal === "library"
                  ? "Switch UI Library"
                  : "Unlock Shuffle Pro"}
              </Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B]">
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>
            <Dialog.Description className={`mb-5 text-[13.5px] leading-relaxed ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
              {activeModal === "library"
                ? "This workspace is configured with Flex for Tailwind CSS. You can also export your current design as Next.js TSX or HTML."
                : "Create your Shuffle account to unlock 13,400+ Tailwind CSS, Bootstrap, Bulma, and Material UI components with unlimited project exports."}
            </Dialog.Description>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg px-4 py-2 text-[13px] font-medium text-[#536387] hover:bg-black/5"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onTriggerDownload();
                  handleClose();
                }}
                className="rounded-lg bg-[#3758F9] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0]"
              >
                Export Current Page
              </button>
            </div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
