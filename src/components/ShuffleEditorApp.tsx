"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  AutoScrollActivator,
  CollisionDetection,
  DndContext,
  DragEndEvent,
  DragMoveEvent,
  DragOverEvent,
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
  InspectorFocusGroup,
  SectionCategory,
  SectionDropIndicator,
  SectionRegistryEntry,
  ShuffleProject,
  SiteConfig,
  SiteSettings,
} from "@/types/shufflekit";
import { getSectionById } from "@/registry/sectionRegistry";
import { InitialEditorSnapshot } from "@/lib/ssrState";
import { buildTokenStyle, getCanvasButtonDataAttrs } from "@/lib/tokens";
import { SectionDataProvider, SiteConfigProvider } from "@/context/SiteConfigContext";
import { MotionWrapper } from "@/components/sections/MotionWrapper";
import {
  CreateProjectInput,
  hydrateEditorStoreSync,
  resolveConfigPages,
  useEditorStore,
} from "@/store/useEditorStore";
import { ProjectSiteInputSpec } from "@/lib/siteGenerator";
import { LeftSidebar } from "./editor/LeftSidebar";
import { ComponentDrawer, SectionCardPreview } from "./editor/ComponentDrawer";
import {
  EditorViewMode,
  ExportDestinationId,
  ExportFormatId,
  TopToolbar,
} from "./editor/TopToolbar";
import { BottomBreadcrumbs } from "./editor/BottomBreadcrumbs";
import { RightInspector } from "./editor/RightInspector";
import { MobileResolutionGuard } from "./editor/MobileResolutionGuard";
import { BrowserFrame } from "./canvas/BrowserFrame";
import { PagesGridView } from "./canvas/PagesGridView";
import { EditorModals } from "./modals/EditorModals";
import {
  AllProjectsModal,
  GenerateWebsitesModal,
  ProjectDetailsModal,
} from "./modals/ProjectModals";

interface ShuffleEditorAppProps {
  initialSnapshot?: InitialEditorSnapshot | null;
}

export function ShuffleEditorApp({ initialSnapshot = null }: ShuffleEditorAppProps) {
  const editorTheme = useEditorStore((s) => s.editorTheme);
  const device = useEditorStore((s) => s.device);
  const config = useEditorStore((s) => s.config);
  const projects = useEditorStore((s) => s.projects);
  const activeProjectId = useEditorStore((s) => s.activeProjectId);
  const history = useEditorStore((s) => s.history);
  const historyIdx = useEditorStore((s) => s.historyIdx);
  const hasHydrated = useEditorStore((s) => s.hasHydrated);

  const activeEditorTheme = hasHydrated ? editorTheme : (initialSnapshot?.editorTheme ?? editorTheme);
  const activeDevice = hasHydrated ? device : (initialSnapshot?.device ?? device);
  const activeConfig = hasHydrated ? config : (initialSnapshot?.config ?? config);
  const activeProject = useMemo(
    () => (hasHydrated ? projects.find((p) => p.id === activeProjectId) ?? null : null),
    [hasHydrated, projects, activeProjectId]
  );

  const setEditorTheme = useEditorStore((s) => s.setEditorTheme);
  const setDevice = useEditorStore((s) => s.setDevice);
  const storeCommitConfig = useEditorStore((s) => s.commitConfig);
  const storeUndo = useEditorStore((s) => s.undo);
  const storeRedo = useEditorStore((s) => s.redo);
  const storeCreateProject = useEditorStore((s) => s.createProject);
  const storeUpdateProjectDetails = useEditorStore((s) => s.updateProjectDetails);
  const storeSwitchProject = useEditorStore((s) => s.switchProject);
  const storeDuplicateProject = useEditorStore((s) => s.duplicateProject);
  const storeDeleteProject = useEditorStore((s) => s.deleteProject);
  const storeAddGeneratedProjects = useEditorStore((s) => s.addGeneratedProjects);
  const storeRegenerateProjectDesign = useEditorStore((s) => s.regenerateProjectDesign);
  const storeSwitchPage = useEditorStore((s) => s.switchPage);
  const storeAddPage = useEditorStore((s) => s.addPage);
  const storeDuplicatePage = useEditorStore((s) => s.duplicatePage);
  const storeRenamePage = useEditorStore((s) => s.renamePage);
  const storeDeletePage = useEditorStore((s) => s.deletePage);
  const storeInsertSection = useEditorStore((s) => s.insertSection);
  const storeReorderSections = useEditorStore((s) => s.reorderSections);
  const storeMoveSection = useEditorStore((s) => s.moveSection);
  const storeShuffleSection = useEditorStore((s) => s.shuffleSection);
  const storeShuffleAll = useEditorStore((s) => s.shuffleAll);
  const storeDuplicateSection = useEditorStore((s) => s.duplicateSection);
  const storeRemoveSection = useEditorStore((s) => s.removeSection);
  const storeToggleLockSection = useEditorStore((s) => s.toggleLockSection);
  const storeToggleHideSection = useEditorStore((s) => s.toggleHideSection);
  const storeUpdateSectionPadding = useEditorStore((s) => s.updateSectionPadding);
  const storeUpdateSectionData = useEditorStore((s) => s.updateSectionData);
  const storeResetSectionData = useEditorStore((s) => s.resetSectionData);
  const storeUpdateSettings = useEditorStore((s) => s.updateSettings);

  const [viewMode, setViewMode] = useState<EditorViewMode>("browser");
  const [activeCategory, setActiveCategory] = useState<SectionCategory | null>(null);
  const [selectedSectionUid, setSelectedSectionUid] = useState<string | null>(null);
  const [focusGroup, setFocusGroup] = useState<InspectorFocusGroup>("all");
  const [focusSignal, setFocusSignal] = useState(0);
  const [justAddedUid, setJustAddedUid] = useState<string | null>(null);
  const [insertTarget, setInsertTarget] = useState<{
    uid: string;
    position: "above" | "below";
  } | null>(null);
  const [replayKey, setReplayKey] = useState(0);
  const [activeDragEntry, setActiveDragEntry] = useState<SectionRegistryEntry | null>(null);
  const [activeDragUid, setActiveDragUid] = useState<string | null>(null);
  const [dragCardMetrics, setDragCardMetrics] = useState<{
    width: string;
    zoom: number;
    scaledWidth: number;
    scaledHeight: number;
  }>({ width: "1366px", zoom: 0.62, scaledWidth: 847, scaledHeight: 420 });
  const [dropIndicator, setDropIndicator] = useState<SectionDropIndicator | null>(null);
  const [pagesPopoverOpen, setPagesPopoverOpen] = useState(false);
  const [structurePopoverOpen, setStructurePopoverOpen] = useState(false);
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormatId>("tsx");
  const [exportDestination, setExportDestination] =
    useState<ExportDestinationId>("zip");
  const [generateModalOpen, setGenerateModalOpen] = useState(false);
  const [allProjectsModalOpen, setAllProjectsModalOpen] = useState(false);
  const [previewFontPairingId, setPreviewFontPairingId] = useState<string | null>(null);
  const [projectDetailsModal, setProjectDetailsModal] = useState<{
    open: boolean;
    editingProject: ShuffleProject | null;
  }>({ open: false, editingProject: null });

  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerYRef = useRef<number | null>(null);
  const dropIndicatorRef = useRef<SectionDropIndicator | null>(null);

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

  const triggerFlashUid = useCallback((uid: string) => {
    setJustAddedUid(uid);
    setTimeout(() => {
      setJustAddedUid((curr) => (curr === uid ? null : curr));
    }, 1250);
  }, []);

  const canUndo = historyIdx > 0;
  const canRedo = historyIdx < history.length - 1;

  const handleUndo = useCallback(() => {
    storeUndo();
  }, [storeUndo]);

  const handleRedo = useCallback(() => {
    storeRedo();
  }, [storeRedo]);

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

  const visibleSections = useMemo(
    () => activeConfig.sections.filter((s) => !s.hidden),
    [activeConfig.sections]
  );

  const selectedSection = useMemo(
    () => activeConfig.sections.find((s) => s.uid === selectedSectionUid) ?? null,
    [activeConfig.sections, selectedSectionUid]
  );

  const selectedVisibleIndex = useMemo(
    () =>
      selectedSectionUid
        ? visibleSections.findIndex((s) => s.uid === selectedSectionUid)
        : -1,
    [visibleSections, selectedSectionUid]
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
      triggerFlashUid(uid);
    },
    [storeMoveSection, triggerFlashUid]
  );

  const handleDuplicateSection = useCallback(
    (uid: string) => {
      const newUid = storeDuplicateSection(uid);
      if (newUid) {
        setSelectedSectionUid(newUid);
        triggerFlashUid(newUid);
        showToast("Section duplicated");
      }
    },
    [storeDuplicateSection, triggerFlashUid, showToast]
  );

  const handleRemoveSection = useCallback(
    (uid: string) => {
      const visIdx = visibleSections.findIndex((s) => s.uid === uid);
      let nextSelected: string | null = null;
      if (selectedSectionUid === uid) {
        if (visIdx >= 0 && visibleSections.length > 1) {
          const neighbor = visibleSections[visIdx + 1] ?? visibleSections[visIdx - 1];
          nextSelected = neighbor?.uid ?? null;
        }
      } else {
        nextSelected = selectedSectionUid;
      }
      storeRemoveSection(uid);
      setSelectedSectionUid(nextSelected);
      showToast("Section removed (Ctrl+Z to undo)");
    },
    [visibleSections, selectedSectionUid, storeRemoveSection, showToast]
  );

  const handleStepSection = useCallback(
    (dir: -1 | 1) => {
      if (visibleSections.length === 0) return;
      const currIdx = selectedSectionUid
        ? visibleSections.findIndex((s) => s.uid === selectedSectionUid)
        : -1;
      const nextIdx =
        currIdx === -1
          ? dir > 0
            ? 0
            : visibleSections.length - 1
          : Math.max(0, Math.min(visibleSections.length - 1, currIdx + dir));
      const nextSec = visibleSections[nextIdx];
      if (!nextSec) return;
      setSelectedSectionUid(nextSec.uid);
      triggerFlashUid(nextSec.uid);
    },
    [visibleSections, selectedSectionUid, triggerFlashUid]
  );

  const handleAddSectionBelow = useCallback(
    (uid: string) => {
      const sec = activeConfig.sections.find((s) => s.uid === uid);
      const entry = sec ? getSectionById(sec.sectionId) : undefined;
      setInsertTarget({ uid, position: "below" });
      if (entry?.category === "header") setActiveCategory("hero");
      else if (entry?.category === "hero") setActiveCategory("services");
      else setActiveCategory("pricing");
    },
    [activeConfig.sections]
  );

  const handleShowAllSections = useCallback(() => {
    storeCommitConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => ({ ...s, hidden: false })),
    }));
    showToast("All hidden sections restored");
  }, [storeCommitConfig, showToast]);

  const handleBuildStarterPage = useCallback(() => {
    const starterIds = [
      "sx-header-2",
      "sx-hero-1",
      "sx-services-1",
      "sx-transformations-1",
      "sx-pricing-1",
      "sx-footer-1",
    ];
    let firstHeroUid: string | null = null;
    starterIds.forEach((id) => {
      const entry = getSectionById(id);
      if (entry) {
        const uid = storeInsertSection(entry);
        if (entry.category === "hero") firstHeroUid = uid;
      }
    });
    if (firstHeroUid) {
      setSelectedSectionUid(firstHeroUid);
    }
    setReplayKey((k) => k + 1);
    showToast("Starter page assembled (6 sections)");
  }, [storeInsertSection, showToast]);

  const handleInsertSection = useCallback(
    (entry: SectionRegistryEntry) => {
      let targetUid: string | undefined = insertTarget?.uid;
      let position: "above" | "below" = insertTarget?.position ?? "below";

      // Smart Header placement: if user clicks a Header from the sidebar when top section isn't a Header, place at top
      if (!targetUid && entry.category === "header" && activeConfig.sections.length > 0) {
        const firstEntry = getSectionById(activeConfig.sections[0].sectionId);
        if (firstEntry?.category !== "header") {
          targetUid = activeConfig.sections[0].uid;
          position = "above";
        }
      }

      const newUid = storeInsertSection(entry, targetUid, position);
      setInsertTarget(null);
      setSelectedSectionUid(newUid);
      triggerFlashUid(newUid);
      setActiveCategory(null);
      setReplayKey((k) => k + 1);
      showToast(`Added ${entry.name}`);
    },
    [insertTarget, activeConfig.sections, storeInsertSection, triggerFlashUid, showToast]
  );

  // Keyboard shortcuts: Ctrl+Z / Ctrl+Shift+Z, Delete/Backspace, Alt+ArrowUp/Down, Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isEditable =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        (e.target as HTMLElement)?.isContentEditable;

      if (e.key === "Escape") {
        setActiveCategory(null);
        setInsertTarget(null);
        setSelectedSectionUid(null);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        if (isEditable) return;
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if (!isEditable && selectedSectionUid && (e.key === "Delete" || e.key === "Backspace")) {
        e.preventDefault();
        handleRemoveSection(selectedSectionUid);
      } else if (!isEditable && e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
        e.preventDefault();
        handleStepSection(e.key === "ArrowUp" ? -1 : 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleUndo, handleRedo, selectedSectionUid, handleRemoveSection, handleStepSection]);

  // Unfocus selected section when clicking anywhere outside a section or outside the canvas
  useEffect(() => {
    if (!selectedSectionUid) return;
    const handleGlobalPointerDown = (e: PointerEvent) => {
      if (activeDragUid || activeDragEntry) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-section-uid]")) return;
      if (target.closest("[data-keep-selection='true']")) return;
      setSelectedSectionUid(null);
    };
    document.addEventListener("pointerdown", handleGlobalPointerDown, true);
    return () => document.removeEventListener("pointerdown", handleGlobalPointerDown, true);
  }, [selectedSectionUid, activeDragUid, activeDragEntry]);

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

  const updateDropIndicator = useCallback((next: SectionDropIndicator | null) => {
    const prev = dropIndicatorRef.current;
    if (prev?.targetUid === next?.targetUid && prev?.position === next?.position) return;
    dropIndicatorRef.current = next;
    setDropIndicator(next);
  }, []);

  const getPointerY = (ev: Event | null | undefined, deltaY: number): number | null => {
    if (pointerYRef.current !== null) return pointerYRef.current;
    if (!ev) return null;
    if ("clientY" in ev && typeof (ev as PointerEvent).clientY === "number") {
      return (ev as PointerEvent).clientY + deltaY;
    }
    return null;
  };

  useEffect(() => {
    if (!activeDragEntry && !activeDragUid) return;
    const onPointerMove = (e: PointerEvent) => {
      pointerYRef.current = e.clientY;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [activeDragEntry, activeDragUid]);

  const computeDropIndicator = useCallback(
    (
      activeIdStr: string,
      overIdStr: string | null,
      pointerY: number | null,
      overRect?: { top: number; height: number } | null
    ): SectionDropIndicator | null => {
      // 1. Structure Popover drag (`struct::uid`)
      if (activeIdStr.startsWith("struct::") || overIdStr?.startsWith("struct::")) {
        if (!overIdStr || !overIdStr.startsWith("struct::")) return null;
        if (overIdStr === activeIdStr) return null;
        let position: "above" | "below" = "above";
        if (pointerY !== null && overRect && overRect.height > 0) {
          position = pointerY < overRect.top + overRect.height / 2 ? "above" : "below";
        }
        return { targetUid: overIdStr, position };
      }

      // 2. Canvas section / library drag -> resolve exact top/bottom half across canvas sections
      const sectionNodes = Array.from(
        document.querySelectorAll<HTMLElement>(".sk-canvas [data-section-uid]")
      );
      if (sectionNodes.length === 0) return null;

      let matchedUid: string | null = null;
      let position: "above" | "below" = "above";

      if (pointerY !== null) {
        const firstEl = sectionNodes[0];
        const lastEl = sectionNodes[sectionNodes.length - 1];
        const firstRect = firstEl.getBoundingClientRect();
        const lastRect = lastEl.getBoundingClientRect();

        if (pointerY <= firstRect.top) {
          matchedUid = firstEl.dataset.sectionUid ?? null;
          position = "above";
        } else if (pointerY >= lastRect.bottom) {
          matchedUid = lastEl.dataset.sectionUid ?? null;
          position = "below";
        } else {
          let bestDist = Infinity;
          for (const el of sectionNodes) {
            const r = el.getBoundingClientRect();
            const uid = el.dataset.sectionUid ?? null;
            if (!uid) continue;
            if (pointerY >= r.top && pointerY <= r.bottom) {
              matchedUid = uid;
              position = pointerY < r.top + r.height / 2 ? "above" : "below";
              break;
            }
            const center = r.top + r.height / 2;
            const d = Math.abs(pointerY - center);
            if (d < bestDist) {
              bestDist = d;
              matchedUid = uid;
              position = pointerY < center ? "above" : "below";
            }
          }
        }
      } else if (overIdStr && overIdStr !== "canvas-drop-zone") {
        matchedUid = overIdStr;
        position = "above";
      }

      if (!matchedUid) return null;

      // Suppress indicator if dropping onto self or exact same current visual slot
      if (!activeIdStr.startsWith("registry:")) {
        if (matchedUid === activeIdStr) return null;
        const visibleUids = sectionNodes
          .map((n) => n.dataset.sectionUid)
          .filter((x): x is string => Boolean(x));
        const activeIdx = visibleUids.indexOf(activeIdStr);
        const targetIdx = visibleUids.indexOf(matchedUid);
        if (
          activeIdx >= 0 &&
          targetIdx >= 0 &&
          ((targetIdx === activeIdx + 1 && position === "above") ||
            (targetIdx === activeIdx - 1 && position === "below"))
        ) {
          return null;
        }
      }

      return { targetUid: matchedUid, position };
    },
    []
  );

  // Drag & Drop: from library sheet, canvas sections, or layout popover
  const collisionDetection: CollisionDetection = useCallback((args) => {
    const activeId = String(args.active.id);
    if (!activeId.startsWith("registry:") && !activeId.startsWith("struct::")) {
      const sectionContainers = args.droppableContainers.filter(
        (c) => c.id !== "canvas-drop-zone" && !String(c.id).startsWith("struct::")
      );
      const pointerCollisions = pointerWithin({ ...args, droppableContainers: sectionContainers });
      if (pointerCollisions.length > 0) return pointerCollisions;
      return closestCenter({ ...args, droppableContainers: sectionContainers });
    }
    const pointerCollisions = pointerWithin(args);
    if (pointerCollisions.length > 0) return pointerCollisions;
    return closestCenter(args);
  }, []);

  const handleDragStart = (event: DragStartEvent) => {
    cancelHoverClose();
    pointerYRef.current = getPointerY(event.activatorEvent, 0);
    updateDropIndicator(null);
    const data = event.active.data.current;
    if (data?.type === "registry-item" && data.entry) {
      setActiveDragEntry(data.entry as SectionRegistryEntry);
      setActiveDragUid(null);
      setActiveCategory(null);
    } else {
      const idStr = String(event.active.id);
      const rawUid = idStr.startsWith("struct::") ? idStr.replace("struct::", "") : idStr;
      if (!idStr.startsWith("struct::")) {
        const el = document.querySelector<HTMLElement>(`[data-section-uid="${rawUid}"]`);
        const zoomedParent = el?.closest<HTMLElement>(".sk-canvas > div");
        if (el && zoomedParent) {
          const r = el.getBoundingClientRect();
          setDragCardMetrics({
            width: zoomedParent.style.width || "1366px",
            zoom: Number(zoomedParent.style.zoom || 1),
            scaledWidth: Math.round(r.width),
            scaledHeight: Math.round(r.height),
          });
        }
      }
      setActiveDragEntry(null);
      setActiveDragUid(rawUid);
    }
  };

  const handleDragMove = (event: DragMoveEvent) => {
    if (!activeDragEntry && !String(event.active.id).startsWith("struct::")) return;
    const py = getPointerY(event.activatorEvent, event.delta.y);
    const overId = event.over ? String(event.over.id) : null;
    const overRect = event.over?.rect ?? null;
    const next = computeDropIndicator(String(event.active.id), overId, py, overRect);
    updateDropIndicator(next);
  };

  const handleDragOver = (event: DragOverEvent) => {
    if (!activeDragEntry && !String(event.active.id).startsWith("struct::")) return;
    const py = getPointerY(event.activatorEvent, event.delta.y);
    const overId = event.over ? String(event.over.id) : null;
    const overRect = event.over?.rect ?? null;
    const next = computeDropIndicator(String(event.active.id), overId, py, overRect);
    updateDropIndicator(next);
  };

  const handleDragCancel = () => {
    pointerYRef.current = null;
    setActiveDragEntry(null);
    setActiveDragUid(null);
    updateDropIndicator(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const draggedEntry =
      (active.data.current?.entry as SectionRegistryEntry | undefined) ?? activeDragEntry;
    const activeStr = String(active.id);
    const overStr = over ? String(over.id) : null;
    const finalIndicator =
      activeStr.startsWith("registry:") || activeStr.startsWith("struct::")
        ? (computeDropIndicator(
            activeStr,
            overStr,
            getPointerY(event.activatorEvent, event.delta.y),
            over?.rect ?? null
          ) ?? dropIndicatorRef.current)
        : null;

    pointerYRef.current = null;
    setActiveDragEntry(null);
    setActiveDragUid(null);
    updateDropIndicator(null);

    if (!over && !finalIndicator) return;

    // 1. Drag from Library Sheet -> Canvas
    if (activeStr.startsWith("registry:")) {
      if (draggedEntry) {
        const newUid =
          finalIndicator && !finalIndicator.targetUid.startsWith("struct::")
            ? storeInsertSection(draggedEntry, finalIndicator.targetUid, finalIndicator.position)
            : overStr
              ? storeInsertSection(draggedEntry, "__end__")
              : null;
        if (newUid) {
          setSelectedSectionUid(newUid);
          setActiveCategory(null);
          setReplayKey((k) => k + 1);
          showToast(`Dropped ${draggedEntry.name}`);
        }
      }
      return;
    }

    // 2. Reorder inside Page Layout Popover (`struct::uid`)
    if (activeStr.startsWith("struct::")) {
      const aUid = activeStr.replace("struct::", "");
      if (finalIndicator?.targetUid.startsWith("struct::")) {
        const oUid = finalIndicator.targetUid.replace("struct::", "");
        storeReorderSections(aUid, oUid, finalIndicator.position);
      } else if (overStr?.startsWith("struct::")) {
        const oUid = overStr.replace("struct::", "");
        storeReorderSections(aUid, oUid);
      }
      return;
    }

    // 3. Reorder directly on Canvas (real section card shifts & swaps directly with target)
    if (overStr && overStr !== "canvas-drop-zone" && activeStr !== overStr) {
      storeReorderSections(activeStr, overStr);
      showToast("Moved section");
    }
  };

  const handlePreviewNewTab = () => {
    window.open("/preview", "_blank", "noopener,noreferrer");
  };

  const handleCreateProject = useCallback(
    (input: CreateProjectInput) => {
      const created = storeCreateProject(input);
      setSelectedSectionUid(null);
      setReplayKey((k) => k + 1);
      showToast(`Created project: ${created.name}`);
    },
    [storeCreateProject, showToast]
  );

  const handleUpdateProjectDetails = useCallback(
    (projectId: string, details: ProjectSiteInputSpec) => {
      storeUpdateProjectDetails(projectId, details);
      setReplayKey((k) => k + 1);
      showToast(`Updated details: ${details.name}`);
    },
    [storeUpdateProjectDetails, showToast]
  );

  const handleSwitchProject = useCallback(
    (projectId: string) => {
      const target = projects.find((p) => p.id === projectId);
      storeSwitchProject(projectId);
      setSelectedSectionUid(null);
      setReplayKey((k) => k + 1);
      if (target) showToast(`Opened ${target.name}`);
    },
    [projects, storeSwitchProject, showToast]
  );

  const handleDuplicateProject = useCallback(
    (projectId: string) => {
      const copy = storeDuplicateProject(projectId);
      setSelectedSectionUid(null);
      setReplayKey((k) => k + 1);
      if (copy) showToast(`Duplicated as ${copy.name}`);
    },
    [storeDuplicateProject, showToast]
  );

  const handleDeleteProject = useCallback(
    (projectId: string) => {
      const target = projects.find((p) => p.id === projectId);
      storeDeleteProject(projectId);
      setSelectedSectionUid(null);
      setReplayKey((k) => k + 1);
      if (target) showToast(`Deleted ${target.name}`);
    },
    [projects, storeDeleteProject, showToast]
  );

  const handleGenerateBatch = useCallback(
    (generated: ShuffleProject[], replaceBatch: boolean) => {
      storeAddGeneratedProjects(generated, {
        activateFirst: true,
        replaceBatch,
      });
      setSelectedSectionUid(null);
      setReplayKey((k) => k + 1);
      showToast(`Generated ${generated.length} distinct websites`);
    },
    [storeAddGeneratedProjects, showToast]
  );

  const handleRerollProject = useCallback(
    (projectId: string) => {
      const updated = storeRegenerateProjectDesign(projectId);
      setReplayKey((k) => k + 1);
      if (updated) showToast(`Re-rolled design for ${updated.name}`);
    },
    [storeRegenerateProjectDesign, showToast]
  );

  const handlePreviewProject = useCallback(
    (projectId: string) => {
      storeSwitchProject(projectId);
      setTimeout(() => {
        window.open("/preview", "_blank", "noopener,noreferrer");
      }, 60);
    },
    [storeSwitchProject]
  );

  const handleImportConfig = useCallback(
    (nextConfig: SiteConfig) => {
      storeCommitConfig(() => nextConfig);
      setSelectedSectionUid(null);
      setReplayKey((k) => k + 1);
      showToast("Imported JSON config");
    },
    [storeCommitConfig, showToast]
  );

  const handleClearCanvas = useCallback(() => {
    storeCommitConfig((prev) => ({ ...prev, sections: [] }));
    setSelectedSectionUid(null);
    showToast("Cleared canvas sections");
  }, [storeCommitConfig, showToast]);

  return (
    <DndContext
      id="shufflekit-dnd"
      sensors={sensors}
      collisionDetection={collisionDetection}
      autoScroll={{
        activator: AutoScrollActivator.Pointer,
        threshold: { x: 0, y: 0.08 },
      }}
      onDragStart={handleDragStart}
      onDragMove={handleDragMove}
      onDragOver={handleDragOver}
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

        {/* Left Sidebar: Always-visible Section Categories */}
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
          onClose={() => {
            setActiveCategory(null);
            setInsertTarget(null);
          }}
          onInsertSection={handleInsertSection}
        />

        {/* Center Column: Top Toolbar (64px) + Browser Canvas + Bottom Bar (36px) */}
        <main id="main" className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <TopToolbar
            theme={activeEditorTheme}
            viewMode={viewMode}
            hasSections={activeConfig.sections.length > 0}
            projects={projects}
            activeProject={activeProject}
            exportFormat={exportFormat}
            exportDestination={exportDestination}
            onChangeExportFormat={setExportFormat}
            onChangeExportDestination={setExportDestination}
            onChangeTheme={handleChangeEditorTheme}
            onChangeViewMode={setViewMode}
            onShuffleAll={handleShuffleAll}
            onReplayAnimations={() => setReplayKey((k) => k + 1)}
            onClearAll={handleClearCanvas}
            onPreviewNewTab={handlePreviewNewTab}
            onOpenExport={() => setExportModalOpen(true)}
            onOpenNewProject={() =>
              setProjectDetailsModal({ open: true, editingProject: null })
            }
            onOpenEditProject={(proj) =>
              setProjectDetailsModal({ open: true, editingProject: proj })
            }
            onOpenAllProjects={() => setAllProjectsModalOpen(true)}
            onSwitchProject={handleSwitchProject}
            onOpenGenerate={() => setGenerateModalOpen(true)}
            onOpenMobileInspector={() => setMobileInspectorOpen(true)}
          />

          {viewMode === "grid" ? (
            <PagesGridView
              theme={activeEditorTheme}
              projects={projects}
              activeProjectId={activeProjectId}
              activeConfig={activeConfig}
              onReturnToBrowser={() => setViewMode("browser")}
              onSwitchProject={handleSwitchProject}
              onCreateProject={() =>
                setProjectDetailsModal({ open: true, editingProject: null })
              }
              onDuplicateProject={handleDuplicateProject}
              onDeleteProject={handleDeleteProject}
              onShuffleAll={handleShuffleAll}
              onOpenGenerate={() => setGenerateModalOpen(true)}
              onPreviewNewTab={handlePreviewNewTab}
            />
          ) : (
            (() => {
              const { pages, activePageId } = resolveConfigPages(activeConfig);
              return (
                <BrowserFrame
                  theme={activeEditorTheme}
                  device={activeDevice}
                  sections={activeConfig.sections}
                  pages={pages}
                  activePageId={activePageId}
                  pagesPopoverOpen={pagesPopoverOpen}
                  onPagesPopoverOpenChange={setPagesPopoverOpen}
                  onSwitchPage={(pageId) => {
                    storeSwitchPage(pageId);
                    setSelectedSectionUid(null);
                    setReplayKey((k) => k + 1);
                  }}
                  onAddPage={(filename) => {
                    const created = storeAddPage(filename);
                    setSelectedSectionUid(null);
                    showToast(`Created ${created.filename}`);
                  }}
                  onDuplicatePage={(pageId) => {
                    const duplicated = storeDuplicatePage(pageId);
                    if (duplicated) {
                      setSelectedSectionUid(null);
                      setReplayKey((k) => k + 1);
                      showToast(`Duplicated as ${duplicated.filename}`);
                    }
                  }}
                  onRenamePage={(pageId, filename) => {
                    storeRenamePage(pageId, filename);
                    showToast("Page renamed");
                  }}
                  onDeletePage={(pageId) => {
                    storeDeletePage(pageId);
                    setSelectedSectionUid(null);
                    showToast("Page deleted");
                  }}
                  selectedSectionUid={selectedSectionUid}
                  justAddedUid={justAddedUid}
                  dropIndicator={dropIndicator}
                  isAnyDragging={Boolean(activeDragEntry || activeDragUid)}
                  settings={
                    previewFontPairingId
                      ? {
                          ...activeConfig.settings,
                          fontPairingId:
                            previewFontPairingId as SiteSettings["fontPairingId"],
                        }
                      : activeConfig.settings
                  }
                  content={activeConfig.content}
                  replayKey={replayKey}
                  hasHydrated={hasHydrated}
                  isDraggingFromLibrary={activeDragEntry !== null}
                  onChangeDevice={setDevice}
                  onSelectSection={(uid, fg) => {
                    setSelectedSectionUid(uid);
                    if (uid) {
                      setFocusGroup(fg ?? "all");
                      setFocusSignal((n) => n + 1);
                    }
                  }}
                  onSelectAndScrollSection={(uid) => {
                    setSelectedSectionUid(uid);
                    setFocusGroup("all");
                    setFocusSignal((n) => n + 1);
                    triggerFlashUid(uid);
                  }}
                  onShuffleSection={handleShuffleSection}
                  onMoveSection={handleMoveSection}
                  onDuplicateSection={handleDuplicateSection}
                  onRemoveSection={handleRemoveSection}
                  onShowAllSections={handleShowAllSections}
                  onAddSectionBelow={handleAddSectionBelow}
                  onUpdateSectionPadding={storeUpdateSectionPadding}
                  onBuildStarterPage={handleBuildStarterPage}
                  onOpenGenerate={() => setGenerateModalOpen(true)}
                  onOpenLibrary={() => {
                    setInsertTarget(null);
                    setActiveCategory("header");
                  }}
                />
              );
            })()
          )}

          <BottomBreadcrumbs
            theme={activeEditorTheme}
            sections={activeConfig.sections}
            selectedSection={selectedSection}
            selectedIndex={selectedVisibleIndex}
            visibleCount={visibleSections.length}
            sectionCount={activeConfig.sections.length}
            dropIndicator={dropIndicator}
            structurePopoverOpen={structurePopoverOpen}
            onStructurePopoverOpenChange={setStructurePopoverOpen}
            canUndo={canUndo}
            canRedo={canRedo}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onSelectAndScrollSection={(uid) => {
              setSelectedSectionUid(uid);
              setFocusGroup("all");
              setFocusSignal((n) => n + 1);
              triggerFlashUid(uid);
            }}
            onMoveSection={handleMoveSection}
            onShuffleSection={handleShuffleSection}
            onDuplicateSection={handleDuplicateSection}
            onRemoveSection={handleRemoveSection}
            onToggleLockSection={storeToggleLockSection}
            onToggleHideSection={storeToggleHideSection}
            onShowAllSections={handleShowAllSections}
            onOpenLibrary={() => {
              setInsertTarget(null);
              setActiveCategory("header");
            }}
            onStepSection={handleStepSection}
          />
        </main>

        {/* Right Inspector: Section Content Editor & Global Site Styles */}
        <RightInspector
          theme={activeEditorTheme}
          settings={activeConfig.settings}
          selectedSection={selectedSection}
          focusGroup={focusGroup}
          focusSignal={focusSignal}
          onUpdateSettings={handleUpdateSettings}
          onPreviewFontPairing={(id) => setPreviewFontPairingId(id)}
          onUpdateSectionData={storeUpdateSectionData}
          onResetSectionData={(uid) => {
            storeResetSectionData(uid);
            showToast("Section content reset to default");
          }}
          onReplayAnimations={() => setReplayKey((k) => k + 1)}
          mobileOpen={mobileInspectorOpen}
          onMobileOpenChange={setMobileInspectorOpen}
        />

        {/* Export / Import Single Project Modal */}
        <EditorModals
          theme={activeEditorTheme}
          open={exportModalOpen}
          config={activeConfig}
          projectName={activeProject?.name}
          initialFormat={exportFormat}
          initialDestination={exportDestination}
          onChangeFormat={(fmt) => {
            if (fmt !== "json") setExportFormat(fmt);
          }}
          onChangeDestination={setExportDestination}
          onClose={() => setExportModalOpen(false)}
          onImportConfig={handleImportConfig}
          onClearCanvas={handleClearCanvas}
          onNotify={showToast}
        />

        {/* New / Edit Project Details Modal */}
        <ProjectDetailsModal
          theme={activeEditorTheme}
          open={projectDetailsModal.open}
          editingProject={projectDetailsModal.editingProject}
          hasCanvasSections={activeConfig.sections.length > 0}
          onClose={() =>
            setProjectDetailsModal({ open: false, editingProject: null })
          }
          onCreateProject={handleCreateProject}
          onUpdateProjectDetails={handleUpdateProjectDetails}
        />

        {/* Multi-Website Generate Batch Modal */}
        <GenerateWebsitesModal
          theme={activeEditorTheme}
          open={generateModalOpen}
          currentConfig={activeConfig}
          projects={projects}
          onClose={() => setGenerateModalOpen(false)}
          onGenerateBatch={handleGenerateBatch}
          onOpenProject={handleSwitchProject}
          onPreviewProject={handlePreviewProject}
          onRerollProject={handleRerollProject}
          onNotify={showToast}
        />

        {/* All Projects Workspace Modal */}
        <AllProjectsModal
          theme={activeEditorTheme}
          open={allProjectsModalOpen}
          projects={projects}
          activeProjectId={activeProjectId}
          onClose={() => setAllProjectsModalOpen(false)}
          onOpenProject={handleSwitchProject}
          onEditProjectDetails={(proj) =>
            setProjectDetailsModal({ open: true, editingProject: proj })
          }
          onDuplicateProject={handleDuplicateProject}
          onDeleteProject={handleDeleteProject}
          onRerollProject={handleRerollProject}
          onOpenNewProject={() =>
            setProjectDetailsModal({ open: true, editingProject: null })
          }
          onOpenGenerate={() => setGenerateModalOpen(true)}
          onNotify={showToast}
        />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="pointer-events-none fixed inset-x-0 bottom-12 z-[260] flex justify-center px-4">
            <div
              data-testid="editor-toast"
              className="animate-dropdown-in rounded-full bg-[#161E2E] px-4 py-2 text-[12.5px] font-medium text-white shadow-lg"
            >
              {toastMessage}
            </div>
          </div>
        )}
      </div>

      {/* dnd-kit Drag Overlay: real library card OR exact real canvas section card moving with cursor */}
      <DragOverlay zIndex={250} dropAnimation={null}>
        {activeDragEntry ? (
          <SectionCardPreview
            entry={activeDragEntry}
            isDark={activeEditorTheme === "dark"}
            settings={activeConfig.settings}
            content={activeConfig.content}
            isOverlay
          />
        ) : (() => {
          if (!activeDragUid) return null;
          const inst = activeConfig.sections.find((s) => s.uid === activeDragUid);
          const entry = inst ? getSectionById(inst.sectionId) : null;
          if (!inst || !entry) return null;
          const SectionComp = entry.component;
          const isMobile = activeDevice === "mobile";
          const isTablet = activeDevice === "tablet";
          const compact = isMobile || isTablet;
          const overlayTokenStyle = buildTokenStyle(activeConfig.settings);
          return (
            <div
              data-sk-dragging-card="true"
              style={{
                width: `${dragCardMetrics.scaledWidth}px`,
                height: `${dragCardMetrics.scaledHeight}px`,
              }}
              className="pointer-events-none select-none overflow-hidden rounded-lg opacity-95 ring-[3px] ring-[#3758F9] shadow-[0_28px_64px_rgba(15,23,42,0.55)]"
            >
              <div
                {...getCanvasButtonDataAttrs(activeConfig.settings)}
                style={{
                  ...overlayTokenStyle,
                  width: dragCardMetrics.width,
                  transform: `scale(${dragCardMetrics.zoom})`,
                  transformOrigin: "top left",
                  containerType: "inline-size",
                  containerName: "sk-viewport",
                }}
                className="sk-canvas"
              >
                <SiteConfigProvider content={activeConfig.content} settings={activeConfig.settings}>
                  <SectionDataProvider data={inst.data}>
                    <MotionWrapper
                      textAnimation={activeConfig.settings.textAnimation}
                      elementsAnimation={activeConfig.settings.elementsAnimation}
                      sectionAnimation={activeConfig.settings.sectionAnimation}
                      replayKey={replayKey}
                      immediate
                      opaqueShell
                      density={inst.paddingScale ?? "normal"}
                      sectionCategory={entry.category}
                    >
                      <SectionComp
                        content={activeConfig.content}
                        compact={compact}
                        isMobile={isMobile}
                        paddingScale={inst.paddingScale}
                      />
                    </MotionWrapper>
                  </SectionDataProvider>
                </SiteConfigProvider>
              </div>
            </div>
          );
        })()}
      </DragOverlay>
    </DndContext>
  );
}
