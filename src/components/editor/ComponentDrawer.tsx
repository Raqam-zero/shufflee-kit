"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import * as Switch from "@radix-ui/react-switch";
import { useDraggable } from "@dnd-kit/core";
import { COLOR_VARIANTS, getCatalogItemsForCategory } from "@/data/catalog";
import { CatalogTemplate, ColorVariant, ThemeMode } from "@/types/editor";
import {
  DesktopScreenIcon,
  MobileScreenIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";

interface DraggableCardProps {
  item: CatalogTemplate;
  isDark: boolean;
  previewDevice: "desktop" | "tablet" | "mobile";
  onInsert: (item: CatalogTemplate) => void;
}

function DraggableCatalogCard({ item, isDark, previewDevice, onInsert }: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `catalog:${item.id}`,
    data: { type: "catalog-item", template: item },
  });

  const widthClass =
    previewDevice === "mobile"
      ? "mx-auto max-w-[240px]"
      : previewDevice === "tablet"
        ? "mx-auto max-w-[360px]"
        : "w-full";

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onInsert(item)}
      title={`Click or drag to add ${item.title}`}
      className={`group relative cursor-grab active:cursor-grabbing overflow-hidden rounded-[10px] border transition-all duration-150 ${widthClass} ${
        isDragging ? "opacity-45 ring-2 ring-[#3758F9]" : ""
      } ${
        isDark
          ? "border-[#2E2E2E] bg-[#242424] hover:border-[#3758F9] shadow-sm"
          : "border-[#E4EAEE] bg-white hover:border-[#3758F9] shadow-[0_2px_8px_rgba(15,23,42,0.05)] hover:shadow-[0_6px_18px_rgba(55,88,249,0.14)]"
      }`}
    >
      <div className="relative w-full overflow-hidden bg-white">
        <Image
          src={item.previewImage}
          alt={item.title}
          width={480}
          height={270}
          unoptimized
          className="block h-auto w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.015]"
        />
        {/* Subtle hover drag hint badge */}
        <div className="pointer-events-none absolute right-2.5 top-2.5 rounded-md bg-[#3758F9] px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
          Drag or click to add
        </div>
      </div>
    </div>
  );
}

interface ComponentDrawerProps {
  theme: ThemeMode;
  activeCategory: string | null;
  categoryLabel: string;
  onMouseEnterDrawer: () => void;
  onMouseLeaveDrawer: () => void;
  onClose: () => void;
  onInsertTemplate: (template: CatalogTemplate, variant: ColorVariant, pattern: boolean) => void;
}

export function ComponentDrawer({
  theme,
  activeCategory,
  categoryLabel,
  onMouseEnterDrawer,
  onMouseLeaveDrawer,
  onClose,
  onInsertTemplate,
}: ComponentDrawerProps) {
  const isDark = theme === "dark";
  const [selectedVariant, setSelectedVariant] = useState<ColorVariant>("white");
  const [patternEnabled, setPatternEnabled] = useState(true);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const displayItems = useMemo(() => {
    if (!activeCategory) return [];
    return getCatalogItemsForCategory(activeCategory, selectedVariant, patternEnabled);
  }, [activeCategory, selectedVariant, patternEnabled]);

  if (!activeCategory) return null;

  return (
    <>
      {/* Dimmed backdrop matching deep_01_hover_drawer_headers.png */}
      <div
        onClick={onClose}
        className="fixed inset-y-0 left-[260px] right-0 z-30 bg-[#0F172A]/25 animate-fade-in"
      />

      {/* Exact 526px Slide-out Drawer matching deep_01_hover_drawer_headers.png */}
      <aside
        id="components-preview-wrapper"
        onMouseEnter={onMouseEnterDrawer}
        onMouseLeave={onMouseLeaveDrawer}
        className={`fixed inset-y-0 left-[260px] z-40 flex w-[min(526px,calc(100vw-260px))] flex-col border-r shadow-shuffle-drawer transition-colors duration-150 ${
          isDark
            ? "border-[#2E2E2E] bg-[#191919] text-[#DFDFDF]"
            : "border-[#E4EAEE] bg-[#F4F5F7] text-[#161E2E]"
        }`}
      >
        {/* Top Title + Desktop / Tablet / Mobile Preview Buttons */}
        <div className="flex shrink-0 items-center justify-between px-6 pb-4 pt-6">
          <h2 className={`text-[21px] font-bold tracking-tight ${isDark ? "text-white" : "text-[#161E2E]"}`}>
            {categoryLabel}
          </h2>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPreviewDevice("desktop")}
              aria-label="Desktop preview"
              className={`transition-colors ${
                previewDevice === "desktop"
                  ? "text-[#3758F9]"
                  : isDark
                    ? "text-[#6E6E6E] hover:text-[#DFDFDF]"
                    : "text-[#94A3B8] hover:text-[#536387]"
              }`}
            >
              <DesktopScreenIcon />
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice("tablet")}
              aria-label="Tablet preview"
              className={`transition-colors ${
                previewDevice === "tablet"
                  ? "text-[#3758F9]"
                  : isDark
                    ? "text-[#6E6E6E] hover:text-[#DFDFDF]"
                    : "text-[#94A3B8] hover:text-[#536387]"
              }`}
            >
              <TabletScreenIcon />
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice("mobile")}
              aria-label="Mobile preview"
              className={`transition-colors ${
                previewDevice === "mobile"
                  ? "text-[#3758F9]"
                  : isDark
                    ? "text-[#6E6E6E] hover:text-[#DFDFDF]"
                    : "text-[#94A3B8] hover:text-[#536387]"
              }`}
            >
              <MobileScreenIcon />
            </button>
          </div>
        </div>

        {/* White Rounded Filter Card: Color variants + Pattern switch (exact match to deep_01) */}
        <div className="px-6 pb-4">
          <div
            className={`overflow-hidden rounded-[12px] border ${
              isDark
                ? "border-[#2E2E2E] bg-[#222222]"
                : "border-[#E4EAEE] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
            }`}
          >
            {/* Row 1: Color variants */}
            <div
              className={`flex items-center gap-4 border-b px-4 py-3 ${
                isDark ? "border-[#2E2E2E]" : "border-[#EEF1F4]"
              }`}
            >
              <span className={`text-[13px] font-medium ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                Color variants
              </span>
              <div className="flex items-center gap-2.5">
                {COLOR_VARIANTS.map((v) => {
                  const active = selectedVariant === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v.id)}
                      title={v.label}
                      className={`flex h-[24px] w-[24px] items-center justify-center overflow-hidden rounded-full transition-all ${
                        active
                          ? "ring-2 ring-[#3758F9] ring-offset-2 ring-offset-white dark:ring-offset-[#222222]"
                          : "border border-[#CBD5E1] hover:scale-105"
                      }`}
                      style={v.color ? { backgroundColor: v.color } : undefined}
                    >
                      {v.img && (
                        <Image src={v.img} alt={v.label} width={24} height={24} unoptimized />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 2: Pattern toggle */}
            <div className="flex items-center gap-4 px-4 py-3">
              <label
                htmlFor="pattern-switch"
                className={`text-[13px] font-medium ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}
              >
                Pattern
              </label>
              <Switch.Root
                id="pattern-switch"
                checked={patternEnabled}
                onCheckedChange={setPatternEnabled}
                className="relative h-[20px] w-[36px] cursor-pointer rounded-full bg-[#CBD5E1] transition-colors data-[state=checked]:bg-[#3758F9]"
              >
                <Switch.Thumb className="block h-[16px] w-[16px] translate-x-[2px] rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-[18px]" />
              </Switch.Root>
            </div>
          </div>
        </div>

        {/* Pure Clean Visual Preview Cards */}
        <div className="shuffle-scroll flex-1 overflow-y-auto px-6 pb-6">
          <div className="space-y-4">
            {displayItems.map((item) => (
              <DraggableCatalogCard
                key={item.id}
                item={item}
                isDark={isDark}
                previewDevice={previewDevice}
                onInsert={(tpl) => onInsertTemplate(tpl, selectedVariant, patternEnabled)}
              />
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
