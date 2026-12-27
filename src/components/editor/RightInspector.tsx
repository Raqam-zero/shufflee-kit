"use client";

import React, { useState } from "react";
import Image from "next/image";
import * as Accordion from "@radix-ui/react-accordion";
import { EditableNode, EditorPage, ThemeMode, ViewMode } from "@/types/editor";
import { AiStarsIcon, BrowserViewIcon, CloseModalIcon } from "@/components/icons/ShuffleIcons";

interface RightInspectorProps {
  theme: ThemeMode;
  viewMode: ViewMode;
  activePage: EditorPage;
  selectedNode: EditableNode | null;
  onClearSelection: () => void;
  onUpdateNodeText: (text: string) => void;
  onAddNodeClass: (cls: string) => void;
  onRemoveNodeClass: (cls: string) => void;
  onOpenAiAgent: () => void;
  onEditInBrowser: () => void;
  onDuplicatePage: () => void;
}

export function RightInspector({
  theme,
  viewMode,
  activePage,
  selectedNode,
  onClearSelection,
  onUpdateNodeText,
  onAddNodeClass,
  onRemoveNodeClass,
  onOpenAiAgent,
  onEditInBrowser,
  onDuplicatePage,
}: RightInspectorProps) {
  const isDark = theme === "dark";
  const [newClass, setNewClass] = useState("");
  const [copied, setCopied] = useState(false);

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newClass.trim();
    if (!cleaned) return;
    cleaned.split(/\s+/).forEach((token) => {
      if (token) onAddNodeClass(token);
    });
    setNewClass("");
  };

  const handleCopyClasses = () => {
    if (!selectedNode) return;
    navigator.clipboard?.writeText(selectedNode.classes.join(" ")).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Grid View Mode Active Page Panel
  if (viewMode === "grid") {
    return (
      <aside
        id="content-sidebar-menu"
        className={`hidden lg:flex h-full w-[260px] shrink-0 flex-col border-l p-5 transition-colors duration-150 ${
          isDark
            ? "border-[#262626] bg-[#1D1D1D] text-[#DFDFDF]"
            : "border-[#E4EAEE] bg-white text-[#161E2E]"
        }`}
      >
        <span className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
          Active page
        </span>
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="truncate text-[16px] font-semibold">{activePage.name}</h3>
          <span className="rounded-full bg-[#22C55E]/15 px-2 py-0.5 text-[11px] font-semibold text-[#16A34A]">
            Active
          </span>
        </div>
        <p className={`mb-5 text-[12.5px] leading-relaxed ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
          Preview in new tab, AI tools and the Browser view use this page. Click another page on the canvas to switch.
        </p>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onEditInBrowser}
            className="flex h-[38px] w-full items-center justify-center gap-2 rounded-lg bg-[#3758F9] text-[13px] font-medium text-white transition-colors hover:bg-[#2847E0]"
          >
            <BrowserViewIcon width={15} height={15} />
            <span>Edit in Browser view</span>
          </button>
          <button
            type="button"
            onClick={onDuplicatePage}
            className={`flex h-[36px] w-full items-center justify-center rounded-lg border text-[13px] font-medium transition-colors ${
              isDark
                ? "border-[#333333] bg-[#262626] hover:bg-[#303030]"
                : "border-[#E4EAEE] bg-[#F8FAFC] hover:bg-[#EEF2FF]"
            }`}
          >
            Duplicate page
          </button>
        </div>
      </aside>
    );
  }

  // Empty State (matches 02_desktop_light_1440.png)
  if (!selectedNode) {
    return (
      <aside
        id="content-sidebar-menu"
        className={`relative hidden lg:flex h-full w-[260px] shrink-0 flex-col overflow-hidden border-l select-none transition-colors duration-150 ${
          isDark
            ? "border-[#262626] bg-[#1D1D1D] text-[#DFDFDF]"
            : "border-[#E4EAEE] bg-white text-[#161E2E]"
        }`}
      >
        {/* Subtle preview backdrop image from Shuffle */}
        <div
          className={`pointer-events-none absolute inset-0 bg-top bg-no-repeat ${
            isDark ? "opacity-10 invert" : "opacity-100"
          }`}
          style={{
            backgroundImage: "url('/assets/images/body-your-class.webp')",
            backgroundSize: "260px auto",
          }}
        />
        {/* Centered Settings Overlay */}
        <div
          className={`relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center ${
            isDark ? "bg-[#1D1D1D]/75" : "bg-white/65"
          }`}
        >
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF2FF]">
            <Image
              src="/assets/icons/settings-ico.svg"
              alt=""
              width={32}
              height={32}
              unoptimized
            />
          </div>
          <p className={`text-[12.5px] font-medium leading-relaxed ${isDark ? "text-[#C4C4C4]" : "text-[#536387]"}`}>
            Select any element on the canvas to activate its settings menu.
          </p>
        </div>
      </aside>
    );
  }

  // Active Element Inspector (matches 04_desktop_element_selected.png & 05_desktop_dark_1440.png)
  return (
    <aside
      id="content-sidebar-menu"
      className={`hidden lg:flex h-full w-[260px] shrink-0 flex-col border-l transition-colors duration-150 ${
        isDark
          ? "border-[#262626] bg-[#1D1D1D] text-[#DFDFDF]"
          : "border-[#E4EAEE] bg-white text-[#161E2E]"
      }`}
    >
      {/* Inspector Header */}
      <div
        className={`flex h-[56px] shrink-0 items-center justify-between border-b px-4 ${
          isDark ? "border-[#262626]" : "border-[#EEF1F4]"
        }`}
      >
        <h3 className={`truncate text-[15px] font-semibold ${isDark ? "text-white" : "text-[#161E2E]"}`}>
          {selectedNode.label} ({selectedNode.tag})
        </h3>
        <button
          type="button"
          onClick={onClearSelection}
          aria-label="Close inspector"
          className={`flex h-6 w-6 items-center justify-center rounded transition-colors ${
            isDark ? "text-[#8C8C8C] hover:text-white" : "text-[#64748B] hover:text-[#161E2E]"
          }`}
        >
          <CloseModalIcon width={14} height={14} />
        </button>
      </div>

      {/* Scrollable Accordion Controls */}
      <div className="shuffle-scroll flex-1 overflow-y-auto px-4 py-2">
        <Accordion.Root
          type="multiple"
          defaultValue={["ai", "content", "classes", "groups"]}
          className={`divide-y ${isDark ? "divide-[#262626]" : "divide-[#EEF1F4]"}`}
        >
          {/* AI Agent */}
          <Accordion.Item value="ai" className="py-3">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>AI Agent</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2.5">
              <button
                type="button"
                onClick={onOpenAiAgent}
                className={`flex h-[36px] w-full items-center justify-center gap-2 rounded-lg text-[12.5px] font-medium transition-colors ${
                  isDark
                    ? "bg-[#2C2C2C] text-[#DFDFDF] hover:bg-[#383838]"
                    : "bg-[#F4F5F7] text-[#161E2E] hover:bg-[#EEF2FF] hover:text-[#3758F9]"
                }`}
              >
                <AiStarsIcon width={13} height={13} />
                <span>Customize section with AI</span>
              </button>
            </Accordion.Content>
          </Accordion.Item>

          {/* Content Editor */}
          <Accordion.Item value="content" className="py-3">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Content</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2.5">
              <label className={`mb-1.5 block text-[11px] font-medium ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                Text
              </label>
              <textarea
                rows={3}
                value={selectedNode.text}
                onChange={(e) => onUpdateNodeText(e.target.value)}
                className={`w-full resize-y rounded-lg border px-2.5 py-2 text-[12.5px] leading-snug focus:border-[#3758F9] focus:outline-none ${
                  isDark
                    ? "border-[#333333] bg-[#262626] text-white"
                    : "border-[#E4EAEE] bg-[#F4F6FB] text-[#161E2E]"
                }`}
              />
            </Accordion.Content>
          </Accordion.Item>

          {/* Classes Manager */}
          <Accordion.Item value="classes" className="py-3">
            <div className="flex items-center justify-between">
              <Accordion.Header className="flex-1">
                <Accordion.Trigger className="group flex items-center gap-1.5 text-left text-[12px] font-semibold">
                  <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                  <span>Classes</span>
                </Accordion.Trigger>
              </Accordion.Header>
              <button
                type="button"
                onClick={handleCopyClasses}
                className={`text-[11px] font-medium transition-colors ${
                  isDark ? "text-[#8C8C8C] hover:text-white" : "text-[#64748B] hover:text-[#3758F9]"
                }`}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <Accordion.Content className="pt-2.5">
              <form onSubmit={handleAddClass} className="mb-2.5">
                <input
                  type="text"
                  value={newClass}
                  onChange={(e) => setNewClass(e.target.value)}
                  placeholder="Add new class..."
                  className={`w-full rounded-lg border px-2.5 py-1.5 text-[12px] focus:border-[#3758F9] focus:outline-none ${
                    isDark
                      ? "border-[#333333] bg-[#262626] text-white placeholder-[#737373]"
                      : "border-[#E4EAEE] bg-[#F4F6FB] text-[#161E2E] placeholder-[#8A94A6]"
                  }`}
                />
              </form>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.classes.map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => onRemoveNodeClass(cls)}
                    title={`Click to remove ${cls}`}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      isDark
                        ? "bg-[#303030] text-[#DFDFDF] hover:bg-[#DF3C4B] hover:text-white"
                        : "bg-[#1E293B] text-white hover:bg-[#DF3C4B]"
                    }`}
                  >
                    <span>{cls}</span>
                  </button>
                ))}
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* Grouped Classes */}
          <Accordion.Item value="groups" className="py-3">
            <div className="flex items-center justify-between">
              <Accordion.Header className="flex-1">
                <Accordion.Trigger className="group flex items-center gap-1.5 text-left text-[12px] font-semibold">
                  <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                  <span>Grouped Classes</span>
                </Accordion.Trigger>
              </Accordion.Header>
              <span className={`text-[11px] ${isDark ? "text-[#737373]" : "text-[#8A94A6]"}`}>
                Edit Groups
              </span>
            </div>
            <Accordion.Content className="pt-2.5">
              <p className={`mb-2.5 text-[11px] leading-relaxed ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
                Groups make it easy to reuse the same set of classes across multiple elements.
              </p>
              <button
                type="button"
                onClick={handleCopyClasses}
                className={`flex h-[32px] w-full items-center justify-center gap-1.5 rounded-lg text-[12px] font-medium transition-colors ${
                  isDark
                    ? "bg-[#262626] text-[#DFDFDF] hover:bg-[#303030]"
                    : "bg-[#F4F6FB] text-[#161E2E] hover:bg-[#EEF2FF] hover:text-[#3758F9]"
                }`}
              >
                <i className="icon-sidebar-plus text-[10px]" />
                <span>Group element classes</span>
              </button>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>

        {/* Bottom Custom Styles Placeholder matching 04_desktop_element_selected.png */}
        <div
          className={`mt-4 rounded-xl border p-4 text-center ${
            isDark
              ? "border-[#262626] bg-[#181818]"
              : "border-[#EEF1F4] bg-[#FAFBFD]"
          }`}
        >
          <div className="mx-auto mb-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF2FF]">
            <Image src="/assets/icons/settings-ico.svg" alt="" width={26} height={26} unoptimized />
          </div>
          <p className={`text-[11.5px] leading-relaxed ${isDark ? "text-[#8C8C8C]" : "text-[#536387]"}`}>
            Add a new <strong className={isDark ? "text-[#DFDFDF]" : "text-[#161E2E]"}>CSS class</strong> or select an
            existing one to activate the custom styles menu.
          </p>
        </div>
      </div>
    </aside>
  );
}
