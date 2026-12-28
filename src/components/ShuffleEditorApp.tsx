"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  CollisionDetection,
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import {
  EditorThemeMode,
  SectionCategory,
  SectionRegistryEntry,
  SiteSettings,
} from "@/types/shufflekit";
import { InitialEditorSnapshot } from "@/lib/ssrState";
import { hydrateEditorStoreSync, useEditorStore } from "@/store/useEditorStore";
import { LeftSidebar } from "./editor/LeftSidebar";
import { ComponentDrawer, SectionCardPreview } from "./editor/ComponentDrawer";
import { TopToolbar } from "./editor/TopToolbar";
import { BottomBreadcrumbs } from "./editor/BottomBreadcrumbs";
import { RightInspector } from "./editor/RightInspector";
import { MobileResolutionGuard } from "./editor/MobileResolutionGuard";
import { BrowserFrame } from "./canvas/BrowserFrame";

interface ShuffleEditorAppProps {
  initialSnapshot?: InitialEditorSnapshot | null;
}

export function ShuffleEditorApp({ initialSnapshot = null }: ShuffleEditorAppProps) {
  const editorTheme = useEditorStore((s) => s.editorTheme);
  const device = useEditorStore((s) => s.device);
  const config = useEditorStore((s) => s.config);
  const history = useEditorStore((s) => s.history);
  const historyIdx = useEditorStore((s) => s.historyIdx);
  const hasHydrated = useEditorStore((s) => s.hasHydrated);

  const activeEditorTheme = hasHydrated ? editorTheme : (initialSnapshot?.editorTheme ?? editorTheme);
  const activeDevice = hasHydrated ? device : (initialSnapshot?.device ?? device);
  const activeConfig = hasHydrated ? config : (initialSnapshot?.config ?? config);

  const setEditorTheme = useEditorStore((s) => s.setEditorTheme);
  const setDevice = useEditorStore((s) => s.setDevice);
  const storeUndo = useEditorStore((s) => s.undo);
  const storeRedo = useEditorStore((s) => s.redo);
  const storeInsertSection = useEditorStore((s) => s.insertSection);
  const storeReorderSections = useEditorStore((s) => s.reorderSections);
  const storeMoveSection = useEditorStore((s) => s.moveSection);
  const storeShuffleSection = useEditorStore((s) => s.shuffleSection);
  const storeShuffleAll = useEditorStore((s) => s.shuffleAll);
  const storeDuplicateSection = useEditorStore((s) => s.duplicateSection);
  const storeRemoveSection = useEditorStore((s) => s.removeSection);
  const storeUpdateSettings = useEditorStore((s) => s.updateSettings);

  const [activeCategory, setActiveCategory] = useState<SectionCategory | null>(null);
  const [selectedSectionUid, setSelectedSectionUid] = useState<string | null>(null);
  const [replayKey, setReplayKey] = useState(0);
  const [activeDragEntry, setActiveDragEntry] = useState<SectionRegistryEntry | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Synchronously rehydrate persisted Zustand state before first browser paint (zero delay & zero SSR mismatch)
  useLayoutEffect(() => {
    hydrateEditorStoreSync();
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
    () => activeConfig.sections.find((s) => s.uid === selectedSectionUid) ?? null,
    [activeConfig.sections, selectedSectionUid]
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
      if (partial.themeId || partial.customTheme) {
        runInstantThemeSwitch(apply);
      } else {
        apply();
      }
      if (partial.textAnimation || partial.elementsAnimation || partial.sectionAnimation) {
        setReplayKey((k) => k + 1);
      }
    },
    [storeUpdateSettings, runInstantThemeSwitch]
  );

  // Drag & Drop: from library sheet or within canvas
  const collisionDetection: CollisionDetection = useCallback((args) => {
    const pointerCollisions = pointerWithin(args);
    if (pointerCollisions.length > 0) return pointerCollisions;
    return closestCenter(args);
  }, []);

  const handleDragStart = (event: DragStartEvent) => {
    cancelHoverClose();
    const data = event.active.data.current;
    if (data?.type === "registry-item" && data.entry) {
      setActiveDragEntry(data.entry as SectionRegistryEntry);
      setActiveCategory(null);
    }
  };

  const handleDragCancel = () => {
    setActiveDragEntry(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const draggedEntry =
      (active.data.current?.entry as SectionRegistryEntry | undefined) ?? activeDragEntry;
    setActiveDragEntry(null);
    if (!over) return;

    const activeStr = String(active.id);
    const overStr = String(over.id);

    // 1. Drag from Library Sheet -> Canvas
    if (activeStr.startsWith("registry:")) {
      if (draggedEntry) {
        const newUid = storeInsertSection(draggedEntry, overStr);
        setSelectedSectionUid(newUid);
        setActiveCategory(null);
        setReplayKey((k) => k + 1);
        showToast(`Dropped ${draggedEntry.name}`);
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
      id="shufflekit-dnd"
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={handleDragStart}
      onDragCancel={handleDragCancel}
      onDragEnd={handleDragEnd}
    >
      <div
        className={`flex h-screen w-screen overflow-hidden ${
          activeEditorTheme === "dark"
            ? "dark-mode bg-[#131313] text-[#DFDFDF]"
            : "bg-[#F4F5F7] text-[#212529]"
        }`}
      >
        <MobileResolutionGuard />

        {/* Left 260px Sidebar: Radix Accordion Sections Only */}
        <LeftSidebar
          theme={activeEditorTheme}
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
          theme={activeEditorTheme}
          activeCategory={activeCategory}
          nicheFilter="all"
          settings={activeConfig.settings}
          content={activeConfig.content}
          onMouseEnterDrawer={cancelHoverClose}
          onMouseLeaveDrawer={scheduleHoverClose}
          onClose={() => setActiveCategory(null)}
          onInsertSection={handleInsertSection}
        />

        {/* Center Column: Top Toolbar (83px) + Browser Canvas + Bottom Bar (32px) */}
        <main id="main" className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <TopToolbar
            theme={activeEditorTheme}
            onChangeTheme={handleChangeEditorTheme}
            onShuffleAll={handleShuffleAll}
            onReplayAnimations={() => setReplayKey((k) => k + 1)}
            onPreviewNewTab={handlePreviewNewTab}
          />

          <BrowserFrame
            theme={activeEditorTheme}
            device={activeDevice}
            sections={activeConfig.sections}
            selectedSectionUid={selectedSectionUid}
            settings={activeConfig.settings}
            content={activeConfig.content}
            replayKey={replayKey}
            hasHydrated={hasHydrated}
            isDraggingFromLibrary={activeDragEntry !== null}
            onChangeDevice={setDevice}
            onSelectSection={setSelectedSectionUid}
            onShuffleSection={handleShuffleSection}
            onMoveSection={handleMoveSection}
            onDuplicateSection={handleDuplicateSection}
            onRemoveSection={handleRemoveSection}
            onOpenLibrary={() => setActiveCategory("header")}
          />

          <BottomBreadcrumbs
            theme={activeEditorTheme}
            selectedSection={selectedSection}
            sectionCount={activeConfig.sections.length}
            canUndo={canUndo}
            canRedo={canRedo}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onClearSelection={() => setSelectedSectionUid(null)}
          />
        </main>

        {/* Right 260px Inspector: Site Global Settings */}
        <RightInspector
          theme={activeEditorTheme}
          settings={activeConfig.settings}
          onUpdateSettings={handleUpdateSettings}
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

      {/* dnd-kit Drag Overlay: renders the exact live section card preview as-is */}
      <DragOverlay zIndex={120}>
        {activeDragEntry ? (
          <SectionCardPreview
            entry={activeDragEntry}
            isDark={activeEditorTheme === "dark"}
            settings={activeConfig.settings}
            content={activeConfig.content}
            isOverlay
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
