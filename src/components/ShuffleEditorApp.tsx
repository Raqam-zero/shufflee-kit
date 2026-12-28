"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { CATEGORY_LABELS } from "@/registry/sectionRegistry";
import {
  EditorThemeMode,
  SectionCategory,
  SectionRegistryEntry,
  SiteContent,
  SiteSettings,
} from "@/types/shufflekit";
import { useEditorStore } from "@/store/useEditorStore";
import { LeftSidebar } from "./editor/LeftSidebar";
import { ComponentDrawer } from "./editor/ComponentDrawer";
import { TopToolbar } from "./editor/TopToolbar";
import { BottomBreadcrumbs } from "./editor/BottomBreadcrumbs";
import { RightInspector } from "./editor/RightInspector";
import { MobileResolutionGuard } from "./editor/MobileResolutionGuard";
import { BrowserFrame } from "./canvas/BrowserFrame";

export function ShuffleEditorApp() {
  const editorTheme = useEditorStore((s) => s.editorTheme);
  const device = useEditorStore((s) => s.device);
  const config = useEditorStore((s) => s.config);
  const history = useEditorStore((s) => s.history);
  const historyIdx = useEditorStore((s) => s.historyIdx);

  const setEditorTheme = useEditorStore((s) => s.setEditorTheme);
  const setDevice = useEditorStore((s) => s.setDevice);
  const storeUndo = useEditorStore((s) => s.undo);
  const storeRedo = useEditorStore((s) => s.redo);
  const storeInsertSection = useEditorStore((s) => s.insertSection);
  const storeReorderSections = useEditorStore((s) => s.reorderSections);
  const storeMoveSection = useEditorStore((s) => s.moveSection);
  const storeShuffleSection = useEditorStore((s) => s.shuffleSection);
  const storeShuffleAll = useEditorStore((s) => s.shuffleAll);
  const storeToggleLockSection = useEditorStore((s) => s.toggleLockSection);
  const storeToggleHideSection = useEditorStore((s) => s.toggleHideSection);
  const storeDuplicateSection = useEditorStore((s) => s.duplicateSection);
  const storeRemoveSection = useEditorStore((s) => s.removeSection);
  const storeUpdateSectionPadding = useEditorStore((s) => s.updateSectionPadding);
  const storeUpdateSettings = useEditorStore((s) => s.updateSettings);
  const storeUpdateContent = useEditorStore((s) => s.updateContent);
  const storeUpdatePricingPlan = useEditorStore((s) => s.updatePricingPlan);

  const [activeCategory, setActiveCategory] = useState<SectionCategory | null>(null);
  const [selectedSectionUid, setSelectedSectionUid] = useState<string | null>(null);
  const [replayKey, setReplayKey] = useState(0);
  const [activeDragEntry, setActiveDragEntry] = useState<SectionRegistryEntry | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Rehydrate persisted Zustand canvas state after client mount (avoids SSR hydration mismatch)
  useEffect(() => {
    void useEditorStore.persist.rehydrate();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  const canUndo = historyIdx > 0;
  const canRedo = historyIdx < history.length - 1;

  const handleUndo = useCallback(() => {
    storeUndo();
  }, [storeUndo]);

  const handleRedo = useCallback(() => {
    storeRedo();
  }, [storeRedo]);

  // Keyboard shortcuts: Ctrl+Z / Ctrl+Shift+Z, Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCategory(null);
        setSelectedSectionUid(null);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleUndo, handleRedo]);

  const cancelHoverClose = useCallback(() => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  }, []);

  const scheduleHoverClose = useCallback(() => {
    if (activeDragEntry) return;
    cancelHoverClose();
    hoverCloseTimer.current = setTimeout(() => {
      setActiveCategory(null);
    }, 220);
  }, [activeDragEntry, cancelHoverClose]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const selectedSection = useMemo(
    () => config.sections.find((s) => s.uid === selectedSectionUid) ?? null,
    [config.sections, selectedSectionUid]
  );

  // Shuffle All unlocked sections
  const handleShuffleAll = useCallback(() => {
    storeShuffleAll();
    setReplayKey((k) => k + 1);
    showToast("Shuffled unlocked sections");
  }, [storeShuffleAll, showToast]);

  // Shuffle a single section only (keeps same content)
  const handleShuffleSection = useCallback(
    (uid: string) => {
      storeShuffleSection(uid);
      setReplayKey((k) => k + 1);
    },
    [storeShuffleSection]
  );

  const handleMoveSection = useCallback(
    (uid: string, dir: -1 | 1) => {
      storeMoveSection(uid, dir);
    },
    [storeMoveSection]
  );

  const handleToggleLockSection = useCallback(
    (uid: string) => {
      storeToggleLockSection(uid);
    },
    [storeToggleLockSection]
  );

  const handleToggleHideSection = useCallback(
    (uid: string) => {
      storeToggleHideSection(uid);
    },
    [storeToggleHideSection]
  );

  const handleDuplicateSection = useCallback(
    (uid: string) => {
      const newUid = storeDuplicateSection(uid);
      if (newUid) {
        setSelectedSectionUid(newUid);
        showToast("Section duplicated");
      }
    },
    [storeDuplicateSection, showToast]
  );

  const handleRemoveSection = useCallback(
    (uid: string) => {
      storeRemoveSection(uid);
      if (selectedSectionUid === uid) setSelectedSectionUid(null);
      showToast("Section removed");
    },
    [storeRemoveSection, selectedSectionUid, showToast]
  );

  const handleUpdateSectionPadding = useCallback(
    (uid: string, paddingScale: "compact" | "normal" | "spacious") => {
      storeUpdateSectionPadding(uid, paddingScale);
    },
    [storeUpdateSectionPadding]
  );

  const handleInsertSection = useCallback(
    (entry: SectionRegistryEntry) => {
      const newUid = storeInsertSection(entry);
      setSelectedSectionUid(newUid);
      setActiveCategory(null);
      setReplayKey((k) => k + 1);
      showToast(`Added ${entry.name}`);
    },
    [storeInsertSection, showToast]
  );

  const runInstantThemeSwitch = useCallback((fn: () => void) => {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    fn();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
  }, []);

  const handleChangeEditorTheme = useCallback(
    (nextTheme: EditorThemeMode) => {
      runInstantThemeSwitch(() => setEditorTheme(nextTheme));
    },
    [runInstantThemeSwitch, setEditorTheme]
  );

  const handleUpdateSettings = useCallback(
    (partial: Partial<SiteSettings>) => {
      const apply = () => storeUpdateSettings(partial);
      if (partial.themeId) {
        runInstantThemeSwitch(apply);
      } else {
        apply();
      }
      if (partial.animationPreset) {
        setReplayKey((k) => k + 1);
      }
    },
    [storeUpdateSettings, runInstantThemeSwitch]
  );

  const handleUpdateContent = useCallback(
    (partial: Partial<SiteContent>) => {
      storeUpdateContent(partial);
    },
    [storeUpdateContent]
  );

  const handleUpdatePricingPlan = useCallback(
    (planId: string, partial: Partial<SiteContent["pricingPlans"][number]>) => {
      storeUpdatePricingPlan(planId, partial);
    },
    [storeUpdatePricingPlan]
  );

  // Drag & Drop: from library sheet, within canvas, or within Structure tab
  const handleDragStart = (event: DragStartEvent) => {
    cancelHoverClose();
    const data = event.active.data.current;
    if (data?.type === "registry-item" && data.entry) {
      setActiveDragEntry(data.entry as SectionRegistryEntry);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragEntry(null);
    if (!over) return;

    const activeStr = String(active.id);
    const overStr = String(over.id);

    // 1. Drag from Library Sheet -> Canvas
    if (activeStr.startsWith("registry:")) {
      const entry = active.data.current?.entry as SectionRegistryEntry | undefined;
      if (entry) {
        const newUid = storeInsertSection(entry, overStr);
        setSelectedSectionUid(newUid);
        setActiveCategory(null);
        setReplayKey((k) => k + 1);
        showToast(`Dropped ${entry.name}`);
      }
      return;
    }

    // 2. Reorder inside Structure tab (`struct::uid`)
    if (activeStr.startsWith("struct::") && overStr.startsWith("struct::")) {
      const aUid = activeStr.replace("struct::", "");
      const oUid = overStr.replace("struct::", "");
      storeReorderSections(aUid, oUid);
      return;
    }

    // 3. Reorder directly on Canvas
    if (activeStr !== overStr) {
      storeReorderSections(activeStr, overStr);
    }
  };

  const handlePreviewNewTab = () => {
    window.open("/preview", "_blank", "noopener,noreferrer");
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div
        className={`flex h-screen w-screen overflow-hidden ${
          editorTheme === "dark"
            ? "dark-mode bg-[#131313] text-[#DFDFDF]"
            : "bg-[#F4F5F7] text-[#212529]"
        }`}
      >
        <MobileResolutionGuard />

        {/* Left 260px Sidebar: Radix Accordion Sections Only */}
        <LeftSidebar
          theme={editorTheme}
          activeCategory={activeCategory}
          onHoverCategory={(cat) => {
            cancelHoverClose();
            setActiveCategory(cat);
          }}
          onSelectCategory={(cat) => {
            cancelHoverClose();
            setActiveCategory((curr) => (curr === cat ? null : cat));
          }}
          onLeaveSidebar={scheduleHoverClose}
        />

        {/* Slide-Out Radix Sheet reading ONLY from SECTION_REGISTRY */}
        <ComponentDrawer
          theme={editorTheme}
          activeCategory={activeCategory}
          nicheFilter="all"
          settings={config.settings}
          content={config.content}
          onMouseEnterDrawer={cancelHoverClose}
          onMouseLeaveDrawer={scheduleHoverClose}
          onClose={() => setActiveCategory(null)}
          onInsertSection={handleInsertSection}
        />

        {/* Center Column: Top Toolbar (83px) + Browser Canvas + Bottom Bar (32px) */}
        <main id="main" className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <TopToolbar
            theme={editorTheme}
            onChangeTheme={handleChangeEditorTheme}
            onShuffleAll={handleShuffleAll}
            onReplayAnimations={() => setReplayKey((k) => k + 1)}
            onPreviewNewTab={handlePreviewNewTab}
          />

          <BrowserFrame
            theme={editorTheme}
            device={device}
            sections={config.sections}
            selectedSectionUid={selectedSectionUid}
            settings={config.settings}
            content={config.content}
            replayKey={replayKey}
            isDraggingFromLibrary={activeDragEntry !== null}
            onChangeDevice={setDevice}
            onSelectSection={setSelectedSectionUid}
            onShuffleSection={handleShuffleSection}
            onMoveSection={handleMoveSection}
            onToggleLockSection={handleToggleLockSection}
            onDuplicateSection={handleDuplicateSection}
            onToggleHideSection={handleToggleHideSection}
            onRemoveSection={handleRemoveSection}
            onOpenLibrary={() => setActiveCategory("header")}
          />

          <BottomBreadcrumbs
            theme={editorTheme}
            selectedSection={selectedSection}
            sectionCount={config.sections.length}
            canUndo={canUndo}
            canRedo={canRedo}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onClearSelection={() => setSelectedSectionUid(null)}
          />
        </main>

        {/* Right 260px Inspector: Site Tab + Section Tab */}
        <RightInspector
          theme={editorTheme}
          settings={config.settings}
          content={config.content}
          selectedSection={selectedSection}
          onUpdateSettings={handleUpdateSettings}
          onUpdateContent={handleUpdateContent}
          onUpdatePricingPlan={handleUpdatePricingPlan}
          onShuffleSection={handleShuffleSection}
          onToggleLockSection={handleToggleLockSection}
          onToggleHideSection={handleToggleHideSection}
          onDuplicateSection={handleDuplicateSection}
          onRemoveSection={handleRemoveSection}
          onUpdateSectionPadding={handleUpdateSectionPadding}
          onReplayAnimations={() => setReplayKey((k) => k + 1)}
        />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="pointer-events-none fixed inset-x-0 bottom-12 z-[100] flex justify-center px-4">
            <div
              data-testid="editor-toast"
              className="animate-dropdown-in rounded-full bg-[#161E2E] px-4 py-2 text-[12.5px] font-medium text-white shadow-lg"
            >
              {toastMessage}
            </div>
          </div>
        )}
      </div>

      {/* dnd-kit Drag Overlay */}
      <DragOverlay>
        {activeDragEntry ? (
          <div className="w-[260px] rounded-xl border-2 border-[#3758F9] bg-white px-4 py-3 text-[#161E2E] shadow-2xl">
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#3758F9]">
              {CATEGORY_LABELS[activeDragEntry.category]}
            </p>
            <p className="text-[13.5px] font-semibold">{activeDragEntry.name}</p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
