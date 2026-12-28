"use client";

import React, { useState } from "react";
import Image from "next/image";
import * as Accordion from "@radix-ui/react-accordion";
import * as Select from "@radix-ui/react-select";
import * as Slider from "@radix-ui/react-slider";
import {
  EditableNode,
  EditorPage,
  NodeCustomStyles,
  ThemeMode,
  ViewMode,
} from "@/types/editor";
import {
  BrowserViewIcon,
  CloseModalIcon,
  GridDeleteIcon,
  GridDuplicateIcon,
  OpenTabIcon,
  PageSettingsGearIcon,
  ZoomPageIcon,
} from "@/components/icons/ShuffleIcons";

interface RightInspectorProps {
  theme: ThemeMode;
  viewMode: ViewMode;
  activePage: EditorPage;
  canDeletePage: boolean;
  selectedNode: EditableNode | null;
  onClearSelection: () => void;
  onUpdateNodeText: (text: string) => void;
  onUpdateNodeStyles: (styles: Partial<NodeCustomStyles>) => void;
  onResetNodeStyles: () => void;
  onToggleNodeHidden: () => void;
  onAddNodeClass: (cls: string) => void;
  onRemoveNodeClass: (cls: string) => void;
  onEditInBrowser: () => void;
  onZoomToPage: () => void;
  onOpenInNewTab: () => void;
  onOpenPageSettings: () => void;
  onDuplicatePage: () => void;
  onDeletePage: () => void;
}

function InspectorSelect({
  value,
  onValueChange,
  options,
  isDark,
  placeholder = "Default",
}: {
  value: string;
  onValueChange: (val: string) => void;
  options: { value: string; label: string }[];
  isDark: boolean;
  placeholder?: string;
}) {
  const selectVal = value || "__default__";
  return (
    <Select.Root
      value={selectVal}
      onValueChange={(v) => onValueChange(v === "__default__" ? "" : v)}
    >
      <Select.Trigger
        className={`flex w-full items-center justify-between rounded-md border px-2 py-1 text-[11.5px] focus:border-[#3758F9] focus:outline-none ${
          isDark
            ? "border-[#333333] bg-[#262626] text-white"
            : "border-[#E4EAEE] bg-[#F4F6FB] text-[#161E2E]"
        }`}
      >
        <Select.Value placeholder={placeholder} />
        <Select.Icon>
          <i className="icon-sidebar-arrow-down text-[7px] text-[#64748B]" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={4}
          className={`z-[90] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border p-1 shadow-lg ${
            isDark
              ? "border-[#333333] bg-[#262626] text-white"
              : "border-[#E4EAEE] bg-white text-[#161E2E]"
          }`}
        >
          <Select.Viewport>
            {options.map((opt) => (
              <Select.Item
                key={opt.value || "__default__"}
                value={opt.value || "__default__"}
                className={`flex cursor-pointer items-center rounded px-2 py-1.5 text-[11.5px] outline-none select-none ${
                  isDark
                    ? "data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                    : "data-[highlighted]:bg-[#EEF2FF] data-[highlighted]:text-[#3758F9]"
                }`}
              >
                <Select.ItemText>{opt.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export function RightInspector({
  theme,
  viewMode,
  activePage,
  canDeletePage,
  selectedNode,
  onClearSelection,
  onUpdateNodeText,
  onUpdateNodeStyles,
  onResetNodeStyles,
  onToggleNodeHidden,
  onAddNodeClass,
  onRemoveNodeClass,
  onEditInBrowser,
  onZoomToPage,
  onOpenInNewTab,
  onOpenPageSettings,
  onDuplicatePage,
  onDeletePage,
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

  // 1. EXACT GRID VIEW ACTIVE PAGE PANEL + CANVAS LEGEND (matches clean_01_grid_view.png 1:1!)
  if (viewMode === "grid") {
    const actionBtnCls = `flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-[13px] font-medium transition-colors ${
      isDark
        ? "text-[#D4D4D4] hover:bg-[#262626] hover:text-white"
        : "text-[#334155] hover:bg-[#F4F5F7] hover:text-[#161E2E]"
    }`;

    return (
      <aside
        id="content-sidebar-menu"
        className={`hidden lg:flex h-full w-[260px] shrink-0 flex-col justify-between border-l transition-colors duration-150 ${
          isDark
            ? "border-[#262626] bg-[#1D1D1D] text-[#DFDFDF]"
            : "border-[#E4EAEE] bg-white text-[#161E2E]"
        }`}
      >
        <div>
          {/* Active Page Section */}
          <div className={`border-b p-5 ${isDark ? "border-[#262626]" : "border-[#EEF1F4]"}`}>
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
              ACTIVE PAGE
            </span>
            <div className="mb-2 flex items-center gap-2">
              <h3 className="truncate text-[16px] font-bold">{activePage.name}</h3>
              <span className="shrink-0 rounded-full bg-[#3758F9] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                Active
              </span>
            </div>
            <p className={`text-[12px] leading-relaxed ${isDark ? "text-[#A3A3A3]" : "text-[#64748B]"}`}>
              Preview in new tab, AI tools and the Browser view use this page. Click another page on the canvas to switch.
            </p>
          </div>

          {/* Primary Button + 5 Exact Action Rows */}
          <div className={`border-b p-5 ${isDark ? "border-[#262626]" : "border-[#EEF1F4]"}`}>
            <button
              type="button"
              onClick={onEditInBrowser}
              className="mb-4 flex h-[40px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#3758F9] text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#2847E0]"
            >
              <BrowserViewIcon width={15} height={15} />
              <span>Edit in Browser view</span>
            </button>

            <div className="space-y-0.5">
              <button type="button" onClick={onZoomToPage} className={actionBtnCls}>
                <ZoomPageIcon width={15} height={15} className="text-[#64748B]" />
                <span>Zoom to page</span>
              </button>
              <button type="button" onClick={onOpenInNewTab} className={actionBtnCls}>
                <OpenTabIcon width={15} height={15} className="text-[#64748B]" />
                <span>Open in new tab</span>
              </button>
              <button type="button" onClick={onOpenPageSettings} className={actionBtnCls}>
                <PageSettingsGearIcon width={15} height={15} className="text-[#64748B]" />
                <span>Settings</span>
              </button>
              <button type="button" onClick={onDuplicatePage} className={actionBtnCls}>
                <GridDuplicateIcon width={15} height={15} className="text-[#64748B]" />
                <span>Duplicate</span>
              </button>
              <button
                type="button"
                disabled={!canDeletePage}
                onClick={onDeletePage}
                className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-[13px] font-medium text-[#DF3C4B] transition-colors hover:bg-[#DF3C4B]/10 disabled:opacity-40"
              >
                <GridDeleteIcon width={15} height={15} />
                <span>Delete page</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CANVAS Shortcuts Legend matching clean_01_grid_view.png */}
        <div className="p-5">
          <span className="mb-2.5 block text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
            CANVAS
          </span>
          <div className="space-y-1.5 text-[11.5px]">
            {[
              ["Make a page active", "Click"],
              ["Edit in Browser view", "Double-click"],
              ["Move a page", "Drag"],
              ["Move around", "Drag background"],
              ["Scroll the active page", "Scroll over it"],
              ["Zoom", "Ctrl/⌘ + scroll"],
              ["Zoom to fit", "0"],
            ].map(([label, key]) => (
              <div key={label} className="flex items-center justify-between gap-2">
                <span className={isDark ? "text-[#C4C4C4]" : "text-[#334155]"}>{label}</span>
                <span className={isDark ? "text-[#737373]" : "text-[#94A3B8]"}>{key}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    );
  }

  // 2. BROWSER VIEW EMPTY STATE (matches 02_desktop_light_1440.png)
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
        <div
          className={`pointer-events-none absolute inset-0 bg-top bg-no-repeat ${
            isDark ? "opacity-10 invert" : "opacity-100"
          }`}
          style={{
            backgroundImage: "url('/assets/images/body-your-class.webp')",
            backgroundSize: "260px auto",
          }}
        />
        <div
          className={`relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center ${
            isDark ? "bg-[#1D1D1D]/75" : "bg-white/65"
          }`}
        >
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF2FF]">
            <Image src="/assets/icons/settings-ico.svg" alt="" width={32} height={32} unoptimized />
          </div>
          <p className={`text-[12.5px] font-medium leading-relaxed ${isDark ? "text-[#C4C4C4]" : "text-[#536387]"}`}>
            Select any element on the canvas to activate its settings menu.
          </p>
        </div>
      </aside>
    );
  }

  // 3. BROWSER VIEW ACTIVE ELEMENT STATE WITH ALL 11 REAL STYLE ACCORDIONS
  const cs = selectedNode.customStyles ?? {};
  const inputCls = `w-full rounded-md border px-2 py-1 text-[11.5px] focus:border-[#3758F9] focus:outline-none ${
    isDark
      ? "border-[#333333] bg-[#262626] text-white"
      : "border-[#E4EAEE] bg-[#F4F6FB] text-[#161E2E]"
  }`;

  const generatedCssString = `.${selectedNode.id} {\n${Object.entries(cs)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `  ${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${v};`)
    .join("\n") || "  /* No inline overrides yet */"}\n}`;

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

      {/* Scrollable Accordions */}
      <div className="shuffle-scroll flex-1 overflow-y-auto px-4 py-2">
        <Accordion.Root
          type="multiple"
          defaultValue={["content", "classes", "groups"]}
          className={`divide-y ${isDark ? "divide-[#262626]" : "divide-[#EEF1F4]"}`}
        >
          {/* Content */}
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

          {/* Classes */}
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
                  className={inputCls}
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

          {/* 1. Typography */}
          <Accordion.Item value="typography" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Typography</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="space-y-2.5 pt-2.5 text-[11px]">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block opacity-70">Size</label>
                  <input
                    type="text"
                    placeholder="e.g. 60px"
                    value={cs.fontSize ?? ""}
                    onChange={(e) => onUpdateNodeStyles({ fontSize: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1 block opacity-70">Weight</label>
                  <InspectorSelect
                    isDark={isDark}
                    value={cs.fontWeight ?? ""}
                    onValueChange={(val) => onUpdateNodeStyles({ fontWeight: val })}
                    options={[
                      { value: "", label: "Default" },
                      { value: "400", label: "Regular (400)" },
                      { value: "500", label: "Medium (500)" },
                      { value: "600", label: "Semibold (600)" },
                      { value: "700", label: "Bold (700)" },
                    ]}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block opacity-70">Line Height</label>
                  <input
                    type="text"
                    placeholder="1.2"
                    value={cs.lineHeight ?? ""}
                    onChange={(e) => onUpdateNodeStyles({ lineHeight: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1 block opacity-70">Color</label>
                  <input
                    type="color"
                    value={cs.color || "#2A3342"}
                    onChange={(e) => onUpdateNodeStyles({ color: e.target.value })}
                    className="h-7 w-full cursor-pointer rounded border border-[#CBD5E1]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block opacity-70">Alignment</label>
                <div className="grid grid-cols-4 gap-1">
                  {(["left", "center", "right", "justify"] as const).map((align) => (
                    <button
                      key={align}
                      type="button"
                      onClick={() => onUpdateNodeStyles({ textAlign: align })}
                      className={`rounded py-1 text-[10.5px] capitalize ${
                        cs.textAlign === align
                          ? "bg-[#3758F9] text-white"
                          : isDark
                            ? "bg-[#262626]"
                            : "bg-[#F4F6FB]"
                      }`}
                    >
                      {align}
                    </button>
                  ))}
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* 2. Layout */}
          <Accordion.Item value="layout" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Layout</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2.5 text-[11px]">
              <label className="mb-1 block opacity-70">Display</label>
              <InspectorSelect
                isDark={isDark}
                value={cs.display ?? ""}
                onValueChange={(val) => onUpdateNodeStyles({ display: val })}
                options={[
                  { value: "", label: "Default" },
                  { value: "block", label: "block" },
                  { value: "inline-block", label: "inline-block" },
                  { value: "flex", label: "flex" },
                  { value: "grid", label: "grid" },
                  { value: "none", label: "none" },
                ]}
              />
            </Accordion.Content>
          </Accordion.Item>

          {/* 3. Size */}
          <Accordion.Item value="size" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Size</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="grid grid-cols-2 gap-2 pt-2.5 text-[11px]">
              <div>
                <label className="mb-1 block opacity-70">Width</label>
                <input type="text" placeholder="auto" value={cs.width ?? ""} onChange={(e) => onUpdateNodeStyles({ width: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block opacity-70">Height</label>
                <input type="text" placeholder="auto" value={cs.height ?? ""} onChange={(e) => onUpdateNodeStyles({ height: e.target.value })} className={inputCls} />
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* 4. Margin & Padding */}
          <Accordion.Item value="spacing" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Margin &amp; Padding</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="grid grid-cols-2 gap-2 pt-2.5 text-[11px]">
              <div>
                <label className="mb-1 block opacity-70">Margin</label>
                <input type="text" placeholder="0px" value={cs.margin ?? ""} onChange={(e) => onUpdateNodeStyles({ margin: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block opacity-70">Padding</label>
                <input type="text" placeholder="0px" value={cs.padding ?? ""} onChange={(e) => onUpdateNodeStyles({ padding: e.target.value })} className={inputCls} />
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* 5. Position */}
          <Accordion.Item value="position" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Position</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="grid grid-cols-2 gap-2 pt-2.5 text-[11px]">
              <div>
                <label className="mb-1 block opacity-70">Type</label>
                <InspectorSelect
                  isDark={isDark}
                  value={cs.position ?? ""}
                  onValueChange={(val) =>
                    onUpdateNodeStyles({
                      position: (val || undefined) as NodeCustomStyles["position"],
                    })
                  }
                  options={[
                    { value: "", label: "Default" },
                    { value: "static", label: "static" },
                    { value: "relative", label: "relative" },
                    { value: "absolute", label: "absolute" },
                  ]}
                />
              </div>
              <div>
                <label className="mb-1 block opacity-70">Z-Index</label>
                <input type="text" placeholder="auto" value={cs.zIndex ?? ""} onChange={(e) => onUpdateNodeStyles({ zIndex: e.target.value })} className={inputCls} />
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* 6. Background */}
          <Accordion.Item value="background" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Background</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2.5 text-[11px]">
              <label className="mb-1 block opacity-70">Background Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={cs.backgroundColor || "#ffffff"}
                  onChange={(e) => onUpdateNodeStyles({ backgroundColor: e.target.value })}
                  className="h-7 w-10 cursor-pointer rounded border border-[#CBD5E1]"
                />
                <input
                  type="text"
                  placeholder="transparent"
                  value={cs.backgroundColor ?? ""}
                  onChange={(e) => onUpdateNodeStyles({ backgroundColor: e.target.value })}
                  className={inputCls}
                />
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* 7. Borders */}
          <Accordion.Item value="borders" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Borders</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="grid grid-cols-2 gap-2 pt-2.5 text-[11px]">
              <div>
                <label className="mb-1 block opacity-70">Radius</label>
                <input type="text" placeholder="6px" value={cs.borderRadius ?? ""} onChange={(e) => onUpdateNodeStyles({ borderRadius: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block opacity-70">Width</label>
                <input type="text" placeholder="1px" value={cs.borderWidth ?? ""} onChange={(e) => onUpdateNodeStyles({ borderWidth: e.target.value })} className={inputCls} />
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* 8. Effects */}
          <Accordion.Item value="effects" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Effects</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="space-y-2 pt-2.5 text-[11px]">
              <div>
                <label className="mb-2 flex justify-between opacity-70">
                  <span>Opacity</span>
                  <span>{Math.round(Number(cs.opacity ?? 1) * 100)}%</span>
                </label>
                <Slider.Root
                  className="relative flex h-5 w-full touch-none items-center select-none"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={[Number(cs.opacity ?? 1)]}
                  onValueChange={([val]) => onUpdateNodeStyles({ opacity: String(val) })}
                >
                  <Slider.Track
                    className={`relative h-1.5 grow rounded-full ${
                      isDark ? "bg-[#333333]" : "bg-[#E2E8F0]"
                    }`}
                  >
                    <Slider.Range className="absolute h-full rounded-full bg-[#3758F9]" />
                  </Slider.Track>
                  <Slider.Thumb
                    aria-label="Opacity"
                    className="block h-3.5 w-3.5 rounded-full border border-[#3758F9] bg-white shadow focus:outline-none focus:ring-2 focus:ring-[#3758F9]/40"
                  />
                </Slider.Root>
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* 9. Other */}
          <Accordion.Item value="other" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Other</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2.5">
              <button
                type="button"
                onClick={onResetNodeStyles}
                className={`w-full rounded-md py-1.5 text-[11.5px] font-medium ${
                  isDark ? "bg-[#262626] hover:bg-[#333333]" : "bg-[#F4F6FB] hover:bg-[#EEF2FF]"
                }`}
              >
                Reset inline styles
              </button>
            </Accordion.Content>
          </Accordion.Item>

          {/* 10. Generated CSS */}
          <Accordion.Item value="generated" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Generated CSS</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2.5">
              <pre className="overflow-x-auto rounded-lg bg-[#0F172A] p-2.5 font-mono text-[10.5px] text-[#E2E8F0]">
                <code>{generatedCssString}</code>
              </pre>
            </Accordion.Content>
          </Accordion.Item>

          {/* 11. Delete / restore */}
          <Accordion.Item value="delete" className="py-2.5">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center gap-1.5 text-left text-[12px] font-semibold">
                <i className="icon-sidebar-arrow-expand text-[8px] text-[#64748B] transition-transform duration-150 group-data-[state=closed]:rotate-180" />
                <span>Delete / restore</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pt-2.5">
              <button
                type="button"
                onClick={onToggleNodeHidden}
                className="w-full rounded-lg bg-[#DF3C4B]/10 py-1.5 text-[12px] font-semibold text-[#DF3C4B] hover:bg-[#DF3C4B] hover:text-white"
              >
                {selectedNode.hidden ? "Restore element" : "Hide element"}
              </button>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </div>
    </aside>
  );
}
