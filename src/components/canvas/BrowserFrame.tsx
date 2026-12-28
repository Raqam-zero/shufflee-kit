"use client";

import React, { useEffect, useRef, useState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Popover from "@radix-ui/react-popover";
import * as Tooltip from "@radix-ui/react-tooltip";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import {
  DevicePreset,
  EditorPage,
  StyleThemeConfig,
  ThemeMode,
} from "@/types/editor";
import {
  DesktopScreenIcon,
  DuplicatePageIcon,
  LargeScreenIcon,
  MobileScreenIcon,
  PageSettingsGearIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";
import { SortableCanvasSection } from "./SortableCanvasSection";

interface BrowserFrameProps {
  theme: ThemeMode;
  pages: EditorPage[];
  activePage: EditorPage;
  device: DevicePreset;
  dragModeEnabled: boolean;
  isDraggingFromCatalog: boolean;
  selectedSectionUid: string | null;
  selectedNodeId: string | null;
  styleTheme: StyleThemeConfig;
  onSelectPage: (pageId: string) => void;
  onAddPage: (name: string) => void;
  onDuplicatePage: (pageId: string) => void;
  onDeletePage: (pageId: string) => void;
  onChangeDevice: (device: DevicePreset) => void;
  onSelectNode: (sectionUid: string, nodeId: string) => void;
  onUpdateNodeText: (sectionUid: string, nodeId: string, text: string) => void;
  onDuplicateNode: (sectionUid: string, nodeId: string) => void;
  onDeleteNode: (sectionUid: string, nodeId: string) => void;
  onClearSelection: () => void;
  onToggleDragMode: () => void;
  onCycleVariant: (sectionUid: string, dir: -1 | 1) => void;
  onShuffleVariant: (sectionUid: string) => void;
  onMoveSection: (sectionUid: string, dir: -1 | 1) => void;
  onOpenHtmlEditor: (sectionUid: string) => void;
  onToggleConnected: (sectionUid: string) => void;
  onDeleteSection: (sectionUid: string) => void;
  onOpenHeadersDrawer: () => void;
}

const DEVICE_META: { id: DevicePreset; label: string; hint: string; virtualWidth: number }[] = [
  { id: "large", label: "Large", hint: "Switches preview to 1536px", virtualWidth: 1536 },
  { id: "desktop", label: "Desktop", hint: "Switches preview to 1366px", virtualWidth: 1366 },
  { id: "tablet", label: "Tablet", hint: "Switches preview to 790px", virtualWidth: 790 },
  { id: "mobile", label: "Mobile", hint: "Switches preview to 390px", virtualWidth: 390 },
];

export function BrowserFrame({
  theme,
  pages,
  activePage,
  device,
  dragModeEnabled,
  isDraggingFromCatalog,
  selectedSectionUid,
  selectedNodeId,
  styleTheme,
  onSelectPage,
  onAddPage,
  onDuplicatePage,
  onDeletePage,
  onChangeDevice,
  onSelectNode,
  onUpdateNodeText,
  onDuplicateNode,
  onDeleteNode,
  onClearSelection,
  onToggleDragMode,
  onCycleVariant,
  onShuffleVariant,
  onMoveSection,
  onOpenHtmlEditor,
  onToggleConnected,
  onDeleteSection,
  onOpenHeadersDrawer,
}: BrowserFrameProps) {
  const isDark = theme === "dark";
  const [newPageName, setNewPageName] = useState("");
  const [addingPage, setAddingPage] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(849);
  const [contentHeight, setContentHeight] = useState(777);

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: "canvas-drop-zone",
  });

  const targetVirtualWidth =
    DEVICE_META.find((d) => d.id === device)?.virtualWidth ?? 1366;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w && w > 0) setContainerWidth(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const h = entries[0]?.contentRect.height;
      if (h && h > 0) setContentHeight(h);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activePage.sections.length, device]);

  // Exact proportional scaling matching Shuffle's iframe scaling (e.g., 849/1366 = 0.6215)
  const isFramedNarrow = device === "tablet" || device === "mobile";
  const scale = isFramedNarrow
    ? Math.min(1, (containerWidth - 40) / targetVirtualWidth)
    : Math.min(1, containerWidth / targetVirtualWidth);

  const scaledWidth = Math.round(targetVirtualWidth * scale);
  const scaledHeight = Math.max(540, Math.round(contentHeight * scale));

  const handleCreatePage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPageName.trim().replace(/\.html$/i, "");
    if (!cleaned) return;
    onAddPage(`${cleaned.toLowerCase().replace(/[^a-z0-9-_]/g, "-")}.html`);
    setNewPageName("");
    setAddingPage(false);
  };

  return (
    <Tooltip.Provider delayDuration={200}>
      <div className="browser flex min-h-0 flex-1 flex-col px-5 pb-4">
        <div
          className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-[12px] transition-all duration-300 ${
            isDark
              ? "bg-[#1F1F1F] border border-[#2C2C2C] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
              : "bg-white shadow-shuffle-card"
          }`}
        >
          {/* Browser Address Bar (50px height) */}
          <div
            className={`flex h-[50px] shrink-0 items-center justify-between border-b px-4 ${
              isDark
                ? "border-[#2E2E2E] bg-[#242424]"
                : "border-[#EEF1F4] bg-white"
            }`}
          >
            {/* Left Traffic Light Dots */}
            <div className="flex items-center gap-[7px]">
              <span className="h-[10px] w-[10px] rounded-full bg-[#FF5F56]" />
              <span className="h-[10px] w-[10px] rounded-full bg-[#FFBD2E]" />
              <span className="h-[10px] w-[10px] rounded-full bg-[#27C93F]" />
            </div>

            {/* Center Page URL Pill Dropdown + Page Settings Gear (exact match to deep_08) */}
            <div className="flex items-center">
              <div
                className={`flex h-[32px] w-[260px] sm:w-[310px] items-center justify-between rounded-lg border px-2 transition-colors ${
                  isDark
                    ? "border-[#333333] bg-[#1A1A1A] text-[#DFDFDF]"
                    : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E]"
                }`}
              >
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger asChild>
                    <button
                      type="button"
                      className="flex flex-1 items-center justify-between gap-2 truncate pl-3 pr-1 text-[13.5px] font-medium focus:outline-none"
                    >
                      <span className="flex-1 truncate text-center">{activePage.name}</span>
                      <span
                        className={`flex h-6 w-5 shrink-0 items-center justify-center rounded ${
                          isDark ? "bg-[#2A2A2A] text-[#A3A3A3]" : "bg-[#EEF1F4] text-[#536387]"
                        }`}
                      >
                        <i className="icon-sidebar-arrow-expand rotate-180 text-[8px]" />
                      </span>
                    </button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Portal>
                    <DropdownMenu.Content
                      align="center"
                      sideOffset={10}
                      className={`animate-dropdown-in z-50 w-[310px] overflow-hidden rounded-[12px] border shadow-shuffle-modal ${
                        isDark
                          ? "border-[#303030] bg-[#1F1F1F] text-[#DFDFDF]"
                          : "border-[#E4EAEE] bg-white text-[#161E2E]"
                      }`}
                    >
                      <div className="max-h-[260px] overflow-y-auto py-1.5">
                        {pages.map((p) => (
                          <DropdownMenu.Item
                            key={p.id}
                            onSelect={() => onSelectPage(p.id)}
                            className={`flex cursor-pointer items-center justify-between px-4 py-2.5 text-[14px] outline-none transition-colors ${
                              p.id === activePage.id
                                ? isDark
                                  ? "bg-[#2C2C2C] text-white font-medium"
                                  : "bg-[#F8FAFC] text-[#161E2E] font-medium"
                                : isDark
                                  ? "hover:bg-[#2A2A2A]"
                                  : "hover:bg-[#F4F5F7]"
                            }`}
                          >
                            <span>{p.name}</span>
                            <span className="text-[11px] opacity-55">
                              {p.sections.length} sec
                            </span>
                          </DropdownMenu.Item>
                        ))}
                      </div>
                      <div
                        className={`border-t p-2.5 ${
                          isDark ? "border-[#2E2E2E] bg-[#1A1A1A]" : "border-[#EEF1F4] bg-[#FAFBFD]"
                        }`}
                      >
                        {!addingPage ? (
                          <DropdownMenu.Item
                            onSelect={(e) => {
                              e.preventDefault();
                              setAddingPage(true);
                            }}
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg py-1.5 text-[13.5px] font-semibold outline-none hover:bg-[#3758F9]/10 hover:text-[#3758F9]"
                          >
                            <i className="icon-sidebar-plus text-[11px]" />
                            <span>Add a page</span>
                          </DropdownMenu.Item>
                        ) : (
                          <form onSubmit={handleCreatePage} className="flex gap-1.5">
                            <input
                              type="text"
                              value={newPageName}
                              onChange={(e) => setNewPageName(e.target.value)}
                              placeholder="about.html"
                              autoFocus
                              onKeyDown={(e) => e.stopPropagation()}
                              className={`flex-1 rounded-md border px-2.5 py-1.5 text-[12.5px] focus:border-[#3758F9] focus:outline-none ${
                                isDark
                                  ? "border-[#383838] bg-[#262626] text-white"
                                  : "border-[#D5DAE1] bg-white text-[#161E2E]"
                              }`}
                            />
                            <button
                              type="submit"
                              className="rounded-md bg-[#3758F9] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#2847E0]"
                            >
                              Add
                            </button>
                          </form>
                        )}
                      </div>
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>

                {/* Page Settings Gear Popover */}
                <div className="flex items-center pl-1">
                  <Popover.Root>
                    <Popover.Trigger asChild>
                      <button
                        type="button"
                        aria-label="Page settings"
                        className={`flex h-6 w-6 items-center justify-center rounded transition-colors ${
                          isDark
                            ? "bg-[#2A2A2A] text-[#A3A3A3] hover:text-white"
                            : "bg-[#EEF1F4] text-[#536387] hover:text-[#161E2E]"
                        }`}
                      >
                        <PageSettingsGearIcon width={13} height={13} />
                      </button>
                    </Popover.Trigger>
                    <Popover.Portal>
                      <Popover.Content
                        align="end"
                        sideOffset={8}
                        className={`animate-dropdown-in z-50 w-48 rounded-xl border p-1.5 shadow-shuffle-modal ${
                          isDark
                            ? "border-[#303030] bg-[#1F1F1F] text-[#DFDFDF]"
                            : "border-[#E4EAEE] bg-white text-[#161E2E]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onDuplicatePage(activePage.id)}
                          className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] transition-colors ${
                            isDark ? "hover:bg-[#2A2A2A]" : "hover:bg-[#F4F5F7]"
                          }`}
                        >
                          <DuplicatePageIcon width={12} height={13} />
                          <span>Duplicate page</span>
                        </button>
                        <button
                          type="button"
                          disabled={pages.length <= 1}
                          onClick={() => onDeletePage(activePage.id)}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] text-[#DF3C4B] transition-colors hover:bg-[#DF3C4B]/10 disabled:opacity-40"
                        >
                          <i className="icon-trash text-[12px]" />
                          <span>Delete page</span>
                        </button>
                      </Popover.Content>
                    </Popover.Portal>
                  </Popover.Root>
                </div>
              </div>
            </div>

            {/* Right Responsive Device Width Toggles */}
            <div className="flex items-center gap-2.5" id="address-bar__media">
              {DEVICE_META.map((item) => {
                const isActive = device === item.id;
                return (
                  <Tooltip.Root key={item.id}>
                    <Tooltip.Trigger asChild>
                      <button
                        type="button"
                        onClick={() => onChangeDevice(item.id)}
                        aria-label={`${item.label} preview`}
                        aria-pressed={isActive}
                        className={`flex items-center justify-center rounded p-1 transition-colors ${
                          isActive
                            ? "text-[#3758F9]"
                            : isDark
                              ? "text-[#6E6E6E] hover:text-[#DFDFDF]"
                              : "text-[#94A3B8] hover:text-[#536387]"
                        }`}
                      >
                        {item.id === "large" && <LargeScreenIcon />}
                        {item.id === "desktop" && <DesktopScreenIcon />}
                        {item.id === "tablet" && <TabletScreenIcon />}
                        {item.id === "mobile" && <MobileScreenIcon />}
                      </button>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content sideOffset={6} className="z-50 rounded-md bg-[#161E2E] px-2.5 py-1.5 text-[11px] text-white shadow-md">
                        <strong className="mr-1.5 font-semibold">{item.label}</strong>
                        <span className="opacity-80">{item.hint}</span>
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
                );
              })}
            </div>
          </div>

          {/* Scrollable Scaled Preview Viewport (True 1366px / 1536px / 790px / 390px scaling) */}
          <div
            ref={viewportRef}
            onClick={onClearSelection}
            className={`shuffle-scroll relative flex flex-1 justify-center overflow-y-auto overflow-x-hidden transition-colors ${
              isFramedNarrow
                ? isDark
                  ? "bg-[#161616] py-5"
                  : "bg-[#EEF1F4] py-5"
                : "bg-white"
            }`}
          >
            <div
              ref={setDropRef}
              style={{
                width: `${scaledWidth}px`,
                minHeight: `${scaledHeight}px`,
              }}
              className={`relative shrink-0 bg-white transition-all duration-200 ${
                isFramedNarrow ? "rounded-lg shadow-lg overflow-hidden" : ""
              } ${
                isOver || isDraggingFromCatalog
                  ? "ring-2 ring-inset ring-[#3758F9]/70"
                  : ""
              }`}
            >
              {/* True virtual-width inner canvas scaled cleanly to match 1:1 proportions */}
              <div
                ref={contentRef}
                style={{
                  width: `${targetVirtualWidth}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                }}
              >
                {activePage.sections.length === 0 ? (
                  <div className="flex min-h-[720px] flex-col items-center justify-center p-16 text-center select-none">
                    <video
                      poster="/assets/info/drag-drop.jpg"
                      muted
                      playsInline
                      autoPlay
                      loop
                      src="/assets/info/drag-drop.mp4"
                      className="mb-5 h-[132px] w-auto rounded-lg"
                    />
                    {isDraggingFromCatalog || isOver ? (
                      <p className="text-[28px] font-bold text-[#3758F9] animate-pulse">
                        Drop it here! :)
                      </p>
                    ) : (
                      <>
                        <h3 className="mb-2.5 text-[28px] font-bold text-[#161E2E]">
                          Create a professional looking website.
                        </h3>
                        <p className="mb-6 max-w-[520px] text-[17px] leading-relaxed text-[#536387]">
                          Save time like other Shuffle users who are creating 8,000+ beautiful websites every&nbsp;week.
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenHeadersDrawer();
                          }}
                          className="rounded-lg bg-[#3758F9] px-5 py-2.5 text-[15px] font-medium text-white shadow-sm transition-colors hover:bg-[#2847E0]"
                        >
                          Browse Headers
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  <SortableContext
                    items={activePage.sections.map((s) => s.uid)}
                    strategy={verticalListSortingStrategy}
                  >
                    {activePage.sections.map((sec, idx) => (
                      <SortableCanvasSection
                        key={sec.uid}
                        section={sec}
                        index={idx}
                        total={activePage.sections.length}
                        device={device}
                        dragModeEnabled={dragModeEnabled}
                        selectedSectionUid={selectedSectionUid}
                        selectedNodeId={selectedNodeId}
                        styleTheme={styleTheme}
                        onSelectNode={onSelectNode}
                        onUpdateNodeText={onUpdateNodeText}
                        onDuplicateNode={onDuplicateNode}
                        onDeleteNode={onDeleteNode}
                        onToggleDragMode={onToggleDragMode}
                        onCycleVariant={onCycleVariant}
                        onShuffleVariant={onShuffleVariant}
                        onMoveSection={onMoveSection}
                        onOpenHtmlEditor={onOpenHtmlEditor}
                        onToggleConnected={onToggleConnected}
                        onDeleteSection={onDeleteSection}
                      />
                    ))}
                  </SortableContext>
                )}

                {/* Drop Indicator Banner while dragging from Component Drawer */}
                {isDraggingFromCatalog && (
                  <div
                    className={`mx-10 my-8 flex items-center justify-center rounded-2xl border-2 border-dashed py-12 text-[22px] font-semibold transition-colors ${
                      isOver
                        ? "border-[#3758F9] bg-[#EEF2FF] text-[#3758F9]"
                        : "border-[#CBD5E1] bg-[#F8FAFC] text-[#536387]"
                    }`}
                  >
                    Drop component here to append to {activePage.name}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Tooltip.Provider>
  );
}
