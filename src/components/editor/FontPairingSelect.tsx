"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { Check } from "lucide-react";
import { FONT_PAIRINGS, getFontPairing } from "@/lib/tokens";
import { GOOGLE_FONTS_CATALOG } from "@/lib/googleFontsCatalog";
import {
  ensureFontPairingLoaded,
  loadGoogleFontFamilies,
  loadGoogleFontImmediate,
} from "@/lib/googleFontsLoader";
import { EditorThemeMode, FontPairingId } from "@/types/shufflekit";

interface FontOption {
  id: FontPairingId;
  fontFamily: string;
  googleFamily: string | null;
  sampleText: string;
}

const SAMPLE_TEXT_LATIN = "Design Studio";
const SAMPLE_TEXT_ARABIC = "تصميم حديث";
const VIEWPORT_HEIGHT = 320;
const ITEM_HEIGHT = 42;
const OVERSCAN = 6;

const ALL_FONT_OPTIONS: readonly FontOption[] = [
  ...FONT_PAIRINGS.map((fp) => ({
    id: fp.id,
    fontFamily: fp.headingVar,
    googleFamily: null,
    sampleText: SAMPLE_TEXT_LATIN,
  })),
  ...GOOGLE_FONTS_CATALOG.map((gf) => {
    const useArabicSample =
      !gf.subsets.includes("latin") && gf.subsets.includes("arabic");
    return {
      id: gf.id as FontPairingId,
      fontFamily: `"${gf.family}", sans-serif`,
      googleFamily: gf.family,
      sampleText: useArabicSample ? SAMPLE_TEXT_ARABIC : SAMPLE_TEXT_LATIN,
    };
  }),
];

interface FontPairingSelectProps {
  theme: EditorThemeMode;
  value: FontPairingId;
  onChange: (next: FontPairingId) => void;
  onPreview?: (previewId: FontPairingId | null) => void;
}

export function FontPairingSelect({
  theme,
  value,
  onChange,
  onPreview,
}: FontPairingSelectProps) {
  const isDark = theme === "dark";
  const [open, setOpen] = useState(false);
  const [scrollTop, setScrollTop] = useState(0);
  const [hoveredId, setHoveredId] = useState<FontPairingId | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const selectedIndex = useMemo(() => {
    const idx = ALL_FONT_OPTIONS.findIndex((o) => o.id === value);
    return idx >= 0 ? idx : 0;
  }, [value]);

  const activeOption = ALL_FONT_OPTIONS[selectedIndex] ?? {
    id: value,
    fontFamily: getFontPairing(value).headingVar,
    googleFamily: value.startsWith("gf:") ? value.slice(3).trim() : null,
    sampleText: SAMPLE_TEXT_LATIN,
  };

  // Ensure currently selected font is loaded immediately on mount/value change
  useEffect(() => {
    ensureFontPairingLoaded(value);
  }, [value]);

  // Center active font in virtualized list when opening
  useEffect(() => {
    if (!open) return;
    const targetTop = Math.max(0, selectedIndex * ITEM_HEIGHT - 120);
    setScrollTop(targetTop);
    const raf = requestAnimationFrame(() => {
      if (viewportRef.current) {
        viewportRef.current.scrollTop = targetTop;
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [open, selectedIndex]);

  const startIdx = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - OVERSCAN);
  const endIdx = Math.min(
    ALL_FONT_OPTIONS.length,
    Math.ceil((scrollTop + VIEWPORT_HEIGHT) / ITEM_HEIGHT) + OVERSCAN
  );

  const visibleSlice = useMemo(
    () => ALL_FONT_OPTIONS.slice(startIdx, endIdx),
    [startIdx, endIdx]
  );

  // Batch-load Google Fonts CSS2 rules as rows scroll into view
  useEffect(() => {
    if (!open) return;
    const families = visibleSlice
      .map((opt) => opt.googleFamily)
      .filter((f): f is string => Boolean(f));
    if (families.length > 0) {
      loadGoogleFontFamilies(families);
    }
  }, [open, visibleSlice]);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setHoveredId(null);
      onPreview?.(null);
    }
  };

  const handleHoverOption = (opt: FontOption) => {
    if (opt.googleFamily) {
      loadGoogleFontImmediate(opt.googleFamily);
    }
    setHoveredId(opt.id);
    onPreview?.(opt.id);
  };

  const handleCommitOption = (opt: FontOption) => {
    if (opt.googleFamily) {
      loadGoogleFontImmediate(opt.googleFamily);
    }
    setHoveredId(null);
    onPreview?.(null);
    onChange(opt.id);
    setOpen(false);
  };

  const previewOrSelected = hoveredId
    ? ALL_FONT_OPTIONS.find((o) => o.id === hoveredId) ?? activeOption
    : activeOption;

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <Popover.Trigger asChild>
        <button
          type="button"
          data-testid="font-pairing-trigger"
          aria-label="Choose font style"
          aria-expanded={open}
          className={`flex h-[38px] w-full items-center justify-between gap-2 rounded-lg border px-3 text-left transition-colors focus:border-[#3758F9] focus:outline-none ${
            isDark
              ? "border-[#333333] bg-[#242424] text-white hover:border-[#4A4A4A]"
              : "border-[#E4EAEE] bg-white text-[#161E2E] hover:border-[#CBD5E1]"
          }`}
        >
          <span
            className="truncate text-[14px] leading-none"
            style={{ fontFamily: previewOrSelected.fontFamily }}
          >
            {previewOrSelected.sampleText}
          </span>
          <i
            className={`icon-sidebar-arrow-expand shrink-0 text-[8px] text-[#64748B] transition-transform duration-150 ${
              open ? "" : "rotate-180"
            }`}
          />
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          data-keep-selection="true"
          data-testid="font-pairing-dropdown"
          side="bottom"
          align="start"
          sideOffset={4}
          onCloseAutoFocus={(e) => e.preventDefault()}
          className={`z-[95] w-[var(--radix-popover-trigger-width)] overflow-hidden rounded-lg border shadow-xl focus:outline-none ${
            isDark
              ? "border-[#333333] bg-[#222222] text-white"
              : "border-[#E4EAEE] bg-white text-[#161E2E]"
          }`}
        >
          <div
            ref={viewportRef}
            onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
            onMouseLeave={() => {
              setHoveredId(null);
              onPreview?.(null);
            }}
            style={{ height: `${VIEWPORT_HEIGHT}px` }}
            className="shuffle-scroll overflow-y-auto p-1"
            role="listbox"
            aria-label="Visual font styles"
          >
            <div
              style={{
                height: `${ALL_FONT_OPTIONS.length * ITEM_HEIGHT}px`,
                position: "relative",
              }}
            >
              {visibleSlice.map((opt, idx) => {
                const absIdx = startIdx + idx;
                const isSelected = opt.id === value;
                const isHovered = opt.id === hoveredId;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-testid="font-pairing-option"
                    data-font-id={opt.id}
                    onMouseEnter={() => handleHoverOption(opt)}
                    onFocus={() => handleHoverOption(opt)}
                    onClick={() => handleCommitOption(opt)}
                    style={{
                      position: "absolute",
                      top: `${absIdx * ITEM_HEIGHT}px`,
                      left: 0,
                      right: 0,
                      height: `${ITEM_HEIGHT - 2}px`,
                      fontFamily: opt.fontFamily,
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-md px-3 text-left text-[15px] transition-colors focus:outline-none ${
                      isHovered
                        ? "bg-[#3758F9] text-white"
                        : isSelected
                          ? isDark
                            ? "bg-[#3758F9]/20 text-white"
                            : "bg-[#3758F9]/10 text-[#161E2E]"
                          : isDark
                            ? "text-[#EAEAEA] hover:bg-[#2E2E2E]"
                            : "text-[#161E2E] hover:bg-[#F1F5F9]"
                    }`}
                  >
                    <span className="truncate leading-snug">{opt.sampleText}</span>
                    {isSelected && (
                      <Check
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isHovered ? "text-white" : "text-[#3758F9]"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
