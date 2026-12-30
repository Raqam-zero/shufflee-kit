"use client";

import React, { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CloseModalIcon } from "@/components/icons/ShuffleIcons";
import {
  exportProjectsBundleJson,
  FULL_GYM_CATEGORIES,
  generateDistinctWebsites,
  getCategoriesFromConfig,
  ProjectSiteInputSpec,
} from "@/lib/siteGenerator";
import { FONT_PAIRINGS } from "@/lib/tokens";
import { CreateProjectInput } from "@/store/useEditorStore";
import {
  EditorThemeMode,
  ShuffleProject,
  SiteConfig,
} from "@/types/shufflekit";

const DEFAULT_BATCH_NAMES = [
  "IronPulse",
  "Nova Strength",
  "Apex Barbell",
  "Kinetic Club",
  "Veloce Boxing",
  "Terra Form",
  "Obsidian Athletics",
  "Summit Conditioning",
  "Pulse Forge",
  "Titan Foundry",
  "Metro Barbell",
  "Zenith Athletic",
] as const;

function buildInitialSpecs(count: number): ProjectSiteInputSpec[] {
  return Array.from({ length: count }, (_, idx) => ({
    name: DEFAULT_BATCH_NAMES[idx] ?? `Club ${idx + 1}`,
    tagline: "",
    location: "",
  }));
}

function getFontName(fontId: string): string {
  return FONT_PAIRINGS.find((f) => f.id === fontId)?.name ?? fontId;
}

function SparklesSvg({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 1.75L10.65 6.35L15.25 8L10.65 9.65L9 14.25L7.35 9.65L2.75 8L7.35 6.35L9 1.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14.25 12.25L14.9 14.1L16.75 14.75L14.9 15.4L14.25 17.25L13.6 15.4L11.75 14.75L13.6 14.1L14.25 12.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

function RefreshSvg({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M13.25 6.25A5.5 5.5 0 0 0 3.7 4.4L2.5 5.6M2.5 2.75V5.6H5.35M2.75 9.75A5.5 5.5 0 0 0 12.3 11.6L13.5 10.4M13.5 13.25V10.4H10.65"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FolderSvg({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M2.25 5.25C2.25 4.42157 2.92157 3.75 3.75 3.75H7.05C7.42 3.75 7.77 3.91 8.01 4.19L8.99 5.31C9.23 5.59 9.58 5.75 9.95 5.75H14.25C15.0784 5.75 15.75 6.42157 15.75 7.25V13.25C15.75 14.0784 15.0784 14.75 14.25 14.75H3.75C2.92157 14.75 2.25 14.0784 2.25 13.25V5.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. New / Edit Project Details Modal                                         */
/* -------------------------------------------------------------------------- */

interface ProjectFormBodyProps {
  theme: EditorThemeMode;
  editingProject: ShuffleProject | null;
  hasCanvasSections: boolean;
  onClose: () => void;
  onSaveCreate: (input: CreateProjectInput) => void;
  onSaveEdit: (projectId: string, details: ProjectSiteInputSpec) => void;
}

function ProjectFormBody({
  theme,
  editingProject,
  hasCanvasSections,
  onClose,
  onSaveCreate,
  onSaveEdit,
}: ProjectFormBodyProps) {
  const isDark = theme === "dark";
  const isEdit = editingProject !== null;

  const [name, setName] = useState(
    editingProject ? editingProject.name : ""
  );
  const [tagline, setTagline] = useState(
    editingProject ? editingProject.config.content.tagline : ""
  );
  const [location, setLocation] = useState(
    editingProject
      ? editingProject.meta?.location ?? editingProject.config.content.footerAddress
      : ""
  );
  const [email, setEmail] = useState(
    editingProject ? editingProject.config.content.footerEmail : ""
  );
  const [headline, setHeadline] = useState(
    editingProject ? editingProject.config.content.heroHeadline : ""
  );
  const [notes, setNotes] = useState(
    editingProject ? editingProject.meta?.notes ?? "" : ""
  );
  const [starterMode, setStarterMode] = useState<
    "current" | "full-template" | "empty"
  >(hasCanvasSections ? "current" : "full-template");
  const [error, setError] = useState<string | null>(null);

  const inputCls = isDark
    ? "w-full rounded-[10px] border border-[#323232] bg-[#141414] px-3 py-2 text-[13px] text-[#E5E5E5] placeholder:text-[#6B7280] focus:border-[#3758F9] focus:outline-none"
    : "w-full rounded-[10px] border border-[#CBD5E1] bg-white px-3 py-2 text-[13px] text-[#161E2E] placeholder:text-[#94A3B8] focus:border-[#3758F9] focus:outline-none";

  const labelCls = `mb-1 block text-[12px] font-semibold ${
    isDark ? "text-[#CBD5E1]" : "text-[#334155]"
  }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter a project / website name.");
      return;
    }
    const spec: ProjectSiteInputSpec = {
      name: name.trim(),
      tagline: tagline.trim(),
      location: location.trim(),
      email: email.trim(),
      headline: headline.trim(),
      notes: notes.trim(),
    };
    if (isEdit && editingProject) {
      onSaveEdit(editingProject.id, spec);
    } else {
      onSaveCreate({
        ...spec,
        starterMode,
      });
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="project-name-input" className={labelCls}>
            Project / Brand Name *
          </label>
          <input
            id="project-name-input"
            data-testid="project-name-input"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            placeholder="e.g. Apex Athletic Club"
            className={inputCls}
            autoFocus
          />
        </div>
        <div>
          <label htmlFor="project-tagline-input" className={labelCls}>
            Tagline / Specialty
          </label>
          <input
            id="project-tagline-input"
            data-testid="project-tagline-input"
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="e.g. 24/7 Strength & Recovery Lab"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="project-location-input" className={labelCls}>
            Location / City
          </label>
          <input
            id="project-location-input"
            data-testid="project-location-input"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Riyadh, KSA"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="project-email-input" className={labelCls}>
            Contact Email
          </label>
          <input
            id="project-email-input"
            data-testid="project-email-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hello@brand.fit"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="project-headline-input" className={labelCls}>
          Hero Headline
        </label>
        <input
          id="project-headline-input"
          data-testid="project-headline-input"
          type="text"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          placeholder="Optional custom hero headline (auto-generated if empty)"
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="project-notes-input" className={labelCls}>
          Project Notes / Target Specs
        </label>
        <textarea
          id="project-notes-input"
          data-testid="project-notes-input"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Client brief, dark/light preference, required branches, or prompt notes..."
          className={inputCls}
        />
      </div>

      {!isEdit && (
        <div>
          <span className={labelCls}>Starting Page Sections</span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(
              [
                {
                  id: "full-template",
                  title: "Full 12-Section",
                  desc: "Header to Footer layout ready to customize",
                },
                {
                  id: "current",
                  title: "Copy Canvas",
                  desc: `Clone current sections (${hasCanvasSections ? "active" : "empty"})`,
                },
                {
                  id: "empty",
                  title: "Blank Canvas",
                  desc: "Start clean and drag from sidebar",
                },
              ] as const
            ).map((opt) => {
              const selected = starterMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStarterMode(opt.id)}
                  className={`rounded-[11px] border p-3 text-left transition-all ${
                    selected
                      ? "border-[#3758F9] bg-[#3758F9]/10"
                      : isDark
                      ? "border-[#2D2D2D] bg-[#171717] hover:border-[#404040]"
                      : "border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]"
                  }`}
                >
                  <div className="text-[12.5px] font-semibold">{opt.title}</div>
                  <div
                    className={`mt-0.5 text-[11px] leading-snug ${
                      isDark ? "text-[#94A3B8]" : "text-[#64748B]"
                    }`}
                  >
                    {opt.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {error && <p className="text-[12px] font-medium text-red-500">{error}</p>}

      <div className="flex items-center justify-end gap-2.5 pt-2">
        <button
          type="button"
          onClick={onClose}
          className={`h-[38px] rounded-[10px] border px-4 text-[13px] font-medium transition-colors ${
            isDark
              ? "border-[#323232] text-[#CBD5E1] hover:bg-white/5"
              : "border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]"
          }`}
        >
          Cancel
        </button>
        <button
          type="submit"
          data-testid="save-project-btn"
          className="h-[38px] rounded-[10px] bg-[#3758F9] px-5 text-[13px] font-semibold text-white shadow-[0_2px_8px_rgba(55,88,249,0.28)] transition-colors hover:bg-[#2847E0]"
        >
          {isEdit ? "Save Project Details" : "Create Project"}
        </button>
      </div>
    </form>
  );
}

export interface ProjectDetailsModalProps {
  theme: EditorThemeMode;
  open: boolean;
  editingProject: ShuffleProject | null;
  hasCanvasSections: boolean;
  onClose: () => void;
  onCreateProject: (input: CreateProjectInput) => void;
  onUpdateProjectDetails: (
    projectId: string,
    details: ProjectSiteInputSpec
  ) => void;
}

export function ProjectDetailsModal({
  theme,
  open,
  editingProject,
  hasCanvasSections,
  onClose,
  onCreateProject,
  onUpdateProjectDetails,
}: ProjectDetailsModalProps) {
  const isDark = theme === "dark";
  const surfaceCls = isDark
    ? "bg-[#1D1D1D] text-[#DFDFDF] border border-[#2E2E2E]"
    : "bg-white text-[#161E2E]";

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-[#0F172A]/50 backdrop-blur-[5px] animate-fade-in" />
        <Dialog.Content
          data-testid="project-details-modal"
          className={`animate-modal-in fixed left-1/2 top-1/2 z-[80] max-h-[90vh] w-[92vw] max-w-[640px] overflow-y-auto rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
        >
          <div className="mb-4 flex items-start justify-between">
            <div>
              <Dialog.Title className="text-[19px] font-bold">
                {editingProject ? "Edit Project Details" : "New Project"}
              </Dialog.Title>
              <Dialog.Description
                className={`mt-0.5 text-[13px] ${
                  isDark ? "text-[#A3A3A3]" : "text-[#536387]"
                }`}
              >
                {editingProject
                  ? "Update branding details, contact info, and notes for this project."
                  : "Set up a named project workspace with custom details and starter sections."}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close"
                className="rounded-lg p-1 text-[#64748B] hover:bg-black/5"
              >
                <CloseModalIcon />
              </button>
            </Dialog.Close>
          </div>

          <ProjectFormBody
            key={editingProject ? `edit_${editingProject.id}` : `new_${open}`}
            theme={theme}
            editingProject={editingProject}
            hasCanvasSections={hasCanvasSections}
            onClose={onClose}
            onSaveCreate={onCreateProject}
            onSaveEdit={onUpdateProjectDetails}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Generate Multiple Unique Websites Modal                                  */
/* -------------------------------------------------------------------------- */

export interface GenerateWebsitesModalProps {
  theme: EditorThemeMode;
  open: boolean;
  currentConfig: SiteConfig;
  projects: ShuffleProject[];
  onClose: () => void;
  onGenerateBatch: (
    generated: ShuffleProject[],
    replaceBatch: boolean
  ) => void;
  onOpenProject: (projectId: string) => void;
  onPreviewProject: (projectId: string) => void;
  onRerollProject: (projectId: string) => void;
  onNotify: (msg: string) => void;
}

export function GenerateWebsitesModal({
  theme,
  open,
  currentConfig,
  projects,
  onClose,
  onGenerateBatch,
  onOpenProject,
  onPreviewProject,
  onRerollProject,
  onNotify,
}: GenerateWebsitesModalProps) {
  const isDark = theme === "dark";
  const [siteCount, setSiteCount] = useState(6);
  const [specs, setSpecs] = useState<ProjectSiteInputSpec[]>(() =>
    buildInitialSpecs(6)
  );
  const [bulkPasteOpen, setBulkPasteOpen] = useState(false);
  const [bulkPasteText, setBulkPasteText] = useState("");
  const [blueprintMode, setBlueprintMode] = useState<"full-12" | "current">(
    currentConfig.sections.length > 0 ? "current" : "full-12"
  );
  const [varyOrder, setVaryOrder] = useState(true);
  const [replaceBatch, setReplaceBatch] = useState(false);
  const [lastBatchIds, setLastBatchIds] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"setup" | "gallery">("setup");

  const hasCurrentSections = currentConfig.sections.length > 0;

  const handleChangeCount = (nextCount: number) => {
    const clamped = Math.max(2, Math.min(12, nextCount));
    setSiteCount(clamped);
    setSpecs((prev) => {
      const next: ProjectSiteInputSpec[] = [];
      for (let i = 0; i < clamped; i += 1) {
        if (prev[i]) {
          next.push(prev[i]);
        } else {
          next.push({
            name: DEFAULT_BATCH_NAMES[i] ?? `Club ${i + 1}`,
            tagline: "",
            location: "",
          });
        }
      }
      return next;
    });
  };

  const handleUpdateSpec = (
    idx: number,
    field: keyof ProjectSiteInputSpec,
    value: string
  ) => {
    setSpecs((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const handleApplyBulkNames = () => {
    const lines = bulkPasteText
      .split(/\r?\n|,/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 12);
    if (lines.length === 0) return;
    const targetCount = Math.max(2, lines.length);
    setSiteCount(targetCount);
    setSpecs(
      Array.from({ length: targetCount }, (_, i) => ({
        name: lines[i] ?? DEFAULT_BATCH_NAMES[i] ?? `Club ${i + 1}`,
        tagline: "",
        location: "",
      }))
    );
    setBulkPasteOpen(false);
  };

  const handleRunGenerate = () => {
    const normalizedSpecs = specs.map((s, idx) => ({
      ...s,
      name: s.name.trim() || `Website ${idx + 1}`,
    }));
    const categories =
      blueprintMode === "current" && hasCurrentSections
        ? getCategoriesFromConfig(currentConfig)
        : [...FULL_GYM_CATEGORIES];

    const generated = generateDistinctWebsites({
      specs: normalizedSpecs,
      categories,
      baseContent: currentConfig.content,
      varySectionOrder: varyOrder,
      startingSeed: Date.now(),
    });

    onGenerateBatch(generated, replaceBatch);
    setLastBatchIds(generated.map((g) => g.id));
    setViewMode("gallery");
  };

  const batchProjects = useMemo(() => {
    if (lastBatchIds.length === 0) return [];
    const byId = new Map(projects.map((p) => [p.id, p]));
    return lastBatchIds
      .map((id) => byId.get(id))
      .filter((p): p is ShuffleProject => Boolean(p));
  }, [lastBatchIds, projects]);

  const handleExportBatchJson = () => {
    const target = batchProjects.length > 0 ? batchProjects : projects;
    if (target.length === 0) return;
    const json = exportProjectsBundleJson(target);
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shufflekit-${target.length}-websites-bundle.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Exported ${target.length} website configs to JSON`);
  };

  const handleCopyBatchJson = () => {
    const target = batchProjects.length > 0 ? batchProjects : projects;
    if (target.length === 0) return;
    const json = exportProjectsBundleJson(target);
    navigator.clipboard?.writeText(json).catch(() => {});
    onNotify(`Copied ${target.length} website specs JSON`);
  };

  const surfaceCls = isDark
    ? "bg-[#1D1D1D] text-[#DFDFDF] border border-[#2E2E2E]"
    : "bg-white text-[#161E2E]";
  const subTextCls = isDark ? "text-[#94A3B8]" : "text-[#536387]";
  const inputCls = isDark
    ? "w-full rounded-[9px] border border-[#323232] bg-[#141414] px-2.5 py-1.5 text-[12.5px] text-[#E5E5E5] placeholder:text-[#6B7280] focus:border-[#3758F9] focus:outline-none"
    : "w-full rounded-[9px] border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-[12.5px] text-[#161E2E] placeholder:text-[#94A3B8] focus:border-[#3758F9] focus:outline-none";

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-[#0F172A]/55 backdrop-blur-[5px] animate-fade-in" />
        <Dialog.Content
          data-testid="generate-websites-modal"
          className={`animate-modal-in fixed left-1/2 top-1/2 z-[80] flex max-h-[90vh] w-[95vw] max-w-[960px] flex-col rounded-[18px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
        >
          {/* Header */}
          <div className="mb-4 flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3758F9]/12 text-[#3758F9]">
                  <SparklesSvg className="h-4 w-4" />
                </span>
                <Dialog.Title className="text-[19px] font-bold">
                  Generate Multi-Website Batch
                </Dialog.Title>
              </div>
              <Dialog.Description className={`mt-1 text-[13px] ${subTextCls}`}>
                Create multiple named websites at once — every generated site uses distinct color palettes, font pairings, section variants, and animations so none look alike.
              </Dialog.Description>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {batchProjects.length > 0 && (
                <div
                  className={`inline-flex rounded-[10px] border p-0.5 text-[12px] font-semibold ${
                    isDark
                      ? "border-[#323232] bg-[#141414]"
                      : "border-[#E2E8F0] bg-[#F8FAFC]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("setup")}
                    className={`rounded-[8px] px-3 py-1 transition-colors ${
                      viewMode === "setup"
                        ? "bg-[#3758F9] text-white"
                        : subTextCls
                    }`}
                  >
                    Setup
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("gallery")}
                    className={`rounded-[8px] px-3 py-1 transition-colors ${
                      viewMode === "gallery"
                        ? "bg-[#3758F9] text-white"
                        : subTextCls
                    }`}
                  >
                    Results ({batchProjects.length})
                  </button>
                </div>
              )}
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="rounded-lg p-1 text-[#64748B] hover:bg-black/5"
                >
                  <CloseModalIcon />
                </button>
              </Dialog.Close>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto pr-1">
            {viewMode === "setup" ? (
              <div className="space-y-5">
                {/* Count & Quick Paste */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-[14px] border p-4 ${
                    isDark
                      ? "border-[#2D2D2D] bg-[#171717]"
                      : "border-[#E2E8F0] bg-[#F8FAFC]"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[13px] font-semibold">
                      Number of websites:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {[3, 6, 9, 12].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleChangeCount(preset)}
                          className={`h-[32px] min-w-[38px] rounded-[8px] px-2.5 text-[12.5px] font-semibold transition-colors ${
                            siteCount === preset
                              ? "bg-[#3758F9] text-white"
                              : isDark
                              ? "bg-[#252525] text-[#CBD5E1] hover:bg-[#303030]"
                              : "bg-white text-[#334155] border border-[#CBD5E1] hover:bg-[#F1F5F9]"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                      <input
                        type="number"
                        min={2}
                        max={12}
                        value={siteCount}
                        data-testid="generate-count-input"
                        onChange={(e) =>
                          handleChangeCount(Number(e.target.value) || 2)
                        }
                        aria-label="Custom website count"
                        className={`h-[32px] w-[58px] rounded-[8px] border px-2 text-center text-[12.5px] font-semibold ${
                          isDark
                            ? "border-[#363636] bg-[#141414] text-white"
                            : "border-[#CBD5E1] bg-white text-[#161E2E]"
                        }`}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBulkPasteOpen((v) => !v)}
                    className={`rounded-[9px] border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                      isDark
                        ? "border-[#363636] bg-[#222222] text-[#CBD5E1] hover:bg-[#2B2B2B]"
                        : "border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F1F5F9]"
                    }`}
                  >
                    {bulkPasteOpen ? "Hide Paste Box" : "Paste Names List"}
                  </button>
                </div>

                {bulkPasteOpen && (
                  <div
                    className={`rounded-[12px] border p-3.5 ${
                      isDark
                        ? "border-[#2D2D2D] bg-[#151515]"
                        : "border-[#CBD5E1] bg-[#F8FAFC]"
                    }`}
                  >
                    <label className="mb-1.5 block text-[12px] font-semibold">
                      Enter website names (one per line or comma-separated):
                    </label>
                    <textarea
                      rows={3}
                      value={bulkPasteText}
                      onChange={(e) => setBulkPasteText(e.target.value)}
                      placeholder={"IronPulse\nNova Strength\nApex Barbell\nKinetic Club\nVeloce Boxing\nTerra Form"}
                      className={inputCls}
                    />
                    <div className="mt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={handleApplyBulkNames}
                        className="rounded-[8px] bg-[#3758F9] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#2847E0]"
                      >
                        Apply Names
                      </button>
                    </div>
                  </div>
                )}

                {/* Per-Site Name & Details Grid */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[13px] font-semibold">
                      Website Names &amp; Details ({specs.length})
                    </span>
                    <span className={`text-[11.5px] ${subTextCls}`}>
                      Each row becomes an independent project with distinct visuals
                    </span>
                  </div>
                  <div className="grid max-h-[250px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                    {specs.map((spec, idx) => (
                      <div
                        key={`gen-row-${idx}`}
                        className={`flex items-center gap-2 rounded-[11px] border p-2.5 ${
                          isDark
                            ? "border-[#2B2B2B] bg-[#161616]"
                            : "border-[#E2E8F0] bg-[#FAFAFA]"
                        }`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#3758F9]/12 text-[11px] font-bold text-[#3758F9]">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          data-testid={`generate-site-name-${idx}`}
                          value={spec.name}
                          onChange={(e) =>
                            handleUpdateSpec(idx, "name", e.target.value)
                          }
                          placeholder={`Website ${idx + 1} name`}
                          className={inputCls}
                        />
                        <input
                          type="text"
                          value={spec.location ?? ""}
                          onChange={(e) =>
                            handleUpdateSpec(idx, "location", e.target.value)
                          }
                          placeholder="City (opt)"
                          className={`${inputCls} max-w-[115px]`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Blueprint & Uniqueness Settings */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div
                    className={`rounded-[12px] border p-3.5 ${
                      isDark
                        ? "border-[#2B2B2B] bg-[#171717]"
                        : "border-[#E2E8F0] bg-[#F8FAFC]"
                    }`}
                  >
                    <div className="mb-2 text-[12.5px] font-semibold">
                      Section Blueprint
                    </div>
                    <div className="space-y-2">
                      <label className="flex cursor-pointer items-start gap-2.5 text-[12px]">
                        <input
                          type="radio"
                          name="blueprintMode"
                          checked={blueprintMode === "full-12"}
                          onChange={() => setBlueprintMode("full-12")}
                          className="mt-0.5 accent-[#3758F9]"
                        />
                        <span>
                          <strong className="block">Full 12-Section Structure</strong>
                          <span className={subTextCls}>
                            Header, Hero, Services, Overview, Before/After, Trainers, Branches, Testimonials, Pricing, FAQ, Trial CTA, Footer
                          </span>
                        </span>
                      </label>
                      <label className="flex cursor-pointer items-start gap-2.5 text-[12px]">
                        <input
                          type="radio"
                          name="blueprintMode"
                          checked={blueprintMode === "current"}
                          onChange={() => setBlueprintMode("current")}
                          disabled={!hasCurrentSections}
                          className="mt-0.5 accent-[#3758F9]"
                        />
                        <span className={!hasCurrentSections ? "opacity-50" : ""}>
                          <strong className="block">
                            Follow Current Canvas ({currentConfig.sections.length} sections)
                          </strong>
                          <span className={subTextCls}>
                            Keeps your current canvas categories and swaps every site to distinct variants
                          </span>
                        </span>
                      </label>
                    </div>
                  </div>

                  <div
                    className={`rounded-[12px] border p-3.5 ${
                      isDark
                        ? "border-[#2B2B2B] bg-[#171717]"
                        : "border-[#E2E8F0] bg-[#F8FAFC]"
                    }`}
                  >
                    <div className="mb-2 text-[12.5px] font-semibold">
                      Anti-Similarity Engine
                    </div>
                    <div className="space-y-2.5 text-[12px]">
                      <label className="flex cursor-pointer items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={varyOrder}
                          onChange={(e) => setVaryOrder(e.target.checked)}
                          className="mt-0.5 accent-[#3758F9]"
                        />
                        <span>
                          <strong className="block">
                            Vary mid-section layout order
                          </strong>
                          <span className={subTextCls}>
                            Keeps Header, Hero &amp; Footer anchored while giving each site a distinct flow
                          </span>
                        </span>
                      </label>
                      <label className="flex cursor-pointer items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={replaceBatch}
                          onChange={(e) => setReplaceBatch(e.target.checked)}
                          className="mt-0.5 accent-[#3758F9]"
                        />
                        <span>
                          <strong className="block">
                            Replace previous generated sites
                          </strong>
                          <span className={subTextCls}>
                            Clear older auto-generated projects and keep manual ones
                          </span>
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Gallery Results View */
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {batchProjects.map((proj, idx) => {
                    const customTheme = proj.config.settings.customTheme;
                    const modeLabel =
                      customTheme?.mode === "light" ? "Light" : "Dark";
                    const uniqueness = proj.meta?.uniquenessScore ?? 100;
                    const fontLabel = getFontName(
                      proj.config.settings.fontPairingId
                    );
                    const sectionIds = proj.config.sections.map(
                      (s) => s.sectionId
                    );

                    return (
                      <div
                        key={proj.id}
                        data-testid="generated-project-card"
                        data-project-name={proj.name}
                        data-palette={proj.meta?.paletteName ?? proj.config.settings.themeId}
                        data-font={proj.config.settings.fontPairingId}
                        data-sections={sectionIds.join(",")}
                        className={`flex flex-col justify-between rounded-[14px] border p-4 transition-all ${
                          isDark
                            ? "border-[#2F2F2F] bg-[#161616] hover:border-[#3758F9]/60"
                            : "border-[#E2E8F0] bg-[#FAFAFA] hover:border-[#3758F9]/60"
                        }`}
                      >
                        <div>
                          {/* Palette Bar & Score */}
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="h-4 w-4 rounded-full border border-black/15"
                                style={{
                                  backgroundColor:
                                    customTheme?.bg ?? "#000000",
                                }}
                                title="Background color"
                              />
                              <span
                                className="h-4 w-4 rounded-full border border-black/15"
                                style={{
                                  backgroundColor:
                                    customTheme?.surface ?? "#1A1A1A",
                                }}
                                title="Surface color"
                              />
                              <span
                                className="h-4 w-4 rounded-full border border-black/15"
                                style={{
                                  backgroundColor:
                                    customTheme?.accent ?? "#EFD915",
                                }}
                                title="Accent color"
                              />
                              <span
                                className={`ml-1 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                  isDark
                                    ? "bg-white/10 text-[#CBD5E1]"
                                    : "bg-slate-200 text-slate-700"
                                }`}
                              >
                                {modeLabel}
                              </span>
                            </div>

                            <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10.5px] font-bold text-[#10B981]">
                              {uniqueness}% Unique
                            </span>
                          </div>

                          {/* Title & Tagline */}
                          <h4 className="truncate text-[15px] font-bold">
                            {proj.name}
                          </h4>
                          <p className={`mt-0.5 truncate text-[11.5px] ${subTextCls}`}>
                            {proj.meta?.paletteName ?? proj.config.settings.themeId}{" "}
                            • {fontLabel}
                          </p>
                          {proj.meta?.location && (
                            <p className={`mt-0.5 text-[11px] ${subTextCls}`}>
                              {proj.meta.location}
                            </p>
                          )}

                          {/* Section Variant Pills */}
                          <div className="mt-3 flex flex-wrap gap-1">
                            {sectionIds.slice(0, 5).map((sid, sIdx) => (
                              <span
                                key={`${proj.id}-${sid}-${sIdx}`}
                                className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                                  isDark
                                    ? "bg-[#242424] text-[#CBD5E1]"
                                    : "bg-white text-[#475569] border border-[#E2E8F0]"
                                }`}
                              >
                                {sid}
                              </span>
                            ))}
                            {sectionIds.length > 5 && (
                              <span
                                className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${subTextCls}`}
                              >
                                +{sectionIds.length - 5} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-4 flex items-center gap-1.5 border-t border-black/5 pt-3 dark:border-white/5">
                          <button
                            type="button"
                            data-testid={`open-generated-btn-${idx}`}
                            onClick={() => {
                              onOpenProject(proj.id);
                              onClose();
                            }}
                            className="flex-1 rounded-[8px] bg-[#3758F9] py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#2847E0]"
                          >
                            Open Editor
                          </button>
                          <button
                            type="button"
                            onClick={() => onPreviewProject(proj.id)}
                            className={`rounded-[8px] border px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                              isDark
                                ? "border-[#323232] hover:bg-white/5"
                                : "border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]"
                            }`}
                          >
                            Preview
                          </button>
                          <button
                            type="button"
                            data-testid={`reroll-generated-btn-${idx}`}
                            onClick={() => onRerollProject(proj.id)}
                            title="Re-roll unique layout, palette & font"
                            aria-label="Re-roll design"
                            className={`flex h-[30px] w-[30px] items-center justify-center rounded-[8px] border transition-colors ${
                              isDark
                                ? "border-[#323232] hover:bg-white/5"
                                : "border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]"
                            }`}
                          >
                            <RefreshSvg />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div
            className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
              isDark ? "border-[#2D2D2D]" : "border-[#E2E8F0]"
            }`}
          >
            {viewMode === "setup" ? (
              <>
                <span className={`text-[12px] ${subTextCls}`}>
                  Guarantees distinct colors, fonts &amp; section mixes for all{" "}
                  <strong>{siteCount}</strong> websites.
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className={`h-[38px] rounded-[10px] border px-4 text-[13px] font-medium ${
                      isDark
                        ? "border-[#323232] text-[#CBD5E1] hover:bg-white/5"
                        : "border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    data-testid="run-generate-btn"
                    onClick={handleRunGenerate}
                    className="inline-flex h-[38px] items-center gap-2 rounded-[10px] bg-[#3758F9] px-5 text-[13px] font-semibold text-white shadow-[0_2px_8px_rgba(55,88,249,0.28)] transition-colors hover:bg-[#2847E0]"
                  >
                    <SparklesSvg className="h-3.5 w-3.5" />
                    <span>Generate {siteCount} Websites</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="export-bundle-btn"
                    onClick={handleExportBatchJson}
                    className={`h-[36px] rounded-[9px] border px-3.5 text-[12.5px] font-semibold ${
                      isDark
                        ? "border-[#363636] bg-[#242424] text-white hover:bg-[#2F2F2F]"
                        : "border-[#CBD5E1] bg-white text-[#161E2E] hover:bg-[#F1F5F9]"
                    }`}
                  >
                    Download All Bundle JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyBatchJson}
                    className={`h-[36px] rounded-[9px] border px-3.5 text-[12.5px] font-medium ${
                      isDark
                        ? "border-[#323232] text-[#CBD5E1] hover:bg-white/5"
                        : "border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    Copy All JSON
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode("setup")}
                    className={`h-[36px] rounded-[9px] border px-4 text-[12.5px] font-medium ${
                      isDark
                        ? "border-[#323232] text-[#CBD5E1] hover:bg-white/5"
                        : "border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    Regenerate / Edit Names
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-[36px] rounded-[9px] bg-[#3758F9] px-4 text-[12.5px] font-semibold text-white hover:bg-[#2847E0]"
                  >
                    Done
                  </button>
                </div>
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. All Projects Workspace Modal                                             */
/* -------------------------------------------------------------------------- */

export interface AllProjectsModalProps {
  theme: EditorThemeMode;
  open: boolean;
  projects: ShuffleProject[];
  activeProjectId: string | null;
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
  onEditProjectDetails: (project: ShuffleProject) => void;
  onDuplicateProject: (projectId: string) => void;
  onDeleteProject: (projectId: string) => void;
  onRerollProject: (projectId: string) => void;
  onOpenNewProject: () => void;
  onOpenGenerate: () => void;
  onNotify: (msg: string) => void;
}

export function AllProjectsModal({
  theme,
  open,
  projects,
  activeProjectId,
  onClose,
  onOpenProject,
  onEditProjectDetails,
  onDuplicateProject,
  onDeleteProject,
  onRerollProject,
  onOpenNewProject,
  onOpenGenerate,
  onNotify,
}: AllProjectsModalProps) {
  const isDark = theme === "dark";
  const surfaceCls = isDark
    ? "bg-[#1D1D1D] text-[#DFDFDF] border border-[#2E2E2E]"
    : "bg-white text-[#161E2E]";
  const subTextCls = isDark ? "text-[#94A3B8]" : "text-[#536387]";

  const handleExportAll = () => {
    if (projects.length === 0) return;
    const json = exportProjectsBundleJson(projects);
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shufflekit-projects-${projects.length}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Exported ${projects.length} projects`);
  };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-[#0F172A]/50 backdrop-blur-[5px] animate-fade-in" />
        <Dialog.Content
          data-testid="all-projects-modal"
          className={`animate-modal-in fixed left-1/2 top-1/2 z-[80] flex max-h-[88vh] w-[94vw] max-w-[840px] flex-col rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
        >
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#3758F9]/12 text-[#3758F9]">
                <FolderSvg />
              </span>
              <div>
                <Dialog.Title className="text-[19px] font-bold">
                  All Projects ({projects.length})
                </Dialog.Title>
                <Dialog.Description className={`text-[12.5px] ${subTextCls}`}>
                  Switch between client projects, edit details, re-roll designs, or export everything.
                </Dialog.Description>
              </div>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close"
                className="rounded-lg p-1 text-[#64748B] hover:bg-black/5"
              >
                <CloseModalIcon />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto pr-1">
            {projects.length === 0 ? (
              <div
                className={`rounded-[14px] border border-dashed p-10 text-center ${
                  isDark ? "border-[#333]" : "border-[#CBD5E1]"
                }`}
              >
                <p className="text-[15px] font-semibold">No saved projects yet</p>
                <p className={`mt-1 text-[13px] ${subTextCls}`}>
                  Create a single named project or use Generate to build multiple distinct websites at once.
                </p>
                <div className="mt-4 flex justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenNewProject();
                    }}
                    className="rounded-[10px] border border-[#CBD5E1] px-4 py-2 text-[13px] font-semibold hover:bg-black/5"
                  >
                    + New Project
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenGenerate();
                    }}
                    className="rounded-[10px] bg-[#3758F9] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0]"
                  >
                    Generate Websites
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {projects.map((proj) => {
                  const isActive = proj.id === activeProjectId;
                  const customTheme = proj.config.settings.customTheme;
                  return (
                    <div
                      key={proj.id}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-[12px] border p-3.5 transition-all ${
                        isActive
                          ? "border-[#3758F9] bg-[#3758F9]/6"
                          : isDark
                          ? "border-[#2D2D2D] bg-[#161616]"
                          : "border-[#E2E8F0] bg-[#FAFAFA]"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="flex items-center gap-1">
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: customTheme?.bg ?? "#000" }}
                            />
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                              style={{
                                backgroundColor: customTheme?.accent ?? "#EFD915",
                              }}
                            />
                          </div>
                          <span className="truncate text-[14.5px] font-bold">
                            {proj.name}
                          </span>
                          {isActive && (
                            <span className="rounded-full bg-[#3758F9] px-2 py-0.5 text-[10px] font-semibold text-white">
                              Active
                            </span>
                          )}
                          {proj.meta?.sourceMode === "generated" && (
                            <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10px] font-semibold text-[#10B981]">
                              Generated
                            </span>
                          )}
                        </div>
                        <p className={`mt-1 truncate text-[12px] ${subTextCls}`}>
                          {proj.config.sections.length} sections •{" "}
                          {proj.meta?.paletteName ?? proj.config.settings.themeId} •{" "}
                          {getFontName(proj.config.settings.fontPairingId)}
                          {proj.meta?.location ? ` • ${proj.meta.location}` : ""}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {!isActive && (
                          <button
                            type="button"
                            onClick={() => {
                              onOpenProject(proj.id);
                              onClose();
                            }}
                            className="rounded-[8px] bg-[#3758F9] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#2847E0]"
                          >
                            Open
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onEditProjectDetails(proj);
                          }}
                          className={`rounded-[8px] border px-2.5 py-1.5 text-[12px] font-medium ${
                            isDark
                              ? "border-[#323232] hover:bg-white/5"
                              : "border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]"
                          }`}
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onRerollProject(proj.id)}
                          className={`rounded-[8px] border px-2.5 py-1.5 text-[12px] font-medium ${
                            isDark
                              ? "border-[#323232] hover:bg-white/5"
                              : "border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]"
                          }`}
                        >
                          Re-roll
                        </button>
                        <button
                          type="button"
                          onClick={() => onDuplicateProject(proj.id)}
                          className={`rounded-[8px] border px-2.5 py-1.5 text-[12px] font-medium ${
                            isDark
                              ? "border-[#323232] hover:bg-white/5"
                              : "border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]"
                          }`}
                        >
                          Duplicate
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteProject(proj.id)}
                          className="rounded-[8px] border border-red-500/30 px-2.5 py-1.5 text-[12px] font-medium text-red-500 hover:bg-red-500/10"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div
            className={`mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4 ${
              isDark ? "border-[#2D2D2D]" : "border-[#E2E8F0]"
            }`}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenNewProject();
                }}
                className={`h-[36px] rounded-[9px] border px-3.5 text-[12.5px] font-semibold ${
                  isDark
                    ? "border-[#363636] bg-[#242424] hover:bg-[#2F2F2F]"
                    : "border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]"
                }`}
              >
                + New Project
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenGenerate();
                }}
                className="inline-flex h-[36px] items-center gap-1.5 rounded-[9px] bg-[#3758F9] px-3.5 text-[12.5px] font-semibold text-white hover:bg-[#2847E0]"
              >
                <SparklesSvg className="h-3.5 w-3.5" />
                <span>Generate Multiple</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              {projects.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportAll}
                  className={`h-[36px] rounded-[9px] border px-3.5 text-[12.5px] font-medium ${
                    isDark
                      ? "border-[#323232] hover:bg-white/5"
                      : "border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]"
                  }`}
                >
                  Export All JSON
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className={`h-[36px] rounded-[9px] border px-4 text-[12.5px] font-semibold ${
                  isDark
                    ? "border-[#323232] hover:bg-white/5"
                    : "border-[#CBD5E1] bg-white hover:bg-[#F1F5F9]"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
