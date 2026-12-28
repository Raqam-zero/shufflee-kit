"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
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
import {
  COLOR_VARIANTS,
  DEFAULT_STYLE_THEME,
  INITIAL_PAGES,
  SIDEBAR_GROUPS,
  createSectionInstance,
} from "@/data/catalog";
import {
  CatalogTemplate,
  ColorVariant,
  DevicePreset,
  EditorPage,
  ExportFormat,
  ExportProvider,
  NodeCustomStyles,
  PersistedProjectSnapshot,
  StyleThemeConfig,
  ThemeMode,
  ViewMode,
} from "@/types/editor";
import { LeftSidebar } from "./editor/LeftSidebar";
import { TopToolbar } from "./editor/TopToolbar";
import { BottomBreadcrumbs } from "./editor/BottomBreadcrumbs";
import { RightInspector } from "./editor/RightInspector";
import { ComponentDrawer } from "./editor/ComponentDrawer";
import { MobileResolutionGuard } from "./editor/MobileResolutionGuard";
import { BrowserFrame } from "./canvas/BrowserFrame";
import { PagesGridView } from "./canvas/PagesGridView";
import { EditorModals } from "./modals/EditorModals";

const STORAGE_KEY = "shuffle_editor_project_v1";

type ActiveModal = null | "change-styles" | "html" | "library";

export function ShuffleEditorApp() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [viewMode, setViewMode] = useState<ViewMode>("browser");
  const [device, setDevice] = useState<DevicePreset>("desktop");
  const [exportFormat, setExportFormat] = useState<ExportFormat>("tsx");
  const [exportProvider, setExportProvider] = useState<ExportProvider>("zip");

  const [history, setHistory] = useState<EditorPage[][]>([INITIAL_PAGES]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const pages = history[historyIdx];

  const [activePageId, setActivePageId] = useState<string>(INITIAL_PAGES[0].id);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedSectionUid, setSelectedSectionUid] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [dragModeEnabled, setDragModeEnabled] = useState(false);
  const [gridZoomTrigger, setGridZoomTrigger] = useState(0);

  const [styleTheme, setStyleTheme] = useState<StyleThemeConfig>(DEFAULT_STYLE_THEME);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [htmlSectionUid, setHtmlSectionUid] = useState<string | null>(null);
  const [activeDragCatalogItem, setActiveDragCatalogItem] = useState<CatalogTemplate | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Contextual helper overlay extracted from Shuffle (click-anywhere.svg)
  const [showClickAnywhereHint, setShowClickAnywhereHint] = useState(false);

  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelHoverClose = useCallback(() => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  }, []);

  const scheduleHoverClose = useCallback(() => {
    if (activeDragCatalogItem) return;
    cancelHoverClose();
    hoverCloseTimer.current = setTimeout(() => {
      setActiveCategory(null);
    }, 180);
  }, [activeDragCatalogItem, cancelHoverClose]);

  // Exact Shuffle dual-side confetti burst from editor.js!
  const fireShuffleConfetti = useCallback(() => {
    try {
      confetti({ particleCount: 40, spread: 45, angle: 45, origin: { y: 1, x: 0.2 } });
      confetti({ particleCount: 40, spread: 45, angle: 135, origin: { y: 1, x: 0.95 } });
    } catch {
      // safe fallback in headless environments
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  // Persist live project snapshot to localStorage so /preview renders the exact live project!
  useEffect(() => {
    try {
      const snap: PersistedProjectSnapshot = {
        pages,
        activePageId,
        styleTheme,
        updatedAt: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snap));
    } catch {
      // ignore storage quota errors
    }
  }, [pages, activePageId, styleTheme]);

  const commitPages = useCallback(
    (updater: (prev: EditorPage[]) => EditorPage[]) => {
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
    if (canUndo) setHistoryIdx((i) => i - 1);
  }, [canUndo]);

  const handleRedo = useCallback(() => {
    if (canRedo) setHistoryIdx((i) => i + 1);
  }, [canRedo]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCategory(null);
        setSelectedNodeId(null);
        setSelectedSectionUid(null);
        setShowClickAnywhereHint(false);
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

  const activePage = useMemo(
    () => pages.find((p) => p.id === activePageId) ?? pages[0],
    [pages, activePageId]
  );

  const selectedSection = useMemo(
    () => activePage.sections.find((s) => s.uid === selectedSectionUid) ?? null,
    [activePage, selectedSectionUid]
  );

  const selectedNode = useMemo(
    () => (selectedSection && selectedNodeId ? selectedSection.nodes[selectedNodeId] ?? null : null),
    [selectedSection, selectedNodeId]
  );

  const htmlSection = useMemo(
    () => activePage.sections.find((s) => s.uid === htmlSectionUid) ?? null,
    [activePage, htmlSectionUid]
  );

  const activeCategoryLabel = useMemo(() => {
    if (!activeCategory) return "";
    if (activeCategory === "custom-components") return "Custom Components";
    for (const group of SIDEBAR_GROUPS) {
      for (const sub of group.subgroups) {
        const found = sub.items.find((i) => i.id === activeCategory);
        if (found) return found.label;
      }
    }
    return activeCategory;
  }, [activeCategory]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleInsertTemplate = useCallback(
    (tpl: CatalogTemplate, variant: ColorVariant, pattern: boolean) => {
      const created = createSectionInstance(tpl.templateKey, {
        variant,
        pattern,
        componentId: tpl.id,
      });
      commitPages((prev) =>
        prev.map((p) =>
          p.id === activePage.id ? { ...p, sections: [...p.sections, created] } : p
        )
      );
      setActiveCategory(null);
      fireShuffleConfetti();
      setShowClickAnywhereHint(true);
      setTimeout(() => setShowClickAnywhereHint(false), 5500);
      showToast(`Added "${tpl.title}" to ${activePage.name}`);
    },
    [activePage.id, activePage.name, commitPages, fireShuffleConfetti, showToast]
  );

  const handleDragStart = (event: DragStartEvent) => {
    cancelHoverClose();
    const data = event.active.data.current;
    if (data?.type === "catalog-item" && data.template) {
      setActiveDragCatalogItem(data.template as CatalogTemplate);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over, delta } = event;
    setActiveDragCatalogItem(null);

    const activeStr = String(active.id);

    // Universal free element / text drag anywhere on the page
    if (activeStr.startsWith("dragnode::")) {
      if (Math.abs(delta.x) > 2 || Math.abs(delta.y) > 2) {
        const [, secUid, nodeId] = activeStr.split("::");
        commitPages((prev) =>
          prev.map((p) => {
            if (p.id !== activePage.id) return p;
            return {
              ...p,
              sections: p.sections.map((s) => {
                if (s.uid !== secUid) return s;
                const orig = s.nodes[nodeId];
                if (!orig) return s;
                const prevTx = orig.customStyles?.tx ?? 0;
                const prevTy = orig.customStyles?.ty ?? 0;
                return {
                  ...s,
                  nodes: {
                    ...s.nodes,
                    [nodeId]: {
                      ...orig,
                      customStyles: {
                        ...(orig.customStyles ?? {}),
                        tx: Math.round(prevTx + delta.x),
                        ty: Math.round(prevTy + delta.y),
                      },
                    },
                  },
                };
              }),
            };
          })
        );
      }
      return;
    }

    if (!over) return;

    if (activeStr.startsWith("catalog:")) {
      const tpl = active.data.current?.template as CatalogTemplate | undefined;
      if (tpl) {
        handleInsertTemplate(tpl, tpl.variant, tpl.pattern);
      }
      return;
    }

    const overStr = String(over.id);
    if (activeStr.includes("::") && overStr.includes("::")) {
      const [secUid, groupKey, activeItemId] = activeStr.split("::");
      const [overSecUid, overGroupKey, overItemId] = overStr.split("::");
      if (secUid === overSecUid && groupKey === overGroupKey && activeItemId !== overItemId) {
        commitPages((prev) =>
          prev.map((p) => {
            if (p.id !== activePage.id) return p;
            return {
              ...p,
              sections: p.sections.map((s) => {
                if (s.uid !== secUid) return s;
                const currentOrder = s.groupOrders?.[groupKey] ?? [];
                const oldIdx = currentOrder.indexOf(activeItemId);
                const newIdx = currentOrder.indexOf(overItemId);
                if (oldIdx === -1 || newIdx === -1) return s;
                return {
                  ...s,
                  groupOrders: {
                    ...(s.groupOrders ?? {}),
                    [groupKey]: arrayMove(currentOrder, oldIdx, newIdx),
                  },
                };
              }),
            };
          })
        );
      }
      return;
    }

    if (active.id !== over.id) {
      commitPages((prev) =>
        prev.map((p) => {
          if (p.id !== activePage.id) return p;
          const oldIndex = p.sections.findIndex((s) => s.uid === active.id);
          const newIndex = p.sections.findIndex((s) => s.uid === over.id);
          if (oldIndex === -1 || newIndex === -1) return p;
          return { ...p, sections: arrayMove(p.sections, oldIndex, newIndex) };
        })
      );
    }
  };

  const updateSelectedNode = (updater: (node: NonNullable<typeof selectedNode>) => NonNullable<typeof selectedNode>) => {
    if (!selectedSectionUid || !selectedNodeId) return;
    commitPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? {
              ...p,
              sections: p.sections.map((s) => {
                if (s.uid !== selectedSectionUid) return s;
                const node = s.nodes[selectedNodeId];
                if (!node) return s;
                return {
                  ...s,
                  nodes: { ...s.nodes, [selectedNodeId]: updater(node) },
                };
              }),
            }
          : p
      )
    );
  };

  const handleUpdateNodeText = (text: string, secUidOverride?: string, nodeIdOverride?: string) => {
    const targetSecUid = secUidOverride ?? selectedSectionUid;
    const targetNodeId = nodeIdOverride ?? selectedNodeId;
    if (!targetSecUid || !targetNodeId) return;
    commitPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? {
              ...p,
              sections: p.sections.map((s) => {
                if (s.uid !== targetSecUid) return s;
                const node = s.nodes[targetNodeId];
                if (!node) return s;
                return {
                  ...s,
                  nodes: { ...s.nodes, [targetNodeId]: { ...node, text } },
                };
              }),
            }
          : p
      )
    );
  };

  const handleDuplicateNode = (secUid: string, nodeId: string) => {
    const newId = `${nodeId}_copy_${Date.now().toString(36)}`;
    commitPages((prev) =>
      prev.map((p) => {
        if (p.id !== activePage.id) return p;
        return {
          ...p,
          sections: p.sections.map((s) => {
            if (s.uid !== secUid) return s;
            const orig = s.nodes[nodeId];
            if (!orig) return s;
            const cloned = { ...orig, id: newId };
            const nextGroupOrders = { ...(s.groupOrders ?? {}) };
            for (const [gk, list] of Object.entries(nextGroupOrders)) {
              const idx = list.indexOf(nodeId);
              if (idx !== -1) {
                const updated = [...list];
                updated.splice(idx + 1, 0, newId);
                nextGroupOrders[gk] = updated;
              }
            }
            return {
              ...s,
              nodes: { ...s.nodes, [newId]: cloned },
              groupOrders: nextGroupOrders,
            };
          }),
        };
      })
    );
    setSelectedSectionUid(secUid);
    setSelectedNodeId(newId);
    showToast("Duplicated element");
  };

  const handleDeleteNode = (secUid: string, nodeId: string) => {
    commitPages((prev) =>
      prev.map((p) => {
        if (p.id !== activePage.id) return p;
        return {
          ...p,
          sections: p.sections.map((s) => {
            if (s.uid !== secUid) return s;
            const orig = s.nodes[nodeId];
            if (!orig) return s;
            const nextGroupOrders = { ...(s.groupOrders ?? {}) };
            for (const [gk, list] of Object.entries(nextGroupOrders)) {
              if (list.includes(nodeId)) {
                nextGroupOrders[gk] = list.filter((id) => id !== nodeId);
              }
            }
            return {
              ...s,
              nodes: { ...s.nodes, [nodeId]: { ...orig, hidden: true } },
              groupOrders: nextGroupOrders,
            };
          }),
        };
      })
    );
    if (selectedSectionUid === secUid && selectedNodeId === nodeId) {
      setSelectedNodeId(null);
    }
    showToast("Element deleted");
  };

  const handleUpdateNodeStyles = (styles: Partial<NodeCustomStyles>) => {
    updateSelectedNode((node) => ({
      ...node,
      customStyles: { ...(node.customStyles ?? {}), ...styles },
    }));
  };

  const handleResetNodeStyles = () => {
    updateSelectedNode((node) => ({ ...node, customStyles: {} }));
    showToast("Reset inline styles");
  };

  const handleToggleNodeHidden = () => {
    updateSelectedNode((node) => ({ ...node, hidden: !node.hidden }));
  };

  const handleAddNodeClass = (cls: string) => {
    updateSelectedNode((node) =>
      node.classes.includes(cls) ? node : { ...node, classes: [...node.classes, cls] }
    );
  };

  const handleRemoveNodeClass = (cls: string) => {
    updateSelectedNode((node) => ({
      ...node,
      classes: node.classes.filter((c) => c !== cls),
    }));
  };

  const handleCycleVariant = (sectionUid: string, dir: -1 | 1) => {
    const order = COLOR_VARIANTS.map((v) => v.id);
    commitPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? {
              ...p,
              sections: p.sections.map((s) => {
                if (s.uid !== sectionUid) return s;
                const idx = order.indexOf(s.variant);
                const nextIdx = (idx + dir + order.length) % order.length;
                return { ...s, variant: order[nextIdx] };
              }),
            }
          : p
      )
    );
  };

  const handleShuffleVariant = (sectionUid: string) => {
    const order = COLOR_VARIANTS.map((v) => v.id);
    commitPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? {
              ...p,
              sections: p.sections.map((s) => {
                if (s.uid !== sectionUid) return s;
                const others = order.filter((v) => v !== s.variant);
                const pick = others[Math.floor(Math.random() * others.length)];
                return { ...s, variant: pick, pattern: !s.pattern };
              }),
            }
          : p
      )
    );
  };

  const handleMoveSection = (sectionUid: string, dir: -1 | 1) => {
    commitPages((prev) =>
      prev.map((p) => {
        if (p.id !== activePage.id) return p;
        const idx = p.sections.findIndex((s) => s.uid === sectionUid);
        const target = idx + dir;
        if (idx === -1 || target < 0 || target >= p.sections.length) return p;
        return { ...p, sections: arrayMove(p.sections, idx, target) };
      })
    );
  };

  const handleToggleConnected = (sectionUid: string) => {
    commitPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? {
              ...p,
              sections: p.sections.map((s) =>
                s.uid === sectionUid ? { ...s, connected: !s.connected } : s
              ),
            }
          : p
      )
    );
  };

  const handleDeleteSection = (sectionUid: string) => {
    commitPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? { ...p, sections: p.sections.filter((s) => s.uid !== sectionUid) }
          : p
      )
    );
    if (selectedSectionUid === sectionUid) {
      setSelectedSectionUid(null);
      setSelectedNodeId(null);
    }
  };

  const handleAddPage = (name: string) => {
    const id = `page_${Math.random().toString(36).slice(2, 8)}`;
    const offsetIndex = pages.length;
    const newPage: EditorPage = {
      id,
      name,
      title: name,
      gridX: 40 + offsetIndex * 1460,
      gridY: 40,
      sections: [
        createSectionInstance("flex-navigation"),
        createSectionInstance("flex-features-grid"),
      ],
    };
    commitPages((prev) => [...prev, newPage]);
    setActivePageId(id);
    setSelectedSectionUid(null);
    setSelectedNodeId(null);
    fireShuffleConfetti();
    showToast(`Created page ${name}`);
  };

  const handleDuplicatePage = (pageId: string) => {
    const src = pages.find((p) => p.id === pageId);
    if (!src) return;
    const baseName = src.name.replace(/\.html$/i, "");
    const copyId = `page_${Math.random().toString(36).slice(2, 8)}`;
    const copy: EditorPage = {
      id: copyId,
      name: `${baseName}-copy.html`,
      title: `${src.title} Copy`,
      gridX: (src.gridX ?? 40) + 1460,
      gridY: src.gridY ?? 40,
      sections: src.sections.map((s) => ({
        ...s,
        uid: `sec_${Math.random().toString(36).slice(2, 9)}`,
      })),
    };
    commitPages((prev) => [...prev, copy]);
    setActivePageId(copyId);
    showToast(`Duplicated ${src.name}`);
  };

  const handleDeletePage = (pageId: string) => {
    if (pages.length <= 1) return;
    const remaining = pages.filter((p) => p.id !== pageId);
    commitPages(() => remaining);
    setActivePageId(remaining[0].id);
    setSelectedSectionUid(null);
    setSelectedNodeId(null);
  };

  const handleMovePagePosition = (pageId: string, x: number, y: number) => {
    setHistory((prevHist) => {
      const next = [...prevHist];
      next[historyIdx] = next[historyIdx].map((p) =>
        p.id === pageId ? { ...p, gridX: x, gridY: y } : p
      );
      return next;
    });
  };

  const handleAutoArrangePages = () => {
    const step = device === "mobile" ? 460 : device === "tablet" ? 860 : 1460;
    commitPages((prev) =>
      prev.map((p, idx) => ({
        ...p,
        gridX: 40 + (idx % 3) * step,
        gridY: 40 + Math.floor(idx / 3) * 1060,
      }))
    );
    showToast("Auto-arranged all pages");
  };

  const handleExportProject = () => {
    const extMap: Record<ExportFormat, string> = {
      tsx: "tsx",
      jsx: "jsx",
      html: "html",
      pug: "pug",
      laravel: "blade.php",
      symfony: "html.twig",
    };
    const ext = extMap[exportFormat];
    const code = `// Exported from Shuffle Editor (${exportFormat.toUpperCase()} via ${exportProvider.toUpperCase()})\n// Page: ${activePage.name}\n\nexport default function Page() {\n  return (\n    <main>\n${activePage.sections
      .map(
        (s) =>
          `      {/* ${s.title} (${s.componentId}) */}\n      <section data-variant="${s.variant}">\n${Object.values(
            s.nodes
          )
            .map(
              (n) =>
                `        <${n.tag.toLowerCase()} className="${n.classes.join(" ")}">${n.text}</${n.tag.toLowerCase()}>`
            )
            .join("\n")}\n      </section>`
      )
      .join("\n")}\n    </main>\n  );\n}\n`;

    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activePage.name.replace(/\.html$/i, "")}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    fireShuffleConfetti();
    showToast(`Exported ${activePage.name.replace(/\.html$/i, "")}.${ext}`);
  };

  // Opens real Next.js /preview route in a new tab (live Tailwind CSS + Poppins + assets!)
  const handlePreviewNewTab = () => {
    try {
      const snap: PersistedProjectSnapshot = {
        pages,
        activePageId,
        styleTheme,
        updatedAt: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snap));
    } catch {
      // ignore
    }
    window.open(`/preview?page=${encodeURIComponent(activePage.name)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div
        className={`relative flex h-screen w-full overflow-hidden transition-colors duration-150 ${
          theme === "dark" ? "dark-mode bg-[#131313] text-[#DFDFDF]" : "bg-[#F4F5F7] text-[#212529]"
        }`}
      >
        {/* Mobile Resolution Guard (< 768px) */}
        <MobileResolutionGuard />

        {showClickAnywhereHint && viewMode === "browser" && (
          <div
            onClick={() => setShowClickAnywhereHint(false)}
            className="pointer-events-auto fixed bottom-[56px] left-[300px] z-40 cursor-pointer animate-fade-in"
          >
            <Image
              src="/assets/info/click-anywhere.svg"
              alt="Click anywhere to edit"
              width={210}
              height={72}
              unoptimized
            />
          </div>
        )}

        {/* Left Column: Brand + Flex UI Catalog (hover-to-open!) + CTAs */}
        <LeftSidebar
          theme={theme}
          viewMode={viewMode}
          activeCategory={activeCategory}
          onHoverCategory={(cat) => {
            if (viewMode !== "browser") return;
            cancelHoverClose();
            setActiveCategory(cat);
          }}
          onSelectCategory={(cat) => {
            if (viewMode !== "browser") return;
            cancelHoverClose();
            setActiveCategory((curr) => (curr === cat ? null : cat));
          }}
          onLeaveSidebar={scheduleHoverClose}
          onBackToBrowser={() => setViewMode("browser")}
          onOpenLibraryModal={() => setActiveModal("library")}
        />

        {/* Slide-Out Component Library Drawer (opens automatically on hover!) */}
        <ComponentDrawer
          theme={theme}
          activeCategory={viewMode === "browser" ? activeCategory : null}
          categoryLabel={activeCategoryLabel}
          onMouseEnterDrawer={cancelHoverClose}
          onMouseLeaveDrawer={scheduleHoverClose}
          onClose={() => setActiveCategory(null)}
          onInsertTemplate={handleInsertTemplate}
        />

        {/* Center Column: Top Toolbar + Browser/Grid Canvas + Bottom Breadcrumbs */}
        <main id="main" className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <TopToolbar
            theme={theme}
            onChangeTheme={setTheme}
            viewMode={viewMode}
            onChangeViewMode={(mode) => {
              setViewMode(mode);
              if (mode === "grid") setActiveCategory(null);
            }}
            exportFormat={exportFormat}
            onChangeExportFormat={setExportFormat}
            exportProvider={exportProvider}
            onChangeExportProvider={setExportProvider}
            onExportProject={handleExportProject}
            onPreviewNewTab={handlePreviewNewTab}
            historyCount={history.length}
            onRestoreInitial={() => {
              setHistory([INITIAL_PAGES]);
              setHistoryIdx(0);
              setActivePageId(INITIAL_PAGES[0].id);
              setStyleTheme(DEFAULT_STYLE_THEME);
              setSelectedSectionUid(null);
              setSelectedNodeId(null);
              showToast("Restored initial Flex template");
            }}
          />

          {viewMode === "browser" ? (
            <BrowserFrame
              theme={theme}
              pages={pages}
              activePage={activePage}
              device={device}
              dragModeEnabled={dragModeEnabled}
              isDraggingFromCatalog={activeDragCatalogItem !== null}
              selectedSectionUid={selectedSectionUid}
              selectedNodeId={selectedNodeId}
              styleTheme={styleTheme}
              onSelectPage={(pid) => {
                setActivePageId(pid);
                setSelectedSectionUid(null);
                setSelectedNodeId(null);
              }}
              onAddPage={handleAddPage}
              onDuplicatePage={handleDuplicatePage}
              onDeletePage={handleDeletePage}
              onChangeDevice={setDevice}
              onSelectNode={(secUid, nodeId) => {
                setSelectedSectionUid(secUid);
                setSelectedNodeId(nodeId);
                setShowClickAnywhereHint(false);
              }}
              onClearSelection={() => {
                setSelectedSectionUid(null);
                setSelectedNodeId(null);
              }}
              onToggleDragMode={() => {
                setDragModeEnabled((v) => {
                  const next = !v;
                  showToast(next ? "Drag mode enabled — drag sections to reorder" : "Drag mode disabled");
                  return next;
                });
              }}
              onCycleVariant={handleCycleVariant}
              onShuffleVariant={handleShuffleVariant}
              onMoveSection={handleMoveSection}
              onOpenHtmlEditor={(uid) => {
                setHtmlSectionUid(uid);
                setActiveModal("html");
              }}
              onToggleConnected={handleToggleConnected}
              onDeleteSection={handleDeleteSection}
              onOpenHeadersDrawer={() => setActiveCategory("headers")}
              onUpdateNodeText={(secUid, nodeId, text) => handleUpdateNodeText(text, secUid, nodeId)}
              onDuplicateNode={handleDuplicateNode}
              onDeleteNode={handleDeleteNode}
            />
          ) : (
            <PagesGridView
              theme={theme}
              pages={pages}
              activePageId={activePage.id}
              device={device}
              styleTheme={styleTheme}
              zoomTrigger={gridZoomTrigger}
              onChangeDevice={setDevice}
              onSelectPage={setActivePageId}
              onEditInBrowser={(pid) => {
                setActivePageId(pid);
                setViewMode("browser");
              }}
              onAddPage={handleAddPage}
              onMovePagePosition={handleMovePagePosition}
              onAutoArrangePages={handleAutoArrangePages}
            />
          )}

          {viewMode === "browser" && (
            <BottomBreadcrumbs
              theme={theme}
              selectedNode={selectedNode}
              sections={activePage.sections}
              selectedSectionUid={selectedSectionUid}
              canUndo={canUndo}
              canRedo={canRedo}
              onUndo={handleUndo}
              onRedo={handleRedo}
              onClearSelection={() => {
                setSelectedSectionUid(null);
                setSelectedNodeId(null);
              }}
              onSelectElement={(secUid, nodeId) => {
                setSelectedSectionUid(secUid);
                setSelectedNodeId(nodeId);
              }}
            />
          )}
        </main>

        {/* Right Column: Full 11-Panel Inspector OR Exact Grid View Active Page Panel */}
        <RightInspector
          theme={theme}
          viewMode={viewMode}
          activePage={activePage}
          canDeletePage={pages.length > 1}
          selectedNode={selectedNode}
          onClearSelection={() => {
            setSelectedSectionUid(null);
            setSelectedNodeId(null);
          }}
          onUpdateNodeText={handleUpdateNodeText}
          onUpdateNodeStyles={handleUpdateNodeStyles}
          onResetNodeStyles={handleResetNodeStyles}
          onToggleNodeHidden={handleToggleNodeHidden}
          onAddNodeClass={handleAddNodeClass}
          onRemoveNodeClass={handleRemoveNodeClass}
          onEditInBrowser={() => setViewMode("browser")}
          onZoomToPage={() => setGridZoomTrigger((n) => n + 1)}
          onOpenInNewTab={handlePreviewNewTab}
          onOpenPageSettings={() => setActiveModal("change-styles")}
          onDuplicatePage={() => handleDuplicatePage(activePage.id)}
          onDeletePage={() => handleDeletePage(activePage.id)}
        />

        {/* All Radix Dialog Modals */}
        <EditorModals
          theme={theme}
          activeModal={activeModal}
          onClose={() => setActiveModal(null)}
          activePage={activePage}
          styleTheme={styleTheme}
          onUpdateStyleTheme={setStyleTheme}
          htmlSection={htmlSection}
        />

        {/* Floating Toast Notification */}
        {toastMessage && (
          <div className="animate-dropdown-in fixed bottom-12 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-[#161E2E] px-4 py-2 text-[12.5px] font-medium text-white shadow-lg">
            {toastMessage}
          </div>
        )}
      </div>

      {/* dnd-kit Drag Overlay */}
      <DragOverlay>
        {activeDragCatalogItem ? (
          <div className="w-[300px] overflow-hidden rounded-xl border-2 border-[#3758F9] bg-white shadow-2xl">
            <Image
              src={activeDragCatalogItem.previewImage}
              alt={activeDragCatalogItem.title}
              width={300}
              height={168}
              unoptimized
              className="h-auto w-full object-cover"
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
