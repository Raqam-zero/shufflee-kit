"use client";

import React, { useState } from "react";
import Image from "next/image";
import * as Switch from "@radix-ui/react-switch";
import { useDraggable } from "@dnd-kit/core";
import { CATALOG_TEMPLATES, COLOR_VARIANTS } from "@/data/catalog";
import { CatalogTemplate, ColorVariant, ThemeMode } from "@/types/editor";
import { CloseModalIcon } from "@/components/icons/ShuffleIcons";

interface DraggableCardProps {
  item: CatalogTemplate;
  isDark: boolean;
  onInsert: (item: CatalogTemplate) => void;
  onOpenLocked: () => void;
}

function DraggableCatalogCard({ item, isDark, onInsert, onOpenLocked }: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `catalog:${item.id}`,
    data: { type: "catalog-item", template: item },
    disabled: !!item.locked,
  });

  return (
    <div
      ref={setNodeRef}
      {...(item.locked ? {} : { ...attributes, ...listeners })}
      onClick={() => (item.locked ? onOpenLocked() : onInsert(item))}
      className={`group relative cursor-pointer overflow-hidden rounded-xl border transition-all duration-150 ${
        isDragging ? "opacity-50 ring-2 ring-[#3758F9]" : ""
      } ${
        isDark
          ? "border-[#2E2E2E] bg-[#242424] hover:border-[#3758F9]"
          : "border-[#E4EAEE] bg-white hover:border-[#3758F9] hover:shadow-md"
      }`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F8FAFC]">
        <Image
          src={item.previewImage}
          alt={item.title}
          width={480}
          height={270}
          unoptimized
          className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
        />
        {item.locked && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/45 backdrop-blur-[1px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold text-[#161E2E] shadow-md">
              <i className="icon-sidebar-ico-lock text-[11px] text-[#3758F9]" />
              Pro Component
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-3.5 py-2.5">
        <div className="min-w-0">
          <p className={`truncate text-[13px] font-medium ${isDark ? "text-[#DFDFDF]" : "text-[#161E2E]"}`}>
            {item.title}
          </p>
          <p className={`text-[11px] ${isDark ? "text-[#8C8C8C]" : "text-[#64748B]"}`}>
            {item.locked ? "Upgrade to unlock" : "Drag to canvas or click to add"}
          </p>
        </div>
        {!item.locked && (
          <span className="shrink-0 rounded-md bg-[#3758F9]/10 px-2 py-1 text-[11px] font-semibold text-[#3758F9] transition-colors group-hover:bg-[#3758F9] group-hover:text-white">
            + Add
          </span>
        )}
      </div>
    </div>
  );
}

interface ComponentDrawerProps {
  theme: ThemeMode;
  activeCategory: string | null;
  categoryLabel: string;
  onClose: () => void;
  onInsertTemplate: (template: CatalogTemplate, variant: ColorVariant, pattern: boolean) => void;
  onOpenCreateAccount: () => void;
}

export function ComponentDrawer({
  theme,
  activeCategory,
  categoryLabel,
  onClose,
  onInsertTemplate,
  onOpenCreateAccount,
}: ComponentDrawerProps) {
  const isDark = theme === "dark";
  const [selectedVariant, setSelectedVariant] = useState<ColorVariant>("white");
  const [patternEnabled, setPatternEnabled] = useState(true);
  const [previewCols, setPreviewCols] = useState<1 | 2>(1);

  if (!activeCategory) return null;

  const exactMatches = CATALOG_TEMPLATES.filter((t) => t.categoryKey === activeCategory);
  const displayItems =
    exactMatches.length > 0 ? exactMatches : CATALOG_TEMPLATES.slice(0, 6);

  return (
    <>
      {/* Click-outside backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-y-0 left-[260px] right-0 z-30 bg-black/20 animate-fade-in"
      />

      {/* Slide-out 526px Drawer */}
      <aside
        id="components-preview-wrapper"
        className={`fixed inset-y-0 left-[260px] z-40 flex w-[min(526px,calc(100vw-260px))] flex-col border-r shadow-shuffle-drawer transition-colors duration-150 ${
          isDark
            ? "border-[#2E2E2E] bg-[#191919] text-[#DFDFDF]"
            : "border-[#E4EAEE] bg-[#F4F5F7] text-[#161E2E]"
        }`}
      >
        {/* Drawer Header */}
        <div
          className={`flex shrink-0 flex-col gap-3 border-b px-5 py-4 ${
            isDark ? "border-[#262626] bg-[#1D1D1D]" : "border-[#E4EAEE] bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#3758F9]">
                Flex for Tailwind CSS
              </span>
              <h2 className="text-[17px] font-bold">{categoryLabel}</h2>
            </div>

            <div className="flex items-center gap-2">
              {/* Preview Density Toggle */}
              <div
                className={`inline-flex items-center rounded-lg p-0.5 ${
                  isDark ? "bg-[#262626]" : "bg-[#F4F5F7]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setPreviewCols(1)}
                  title="Desktop preview cards"
                  className={`flex h-7 w-7 items-center justify-center rounded-md text-[13px] ${
                    previewCols === 1
                      ? isDark
                        ? "bg-[#383838] text-white"
                        : "bg-white text-[#3758F9] shadow-sm"
                      : "text-[#64748B]"
                  }`}
                >
                  <i className="icon-sidebar-ico-desktop-new" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewCols(2)}
                  title="Compact grid cards"
                  className={`flex h-7 w-7 items-center justify-center rounded-md text-[13px] ${
                    previewCols === 2
                      ? isDark
                        ? "bg-[#383838] text-white"
                        : "bg-white text-[#3758F9] shadow-sm"
                      : "text-[#64748B]"
                  }`}
                >
                  <i className="icon-sidebar-ico-tablet-new" />
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close component drawer"
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  isDark ? "hover:bg-[#2A2A2A]" : "hover:bg-[#F4F5F7]"
                }`}
              >
                <CloseModalIcon width={16} height={16} />
              </button>
            </div>
          </div>

          {/* Color Variants + Radix Pattern Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className={`text-[11.5px] font-medium ${isDark ? "text-[#8C8C8C]" : "text-[#536387]"}`}>
                Color variants
              </span>
              <div className="flex items-center gap-1.5">
                {COLOR_VARIANTS.map((v) => {
                  const active = selectedVariant === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v.id)}
                      title={v.label}
                      className={`flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border-2 transition-transform ${
                        active ? "scale-110 border-[#3758F9]" : "border-[#CBD5E1]"
                      }`}
                      style={v.color ? { backgroundColor: v.color } : undefined}
                    >
                      {v.img && (
                        <Image src={v.img} alt={v.label} width={20} height={20} unoptimized />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="pattern-switch"
                className={`text-[11.5px] font-medium ${isDark ? "text-[#8C8C8C]" : "text-[#536387]"}`}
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

        {/* Scrollable Draggable Component Cards */}
        <div className="shuffle-scroll flex-1 overflow-y-auto p-4">
          <div className={`grid gap-4 ${previewCols === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
            {displayItems.map((item) => (
              <DraggableCatalogCard
                key={item.id}
                item={item}
                isDark={isDark}
                onInsert={(tpl) => onInsertTemplate(tpl, selectedVariant, patternEnabled)}
                onOpenLocked={onOpenCreateAccount}
              />
            ))}
          </div>

          <div
            className={`mt-5 rounded-xl border p-4 text-center ${
              isDark
                ? "border-[#2E2E2E] bg-[#1D1D1D]"
                : "border-[#E4EAEE] bg-white"
            }`}
          >
            <p className={`mb-2 text-[12.5px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
              Want access to every Flex, Tailwind, Bootstrap, and Material UI library?
            </p>
            <button
              type="button"
              onClick={onOpenCreateAccount}
              className="text-[13px] font-semibold text-[#3758F9] hover:underline"
            >
              Unlock 13,400+ UI Components &rarr;
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
