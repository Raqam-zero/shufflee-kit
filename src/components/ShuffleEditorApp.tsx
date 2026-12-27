"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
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

const DEFAULT_STYLE_THEME: StyleThemeConfig = {
  accentHex: "#22C55E",
  accentHoverHex: "#16A34A",
  accentTintHex: "#DCFCE7",
  buttonRadius: "6px",
  headingScale: "normal",
};

type ActiveModal =
  | null
  | "onboarding"
  | "change-styles"
  | "tools"
  | "html"
  | "ai-agent"
  | "account"
  | "library";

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

  const [styleTheme, setStyleTheme] = useState<StyleThemeConfig>(DEFAULT_STYLE_THEME);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [htmlSectionUid, setHtmlSectionUid] = useState<string | null>(null);
  const [activeDragCatalogItem, setActiveDragCatalogItem] = useState<CatalogTemplate | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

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

  // Keyboard shortcuts (Undo / Redo / Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCategory(null);
        setSelectedNodeId(null);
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

  // dnd-kit sensors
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
          p.id === activePage.id
            ? { ...p, sections: [...p.sections, created] }
            : p
        )
      );
      setActiveCategory(null);
      showToast(`Added "${tpl.title}" to ${activePage.name}`);
    },
    [activePage.id, activePage.name, commitPages, showToast]
  );

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current;
    if (data?.type === "catalog-item" && data.template) {
      setActiveDragCatalogItem(data.template as CatalogTemplate);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragCatalogItem(null);

    if (!over) return;

    // Dropping a new component from ComponentDrawer onto the canvas
    if (String(active.id).startsWith("catalog:")) {
      const tpl = active.data.current?.template as CatalogTemplate | undefined;
      if (tpl) {
        handleInsertTemplate(tpl, tpl.variant, tpl.pattern);
      }
      return;
    }

    // Reordering existing sortable sections on the canvas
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

  const handleUpdateNodeText = (text: string) => {
    if (!selectedSectionUid || !selectedNodeId) return;
    commitPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? {
              ...p,
              sections: p.sections.map((s) =>
                s.uid === selectedSectionUid
                  ? {
                      ...s,
                      nodes: {
                        ...s.nodes,
                        [selectedNodeId]: { ...s.nodes[selectedNodeId], text },
                      },
                    }
                  : s
              ),
            }
          : p
      )
    );
  };

  const handleAddNodeClass = (cls: string) => {
    if (!selectedSectionUid || !selectedNodeId) return;
    commitPages((prev) =>
      prev.map((p) =>
        p.id === activePage.id
          ? {
              ...p,
              sections: p.sections.map((s) => {
                if (s.uid !== selectedSectionUid) return s;
                const node = s.nodes[selectedNodeId];
                if (!node || node.classes.includes(cls)) return s;
                return {
                  ...s,
                  nodes: {
                    ...s.nodes,
                    [selectedNodeId]: { ...node, classes: [...node.classes, cls] },
                  },
                };
              }),
            }
          : p
      )
    );
  };

  const handleRemoveNodeClass = (cls: string) => {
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
                  nodes: {
                    ...s.nodes,
                    [selectedNodeId]: {
                      ...node,
                      classes: node.classes.filter((c) => c !== cls),
                    },
                  },
                };
              }),
            }
          : p
      )
    );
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
    const newPage: EditorPage = {
      id,
      name,
      title: name,
      sections: [
        createSectionInstance("flex-navigation"),
        createSectionInstance("flex-features-grid"),
      ],
    };
    commitPages((prev) => [...prev, newPage]);
    setActivePageId(id);
    setSelectedSectionUid(null);
    setSelectedNodeId(null);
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

  const handleApplyAiPreset = (preset: "saas" | "fintech" | "agency") => {
    const map = {
      saas: {
        badge: "HEADER",
        heading: "A small business is only as good as its tools.",
        subtitle:
          "We’re different. Flex is the only saas business platform that lets you run your business on one platform, seamlessly across all digital channels.",
        accentHex: "#22C55E",
        accentHoverHex: "#16A34A",
        accentTintHex: "#DCFCE7",
        variant: "white" as ColorVariant,
      },
      fintech: {
        badge: "TREASURY OS",
        heading: "Modern finance built for ambitious teams.",
        subtitle:
          "Automate payouts, issue multi-currency virtual cards, and track real-time cash flow from one unified dashboard.",
        accentHex: "#3758F9",
        accentHoverHex: "#2847E0",
        accentTintHex: "#EEF2FF",
        variant: "dark" as ColorVariant,
      },
      agency: {
        badge: "CREATIVE STUDIO",
        heading: "Design systems that ship at startup speed.",
        subtitle:
          "Partner with senior product engineers to transform Figma concepts into high-converting Next.js experiences.",
        accentHex: "#6366F1",
        accentHoverHex: "#4F46E5",
        accentTintHex: "#E0E7FF",
        variant: "white" as ColorVariant,
      },
    }[preset];

    setStyleTheme((prev) => ({
      ...prev,
      accentHex: map.accentHex,
      accentHoverHex: map.accentHoverHex,
      accentTintHex: map.accentTintHex,
    }));

    commitPages((prev) =>
      prev.map((p) => {
        if (p.id !== activePage.id || p.sections.length === 0) return p;
        const first = p.sections[0];
        const updatedFirst = {
          ...first,
          variant: map.variant,
          nodes: {
            ...first.nodes,
            ...(first.nodes.badge ? { badge: { ...first.nodes.badge, text: map.badge } } : {}),
            ...(first.nodes.heading ? { heading: { ...first.nodes.heading, text: map.heading } } : {}),
            ...(first.nodes.subtitle ? { subtitle: { ...first.nodes.subtitle, text: map.subtitle } } : {}),
          },
        };
        return { ...p, sections: [updatedFirst, ...p.sections.slice(1)] };
      })
    );
    showToast(`Applied AI "${preset}" preset`);
  };

  const handleExportProject = () => {
    const ext = exportFormat === "html" ? "html" : exportFormat;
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
    showToast(`Exported ${activePage.name.replace(/\.html$/i, "")}.${ext}`);
  };

  const handlePreviewNewTab = () => {
    const htmlDoc = `<!doctype html><html><head><meta charset="utf-8"/><title>${activePage.title}</title><script src="https://cdn.tailwindcss.com"></script></head><body class="font-sans bg-white">${activePage.sections
      .map(
        (s) =>
          `<section class="p-12 border-b">${Object.values(s.nodes)
            .map((n) => `<${n.tag.toLowerCase()} class="${n.classes.join(" ")}">${n.text}</${n.tag.toLowerCase()}>`)
            .join("")}</section>`
      )
      .join("")}</body></html>`;
    const blob = new Blob([htmlDoc], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div
        className={`flex h-screen w-full overflow-hidden transition-colors duration-150 ${
          theme === "dark" ? "dark-mode bg-[#131313] text-[#DFDFDF]" : "bg-[#F4F5F7] text-[#212529]"
        }`}
      >
        {/* Mobile Resolution Guard (< 768px) */}
        <MobileResolutionGuard />

        {/* Left Column: Brand + Flex UI Catalog + CTAs */}
        <LeftSidebar
          theme={theme}
          activeCategory={activeCategory}
          onSelectCategory={(cat) =>
            setActiveCategory((curr) => (curr === cat ? null : cat))
          }
          onOpenCreateAccount={() => setActiveModal("account")}
          onOpenAiAgent={() => setActiveModal("ai-agent")}
          onOpenChangeStyles={() => setActiveModal("change-styles")}
          onOpenLibraryModal={() => setActiveModal("library")}
        />

        {/* Slide-Out Component Library Drawer */}
        <ComponentDrawer
          theme={theme}
          activeCategory={activeCategory}
          categoryLabel={activeCategoryLabel}
          onClose={() => setActiveCategory(null)}
          onInsertTemplate={handleInsertTemplate}
          onOpenCreateAccount={() => setActiveModal("account")}
        />

        {/* Center Column: Top Toolbar + Browser/Grid Canvas + Bottom Breadcrumbs */}
        <main
          id="main"
          className="flex min-w-0 flex-1 flex-col overflow-hidden"
        >
          <TopToolbar
            theme={theme}
            onChangeTheme={setTheme}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            exportFormat={exportFormat}
            onChangeExportFormat={setExportFormat}
            exportProvider={exportProvider}
            onChangeExportProvider={setExportProvider}
            onOpenTools={() => setActiveModal("tools")}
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
            />
          ) : (
            <PagesGridView
              theme={theme}
              pages={pages}
              activePageId={activePage.id}
              styleTheme={styleTheme}
              onSelectPage={setActivePageId}
              onEditInBrowser={(pid) => {
                setActivePageId(pid);
                setViewMode("browser");
              }}
              onAddPage={handleAddPage}
            />
          )}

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
        </main>

        {/* Right Column: Inspector Sidebar */}
        <RightInspector
          theme={theme}
          viewMode={viewMode}
          activePage={activePage}
          selectedNode={selectedNode}
          onClearSelection={() => {
            setSelectedSectionUid(null);
            setSelectedNodeId(null);
          }}
          onUpdateNodeText={handleUpdateNodeText}
          onAddNodeClass={handleAddNodeClass}
          onRemoveNodeClass={handleRemoveNodeClass}
          onOpenAiAgent={() => setActiveModal("ai-agent")}
          onEditInBrowser={() => setViewMode("browser")}
          onDuplicatePage={() => handleDuplicatePage(activePage.id)}
        />

        {/* All Radix Dialog Modals */}
        <EditorModals
          theme={theme}
          activeModal={activeModal}
          onClose={() => setActiveModal(null)}
          styleTheme={styleTheme}
          onUpdateStyleTheme={setStyleTheme}
          htmlSection={htmlSection}
          exportFormat={exportFormat}
          onApplyAiPreset={handleApplyAiPreset}
          onTriggerDownload={handleExportProject}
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
          <div className="w-[280px] overflow-hidden rounded-xl border-2 border-[#3758F9] bg-white shadow-2xl">
            <Image
              src={activeDragCatalogItem.previewImage}
              alt={activeDragCatalogItem.title}
              width={280}
              height={158}
              unoptimized
              className="h-auto w-full object-cover"
            />
            <div className="bg-[#3758F9] px-3 py-1.5 text-[12px] font-semibold text-white">
              {activeDragCatalogItem.title}
            </div>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
