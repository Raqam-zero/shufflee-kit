"use client";

import React, { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import * as Select from "@radix-ui/react-select";
import {
  CanvasSection,
  DevicePreset,
  EditorPage,
  ExportFormat,
  SectionTemplateKey,
  StyleThemeConfig,
  ThemeMode,
} from "@/types/editor";
import {
  BrowserViewIcon,
  CloseModalIcon,
  DesktopScreenIcon,
  GridViewIcon,
  LargeScreenIcon,
  MobileScreenIcon,
  ModifyLookBrushIcon,
  TabletScreenIcon,
  TailwindSlidersIcon,
  ToolsAgentIcon,
} from "@/components/icons/ShuffleIcons";
import { SectionRenderer } from "../canvas/SectionRenderer";

interface ModalsProps {
  theme: ThemeMode;
  activeModal:
    | null
    | "onboarding"
    | "change-styles"
    | "tools"
    | "html"
    | "ai-agent"
    | "library";
  onClose: () => void;
  activePage: EditorPage;
  styleTheme: StyleThemeConfig;
  onUpdateStyleTheme: (next: StyleThemeConfig) => void;
  htmlSection: CanvasSection | null;
  exportFormat: ExportFormat;
  onExecuteAiCommand: (prompt: string) => void;
  onQuickAddTemplate: (key: SectionTemplateKey) => void;
  onTriggerDownload: () => void;
}

const ACCENT_PRESETS = [
  { name: "Flex Green", hex: "#22C55E", hover: "#16A34A", tint: "#DCFCE7" },
  { name: "Shuffle Blue", hex: "#3758F9", hover: "#2847E0", tint: "#EEF2FF" },
  { name: "Indigo Pulse", hex: "#6366F1", hover: "#4F46E5", tint: "#E0E7FF" },
  { name: "Amber Gold", hex: "#F59E0B", hover: "#D97706", tint: "#FEF3C7" },
  { name: "Rose Red", hex: "#E11D48", hover: "#BE123C", tint: "#FFE4E6" },
];

const AI_SUGGESTIONS = [
  "Add a pricing section after the hero",
  "Make all buttons green",
  "Shorten the hero headline",
  "Move testimonials above pricing",
];

const AGENT_SUBTABS = [
  { id: "download", label: "Download" },
  { id: "claude", label: "Design with Claude" },
  { id: "codex", label: "Design with Codex" },
  { id: "wordpress", label: "WordPress" },
  { id: "design", label: "DESIGN.md" },
] as const;

export function EditorModals({
  theme,
  activeModal,
  onClose,
  activePage,
  styleTheme,
  onUpdateStyleTheme,
  htmlSection,
  exportFormat,
  onExecuteAiCommand,
  onQuickAddTemplate,
  onTriggerDownload,
}: ModalsProps) {
  const isDark = theme === "dark";
  const [styleView, setStyleView] = useState<"menu" | "modify" | "config">("menu");
  const [twTab, setTwTab] = useState<"general" | "typography" | "colors" | "containers" | "custom">("general");
  const [agentSubTab, setAgentSubTab] = useState<(typeof AGENT_SUBTABS)[number]["id"]>("download");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiPreviewDevice, setAiPreviewDevice] = useState<DevicePreset>("desktop");
  const [aiHistory, setAiHistory] = useState<string[]>([]);
  const [guideTab, setGuideTab] = useState<"pages" | "blocks" | "customize" | "export">("pages");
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

  const agentPromptText: Record<(typeof AGENT_SUBTABS)[number]["id"], { title: string; desc: string; body: string }> = {
    download: {
      title: "Send the download prompt to your agent",
      desc: "Your agent can export or scaffold this exact Flex Tailwind project with all assets.",
      body: `Export this Shuffle Flex Tailwind project (${exportFormat.toUpperCase()}) for page "${activePage.name}":\n\nSections (${activePage.sections.length}):\n${activePage.sections
        .map((s, i) => `  ${i + 1}. ${s.title} (${s.componentId}) — variant: ${s.variant}`)
        .join("\n")}\n\nTokens:\n  Accent: ${styleTheme.accentHex}\n  Background: ${styleTheme.backgroundHex}\n  Font: ${styleTheme.bodyFont}\n  Radius: ${styleTheme.buttonRadius}`,
    },
    claude: {
      title: "Design with Claude Code",
      desc: "Paste this context into Claude Code to extend your Shuffle Flex project.",
      body: `Use the Flex for Tailwind CSS design system documented in DESIGN.md.\nKeep Poppins typography, coolGray scale (#2A3342 / #556987), and accent ${styleTheme.accentHex}.\nActive page: ${activePage.name} (${activePage.sections.length} sections).`,
    },
    codex: {
      title: "Design with OpenAI Codex",
      desc: "Ready-to-use prompt for Codex CLI or web workspace.",
      body: `Refactor and expand ${activePage.name} using Next.js App Router + Tailwind CSS.\nPreserve exact Flex UI visual tokens (accent ${styleTheme.accentHex}, radius ${styleTheme.buttonRadius}) and local assets in public/flex-ui-assets/.`,
    },
    wordpress: {
      title: "Export for WordPress Block Theme",
      desc: "Convert these Flex sections into reusable Gutenberg block patterns.",
      body: `<!-- wp:group {"layout":{"type":"constrained"}} -->\n${activePage.sections
        .map((s) => `<!-- Shuffle Flex Block: ${s.title} (${s.componentId}) -->`)
        .join("\n")}\n<!-- /wp:group -->`,
    },
    design: {
      title: "DESIGN.md Specification",
      desc: "Synchronized design tokens ready to copy into any repo.",
      body: `# Flex UI Theme Tokens\n- Background: ${styleTheme.backgroundHex}\n- Body Text: ${styleTheme.textHex}\n- Brand Accent: ${styleTheme.accentHex}\n- Body Font: ${styleTheme.bodyFont}\n- Heading Font: ${styleTheme.headingFont}\n- Button Radius: ${styleTheme.buttonRadius}\n- Container Max Width: ${styleTheme.containerMaxWidth}`,
    },
  };

  const handleClose = () => {
    setStyleView("menu");
    onClose();
  };

  const runAiPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onExecuteAiCommand(trimmed);
    setAiHistory((prev) => [...prev, trimmed]);
    setAiPrompt("");
  };

  return (
    <Dialog.Root open={activeModal !== null} onOpenChange={(open) => !open && handleClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-[5px] animate-fade-in" />

        {/* 1. FULL-SCREEN DARK SPLIT-PANE AI AGENT (matches deep_11_ai_agent_panel.png 1:1) */}
        {activeModal === "ai-agent" && (
          <Dialog.Content className="animate-modal-in fixed left-1/2 top-1/2 z-50 flex h-[88vh] w-[94vw] max-w-[1320px] flex-col overflow-hidden rounded-[14px] border border-[#2A2A2A] bg-[#131313] text-[#DFDFDF] shadow-shuffle-modal focus:outline-none">
            {/* Top Bar */}
            <div className="flex h-[54px] shrink-0 items-center justify-between border-b border-[#242424] bg-[#181818] px-5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[14px] font-bold text-[#3758F9]">&lt;/&gt;</span>
                <Dialog.Title className="text-[16px] font-semibold text-white">
                  AI Agent
                </Dialog.Title>
                <Dialog.Description className="sr-only">
                  Describe changes for the active page and preview them live.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#8C8C8C] transition-colors hover:bg-white/10 hover:text-white focus:outline-none"
                >
                  <CloseModalIcon width={16} height={16} />
                </button>
              </Dialog.Close>
            </div>

            {/* Split Body */}
            <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
              {/* Left Chat & Composer Pane */}
              <div className="flex w-full lg:w-[49%] shrink-0 flex-col border-r border-[#242424] bg-[#131313]">
                <div className="shuffle-scroll flex flex-1 flex-col items-center justify-center overflow-y-auto px-8 py-8 text-center">
                  <h3 className="mb-2.5 text-[18px] font-bold text-white">
                    What should we change on this page?
                  </h3>
                  <p className="mb-6 max-w-[380px] text-[13px] leading-relaxed text-[#8C8C8C]">
                    Describe it in your own words. The AI Agent can edit, add, remove or reorder
                    sections, and you&apos;ll see the result in the preview.
                  </p>

                  {/* 4 Exact Pill Suggestions from deep_11_ai_agent_panel.png */}
                  <div className="flex max-w-[480px] flex-wrap justify-center gap-2">
                    {AI_SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => runAiPrompt(s)}
                        className="rounded-full border border-[#2C2C2C] bg-[#1C1C1C] px-3.5 py-1.5 text-[12px] text-[#C4C4C4] transition-colors hover:border-[#3758F9] hover:text-white"
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  {/* Applied Changes Log */}
                  {aiHistory.length > 0 && (
                    <div className="mt-6 w-full max-w-[440px] space-y-2 text-left">
                      {aiHistory.map((item, idx) => (
                        <div
                          key={`${item}-${idx}`}
                          className="flex items-center justify-between rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-2 text-[12px] text-[#86EFAC]"
                        >
                          <span className="truncate">&#10003; Applied: {item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom AI Composer matching deep_11 */}
                <div className="shrink-0 border-t border-[#242424] bg-[#0E0E0E]">
                  <div className="border-b border-[#1E1E1E] px-4 py-2.5 text-[13.5px] font-semibold text-white">
                    AI Agent
                  </div>
                  <div className="bg-[#181818] p-3">
                    <textarea
                      rows={3}
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                          e.preventDefault();
                          runAiPrompt(aiPrompt);
                        }
                      }}
                      placeholder="Describe what to change on this page..."
                      className="w-full resize-none bg-transparent text-[13px] text-white placeholder-[#6B7280] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#1E1E1E] px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={() => runAiPrompt("Add a features section with images")}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#303030] bg-[#1B1B1B] px-2.5 py-1.5 text-[12px] text-[#A3A3A3] transition-colors hover:border-[#4B5563] hover:text-white"
                    >
                      <i className="icon-sidebar-icon-image text-[12px]" />
                      <span>Add media</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => runAiPrompt(aiPrompt || AI_SUGGESTIONS[0])}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
                    >
                      <span>Generate</span>
                      <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px]">Ctrl ↵</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Live Browser Preview Pane */}
              <div className="flex min-h-0 flex-1 flex-col bg-[#1B1B1B] p-5">
                <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[12px] bg-white shadow-xl">
                  <div className="flex h-[42px] shrink-0 items-center justify-between border-b border-[#EEF1F4] bg-white px-4">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="flex items-center gap-2.5">
                      {(["large", "desktop", "tablet", "mobile"] as const).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setAiPreviewDevice(d)}
                          className={aiPreviewDevice === d ? "text-[#3758F9]" : "text-[#94A3B8]"}
                        >
                          {d === "large" && <LargeScreenIcon className="h-4 w-5" />}
                          {d === "desktop" && <DesktopScreenIcon className="h-4 w-4" />}
                          {d === "tablet" && <TabletScreenIcon className="h-4 w-3.5" />}
                          {d === "mobile" && <MobileScreenIcon className="h-4 w-3" />}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="shuffle-scroll flex-1 overflow-y-auto overflow-x-hidden bg-white">
                    <div
                      style={{
                        width: "212%",
                        transform: "scale(0.4717)",
                        transformOrigin: "top left",
                      }}
                    >
                      {activePage.sections.map((sec) => (
                        <SectionRenderer
                          key={sec.uid}
                          section={sec}
                          device={aiPreviewDevice}
                          selectedNodeId={null}
                          styleTheme={styleTheme}
                          readOnly
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Dialog.Content>
        )}

        {/* 2. CHANGE STYLES + FULL TAILWIND STYLES STUDIO (matches 10_change_styles_modal.png & clean_05) */}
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

        {/* 3. TOOLS MODAL ("Get more out of Shuffle" matching clean_02_tools_agents.png — UNLOCKED) */}
        {activeModal === "tools" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[820px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-3.5">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${isDark ? "border-[#333333] bg-[#262626]" : "border-[#E4EAEE] bg-[#F8FAFC]"}`}>
                  <ToolsAgentIcon width={22} height={22} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                    TOOLS
                  </p>
                  <Dialog.Title className="text-[19px] font-bold">
                    Get more out of Shuffle
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Coding agents, design explorer, and editor shortcuts.
                  </Dialog.Description>
                </div>
              </div>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close" className="rounded-lg p-1 text-[#64748B] hover:bg-black/5">
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>

            <Tabs.Root defaultValue="agents">
              <Tabs.List className={`mb-5 flex gap-6 border-b ${isDark ? "border-[#2E2E2E]" : "border-[#EEF1F4]"}`}>
                {[
                  { id: "agents", label: "Coding Agents" },
                  { id: "explore", label: "Explore designs" },
                  { id: "shortcuts", label: "Shortcuts" },
                ].map((tab) => (
                  <Tabs.Trigger
                    key={tab.id}
                    value={tab.id}
                    className={`border-b-2 border-transparent pb-2.5 text-[13.5px] font-medium transition-colors data-[state=active]:border-[#3758F9] data-[state=active]:font-semibold data-[state=active]:text-[#161E2E] dark:data-[state=active]:text-white ${
                      isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                    }`}
                  >
                    {tab.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              {/* Coding Agents Tab (exact 5 sub-pills matching clean_02, fully unlocked!) */}
              <Tabs.Content value="agents" className="space-y-4">
                <div className={`inline-flex flex-wrap gap-1 rounded-xl p-1 ${isDark ? "bg-[#262626]" : "bg-[#F4F5F7]"}`}>
                  {AGENT_SUBTABS.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setAgentSubTab(sub.id)}
                      className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-medium transition-all ${
                        agentSubTab === sub.id
                          ? isDark
                            ? "bg-[#383838] text-white shadow-sm"
                            : "bg-white text-[#161E2E] font-semibold shadow-sm"
                          : isDark
                            ? "text-[#A3A3A3] hover:text-white"
                            : "text-[#536387] hover:text-[#161E2E]"
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                <div className={`overflow-hidden rounded-xl border ${isDark ? "border-[#2E2E2E] bg-[#222222]" : "border-[#E4EAEE] bg-white"}`}>
                  <div className={`flex items-center justify-between border-b px-4 py-3.5 ${isDark ? "border-[#2E2E2E]" : "border-[#EEF1F4]"}`}>
                    <div>
                      <p className="text-[14px] font-semibold">{agentPromptText[agentSubTab].title}</p>
                      <p className={`text-[12px] ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                        {agentPromptText[agentSubTab].desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyText(agentSubTab, agentPromptText[agentSubTab].body)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                          isDark
                            ? "border-[#383838] bg-[#2A2A2A] hover:bg-[#333333]"
                            : "border-[#E4EAEE] bg-white hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span>{copiedId === agentSubTab ? "Copied!" : "Copy"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={onTriggerDownload}
                        className="rounded-lg bg-[#3758F9] px-3.5 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#2847E0]"
                      >
                        Download Code
                      </button>
                    </div>
                  </div>
                  <pre className={`shuffle-scroll max-h-[220px] overflow-auto p-4 font-mono text-[12px] leading-relaxed ${isDark ? "bg-[#161616] text-[#D4D4D4]" : "bg-[#FAFBFD] text-[#475569]"}`}>
                    <code>{agentPromptText[agentSubTab].body}</code>
                  </pre>
                </div>
              </Tabs.Content>

              {/* Explore Designs Tab with real downloaded preview thumbnails */}
              <Tabs.Content value="explore" className="grid grid-cols-2 gap-4">
                {[
                  {
                    title: "Flex SaaS Hero",
                    cat: "Headers",
                    img: "/previews/headers-white-pattern_6114cd58_01_awz.webp",
                    key: "flex-header-hero" as SectionTemplateKey,
                  },
                  {
                    title: "Flex Feature Cards",
                    cat: "Features",
                    img: "/previews/features-white-pattern_79798086_01_awz.webp",
                    key: "flex-features-grid" as SectionTemplateKey,
                  },
                  {
                    title: "Flex Pricing Tiers",
                    cat: "Pricing",
                    img: "/previews/pricing-white-pattern_e9e21a57_01_awz.webp",
                    key: "flex-pricing" as SectionTemplateKey,
                  },
                  {
                    title: "Flex How It Works",
                    cat: "How it works",
                    img: "/previews/how-it-works-white-pattern_7609e005_01_awz.webp",
                    key: "flex-how-it-works" as SectionTemplateKey,
                  },
                ].map((card) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => {
                      onQuickAddTemplate(card.key);
                      handleClose();
                    }}
                    className={`group overflow-hidden rounded-xl border text-left transition-all ${subCardCls}`}
                  >
                    <div className="overflow-hidden bg-white">
                      <Image
                        src={card.img}
                        alt={card.title}
                        width={360}
                        height={200}
                        unoptimized
                        className="h-[140px] w-full object-cover object-top transition-transform group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex items-center justify-between px-3.5 py-2.5">
                      <div>
                        <p className="text-[13px] font-semibold">{card.title}</p>
                        <p className="text-[11px] opacity-65">{card.cat}</p>
                      </div>
                      <span className="text-[12px] font-semibold text-[#3758F9]">+ Insert</span>
                    </div>
                  </button>
                ))}
              </Tabs.Content>

              {/* Shortcuts Tab */}
              <Tabs.Content value="shortcuts" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-[13px]">
                {[
                  ["Undo last action", "Ctrl / ⌘ + Z"],
                  ["Redo last action", "Ctrl / ⌘ + Shift + Z"],
                  ["Deselect / close drawer", "Escape"],
                  ["Grid view zoom to fit", "0"],
                  ["Grid view zoom in / out", "Ctrl / ⌘ + Scroll"],
                  ["Grid view pan canvas", "Drag background"],
                  ["Reorder sections", "Toggle Drag Mode"],
                  ["AI Agent generate", "Ctrl / ⌘ + Enter"],
                ].map(([label, keys]) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${subCardCls}`}
                  >
                    <span>{label}</span>
                    <kbd className="rounded bg-black/10 px-2 py-0.5 font-mono text-[11.5px] dark:bg-white/10">
                      {keys}
                    </kbd>
                  </div>
                ))}
              </Tabs.Content>
            </Tabs.Root>
          </Dialog.Content>
        )}

        {/* 4. ILLUSTRATED ONBOARDING / GUIDE MODAL (matches 01_desktop_initial.png + modal-help assets) */}
        {activeModal === "onboarding" && (
          <Dialog.Content
            className={`animate-modal-in fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-[820px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
          >
            <div className="mb-4 flex items-center justify-between border-b pb-4 border-current/10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#3758F9]">
                  <GridViewIcon width={20} height={20} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    ADDING PAGES &amp; GUIDE
                  </p>
                  <Dialog.Title className="text-[19px] font-bold">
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

            {/* Sub-navigation matching Shuffle modal-help */}
            <div className="mb-4 flex flex-wrap gap-2">
              {[
                { id: "pages" as const, label: "Adding Pages" },
                { id: "blocks" as const, label: "Building Blocks" },
                { id: "customize" as const, label: "Customizations" },
                { id: "export" as const, label: "Export Project" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setGuideTab(t.id)}
                  className={`rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                    guideTab === t.id
                      ? "bg-[#3758F9] text-white"
                      : isDark
                        ? "bg-[#262626] text-[#A3A3A3]"
                        : "bg-[#F4F5F7] text-[#536387]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {guideTab === "pages" ? (
              <>
                <Dialog.Description className={`mb-5 text-[14px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                  Your project starts with a home page. Add the rest from either view, both show the same pages.
                </Dialog.Description>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Card 1: Browser view with exact mini-illustration matching 01_desktop_initial.png */}
                  <div className={`overflow-hidden rounded-xl border ${subCardCls}`}>
                    <div className="relative h-[138px] overflow-hidden bg-gradient-to-b from-[#EEF2FF] to-[#F8FAFC] p-4">
                      <div className="mx-auto w-[86%] rounded-lg border border-[#E2E8F0] bg-white p-2 shadow-sm">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" />
                          </div>
                          <span className="rounded border border-[#22C55E] bg-[#DCFCE7] px-2 py-0.5 text-[9px] font-semibold text-[#15803D]">
                            index.html ▾
                          </span>
                          <span className="w-6" />
                        </div>
                        <div className="mx-auto w-[110px] rounded-md border border-[#E2E8F0] bg-white p-1.5 text-[9px] shadow-md">
                          <div className="px-1.5 py-0.5 font-medium text-[#161E2E]">index.html</div>
                          <div className="px-1.5 py-0.5 text-[#64748B]">about.html</div>
                          <div className="mt-1 rounded bg-[#DCFCE7] px-1.5 py-0.5 font-semibold text-[#15803D]">
                            + Add a page
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="mb-1 flex items-center gap-2 font-semibold">
                        <BrowserViewIcon width={15} height={15} className="text-[#3758F9]" />
                        <span>From the Browser view</span>
                      </div>
                      <p className="mb-3 text-[12px] opacity-70">One page at a time</p>
                      <ol className="space-y-1.5 text-[12.5px]">
                        <li><span className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-bold text-[#3758F9]">1</span>Click the page name in the bar above your design</li>
                        <li><span className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-bold text-[#3758F9]">2</span>Choose <strong>Add a page</strong> and name it</li>
                        <li><span className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-bold text-[#3758F9]">3</span>Build it with components, just like your first page</li>
                      </ol>
                    </div>
                  </div>

                  {/* Card 2: Grid view with exact mini-illustration matching 01_desktop_initial.png */}
                  <div className={`overflow-hidden rounded-xl border ${subCardCls}`}>
                    <div
                      className="relative h-[138px] overflow-hidden bg-[#F8FAFC] p-4"
                      style={{ backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)", backgroundSize: "10px 10px" }}
                    >
                      <div className="grid grid-cols-3 gap-2">
                        <div className="h-11 rounded border border-[#E2E8F0] bg-white shadow-sm" />
                        <div className="h-11 rounded border border-[#E2E8F0] bg-white shadow-sm" />
                        <div className="h-11 rounded border border-[#E2E8F0] bg-white shadow-sm" />
                        <div className="h-11 rounded border border-[#E2E8F0] bg-white shadow-sm" />
                        <div className="flex h-11 items-center justify-center rounded border border-dashed border-[#22C55E] bg-[#DCFCE7]/70 font-bold text-[#16A34A]">
                          +
                        </div>
                        <div className="flex items-end justify-end">
                          <span className="rounded bg-[#22C55E] px-2 py-1 text-[9px] font-bold text-white shadow">
                            + Add page
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="mb-1 flex items-center gap-2 font-semibold">
                        <GridViewIcon width={15} height={15} className="text-[#3758F9]" />
                        <span>From the Grid view</span>
                      </div>
                      <p className="mb-3 text-[12px] opacity-70">Your whole site at a glance</p>
                      <ol className="space-y-1.5 text-[12.5px]">
                        <li><span className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-bold text-[#3758F9]">1</span>Switch to <strong>Grid</strong> at the top of the editor</li>
                        <li><span className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-bold text-[#3758F9]">2</span>Click <strong>Add page</strong> and name it</li>
                        <li><span className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-bold text-[#3758F9]">3</span>See every page side by side, click one to edit it</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-2">
                <div className="overflow-hidden rounded-xl border border-[#E4EAEE] bg-[#F8FAFC] p-3">
                  <Image
                    src={
                      guideTab === "blocks"
                        ? "/assets/modal-help/pages-light.png"
                        : guideTab === "customize"
                          ? "/assets/modal-help/buttons.png"
                          : "/assets/modal-help/export-light.png"
                    }
                    alt={guideTab}
                    width={360}
                    height={220}
                    unoptimized
                    className="h-auto w-full rounded-lg object-contain"
                  />
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-[17px] font-bold">
                    {guideTab === "blocks"
                      ? "Hover & Drag Building Blocks"
                      : guideTab === "customize"
                        ? "Customize Every Element & Theme"
                        : "Export Clean Production Code"}
                  </h3>
                  <p className={`text-[13.5px] leading-relaxed ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                    {guideTab === "blocks"
                      ? "Hover any category in the left sidebar to slide open the Flex component library automatically. Drag or click any block to drop it straight onto your canvas."
                      : guideTab === "customize"
                        ? "Click any text, button, or image on the canvas to edit content, Tailwind classes, typography, spacing, borders, and live CSS in the right inspector."
                        : "Pick from Next.js (TSX/JSX), HTML, Pug, Laravel, or Symfony and export your complete project cleanly — or preview it live in a dedicated tab."}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between pt-3">
              <span className="inline-flex items-center gap-2 text-[12.5px] opacity-80">
                <span>Switch views any time with</span>
                <span className="inline-flex items-center gap-2 rounded-md border border-current/15 px-2 py-0.5 font-medium">
                  <BrowserViewIcon width={13} height={13} /> Browser
                  <GridViewIcon width={13} height={13} /> Grid
                </span>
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
