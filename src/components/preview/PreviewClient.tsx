"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { buildTokenStyle, computeHeroHeaderOffset, getCanvasButtonDataAttrs } from "@/lib/tokens";
import { ensureFontPairingLoaded } from "@/lib/googleFontsLoader";
import { CATEGORY_LABELS, getSectionById, getSectionCurtainMeta } from "@/registry/sectionRegistry";
import { matchHeaderClickToPage } from "@/lib/headerNavLinks";
import { InitialEditorSnapshot } from "@/lib/ssrState";
import { DevicePreset } from "@/types/shufflekit";
import {
  EDITOR_STORE_KEY,
  hydrateEditorStoreSync,
  resolveConfigPages,
  useEditorStore,
} from "@/store/useEditorStore";
import { CanvasScrollProvider } from "@/components/canvas/CanvasScrollContext";
import { SectionDataProvider, SiteConfigProvider } from "@/context/SiteConfigContext";
import { MotionWrapper } from "@/components/sections/MotionWrapper";
import {
  CloseModalIcon,
  DesktopScreenIcon,
  LargeScreenIcon,
  MobileScreenIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";

const DEVICE_PRESETS: { id: DevicePreset; label: string; width: number | null }[] = [
  { id: "large", label: "Large Extended (100%)", width: null },
  { id: "desktop", label: "Desktop (1366px)", width: 1366 },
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
  const setEditorTheme = useEditorStore((s) => s.setEditorTheme);
  const shuffleAll = useEditorStore((s) => s.shuffleAll);

  const activeEditorTheme = hasHydrated ? editorTheme : (initialSnapshot?.editorTheme ?? editorTheme);
  const activeConfig = hasHydrated ? config : (initialSnapshot?.config ?? config);

  const viewportRef = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<DevicePreset>("large");
  const [viewportWidth, setViewportWidth] = useState(1440);
  const [viewportHeight, setViewportHeight] = useState(846);
  const [replayKey, setReplayKey] = useState(0);
  const [focusedSectionUid, setFocusedSectionUid] = useState<string | null>(null);
  const [previewPageId, setPreviewPageId] = useState<string | null>(null);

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

  useEffect(() => {
    ensureFontPairingLoaded(activeConfig.settings.fontPairingId);
  }, [activeConfig.settings.fontPairingId]);

  const isDark = activeEditorTheme === "dark";
  const baseTokenStyle = useMemo(() => buildTokenStyle(activeConfig.settings), [activeConfig.settings]);
  const tokenStyle = useMemo(() => {
    if (device === "large") {
      return {
        ...baseTokenStyle,
        "--container-max": "100%",
        "--container-width": "100%",
      } as React.CSSProperties;
    }
    return baseTokenStyle;
  }, [baseTokenStyle, device]);

  const { pages: previewPages, activePageId: defaultPreviewPageId } = useMemo(
    () => resolveConfigPages(activeConfig),
    [activeConfig]
  );

  const currentPreviewPage = useMemo(() => {
    if (previewPageId) {
      const found = previewPages.find((p) => p.id === previewPageId);
      if (found) return found;
    }
    return (
      previewPages.find((p) => p.id === defaultPreviewPageId) ?? previewPages[0]
    );
  }, [previewPages, previewPageId, defaultPreviewPageId]);

  const visibleSections = useMemo(
    () => (currentPreviewPage?.sections ?? activeConfig.sections).filter((s) => !s.hidden),
    [currentPreviewPage, activeConfig.sections]
  );

  const presetWidth = DEVICE_PRESETS.find((d) => d.id === device)?.width ?? null;
  const isFramed =
    device === "tablet" ||
    device === "mobile" ||
    (device === "desktop" && viewportWidth > 1406);
  const targetVirtualWidth = presetWidth ?? Math.max(320, Math.round(viewportWidth));

  const scale =
    presetWidth !== null
      ? Math.min(
          1,
          Math.max(
            0.25,
            (viewportWidth - (isFramed ? (viewportWidth >= 640 ? 40 : 16) : 0)) / presetWidth
          )
        )
      : 1;

  const scaledWidth = presetWidth !== null ? Math.round(targetVirtualWidth * scale) : undefined;
  const rawStageHeight = Math.max(480, Math.round(viewportHeight / Math.max(0.25, scale)));
  const unzoomedStageHeight =
    device === "mobile"
      ? Math.min(844, Math.max(667, rawStageHeight))
      : rawStageHeight;
  const overlayMode = activeConfig.settings.headerOverlay ?? "stacked";
  const hasOverlayHeader = useMemo(() => {
    if (overlayMode === "stacked" || visibleSections.length < 2) return false;
    return getSectionById(visibleSections[0].sectionId)?.category === "header";
  }, [overlayMode, visibleSections]);

  const heroHeaderOffset = useMemo(
    () =>
      computeHeroHeaderOffset(
        visibleSections,
        targetVirtualWidth,
        hasOverlayHeader ? overlayMode : "stacked"
      ),
    [visibleSections, targetVirtualWidth, hasOverlayHeader, overlayMode]
  );

  const effectiveWidth = presetWidth ?? viewportWidth;
  const isMobile = device === "mobile" || effectiveWidth < 640;
  const compact = device === "mobile" || device === "tablet" || effectiveWidth < 900;

  const handleReplay = () => {
    if (viewportRef.current) {
      viewportRef.current.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    setReplayKey((k) => k + 1);
  };

  const handleShuffle = () => {
    shuffleAll();
    setReplayKey((k) => k + 1);
  };

  const pillContainerCls = isDark
    ? "bg-[#262626] border border-[#303030]"
    : "bg-[#F4F5F7] border border-[#E4EAEE]";

  const pillBtnActiveCls = isDark
    ? "bg-[#383838] text-white"
    : "bg-white text-[#3758F9] shadow-sm";

  const pillBtnIdleCls = isDark
    ? "text-[#8C8C8C] hover:text-white"
    : "text-[#536387] hover:text-[#161E2E]";

  return (
    <div
      className={`flex h-screen w-full flex-col overflow-hidden ${
        isDark ? "bg-[#131313] text-[#DFDFDF]" : "bg-[#F4F5F7] text-[#161E2E]"
      }`}
    >
      {/* Top Preview Header matching Main Editor Header */}
      <header
        className={`z-40 flex h-[60px] shrink-0 items-center justify-between gap-3 border-b px-4 ${
          isDark ? "border-[#262626] bg-[#1D1D1D]" : "border-[#E4EAEE] bg-white"
        }`}
      >
        <div className="flex items-center gap-3">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2 focus:outline-none">
            <Image
              src={
                isDark
                  ? "/assets/brand/shuffle-logo-bg-and-white.svg"
                  : "/assets/brand/shuffle-logo-bg.svg"
              }
              alt="ShuffleKit"
              width={96}
              height={32}
              unoptimized
              className="h-[28px] w-auto"
            />
            <span className="hidden sm:inline rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#3758F9]">
              Preview
            </span>
          </Link>
        </div>

        {/* Main Editor Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Light / Dark Shell Toggle */}
          <div
            className={`hidden sm:inline-flex items-center rounded-[10px] p-0.5 ${pillContainerCls}`}
            role="group"
            aria-label="Preview shell theme"
          >
            <button
              type="button"
              onClick={() => setEditorTheme("light")}
              aria-label="Light mode"
              aria-pressed={activeEditorTheme === "light"}
              className={`flex h-[30px] w-[30px] items-center justify-center rounded-[7px] transition-colors ${
                activeEditorTheme === "light" ? pillBtnActiveCls : pillBtnIdleCls
              }`}
            >
              <Image
                src={isDark ? "/assets/icons/light-on-gray.svg" : "/assets/icons/light-on-light.svg"}
                alt=""
                width={15}
                height={15}
                unoptimized
              />
            </button>
            <button
              type="button"
              onClick={() => setEditorTheme("dark")}
              aria-label="Dark mode"
              aria-pressed={activeEditorTheme === "dark"}
              className={`flex h-[30px] w-[30px] items-center justify-center rounded-[7px] transition-colors ${
                activeEditorTheme === "dark" ? pillBtnActiveCls : pillBtnIdleCls
              }`}
            >
              <Image
                src={isDark ? "/assets/icons/dark-on-gray.svg" : "/assets/icons/dark-on-light.svg"}
                alt=""
                width={15}
                height={15}
                unoptimized
              />
            </button>
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            className="hidden md:inline-flex h-[34px] items-center gap-1.5 rounded-[10px] bg-[#3758F9] px-3.5 text-[12.5px] font-semibold text-white shadow-[0_2px_8px_rgba(55,88,249,0.28)] transition-colors hover:bg-[#2847E0]"
          >
            <Image src="/assets/editor/shuffle.svg" alt="" width={13} height={13} unoptimized />
            <span>Shuffle All</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className={`inline-flex h-[34px] items-center gap-1.5 rounded-[10px] px-3 text-[12.5px] font-medium transition-colors ${pillContainerCls} ${
              isDark ? "text-[#DFDFDF] hover:text-white" : "text-[#161E2E] hover:text-[#3758F9]"
            }`}
          >
            <i className="icon-history text-[13px]" />
            <span>Replay animations</span>
          </button>

          {visibleSections.length > 0 && (
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  data-testid="preview-sections-jump"
                  className={`hidden md:inline-flex h-[34px] items-center gap-1.5 rounded-[10px] px-3 text-[12.5px] font-medium transition-colors ${pillContainerCls} ${
                    isDark ? "text-[#DFDFDF] hover:text-white" : "text-[#161E2E] hover:text-[#3758F9]"
                  }`}
                >
                  <span>Sections</span>
                  <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#3758F9]">
                    {visibleSections.length}
                  </span>
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="center"
                  sideOffset={8}
                  className={`z-50 max-h-72 w-64 overflow-y-auto rounded-xl border p-1.5 shadow-xl ${
                    isDark
                      ? "border-[#303030] bg-[#1F1F1F] text-[#DFDFDF]"
                      : "border-[#E4EAEE] bg-white text-[#161E2E]"
                  }`}
                >
                  {visibleSections.map((sec, idx) => {
                    const entry = getSectionById(sec.sectionId);
                    if (!entry) return null;
                    return (
                      <DropdownMenu.Item
                        key={sec.uid}
                        onSelect={() => {
                          const target = document.getElementById(`preview-sec-${sec.uid}`);
                          if (target) {
                            target.scrollIntoView({ behavior: "smooth", block: "start" });
                          }
                          setFocusedSectionUid(sec.uid);
                          window.setTimeout(() => {
                            setFocusedSectionUid((curr) => (curr === sec.uid ? null : curr));
                          }, 1200);
                        }}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[12px] outline-none ${
                          isDark ? "hover:bg-[#2C2C2C]" : "hover:bg-[#F4F5F7]"
                        }`}
                      >
                        <span className="truncate font-semibold">
                          {idx + 1}. {CATEGORY_LABELS[entry.category]}
                        </span>
                        <span className="truncate text-[10.5px] opacity-65">{entry.name}</span>
                      </DropdownMenu.Item>
                    );
                  })}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          )}
        </div>

        {/* Viewport Presets + Back to Editor */}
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
                  aria-pressed={active}
                  title={item.label}
                  className={`rounded p-1.5 transition-colors ${
                    active
                      ? "bg-[#3758F9]/15 text-[#3758F9]"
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
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {previewPages.length > 1 && previewPages[0] && currentPreviewPage?.id !== previewPages[0].id && (
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewPageId(previewPages[0].id);
                        setReplayKey((k) => k + 1);
                      }}
                      className={`inline-flex items-center justify-center rounded-lg border px-4 py-2.5 text-[13.5px] font-semibold transition-colors ${
                        isDark
                          ? "border-[#383838] bg-[#262626] text-white hover:bg-[#303030]"
                          : "border-[#CBD5E1] bg-[#F8FAFC] text-[#161E2E] hover:bg-[#EEF1F4]"
                      }`}
                    >
                      Back to {previewPages[0].filename.replace(/\.html?$/i, "") || "index"}
                    </button>
                  )}
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-lg bg-[#3758F9] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#2847E0]"
                  >
                    Back to Editor
                  </Link>
                </div>
              </div>
            </div>
          )
        ) : (
          <div
            {...getCanvasButtonDataAttrs(activeConfig.settings)}
            data-header-overlay={hasOverlayHeader ? overlayMode : "stacked"}
            data-header-sticky={(activeConfig.settings.headerSticky ?? false) ? "true" : "false"}
            data-sk-divider={activeConfig.settings.sectionDivider ?? "none"}
            data-sk-custom-py={activeConfig.settings.sectionPadding !== 88 ? "true" : undefined}
            onClickCapture={(e) => {
              const matched = matchHeaderClickToPage(e.target, previewPages);
              if (matched) {
                e.preventDefault();
                if (matched.id !== currentPreviewPage?.id) {
                  setPreviewPageId(matched.id);
                  setReplayKey((k) => k + 1);
                }
                viewportRef.current?.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className={`sk-canvas relative shrink-0 overflow-clip transition-[width,border-radius,box-shadow] duration-200 ${
              isFramed ? "rounded-lg shadow-xl" : "w-full"
            }`}
            style={
              {
                width: scaledWidth ? `${scaledWidth}px` : "100%",
                "--sk-stage-h": `${unzoomedStageHeight}px`,
                "--sk-header-h": `${heroHeaderOffset}px`,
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
              <SiteConfigProvider content={activeConfig.content} settings={activeConfig.settings}>
                <CanvasScrollProvider scrollContainerRef={viewportRef} zoomScale={scale}>
                  {(() => {
                    const headerSticky = activeConfig.settings.headerSticky ?? false;
                    const renderSectionItem = (
                      sec: (typeof visibleSections)[number],
                      idx: number,
                      overlaidRole?: "header" | "hero",
                      extraStyle?: React.CSSProperties
                    ) => {
                      const entry = getSectionById(sec.sectionId);
                      if (!entry) return null;
                      const SectionComp = entry.component;
                      const precedingRr =
                        headerSticky &&
                        !hasOverlayHeader &&
                        visibleSections.slice(0, idx).some((s) => s.sectionId === "rr-header-1");
                      const precedingHs =
                        headerSticky &&
                        !hasOverlayHeader &&
                        visibleSections
                          .slice(0, idx)
                          .some(
                            (s) =>
                              s.sectionId === "sx-header-1" ||
                              s.sectionId === "sx-header-2" ||
                              s.sectionId === "hs-header-1" ||
                              s.sectionId === "sh-header-1" ||
                              s.sectionId.startsWith("fm-header-")
                          );
                      const stickyHeaderHeight = precedingRr ? 64 : precedingHs ? 72 : 0;
                      const prevSec = idx > 0 ? visibleSections[idx - 1] : null;
                      const prevEntry = prevSec ? getSectionById(prevSec.sectionId) : undefined;
                      const curtain = getSectionCurtainMeta(
                        sec.sectionId,
                        idx,
                        stickyHeaderHeight,
                        headerSticky
                      );
                      const prevCurtain = prevSec
                        ? getSectionCurtainMeta(
                            prevSec.sectionId,
                            idx - 1,
                            stickyHeaderHeight,
                            headerSticky
                          )
                        : null;
                      const allowSectionGap =
                        idx > 0 &&
                        entry.category !== "header" &&
                        prevEntry?.category !== "header" &&
                        curtain.role === "normal" &&
                        prevCurtain?.role === "normal";

                      return (
                        <MotionWrapper
                          key={`${sec.uid}-${sec.sectionId}`}
                          id={`preview-sec-${sec.uid}`}
                          textAnimation={activeConfig.settings.textAnimation}
                          elementsAnimation={activeConfig.settings.elementsAnimation}
                          sectionAnimation={activeConfig.settings.sectionAnimation}
                          replayKey={replayKey}
                          immediate={idx <= 1}
                          opaqueShell={curtain.role === "normal"}
                          overlaidRole={overlaidRole}
                          allowSectionGap={allowSectionGap}
                          density={sec.paddingScale ?? "normal"}
                          sectionCategory={entry.category}
                          style={{
                            ...curtain.style,
                            ...extraStyle,
                            ...(focusedSectionUid === sec.uid
                              ? { outline: "3px solid #3758F9", outlineOffset: "-3px" }
                              : {}),
                          }}
                        >
                          <SectionDataProvider data={sec.data}>
                            <SectionComp
                              content={activeConfig.content}
                              compact={compact}
                              isMobile={isMobile}
                              paddingScale={sec.paddingScale}
                            />
                          </SectionDataProvider>
                        </MotionWrapper>
                      );
                    };

                    if (hasOverlayHeader && visibleSections.length >= 2) {
                      return (
                        <div className="relative grid grid-cols-1">
                          <div style={{ gridRow: 1, gridColumn: 1 }} className="min-w-0">
                            {renderSectionItem(visibleSections[1], 1, "hero")}
                            {visibleSections.slice(2).map((sec, offset) =>
                              renderSectionItem(sec, offset + 2)
                            )}
                          </div>
                          {renderSectionItem(visibleSections[0], 0, "header", {
                            gridRow: 1,
                            gridColumn: 1,
                            alignSelf: "start",
                            position: headerSticky ? "sticky" : "relative",
                            top: 0,
                            zIndex: 46,
                          })}
                        </div>
                      );
                    }

                    return visibleSections.map((sec, idx) => renderSectionItem(sec, idx));
                  })()}
                </CanvasScrollProvider>
              </SiteConfigProvider>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
