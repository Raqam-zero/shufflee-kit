"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { DEFAULT_STYLE_THEME, INITIAL_PAGES } from "@/data/catalog";
import {
  DevicePreset,
  EditorPage,
  PersistedProjectSnapshot,
  StyleThemeConfig,
} from "@/types/editor";
import {
  BrowserViewIcon,
  CloseModalIcon,
  DesktopScreenIcon,
  GridViewIcon,
  MobileScreenIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";
import { SectionRenderer } from "@/components/canvas/SectionRenderer";

const STORAGE_KEY = "shuffle_editor_project_v1";

export default function PreviewPage() {
  const [pages, setPages] = useState<EditorPage[]>(INITIAL_PAGES);
  const [activePageId, setActivePageId] = useState<string>(INITIAL_PAGES[0].id);
  const [styleTheme, setStyleTheme] = useState<StyleThemeConfig>(DEFAULT_STYLE_THEME);
  const [device, setDevice] = useState<DevicePreset>("desktop");
  const [mode, setMode] = useState<"browser" | "grid">("browser");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedProjectSnapshot;
        if (Array.isArray(parsed.pages) && parsed.pages.length > 0) {
          setPages(parsed.pages);
          setActivePageId(parsed.activePageId || parsed.pages[0].id);
        }
        if (parsed.styleTheme) {
          setStyleTheme({ ...DEFAULT_STYLE_THEME, ...parsed.styleTheme });
        }
      }
      const params = new URLSearchParams(window.location.search);
      const qPage = params.get("page");
      if (qPage) {
        setPages((curr) => {
          const match = curr.find((p) => p.name === qPage);
          if (match) setActivePageId(match.id);
          return curr;
        });
      }
    } catch {
      // keep defaults
    }
  }, []);

  const activePage = useMemo(
    () => pages.find((p) => p.id === activePageId) ?? pages[0],
    [pages, activePageId]
  );

  const maxW =
    device === "mobile" ? "390px" : device === "tablet" ? "790px" : "100%";

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F4F5F7] text-[#161E2E]">
      {/* Exact Top Preview Bar matching clean_06_preview_new_tab.png */}
      <header className="sticky top-0 z-40 flex h-[54px] shrink-0 items-center justify-between border-b border-[#E4EAEE] bg-white px-5">
        {/* Left: Shuffle Logo */}
        <Link href="/" className="inline-flex items-center gap-2 focus:outline-none">
          <Image
            src="/assets/brand/shuffle-logo-bg.svg"
            alt="Shuffle"
            width={88}
            height={30}
            unoptimized
            className="h-[26px] w-auto"
          />
        </Link>

        {/* Center: Preview - index.html dropdown + Browser/Grid switcher */}
        <div className="flex items-center gap-2.5">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                className="flex h-[34px] min-w-[210px] items-center justify-between gap-3 rounded-lg border border-[#E4EAEE] bg-white px-3.5 text-[13px] font-medium text-[#161E2E] shadow-xs hover:border-[#CBD5E1]"
              >
                <span className="truncate">Preview - {activePage.name}</span>
                <i className="icon-sidebar-arrow-expand rotate-180 text-[8px] text-[#536387]" />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="center"
                sideOffset={6}
                className="animate-dropdown-in z-50 w-56 rounded-xl border border-[#E4EAEE] bg-white p-1.5 shadow-shuffle-modal"
              >
                {pages.map((p) => (
                  <DropdownMenu.Item
                    key={p.id}
                    onSelect={() => setActivePageId(p.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-[13px] outline-none ${
                      p.id === activePage.id
                        ? "bg-[#EEF2FF] font-semibold text-[#3758F9]"
                        : "hover:bg-[#F4F5F7]"
                    }`}
                  >
                    <span>{p.name}</span>
                    <span className="text-[11px] opacity-60">{p.sections.length} sec</span>
                  </DropdownMenu.Item>
                ))}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          <div className="inline-flex h-[34px] items-center rounded-lg border border-[#E4EAEE] bg-white p-0.5 text-[12.5px] font-medium">
            <button
              type="button"
              onClick={() => setMode("browser")}
              className={`inline-flex h-full items-center gap-1.5 rounded-md px-3 transition-colors ${
                mode === "browser"
                  ? "bg-[#EEF2FF] text-[#3758F9] font-semibold"
                  : "text-[#536387] hover:text-[#161E2E]"
              }`}
            >
              <BrowserViewIcon width={14} height={14} />
              <span>Browser</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("grid")}
              className={`inline-flex h-full items-center gap-1.5 rounded-md px-3 transition-colors ${
                mode === "grid"
                  ? "bg-[#EEF2FF] text-[#3758F9] font-semibold"
                  : "text-[#536387] hover:text-[#161E2E]"
              }`}
            >
              <GridViewIcon width={14} height={14} />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* Right: Desktop / Tablet / Mobile toggles + Close */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {(["desktop", "tablet", "mobile"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDevice(d)}
                aria-label={`${d} preview`}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  device === d
                    ? "bg-[#EEF2FF] text-[#3758F9]"
                    : "text-[#64748B] hover:bg-[#F4F5F7]"
                }`}
              >
                {d === "desktop" && <DesktopScreenIcon className="h-4 w-4" />}
                {d === "tablet" && <TabletScreenIcon className="h-4 w-3.5" />}
                {d === "mobile" && <MobileScreenIcon className="h-4 w-3" />}
              </button>
            ))}
          </div>

          <Link
            href="/"
            aria-label="Back to editor"
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg text-[#536387] hover:bg-[#F4F5F7] hover:text-[#161E2E]"
          >
            <CloseModalIcon width={16} height={16} />
          </Link>
        </div>
      </header>

      {/* Live Rendered Tailwind Flex Project */}
      {mode === "browser" ? (
        <main className={`flex flex-1 justify-center ${device !== "desktop" ? "py-6" : ""}`}>
          <div
            style={{ maxWidth: maxW }}
            className={`w-full bg-white transition-all duration-300 ${
              device !== "desktop" ? "overflow-hidden rounded-xl shadow-lg" : ""
            }`}
          >
            {activePage.sections.map((sec) => (
              <SectionRenderer
                key={sec.uid}
                section={sec}
                device={device}
                selectedNodeId={null}
                styleTheme={styleTheme}
                readOnly
              />
            ))}
          </div>
        </main>
      ) : (
        <main className="mx-auto grid w-full max-w-[1360px] grid-cols-1 gap-6 p-8 md:grid-cols-2">
          {pages.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                setActivePageId(p.id);
                setMode("browser");
              }}
              className="cursor-pointer overflow-hidden rounded-xl border border-[#E4EAEE] bg-white shadow-sm transition-all hover:border-[#3758F9] hover:shadow-md"
            >
              <div className="flex items-center justify-between border-b border-[#EEF1F4] bg-[#F8FAFC] px-4 py-2.5 text-[13px] font-semibold">
                <span>{p.name}</span>
                <span className="text-[11px] font-medium text-[#3758F9]">Open page &rarr;</span>
              </div>
              <div className="h-[340px] overflow-hidden bg-white">
                <div style={{ width: "1366px", transform: "scale(0.46)", transformOrigin: "top left" }}>
                  {p.sections.map((sec) => (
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
          ))}
        </main>
      )}
    </div>
  );
}
