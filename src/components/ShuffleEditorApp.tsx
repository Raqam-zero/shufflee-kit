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
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { DEFAULT_SITE_CONFIG } from "@/lib/tokens";
import {
  CATEGORY_LABELS,
  pickDifferentVariant,
} from "@/registry/sectionRegistry";
import {
  DevicePreset,
  EditorThemeMode,
  NichePack,
  PageSectionInstance,
  SavedTemplate,
  SectionCategory,
  SectionRegistryEntry,
  SiteConfig,
  SiteContent,
  SiteSettings,
} from "@/types/shufflekit";
import { LeftSidebar } from "./editor/LeftSidebar";
import { ComponentDrawer } from "./editor/ComponentDrawer";
import { TopToolbar } from "./editor/TopToolbar";
import { BottomBreadcrumbs } from "./editor/BottomBreadcrumbs";
import { RightInspector } from "./editor/RightInspector";
import { MobileResolutionGuard } from "./editor/MobileResolutionGuard";
import { BrowserFrame } from "./canvas/BrowserFrame";
import { EditorModals } from "./modals/EditorModals";

const CONFIG_STORAGE_KEY = "shufflekit_config_v1";
const TEMPLATES_STORAGE_KEY = "shufflekit_templates_v1";

function createUid(): string {
  return `sec_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function ShuffleEditorApp() {
  const [editorTheme, setEditorTheme] = useState<EditorThemeMode>("light");
  const [device, setDevice] = useState<DevicePreset>("desktop");
  const [nicheFilter, setNicheFilter] = useState<NichePack | "all">("all");
  const [activeCategory, setActiveCategory] = useState<SectionCategory | null>(null);
  const [selectedSectionUid, setSelectedSectionUid] = useState<string | null>(null);
  const [replayKey, setReplayKey] = useState(0);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [activeDragEntry, setActiveDragEntry] = useState<SectionRegistryEntry | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Undo / Redo history of the full SiteConfig
  const [history, setHistory] = useState<SiteConfig[]>([DEFAULT_SITE_CONFIG]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const config = history[historyIdx];

  // Saved named templates in localStorage
  const [templates, setTemplates] = useState<SavedTemplate[]>([]);

  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  // Hydrate saved templates from localStorage on mount
  useEffect(() => {
    try {
      const rawTemplates = localStorage.getItem(TEMPLATES_STORAGE_KEY);
      if (rawTemplates) {
        const parsed = JSON.parse(rawTemplates) as SavedTemplate[];
        if (Array.isArray(parsed)) setTemplates(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist active config to localStorage for /preview
  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage errors
    }
  }, [config]);

  const persistTemplates = useCallback((next: SavedTemplate[]) => {
    setTemplates(next);
    try {
      localStorage.setItem(TEMPLATES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  const commitConfig = useCallback(
    (updater: (prev: SiteConfig) => SiteConfig) => {
      setHistory((prevHist) => {
        const current = prevHist[historyIdx];
        const next = updater(current);
        const sliced = prevHist.slice(0, historyIdx + 1);
        return [...sliced, next];
      });
      setHistoryIdx((idx) => idx + 1);
    },
    [historyIdx]
  );

  const canUndo = historyIdx > 0;
  const canRedo = historyIdx < history.length - 1;

  const handleUndo = useCallback(() => {
    setHistoryIdx((i) => Math.max(0, i - 1));
  }, []);

  const handleRedo = useCallback(() => {
    setHistoryIdx((i) => Math.min(history.length - 1, i + 1));
  }, [history.length]);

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
    commitConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) => {
        if (sec.locked) return sec;
        const picked = pickDifferentVariant(sec.sectionId, nicheFilter);
        if (!picked) return sec;
        return { ...sec, sectionId: picked.id };
      }),
    }));
    setReplayKey((k) => k + 1);
    showToast("Shuffled unlocked sections");
  }, [commitConfig, nicheFilter, showToast]);

  // Shuffle a single section only (keeps same content)
  const handleShuffleSection = useCallback(
    (uid: string) => {
      commitConfig((prev) => ({
        ...prev,
        sections: prev.sections.map((sec) => {
          if (sec.uid !== uid) return sec;
          const picked = pickDifferentVariant(sec.sectionId, nicheFilter);
          if (!picked) return sec;
          return { ...sec, sectionId: picked.id };
        }),
      }));
      setReplayKey((k) => k + 1);
    },
    [commitConfig, nicheFilter]
  );

  const handleSwapSectionVariant = useCallback(
    (uid: string, nextSectionId: string) => {
      commitConfig((prev) => ({
        ...prev,
        sections: prev.sections.map((sec) =>
          sec.uid === uid ? { ...sec, sectionId: nextSectionId } : sec
        ),
      }));
      setReplayKey((k) => k + 1);
    },
    [commitConfig]
  );

  const handleToggleLockSection = useCallback(
    (uid: string) => {
      commitConfig((prev) => ({
        ...prev,
        sections: prev.sections.map((sec) =>
          sec.uid === uid ? { ...sec, locked: !sec.locked } : sec
        ),
      }));
    },
    [commitConfig]
  );

  const handleToggleHideSection = useCallback(
    (uid: string) => {
      commitConfig((prev) => ({
        ...prev,
        sections: prev.sections.map((sec) =>
          sec.uid === uid ? { ...sec, hidden: !sec.hidden } : sec
        ),
      }));
    },
    [commitConfig]
  );

  const handleDuplicateSection = useCallback(
    (uid: string) => {
      const newUid = createUid();
      commitConfig((prev) => {
        const idx = prev.sections.findIndex((s) => s.uid === uid);
        if (idx === -1) return prev;
        const copy: PageSectionInstance = {
          ...prev.sections[idx],
          uid: newUid,
          locked: false,
        };
        const next = [...prev.sections];
        next.splice(idx + 1, 0, copy);
        return { ...prev, sections: next };
      });
      setSelectedSectionUid(newUid);
      showToast("Section duplicated");
    },
    [commitConfig, showToast]
  );

  const handleRemoveSection = useCallback(
    (uid: string) => {
      commitConfig((prev) => ({
        ...prev,
        sections: prev.sections.filter((s) => s.uid !== uid),
      }));
      if (selectedSectionUid === uid) setSelectedSectionUid(null);
      showToast("Section removed");
    },
    [commitConfig, selectedSectionUid, showToast]
  );

  const handleUpdateSectionPadding = useCallback(
    (uid: string, paddingScale: "compact" | "normal" | "spacious") => {
      commitConfig((prev) => ({
        ...prev,
        sections: prev.sections.map((s) => (s.uid === uid ? { ...s, paddingScale } : s)),
      }));
    },
    [commitConfig]
  );

  const handleInsertSection = useCallback(
    (entry: SectionRegistryEntry) => {
      const newUid = createUid();
      commitConfig((prev) => ({
        ...prev,
        sections: [
          ...prev.sections,
          { uid: newUid, sectionId: entry.id, locked: false, hidden: false },
        ],
      }));
      setSelectedSectionUid(newUid);
      setActiveCategory(null);
      setReplayKey((k) => k + 1);
      showToast(`Added ${entry.name}`);
    },
    [commitConfig, showToast]
  );

  const handleUpdateSettings = useCallback(
    (partial: Partial<SiteSettings>) => {
      commitConfig((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...partial },
      }));
      if (partial.animationPreset) {
        setReplayKey((k) => k + 1);
      }
    },
    [commitConfig]
  );

  const handleUpdateContent = useCallback(
    (partial: Partial<SiteContent>) => {
      commitConfig((prev) => ({
        ...prev,
        content: { ...prev.content, ...partial },
      }));
    },
    [commitConfig]
  );

  const handleUpdatePricingPlan = useCallback(
    (planId: string, partial: Partial<SiteContent["pricingPlans"][number]>) => {
      commitConfig((prev) => ({
        ...prev,
        content: {
          ...prev.content,
          pricingPlans: prev.content.pricingPlans.map((p) =>
            p.id === planId ? { ...p, ...partial } : p
          ),
        },
      }));
    },
    [commitConfig]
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
        const newUid = createUid();
        commitConfig((prev) => {
          const targetIdx = prev.sections.findIndex((s) => s.uid === overStr);
          const next = [...prev.sections];
          const item: PageSectionInstance = {
            uid: newUid,
            sectionId: entry.id,
            locked: false,
            hidden: false,
          };
          if (targetIdx >= 0) next.splice(targetIdx, 0, item);
          else next.push(item);
          return { ...prev, sections: next };
        });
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
      if (aUid !== oUid) {
        commitConfig((prev) => {
          const oldIdx = prev.sections.findIndex((s) => s.uid === aUid);
          const newIdx = prev.sections.findIndex((s) => s.uid === oUid);
          if (oldIdx === -1 || newIdx === -1) return prev;
          return { ...prev, sections: arrayMove(prev.sections, oldIdx, newIdx) };
        });
      }
      return;
    }

    // 3. Reorder directly on Canvas
    if (activeStr !== overStr) {
      commitConfig((prev) => {
        const oldIdx = prev.sections.findIndex((s) => s.uid === activeStr);
        const newIdx = prev.sections.findIndex((s) => s.uid === overStr);
        if (oldIdx === -1 || newIdx === -1) return prev;
        return { ...prev, sections: arrayMove(prev.sections, oldIdx, newIdx) };
      });
    }
  };

  // Templates CRUD
  const handleSaveTemplate = (name: string) => {
    const newTpl: SavedTemplate = {
      id: `tpl_${Date.now().toString(36)}`,
      name,
      savedAt: Date.now(),
      config: JSON.parse(JSON.stringify(config)) as SiteConfig,
    };
    persistTemplates([newTpl, ...templates]);
    showToast(`Saved template "${name}"`);
  };

  const handleLoadTemplate = (id: string) => {
    const tpl = templates.find((t) => t.id === id);
    if (!tpl) return;
    commitConfig(() => JSON.parse(JSON.stringify(tpl.config)) as SiteConfig);
    setSelectedSectionUid(null);
    setReplayKey((k) => k + 1);
    showToast(`Loaded "${tpl.name}"`);
  };

  const handleDuplicateTemplate = (id: string) => {
    const tpl = templates.find((t) => t.id === id);
    if (!tpl) return;
    const copy: SavedTemplate = {
      ...tpl,
      id: `tpl_${Date.now().toString(36)}`,
      name: `${tpl.name} (Copy)`,
      savedAt: Date.now(),
      config: JSON.parse(JSON.stringify(tpl.config)) as SiteConfig,
    };
    persistTemplates([copy, ...templates]);
    showToast(`Duplicated "${tpl.name}"`);
  };

  const handleDeleteTemplate = (id: string) => {
    persistTemplates(templates.filter((t) => t.id !== id));
    showToast("Template deleted");
  };

  // Import JSON & Clear Canvas
  const handleImportConfig = (nextConfig: SiteConfig) => {
    commitConfig(() => nextConfig);
    setSelectedSectionUid(null);
    setReplayKey((k) => k + 1);
    showToast("Restored site from JSON");
  };

  const handleClearCanvas = () => {
    commitConfig((prev) => ({ ...prev, sections: [] }));
    setSelectedSectionUid(null);
    showToast("Canvas cleared");
  };

  const handlePreviewNewTab = () => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }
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

        {/* Left 260px Sidebar: Library (Registry), Structure, Templates */}
        <LeftSidebar
          theme={editorTheme}
          activeCategory={activeCategory}
          nicheFilter={nicheFilter}
          onChangeNicheFilter={setNicheFilter}
          onHoverCategory={(cat) => {
            cancelHoverClose();
            setActiveCategory(cat);
          }}
          onSelectCategory={(cat) => {
            cancelHoverClose();
            setActiveCategory((curr) => (curr === cat ? null : cat));
          }}
          onLeaveSidebar={scheduleHoverClose}
          sections={config.sections}
          selectedSectionUid={selectedSectionUid}
          onSelectSection={setSelectedSectionUid}
          onToggleLockSection={handleToggleLockSection}
          onToggleHideSection={handleToggleHideSection}
          templates={templates}
          onSaveTemplate={handleSaveTemplate}
          onLoadTemplate={handleLoadTemplate}
          onDuplicateTemplate={handleDuplicateTemplate}
          onDeleteTemplate={handleDeleteTemplate}
        />

        {/* Slide-Out Radix Sheet reading ONLY from SECTION_REGISTRY */}
        <ComponentDrawer
          theme={editorTheme}
          activeCategory={activeCategory}
          nicheFilter={nicheFilter}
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
            onChangeTheme={setEditorTheme}
            onShuffleAll={handleShuffleAll}
            onReplayAnimations={() => setReplayKey((k) => k + 1)}
            onOpenExportModal={() => setExportModalOpen(true)}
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
          onSwapSectionVariant={handleSwapSectionVariant}
          onShuffleSection={handleShuffleSection}
          onToggleLockSection={handleToggleLockSection}
          onToggleHideSection={handleToggleHideSection}
          onDuplicateSection={handleDuplicateSection}
          onRemoveSection={handleRemoveSection}
          onUpdateSectionPadding={handleUpdateSectionPadding}
          onReplayAnimations={() => setReplayKey((k) => k + 1)}
        />

        {/* Export / Import JSON Modal */}
        <EditorModals
          theme={editorTheme}
          open={exportModalOpen}
          config={config}
          onClose={() => setExportModalOpen(false)}
          onImportConfig={handleImportConfig}
          onClearCanvas={handleClearCanvas}
        />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="animate-dropdown-in fixed bottom-12 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-[#161E2E] px-4 py-2 text-[12.5px] font-medium text-white shadow-lg">
            {toastMessage}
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
