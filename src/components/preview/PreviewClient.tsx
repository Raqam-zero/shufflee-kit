"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { buildTokenStyle } from "@/lib/tokens";
import { getSectionById } from "@/registry/sectionRegistry";
import { InitialEditorSnapshot } from "@/lib/ssrState";
import { DevicePreset } from "@/types/shufflekit";
import { EDITOR_STORE_KEY, hydrateEditorStoreSync, useEditorStore } from "@/store/useEditorStore";
import { CanvasScrollProvider } from "@/components/canvas/CanvasScrollContext";
import { MotionWrapper } from "@/components/sections/MotionWrapper";
import {
  CloseModalIcon,
  DesktopScreenIcon,
  LargeScreenIcon,
  MobileScreenIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";

const DEVICE_PRESETS: { id: DevicePreset; label: string; width: number | null }[] = [
  { id: "large", label: "Large (1536px)", width: 1536 },
  { id: "desktop", label: "Desktop", width: null },
  { id: "tablet", label: "Tablet (790px)", width: 790 },
  { id: "mobile", label: "Mobile (390px)", width: 390 },
];

export function PreviewClient({
  initialSnapshot = null,
}: {
  initialSnapshot?: InitialEditorSnapshot | null;
}) {
  const editorTheme = useEditorStore((s) => s.editorTheme);
  const config = useEditorStore((s) => s.config);
  const hasHydrated = useEditorStore((s) => s.hasHydrated);

  const activeEditorTheme = hasHydrated ? editorTheme : (initialSnapshot?.editorTheme ?? editorTheme);
  const activeConfig = hasHydrated ? config : (initialSnapshot?.config ?? config);

  const viewportRef = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<DevicePreset>("desktop");
  const [viewportWidth, setViewportWidth] = useState(1440);
  const [viewportHeight, setViewportHeight] = useState(846);
  const [replayKey, setReplayKey] = useState(0);

  useLayoutEffect(() => {
    hydrateEditorStoreSync();
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === EDITOR_STORE_KEY) {
        hydrateEditorStoreSync(true);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0) setViewportWidth(rect.width);
      if (rect && rect.height > 0) setViewportHeight(rect.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isDark = activeEditorTheme === "dark";
  const tokenStyle = useMemo(() => buildTokenStyle(activeConfig.settings), [activeConfig.settings]);
  const visibleSections = useMemo(
    () => activeConfig.sections.filter((s) => !s.hidden),
    [activeConfig.sections]
  );

  const isFramed = device === "tablet" || device === "mobile" || device === "large";
  const presetWidth = DEVICE_PRESETS.find((d) => d.id === device)?.width ?? null;
  const targetVirtualWidth = presetWidth ?? Math.max(320, Math.round(viewportWidth));

  const scale =
    presetWidth !== null
      ? Math.min(1, Math.max(0.25, (viewportWidth - (viewportWidth >= 640 ? 40 : 16)) / presetWidth))
      : 1;

  const scaledWidth = presetWidth !== null ? Math.round(targetVirtualWidth * scale) : undefined;
  const unzoomedStageHeight = Math.max(480, Math.round(viewportHeight / Math.max(0.25, scale)));

  const effectiveWidth = presetWidth ?? viewportWidth;
  const isMobile = device === "mobile" || effectiveWidth < 640;
  const compact = device === "mobile" || device === "tablet" || effectiveWidth < 900;

  const handleReplay = () => {
    if (viewportRef.current) {
      viewportRef.current.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    setReplayKey((k) => k + 1);
  };

  return (
    <div
      className={`flex h-screen w-full flex-col overflow-hidden ${
        isDark ? "bg-[#131313] text-[#DFDFDF]" : "bg-[#F4F5F7] text-[#161E2E]"
      }`}
    >
      {/* Top Preview Bar */}
      <header
        className={`z-40 flex h-[54px] shrink-0 items-center justify-between gap-2 border-b px-4 ${
          isDark ? "border-[#262626] bg-[#1D1D1D]" : "border-[#E4EAEE] bg-white"
        }`}
      >
        <Link href="/" className="inline-flex shrink-0 items-center gap-2 focus:outline-none">
          <Image
            src={isDark ? "/assets/brand/shuffle-logo-dark-bg.svg" : "/assets/brand/shuffle-logo-bg.svg"}
            alt="ShuffleKit"
            width={88}
            height={30}
            unoptimized
            className="h-[24px] w-auto"
          />
          <span className="hidden sm:inline rounded bg-[#3758F9]/12 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#3758F9]">
            Preview
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <span className="hidden md:inline text-[13px] font-semibold">
            {activeConfig.content.siteName}
          </span>
          <button
            type="button"
            onClick={handleReplay}
            className={`rounded-lg border px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
              isDark
                ? "border-[#333333] text-[#B5B5B5] hover:border-[#3758F9] hover:text-white"
                : "border-[#E4EAEE] text-[#536387] hover:border-[#3758F9] hover:text-[#3758F9]"
            }`}
          >
            Replay animations
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden sm:flex items-center gap-1">
            {DEVICE_PRESETS.map((item) => {
              const active = device === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDevice(item.id)}
                  aria-label={`${item.id} preview`}
                  title={item.label}
                  className={`rounded p-1.5 transition-colors ${
                    active
                      ? "bg-[#3758F9]/12 text-[#3758F9]"
                      : isDark
                        ? "text-[#7A7A7A] hover:text-white"
                        : "text-[#94A3B8] hover:text-[#161E2E]"
                  }`}
                >
                  {item.id === "large" && <LargeScreenIcon />}
                  {item.id === "desktop" && <DesktopScreenIcon />}
                  {item.id === "tablet" && <TabletScreenIcon />}
                  {item.id === "mobile" && <MobileScreenIcon />}
                </button>
              );
            })}
          </div>

          <Link
            href="/"
            aria-label="Back to editor"
            title="Back to editor"
            className={`ml-2 flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
              isDark
                ? "text-[#9A9A9A] hover:bg-[#2A2A2A] hover:text-white"
                : "text-[#64748B] hover:bg-[#F4F5F7] hover:text-[#161E2E]"
            }`}
          >
            <CloseModalIcon width={14} height={14} />
          </Link>
        </div>
      </header>

      {/* Scrollable Preview Viewport */}
      <main
        ref={viewportRef}
        className={`shuffle-scroll relative flex flex-1 items-start justify-center overflow-y-auto overflow-x-hidden ${
          isFramed
            ? isDark
              ? "bg-[#131313] py-5"
              : "bg-[#EEF1F4] py-5"
            : ""
        }`}
        style={
          !isFramed
            ? { backgroundColor: "var(--color-bg, #FFFFFF)", ...tokenStyle }
            : undefined
        }
      >
        {visibleSections.length === 0 ? (
          !hasHydrated ? (
            <div className="w-full flex-1" />
          ) : (
            <div className="flex min-h-[70vh] w-full items-center justify-center px-4">
              <div
                className={`max-w-md rounded-2xl border p-8 text-center shadow-sm ${
                  isDark
                    ? "border-[#2E2E2E] bg-[#1D1D1D] text-white"
                    : "border-[#E4EAEE] bg-white text-[#161E2E]"
                }`}
              >
                <h2 className="mb-2 text-[18px] font-bold">No sections in preview yet</h2>
                <p className="mb-5 text-[13.5px] opacity-75">
                  Add sections to your page inside the editor, then reopen Preview to inspect the live site.
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-lg bg-[#3758F9] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#2847E0]"
                >
                  Back to Editor
                </Link>
              </div>
            </div>
          )
        ) : (
          <div
            className={`sk-canvas relative shrink-0 overflow-clip transition-[width,border-radius,box-shadow] duration-200 ${
              isFramed ? "rounded-lg shadow-xl" : "w-full"
            }`}
            style={
              {
                width: scaledWidth ? `${scaledWidth}px` : "100%",
                "--sk-stage-h": `${unzoomedStageHeight}px`,
                ...tokenStyle,
              } as React.CSSProperties
            }
          >
            <div
              style={{
                width: presetWidth !== null ? `${targetVirtualWidth}px` : "100%",
                zoom: scale,
                containerType: "inline-size",
                containerName: "sk-viewport",
              }}
            >
              <CanvasScrollProvider scrollContainerRef={viewportRef} zoomScale={scale}>
                {visibleSections.map((sec, idx) => {
                  const entry = getSectionById(sec.sectionId);
                  if (!entry) return null;
                  const SectionComp = entry.component;
                  return (
                    <MotionWrapper
                      key={`${sec.uid}-${sec.sectionId}`}
                      textAnimation={activeConfig.settings.textAnimation}
                      elementsAnimation={activeConfig.settings.elementsAnimation}
                      sectionAnimation={activeConfig.settings.sectionAnimation}
                      replayKey={replayKey}
                      immediate={idx === 0}
                    >
                      <SectionComp
                        content={activeConfig.content}
                        compact={compact}
                        isMobile={isMobile}
                        paddingScale={sec.paddingScale}
                      />
                    </MotionWrapper>
                  );
                })}
              </CanvasScrollProvider>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
