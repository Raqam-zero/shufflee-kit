"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { DevicePreset, EditorPage, StyleThemeConfig, ThemeMode } from "@/types/editor";
import {
  DesktopScreenIcon,
  GridViewIcon,
  LargeScreenIcon,
  MobileScreenIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";
import { SectionRenderer } from "./SectionRenderer";

interface PagesGridViewProps {
  theme: ThemeMode;
  pages: EditorPage[];
  activePageId: string;
  device: DevicePreset;
  styleTheme: StyleThemeConfig;
  zoomTrigger?: number;
  onChangeDevice: (device: DevicePreset) => void;
  onSelectPage: (pageId: string) => void;
  onEditInBrowser: (pageId: string) => void;
  onAddPage: (name: string) => void;
  onMovePagePosition: (pageId: string, x: number, y: number) => void;
  onAutoArrangePages: () => void;
}

const ARTBOARD_WIDTH: Record<DevicePreset, number> = {
  large: 1536,
  desktop: 1366,
  tablet: 790,
  mobile: 390,
};

export function PagesGridView({
  theme,
  pages,
  activePageId,
  device,
  styleTheme,
  zoomTrigger = 0,
  onChangeDevice,
  onSelectPage,
  onEditInBrowser,
  onAddPage,
  onMovePagePosition,
  onAutoArrangePages,
}: PagesGridViewProps) {
  const isDark = theme === "dark";
  const canvasRef = useRef<HTMLDivElement>(null);

  const [zoom, setZoom] = useState(0.61);
  const [pan, setPan] = useState({ x: 24, y: 84 });
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ mx: 0, my: 0, px: 0, py: 0 });

  const [draggingPage, setDraggingPage] = useState<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const [newName, setNewName] = useState("");
  const [addOpen, setAddOpen] = useState(false);

  const artboardW = ARTBOARD_WIDTH[device];

  const zoomToFit = useCallback(() => {
    const el = canvasRef.current;
    if (!el) return;
    const vw = el.clientWidth;
    const fitZoom = Math.max(0.25, Math.min(0.85, (vw - 80) / artboardW));
    setZoom(Number(fitZoom.toFixed(2)));
    const active = pages.find((p) => p.id === activePageId) ?? pages[0];
    const ax = active?.gridX ?? 40;
    const ay = active?.gridY ?? 40;
    setPan({
      x: Math.round((vw - artboardW * fitZoom) / 2 - ax * fitZoom),
      y: Math.round(92 - ay * fitZoom),
    });
  }, [artboardW, pages, activePageId]);

  useEffect(() => {
    zoomToFit();
  }, [zoomTrigger, device]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard shortcut: press "0" to zoom to fit (exact match to Grid legend)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "0") {
        e.preventDefault();
        zoomToFit();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomToFit]);

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.06 : -0.06;
      setZoom((z) => Number(Math.max(0.2, Math.min(1.5, z + delta)).toFixed(2)));
    }
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsPanning(true);
    panStartRef.current = { mx: e.clientX, my: e.clientY, px: pan.x, py: pan.y };
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (draggingPage) {
      const dx = (e.clientX - draggingPage.startX) / zoom;
      const dy = (e.clientY - draggingPage.startY) / zoom;
      onMovePagePosition(
        draggingPage.id,
        Math.round(draggingPage.origX + dx),
        Math.round(draggingPage.origY + dy)
      );
      return;
    }
    if (!isPanning) return;
    setPan({
      x: panStartRef.current.px + (e.clientX - panStartRef.current.mx),
      y: panStartRef.current.py + (e.clientY - panStartRef.current.my),
    });
  };

  const handleCanvasMouseUp = () => {
    setIsPanning(false);
    setDraggingPage(null);
  };

  const handleCreatePage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newName.trim().replace(/\.html$/i, "");
    if (!cleaned) return;
    onAddPage(`${cleaned.toLowerCase().replace(/[^a-z0-9-_]/g, "-")}.html`);
    setNewName("");
    setAddOpen(false);
  };

  const pillCls = isDark
    ? "bg-[#242424] border border-[#333333] text-[#DFDFDF] shadow-md"
    : "bg-white border border-[#E4EAEE] text-[#161E2E] shadow-[0_2px_8px_rgba(15,23,42,0.06)]";

  return (
    <section
      id="pages-grid"
      ref={canvasRef}
      onWheel={handleWheel}
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleCanvasMouseMove}
      onMouseUp={handleCanvasMouseUp}
      onMouseLeave={handleCanvasMouseUp}
      className={`relative flex-1 overflow-hidden select-none ${
        isPanning ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{
        backgroundColor: isDark ? "#131313" : "#F4F5F7",
        backgroundImage: isDark
          ? "radial-gradient(#2D2D2D 1.25px, transparent 1.25px)"
          : "radial-gradient(#D1D8E3 1.25px, transparent 1.25px)",
        backgroundSize: `${Math.max(12, Math.round(20 * zoom))}px ${Math.max(12, Math.round(20 * zoom))}px`,
        backgroundPosition: `${pan.x}px ${pan.y}px`,
      }}
    >
      {/* Floating Top-Right Grid Controls matching clean_01_grid_view.png */}
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className="absolute right-5 top-2 z-30 flex flex-wrap items-center gap-2"
      >
        {/* + Add page */}
        <Popover.Root open={addOpen} onOpenChange={setAddOpen}>
          <Popover.Trigger asChild>
            <button
              type="button"
              className={`inline-flex h-[38px] items-center gap-2 rounded-[10px] px-3.5 text-[13px] font-medium transition-colors hover:border-[#3758F9] ${pillCls}`}
            >
              <i className="icon-sidebar-plus text-[10px]" />
              <span>Add page</span>
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              align="start"
              sideOffset={8}
              className={`animate-dropdown-in z-50 w-64 rounded-xl border p-3.5 shadow-shuffle-modal ${
                isDark
                  ? "border-[#333333] bg-[#1F1F1F] text-[#DFDFDF]"
                  : "border-[#E4EAEE] bg-white text-[#161E2E]"
              }`}
            >
              <p className="mb-2 text-[12.5px] font-semibold">Create new page</p>
              <form onSubmit={handleCreatePage} className="flex gap-1.5">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="pricing.html"
                  autoFocus
                  className={`flex-1 rounded-lg border px-2.5 py-1.5 text-[12.5px] focus:border-[#3758F9] focus:outline-none ${
                    isDark
                      ? "border-[#383838] bg-[#262626] text-white"
                      : "border-[#D5DAE1] bg-[#F8FAFC] text-[#161E2E]"
                  }`}
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#3758F9] px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#2847E0]"
                >
                  Add
                </button>
              </form>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>

        {/* Responsive Device Group */}
        <div className={`inline-flex h-[38px] items-center gap-1 rounded-[10px] px-1.5 ${pillCls}`}>
          {(["large", "desktop", "tablet", "mobile"] as const).map((d) => {
            const active = device === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => onChangeDevice(d)}
                aria-label={`${d} artboard width`}
                className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                  active
                    ? isDark
                      ? "bg-[#383838] text-[#60A5FA]"
                      : "bg-[#EEF2FF] text-[#3758F9]"
                    : isDark
                      ? "text-[#8C8C8C] hover:text-white"
                      : "text-[#64748B] hover:text-[#161E2E]"
                }`}
              >
                {d === "large" && <LargeScreenIcon className="h-[14px] w-[16px]" />}
                {d === "desktop" && <DesktopScreenIcon className="h-[14px] w-[14px]" />}
                {d === "tablet" && <TabletScreenIcon className="h-[14px] w-[12px]" />}
                {d === "mobile" && <MobileScreenIcon className="h-[14px] w-[10px]" />}
              </button>
            );
          })}
        </div>

        {/* Auto-arrange */}
        <button
          type="button"
          onClick={() => {
            onAutoArrangePages();
            setTimeout(zoomToFit, 20);
          }}
          className={`inline-flex h-[38px] items-center gap-2 rounded-[10px] px-3.5 text-[13px] font-medium transition-colors hover:border-[#3758F9] ${pillCls}`}
        >
          <GridViewIcon width={14} height={14} />
          <span>Auto-arrange</span>
        </button>

        {/* Zoom Pill (- 61% +) */}
        <div className={`inline-flex h-[38px] items-center gap-1 rounded-[10px] px-1.5 text-[12.5px] font-semibold ${pillCls}`}>
          <button
            type="button"
            onClick={() => setZoom((z) => Number(Math.max(0.2, z - 0.1).toFixed(2)))}
            aria-label="Zoom out"
            className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/10"
          >
            &minus;
          </button>
          <button
            type="button"
            onClick={zoomToFit}
            title="Click to zoom to fit (0)"
            className="min-w-[44px] text-center"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Number(Math.min(1.5, z + 0.1).toFixed(2)))}
            aria-label="Zoom in"
            className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/10"
          >
            +
          </button>
        </div>
      </div>

      {/* Transformed Open Canvas World */}
      <div
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
        }}
        className="absolute left-0 top-0"
      >
        {pages.map((page, idx) => {
          const isActive = page.id === activePageId;
          const x = page.gridX ?? 40 + idx * (artboardW + 100);
          const y = page.gridY ?? 40;

          return (
            <div
              key={page.id}
              style={{
                left: `${x}px`,
                top: `${y}px`,
                width: `${artboardW}px`,
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                onSelectPage(page.id);
                setDraggingPage({
                  id: page.id,
                  startX: e.clientX,
                  startY: e.clientY,
                  origX: x,
                  origY: y,
                });
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                onEditInBrowser(page.id);
              }}
              className="absolute cursor-grab active:cursor-grabbing"
            >
              {/* Floating Artboard Header matching clean_01_grid_view.png */}
              <div className="mb-3 flex cursor-move items-center gap-3 px-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                </div>
                <span
                  className={`text-[22px] font-semibold ${
                    isDark ? "text-[#DFDFDF]" : "text-[#161E2E]"
                  }`}
                >
                  {page.name}
                </span>
                {isActive && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3758F9] px-3.5 py-1 text-[16px] font-semibold text-white shadow-sm">
                    <span>&#10003;</span>
                    <span>Active</span>
                  </span>
                )}
              </div>

              {/* Artboard Frame */}
              <div
                className={`overflow-hidden rounded-[16px] bg-white transition-shadow ${
                  isActive
                    ? "ring-[3px] ring-[#3758F9] shadow-[0_18px_50px_rgba(55,88,249,0.18)]"
                    : "ring-1 ring-[#CBD5E1] shadow-[0_10px_30px_rgba(15,23,42,0.1)] hover:ring-[#94A3B8]"
                }`}
              >
                <div className="max-h-[960px] overflow-y-auto shuffle-scroll">
                  {page.sections.length === 0 ? (
                    <div className="flex min-h-[540px] flex-col items-center justify-center p-16 text-center select-none">
                      <video
                        poster="/assets/info/drag-drop.jpg"
                        muted
                        playsInline
                        autoPlay
                        loop
                        src="/assets/info/drag-drop.mp4"
                        className="mb-5 h-[110px] w-auto rounded-lg"
                      />
                      <p className="mb-2 text-[26px] font-bold text-[#161E2E]">
                        Create a professional looking website.
                      </p>
                      <p className="text-[18px] text-[#536387]">
                        Double-click to edit {page.name} in Browser view.
                      </p>
                    </div>
                  ) : (
                    page.sections.map((sec) => (
                      <SectionRenderer
                        key={sec.uid}
                        section={sec}
                        device={device}
                        selectedNodeId={null}
                        styleTheme={styleTheme}
                        readOnly
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
