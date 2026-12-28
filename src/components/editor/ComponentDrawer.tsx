"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import * as Switch from "@radix-ui/react-switch";
import { useDraggable } from "@dnd-kit/core";
import {
  COLOR_VARIANTS,
  DEFAULT_STYLE_THEME,
  createSectionInstance,
  getCatalogItemsForCategory,
} from "@/data/catalog";
import { CatalogTemplate, ColorVariant, ThemeMode } from "@/types/editor";
import {
  DesktopScreenIcon,
  MobileScreenIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";
import { SectionRenderer } from "../canvas/SectionRenderer";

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

  const responsiveSection = useMemo(() => {
    if (previewDevice === "desktop") return null;
    return createSectionInstance(item.templateKey, {
      variant: item.variant,
      pattern: item.pattern,
      componentId: item.id,
      uid: `drawer_preview_${item.id}`,
    });
  }, [item, previewDevice]);

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onInsert(item)}
      className={`group relative cursor-grab active:cursor-grabbing rounded-[10px] border p-1.5 transition-all duration-150 ${
        isDragging ? "opacity-45 ring-2 ring-[#3758F9]" : ""
      } ${
        isDark
          ? "border-[#2E2E2E] bg-[#242424] hover:border-[#3758F9] hover:ring-2 hover:ring-[#3758F9]"
          : "border-[#E4EAEE] bg-white hover:border-[#3758F9] hover:ring-2 hover:ring-[#3758F9] shadow-[0_2px_8px_rgba(15,23,42,0.05)]"
      }`}
    >
      {previewDevice === "desktop" ? (
        <div className="w-full overflow-hidden rounded-[6px] bg-white">
          <Image
            src={item.previewImage}
            alt={item.title}
            width={240}
            height={135}
            unoptimized
            className="block h-auto w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex justify-center rounded-[6px] bg-[#F8FAFC] p-2">
          <div
            className="overflow-hidden rounded-md border border-[#E2E8F0] bg-white shadow-sm"
            style={{
              width: previewDevice === "mobile" ? "187px" : "355px",
            }}
          >
            <div
              style={{
                width: previewDevice === "mobile" ? "390px" : "790px",
                transform: previewDevice === "mobile" ? "scale(0.48)" : "scale(0.45)",
                transformOrigin: "top left",
              }}
            >
              {responsiveSection && (
                <SectionRenderer
                  section={responsiveSection}
                  device={previewDevice}
                  selectedNodeId={null}
                  styleTheme={DEFAULT_STYLE_THEME}
                  readOnly
                />
              )}
            </div>
          </div>
        </div>
      )}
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

  const isOpen = Boolean(activeCategory);

  return (
    <Dialog.Root open={isOpen} modal={false} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        {isOpen && (
          <div
            onClick={onClose}
            className="fixed inset-y-0 left-[260px] right-0 z-30 bg-[#0F172A]/25 animate-fade-in"
          />
        )}

        <Dialog.Content
          id="components-preview-wrapper"
          onMouseEnter={onMouseEnterDrawer}
          onMouseLeave={onMouseLeaveDrawer}
          onInteractOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={onClose}
          style={{
            animation: "drawerSlideIn 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
          className={`fixed inset-y-0 left-[260px] z-40 flex w-[min(526px,calc(100vw-260px))] flex-col border-r shadow-shuffle-drawer transition-colors duration-150 focus:outline-none ${
            isDark
              ? "border-[#2E2E2E] bg-[#191919] text-[#DFDFDF]"
              : "border-[#E4EAEE] bg-[#F4F5F7] text-[#161E2E]"
          }`}
        >
          <Dialog.Title className="sr-only">{categoryLabel || "Components"}</Dialog.Title>
          <Dialog.Description className="sr-only">
            Drag or click a component to insert it onto the active page.
          </Dialog.Description>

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

          {/* White Rounded Filter Card: Color variants + Pattern switch */}
          <div className="px-6 pb-4">
            <div
              className={`overflow-hidden rounded-[12px] border ${
                isDark
                  ? "border-[#2E2E2E] bg-[#222222]"
                  : "border-[#E4EAEE] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
              }`}
            >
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

          {/* Normal Container Component Cards (no object-cover clipping) */}
          <div className="shuffle-scroll flex-1 overflow-y-auto px-6 pb-6">
            <div className={previewDevice === "tablet" ? "space-y-3" : "grid grid-cols-2 gap-3"}>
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
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
