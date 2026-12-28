"use client";

import React from "react";
import Image from "next/image";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CanvasSection, DevicePreset, StyleThemeConfig } from "@/types/editor";
import { SectionRenderer } from "./SectionRenderer";

interface SortableCanvasSectionProps {
  section: CanvasSection;
  index: number;
  total: number;
  device: DevicePreset;
  dragModeEnabled: boolean;
  selectedSectionUid: string | null;
  selectedNodeId: string | null;
  styleTheme: StyleThemeConfig;
  onSelectNode: (sectionUid: string, nodeId: string) => void;
  onUpdateNodeText: (sectionUid: string, nodeId: string, text: string) => void;
  onDuplicateNode: (sectionUid: string, nodeId: string) => void;
  onDeleteNode: (sectionUid: string, nodeId: string) => void;
  onToggleDragMode: () => void;
  onCycleVariant: (sectionUid: string, dir: -1 | 1) => void;
  onShuffleVariant: (sectionUid: string) => void;
  onMoveSection: (sectionUid: string, dir: -1 | 1) => void;
  onOpenHtmlEditor: (sectionUid: string) => void;
  onToggleConnected: (sectionUid: string) => void;
  onDeleteSection: (sectionUid: string) => void;
}

export function SortableCanvasSection({
  section,
  index,
  total,
  device,
  dragModeEnabled,
  selectedSectionUid,
  selectedNodeId,
  styleTheme,
  onSelectNode,
  onUpdateNodeText,
  onDuplicateNode,
  onDeleteNode,
  onToggleDragMode,
  onCycleVariant,
  onShuffleVariant,
  onMoveSection,
  onOpenHtmlEditor,
  onToggleConnected,
  onDeleteSection,
}: SortableCanvasSectionProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: section.uid,
    disabled: !dragModeEnabled,
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.45 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(dragModeEnabled ? { ...attributes, ...listeners } : {})}
      className={`group/section relative transition-all duration-150 ${
        dragModeEnabled ? "cursor-grab active:cursor-grabbing" : ""
      } hover:ring-1 hover:ring-inset hover:ring-[#3758F9]`}
    >
      {/* Floating Section Toolbar matching 11_section_hover_toolbar.png */}
      <div className="pointer-events-none absolute inset-x-2 top-2 z-30 flex items-center justify-between opacity-0 transition-opacity duration-150 group-hover/section:opacity-100">
        {/* Top-Left Pills: Prev / Shuffle / Next + DRAG MODE */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          <div className="inline-flex h-[26px] items-center rounded-md bg-[#3758F9] px-1 shadow-md">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCycleVariant(section.uid, -1);
              }}
              title="Previous variant"
              className="flex h-6 w-6 items-center justify-center rounded text-white hover:bg-white/15"
            >
              <Image src="/assets/editor/arrow-circle-left.svg" alt="" width={14} height={14} unoptimized />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onShuffleVariant(section.uid);
              }}
              title="Shuffle component style"
              className="flex h-6 w-6 items-center justify-center rounded text-white hover:bg-white/15"
            >
              <Image src="/assets/editor/shuffle.svg" alt="" width={14} height={14} unoptimized />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCycleVariant(section.uid, 1);
              }}
              title="Next variant"
              className="flex h-6 w-6 items-center justify-center rounded text-white hover:bg-white/15"
            >
              <Image src="/assets/editor/arrow-circle-right.svg" alt="" width={14} height={14} unoptimized />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleDragMode();
            }}
            className={`inline-flex h-[26px] items-center gap-1.5 rounded-md px-2 text-[10px] font-bold uppercase tracking-wide text-white shadow-md transition-colors ${
              dragModeEnabled ? "bg-[#22C55E] hover:bg-[#16A34A]" : "bg-[#F59E0B] hover:bg-[#D97706]"
            }`}
          >
            <Image
              src={dragModeEnabled ? "/assets/editor/hand-active.svg" : "/assets/editor/hand-paper-white.svg"}
              alt=""
              width={12}
              height={12}
              unoptimized
            />
            <span>DRAG MODE</span>
            <span className="rounded bg-black/20 px-1 py-px text-[9px]">
              {dragModeEnabled ? "ON" : "OFF"}
            </span>
          </button>
        </div>

        {/* Top-Right Pills: Down / Up, </> HTML, Connected, Trash */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          <div className="inline-flex h-[26px] items-center rounded-md bg-[#3758F9] px-0.5 shadow-md">
            <button
              type="button"
              disabled={index >= total - 1}
              onClick={(e) => {
                e.stopPropagation();
                onMoveSection(section.uid, 1);
              }}
              title="Move down"
              className="flex h-6 w-6 items-center justify-center rounded text-white hover:bg-white/15 disabled:opacity-40"
            >
              <Image src="/assets/editor/arrow-down.svg" alt="" width={13} height={13} unoptimized />
            </button>
            <button
              type="button"
              disabled={index <= 0}
              onClick={(e) => {
                e.stopPropagation();
                onMoveSection(section.uid, -1);
              }}
              title="Move up"
              className="flex h-6 w-6 items-center justify-center rounded text-white hover:bg-white/15 disabled:opacity-40"
            >
              <Image src="/assets/editor/arrow-up.svg" alt="" width={13} height={13} unoptimized />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenHtmlEditor(section.uid);
            }}
            title="Edit HTML"
            className="inline-flex h-[26px] items-center gap-1 rounded-md bg-[#3758F9] px-2 text-[10.5px] font-bold text-white shadow-md hover:bg-[#2847E0]"
          >
            <Image src="/assets/editor/html-code.svg" alt="" width={14} height={14} unoptimized />
            <span>HTML</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleConnected(section.uid);
            }}
            title={section.connected ? "Shared component connected" : "Connect shared component"}
            className="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-[#3758F9] text-white shadow-md hover:bg-[#2847E0]"
          >
            <Image
              src={section.connected ? "/assets/editor/connected.svg" : "/assets/editor/disconnected.svg"}
              alt=""
              width={14}
              height={14}
              unoptimized
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDeleteSection(section.uid);
            }}
            title="Delete component"
            className="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-[#3758F9] text-white shadow-md hover:bg-[#DF3C4B]"
          >
            <Image src="/assets/editor/trash.svg" alt="" width={13} height={13} unoptimized />
          </button>
        </div>
      </div>

      {/* Rendered Section Content */}
      <SectionRenderer
        section={section}
        device={device}
        selectedNodeId={selectedSectionUid === section.uid ? selectedNodeId : null}
        dragModeEnabled={dragModeEnabled}
        styleTheme={styleTheme}
        onSelectNode={(nodeId) => onSelectNode(section.uid, nodeId)}
        onUpdateNodeText={(nodeId, text) => onUpdateNodeText(section.uid, nodeId, text)}
        onDuplicateNode={(nodeId) => onDuplicateNode(section.uid, nodeId)}
        onDeleteNode={(nodeId) => onDeleteNode(section.uid, nodeId)}
      />
    </div>
  );
}
