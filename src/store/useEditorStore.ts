"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { arrayMove } from "@dnd-kit/sortable";
import { DEFAULT_SITE_CONFIG } from "@/lib/tokens";
import {
  SSR_STATE_COOKIE,
  sanitizeSiteConfig,
  serializeSnapshotForCookie,
} from "@/lib/ssrState";
import {
  buildBrandedSiteContent,
  createStarterProjectConfig,
  makeUniqueUid,
  ProjectSiteInputSpec,
  rerollSingleProjectDesign,
} from "@/lib/siteGenerator";
import { getSectionById, pickDifferentVariant } from "@/registry/sectionRegistry";
import {
  DevicePreset,
  EditorThemeMode,
  PageSectionInstance,
  SectionRegistryEntry,
  ShuffleProject,
  SiteConfig,
  SiteContent,
  SitePage,
  SiteSettings,
} from "@/types/shufflekit";

export const EDITOR_STORE_KEY = "shufflekit-zustand-storage";

function createUid(): string {
  return `sec_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function stripHtmlExt(name: string): string {
  return name.trim().replace(/\.html?$/i, "");
}

export function resolveConfigPages(config: SiteConfig): {
  pages: SitePage[];
  activePageId: string;
} {
  if (config.pages && config.pages.length > 0) {
    const activePageId = config.pages.some((p) => p.id === config.activePageId)
      ? (config.activePageId as string)
      : config.pages[0].id;
    const pages = config.pages.map((p) => {
      const cleanName = stripHtmlExt(p.filename) || "index";
      return p.id === activePageId
        ? { ...p, filename: cleanName, sections: config.sections }
        : { ...p, filename: cleanName };
    });
    return { pages, activePageId };
  }
  const defaultId = "page_index";
  return {
    pages: [{ id: defaultId, filename: "index", sections: config.sections }],
    activePageId: defaultId,
  };
}

function findIndexPage(pages: SitePage[]): SitePage {
  return (
    pages.find((p) => {
      const slug = stripHtmlExt(p.filename).toLowerCase();
      return slug === "" || slug === "index";
    }) ?? pages[0]
  );
}

function findExistingSectionData(
  config: SiteConfig,
  sectionId: string
): Record<string, unknown> | undefined {
  const { pages, activePageId } = resolveConfigPages(config);
  const indexPage = findIndexPage(pages);
  const activePage = pages.find((p) => p.id === activePageId);
  const searchOrder: SitePage[] = [
    indexPage,
    ...(activePage && activePage.id !== indexPage.id ? [activePage] : []),
    ...pages.filter((p) => p.id !== indexPage.id && p.id !== activePageId),
  ];

  for (const page of searchOrder) {
    const match = page.sections.find(
      (s) =>
        s.sectionId === sectionId &&
        s.data &&
        Object.keys(s.data).length > 0
    );
    if (match?.data) {
      return JSON.parse(JSON.stringify(match.data)) as Record<string, unknown>;
    }
  }
  return undefined;
}

function syncSharedHeaderFooterFromIndex(
  prevConfig: SiteConfig,
  nextConfig: SiteConfig
): SiteConfig {
  const prevRes = resolveConfigPages(prevConfig);
  const nextRes = resolveConfigPages(nextConfig);
  if (nextRes.pages.length <= 1) return nextConfig;

  const prevIndex = findIndexPage(prevRes.pages);
  const nextIndex = findIndexPage(nextRes.pages);

  const findVisibleByCat = (
    secs: PageSectionInstance[],
    cat: "header" | "footer"
  ) =>
    secs.find(
      (s) => !s.hidden && getSectionById(s.sectionId)?.category === cat
    );

  const prevHeader = findVisibleByCat(prevIndex.sections, "header");
  const nextHeader = findVisibleByCat(nextIndex.sections, "header");
  const prevFooter = findVisibleByCat(prevIndex.sections, "footer");
  const nextFooter = findVisibleByCat(nextIndex.sections, "footer");

  const headerChanged =
    (prevHeader?.sectionId ?? null) !== (nextHeader?.sectionId ?? null) ||
    JSON.stringify(prevHeader?.data ?? null) !== JSON.stringify(nextHeader?.data ?? null);
  const footerChanged =
    (prevFooter?.sectionId ?? null) !== (nextFooter?.sectionId ?? null) ||
    JSON.stringify(prevFooter?.data ?? null) !== JSON.stringify(nextFooter?.data ?? null);

  if (!headerChanged && !footerChanged) return nextConfig;

  const updatedPages = nextRes.pages.map((p) => {
    if (p.id === nextIndex.id) return p;
    let secs = [...p.sections];

    if (headerChanged) {
      if (nextHeader) {
        const existingIdx = secs.findIndex(
          (s) => getSectionById(s.sectionId)?.category === "header"
        );
        if (existingIdx >= 0) {
          secs[existingIdx] = {
            ...secs[existingIdx],
            sectionId: nextHeader.sectionId,
            hidden: false,
            data: nextHeader.data ? JSON.parse(JSON.stringify(nextHeader.data)) : undefined,
          };
        } else {
          secs = [
            {
              ...nextHeader,
              uid: createUid(),
              hidden: false,
              data: nextHeader.data ? JSON.parse(JSON.stringify(nextHeader.data)) : undefined,
            },
            ...secs,
          ];
        }
      } else {
        secs = secs.filter(
          (s) => getSectionById(s.sectionId)?.category !== "header"
        );
      }
    }

    if (footerChanged) {
      if (nextFooter) {
        const existingIdx = secs.findIndex(
          (s) => getSectionById(s.sectionId)?.category === "footer"
        );
        if (existingIdx >= 0) {
          secs[existingIdx] = {
            ...secs[existingIdx],
            sectionId: nextFooter.sectionId,
            hidden: false,
            data: nextFooter.data ? JSON.parse(JSON.stringify(nextFooter.data)) : undefined,
          };
        } else {
          secs = [
            ...secs,
            {
              ...nextFooter,
              uid: createUid(),
              hidden: false,
              data: nextFooter.data ? JSON.parse(JSON.stringify(nextFooter.data)) : undefined,
            },
          ];
        }
      } else {
        secs = secs.filter(
          (s) => getSectionById(s.sectionId)?.category !== "footer"
        );
      }
    }

    return { ...p, sections: secs };
  });

  const activeUpdated =
    updatedPages.find((p) => p.id === nextRes.activePageId) ?? updatedPages[0];
  return {
    ...nextConfig,
    pages: updatedPages,
    activePageId: nextRes.activePageId,
    sections: activeUpdated?.sections ?? nextConfig.sections,
  };
}

function sanitizeProjects(rawProjects: unknown): ShuffleProject[] {
  if (!Array.isArray(rawProjects)) return [];
  const valid: ShuffleProject[] = [];
  for (const item of rawProjects) {
    if (!item || typeof item !== "object") continue;
    const candidate = item as Partial<ShuffleProject>;
    if (!candidate.id || !candidate.name || !candidate.config) continue;
    const sanitizedConfig = sanitizeSiteConfig(candidate.config, (id) =>
      Boolean(getSectionById(id))
    );
    valid.push({
      id: String(candidate.id),
      name: String(candidate.name),
      createdAt:
        typeof candidate.createdAt === "number" ? candidate.createdAt : Date.now(),
      updatedAt:
        typeof candidate.updatedAt === "number" ? candidate.updatedAt : Date.now(),
      meta: candidate.meta,
      config: sanitizedConfig,
    });
  }
  return valid;
}

export interface CreateProjectInput extends ProjectSiteInputSpec {
  starterMode: "current" | "full-template" | "empty";
}

interface EditorStoreState {
  editorTheme: EditorThemeMode;
  device: DevicePreset;
  config: SiteConfig;
  projects: ShuffleProject[];
  activeProjectId: string | null;
  history: SiteConfig[];
  historyIdx: number;
  hasHydrated: boolean;

  setHasHydrated: (val: boolean) => void;
  setEditorTheme: (theme: EditorThemeMode) => void;
  setDevice: (device: DevicePreset) => void;
  commitConfig: (updater: (prev: SiteConfig) => SiteConfig) => void;
  undo: () => void;
  redo: () => void;

  createProject: (input: CreateProjectInput) => ShuffleProject;
  updateProjectDetails: (projectId: string, details: ProjectSiteInputSpec) => void;
  switchProject: (projectId: string) => void;
  duplicateProject: (projectId: string) => ShuffleProject | null;
  deleteProject: (projectId: string) => void;
  addGeneratedProjects: (
    generated: ShuffleProject[],
    options?: { activateFirst?: boolean; replaceBatch?: boolean }
  ) => void;
  regenerateProjectDesign: (projectId: string) => ShuffleProject | null;

  switchPage: (pageId: string) => void;
  addPage: (filename?: string) => SitePage;
  duplicatePage: (pageId: string) => SitePage | null;
  renamePage: (pageId: string, filename: string) => void;
  deletePage: (pageId: string) => void;

  insertSection: (
    entry: SectionRegistryEntry,
    targetUid?: string,
    position?: "above" | "below"
  ) => string;
  reorderSections: (
    activeUid: string,
    overUid: string,
    position?: "above" | "below"
  ) => void;
  moveSection: (uid: string, dir: -1 | 1) => void;
  shuffleSection: (uid: string) => void;
  shuffleAll: () => void;
  toggleLockSection: (uid: string) => void;
  toggleHideSection: (uid: string) => void;
  duplicateSection: (uid: string) => string | null;
  removeSection: (uid: string) => void;
  updateSectionPadding: (uid: string, paddingScale: "compact" | "normal" | "spacious") => void;
  updateSectionData: (uid: string, patch: Record<string, unknown>) => void;
  resetSectionData: (uid: string) => void;
  updateSettings: (partial: Partial<SiteSettings>) => void;
  updateContent: (partial: Partial<SiteContent>) => void;
  updatePricingPlan: (
    planId: string,
    partial: Partial<SiteContent["pricingPlans"][number]>
  ) => void;
}

export const useEditorStore = create<EditorStoreState>()(
  persist(
    (set, get) => ({
      editorTheme: "light",
      device: "desktop",
      config: DEFAULT_SITE_CONFIG,
      projects: [],
      activeProjectId: null,
      history: [DEFAULT_SITE_CONFIG],
      historyIdx: 0,
      hasHydrated: false,

      setHasHydrated: (val) => set({ hasHydrated: val }),
      setEditorTheme: (editorTheme) => set({ editorTheme }),
      setDevice: (device) => set({ device }),

      commitConfig: (updater) =>
        set((state) => {
          const current = state.history[state.historyIdx] ?? state.config;
          const rawNext = updater(current);
          const syncedActive =
            rawNext.pages &&
            rawNext.pages.length > 0 &&
            rawNext.pages === current.pages &&
            rawNext.sections !== current.sections
              ? {
                  ...rawNext,
                  pages: rawNext.pages.map((p) =>
                    p.id === (rawNext.activePageId ?? rawNext.pages![0].id)
                      ? { ...p, sections: rawNext.sections }
                      : p
                  ),
                }
              : rawNext;
          const next = syncSharedHeaderFooterFromIndex(current, syncedActive);
          const sliced = state.history.slice(0, state.historyIdx + 1);
          const nextHistory = [...sliced, next].slice(-40);
          const now = Date.now();
          const nextProjects = state.activeProjectId
            ? state.projects.map((p) =>
                p.id === state.activeProjectId
                  ? {
                      ...p,
                      name: next.content.siteName || p.name,
                      updatedAt: now,
                      config: next,
                    }
                  : p
              )
            : state.projects;
          return {
            config: next,
            projects: nextProjects,
            history: nextHistory,
            historyIdx: nextHistory.length - 1,
          };
        }),

      undo: () =>
        set((state) => {
          const nextIdx = Math.max(0, state.historyIdx - 1);
          const nextConfig = state.history[nextIdx] ?? state.config;
          const nextProjects = state.activeProjectId
            ? state.projects.map((p) =>
                p.id === state.activeProjectId
                  ? { ...p, updatedAt: Date.now(), config: nextConfig }
                  : p
              )
            : state.projects;
          return {
            historyIdx: nextIdx,
            config: nextConfig,
            projects: nextProjects,
          };
        }),

      redo: () =>
        set((state) => {
          const nextIdx = Math.min(state.history.length - 1, state.historyIdx + 1);
          const nextConfig = state.history[nextIdx] ?? state.config;
          const nextProjects = state.activeProjectId
            ? state.projects.map((p) =>
                p.id === state.activeProjectId
                  ? { ...p, updatedAt: Date.now(), config: nextConfig }
                  : p
              )
            : state.projects;
          return {
            historyIdx: nextIdx,
            config: nextConfig,
            projects: nextProjects,
          };
        }),

      createProject: (input) => {
        const now = Date.now();
        const currentConfig = get().config;
        const starterConfig = createStarterProjectConfig(
          input.starterMode,
          currentConfig,
          input
        );
        const newProject: ShuffleProject = {
          id: makeUniqueUid("proj"),
          name: starterConfig.content.siteName,
          createdAt: now,
          updatedAt: now,
          meta: {
            location: input.location?.trim() || undefined,
            notes: input.notes?.trim() || undefined,
            sourceMode: "manual",
          },
          config: starterConfig,
        };
        set((state) => ({
          projects: [newProject, ...state.projects],
          activeProjectId: newProject.id,
          config: starterConfig,
          history: [starterConfig],
          historyIdx: 0,
        }));
        return newProject;
      },

      updateProjectDetails: (projectId, details) => {
        set((state) => {
          let updatedActiveConfig: SiteConfig | null = null;
          const nextProjects = state.projects.map((p) => {
            if (p.id !== projectId) return p;
            const nextContent = buildBrandedSiteContent(
              p.config.content,
              details,
              0
            );
            const nextConfig: SiteConfig = {
              ...p.config,
              content: nextContent,
            };
            if (state.activeProjectId === projectId) {
              updatedActiveConfig = nextConfig;
            }
            return {
              ...p,
              name: nextContent.siteName,
              updatedAt: Date.now(),
              meta: {
                ...p.meta,
                location: details.location?.trim() || undefined,
                notes: details.notes?.trim() || undefined,
              },
              config: nextConfig,
            };
          });

          if (updatedActiveConfig) {
            const sliced = state.history.slice(0, state.historyIdx + 1);
            const nextHistory = [...sliced, updatedActiveConfig];
            return {
              projects: nextProjects,
              config: updatedActiveConfig,
              history: nextHistory,
              historyIdx: nextHistory.length - 1,
            };
          }
          return { projects: nextProjects };
        });
      },

      switchProject: (projectId) => {
        const target = get().projects.find((p) => p.id === projectId);
        if (!target) return;
        const sanitizedConfig = sanitizeSiteConfig(target.config, (id) =>
          Boolean(getSectionById(id))
        );
        set({
          activeProjectId: target.id,
          config: sanitizedConfig,
          history: [sanitizedConfig],
          historyIdx: 0,
        });
      },

      duplicateProject: (projectId) => {
        const state = get();
        const target = state.projects.find((p) => p.id === projectId);
        if (!target) return null;
        const now = Date.now();
        const copyName = `${target.name} (Copy)`;
        const clonedConfig: SiteConfig = {
          ...target.config,
          sections: target.config.sections.map((s) => ({
            ...s,
            uid: createUid(),
          })),
          content: {
            ...target.config.content,
            siteName: copyName,
            footerCopyright: `© 2026 ${copyName}. All rights reserved.`,
          },
        };
        const cloned: ShuffleProject = {
          ...target,
          id: makeUniqueUid("proj"),
          name: copyName,
          createdAt: now,
          updatedAt: now,
          config: clonedConfig,
        };
        set((prev) => {
          const idx = prev.projects.findIndex((p) => p.id === projectId);
          const next = [...prev.projects];
          next.splice(idx >= 0 ? idx + 1 : 0, 0, cloned);
          return {
            projects: next,
            activeProjectId: cloned.id,
            config: clonedConfig,
            history: [clonedConfig],
            historyIdx: 0,
          };
        });
        return cloned;
      },

      deleteProject: (projectId) => {
        set((state) => {
          const remaining = state.projects.filter((p) => p.id !== projectId);
          if (state.activeProjectId !== projectId) {
            return { projects: remaining };
          }
          const fallback = remaining[0] ?? null;
          if (!fallback) {
            return {
              projects: remaining,
              activeProjectId: null,
            };
          }
          return {
            projects: remaining,
            activeProjectId: fallback.id,
            config: fallback.config,
            history: [fallback.config],
            historyIdx: 0,
          };
        });
      },

      addGeneratedProjects: (generated, options) => {
        if (generated.length === 0) return;
        const activateFirst = options?.activateFirst ?? true;
        const replaceBatch = options?.replaceBatch ?? false;
        set((state) => {
          const baseExisting = replaceBatch
            ? state.projects.filter((p) => p.meta?.sourceMode !== "generated")
            : state.projects;
          const nextProjects = [...generated, ...baseExisting];
          if (!activateFirst) {
            return { projects: nextProjects };
          }
          return {
            projects: nextProjects,
            activeProjectId: generated[0].id,
            config: generated[0].config,
            history: [generated[0].config],
            historyIdx: 0,
          };
        });
      },

      regenerateProjectDesign: (projectId) => {
        const state = get();
        const target = state.projects.find((p) => p.id === projectId);
        if (!target) return null;
        const updated = rerollSingleProjectDesign(target, state.projects);
        set((prev) => {
          const nextProjects = prev.projects.map((p) =>
            p.id === projectId ? updated : p
          );
          if (prev.activeProjectId === projectId) {
            return {
              projects: nextProjects,
              config: updated.config,
              history: [updated.config],
              historyIdx: 0,
            };
          }
          return { projects: nextProjects };
        });
        return updated;
      },

      insertSection: (entry, targetUid, position = "above") => {
        const newUid = createUid();
        get().commitConfig((prev) => {
          const next = [...prev.sections];
          const existingData = findExistingSectionData(prev, entry.id);
          const item: PageSectionInstance = {
            uid: newUid,
            sectionId: entry.id,
            locked: false,
            hidden: false,
            ...(existingData ? { data: existingData } : {}),
          };
          if (targetUid && targetUid !== "__end__") {
            const targetIdx = prev.sections.findIndex((s) => s.uid === targetUid);
            if (targetIdx >= 0) {
              const insertAt = position === "below" ? targetIdx + 1 : targetIdx;
              next.splice(insertAt, 0, item);
            } else {
              next.push(item);
            }
          } else if (entry.category !== "footer") {
            const footerIdx = next.findIndex(
              (s) => getSectionById(s.sectionId)?.category === "footer"
            );
            if (footerIdx >= 0) {
              next.splice(footerIdx, 0, item);
            } else {
              next.push(item);
            }
          } else {
            next.push(item);
          }
          return { ...prev, sections: next };
        });
        return newUid;
      },

      reorderSections: (activeUid, overUid, position) => {
        if (activeUid === overUid) return;
        get().commitConfig((prev) => {
          const oldIdx = prev.sections.findIndex((s) => s.uid === activeUid);
          const newIdx = prev.sections.findIndex((s) => s.uid === overUid);
          if (oldIdx === -1 || newIdx === -1) return prev;
          if (!position) {
            return { ...prev, sections: arrayMove(prev.sections, oldIdx, newIdx) };
          }
          const next = [...prev.sections];
          const [moved] = next.splice(oldIdx, 1);
          const adjustedTarget = oldIdx < newIdx ? newIdx - 1 : newIdx;
          const insertAt = position === "below" ? adjustedTarget + 1 : adjustedTarget;
          if (insertAt === oldIdx) return prev;
          next.splice(insertAt, 0, moved);
          return { ...prev, sections: next };
        });
      },

      moveSection: (uid, dir) => {
        get().commitConfig((prev) => {
          const visible = prev.sections.filter((s) => !s.hidden);
          const visIdx = visible.findIndex((s) => s.uid === uid);
          if (visIdx === -1) return prev;
          const targetVisIdx = visIdx + dir;
          if (targetVisIdx < 0 || targetVisIdx >= visible.length) return prev;
          const targetUid = visible[targetVisIdx].uid;
          const oldIdx = prev.sections.findIndex((s) => s.uid === uid);
          const newIdx = prev.sections.findIndex((s) => s.uid === targetUid);
          if (oldIdx === -1 || newIdx === -1) return prev;
          return { ...prev, sections: arrayMove(prev.sections, oldIdx, newIdx) };
        });
      },

      shuffleSection: (uid) => {
        get().commitConfig((prev) => ({
          ...prev,
          sections: prev.sections.map((sec) => {
            if (sec.uid !== uid) return sec;
            const picked = pickDifferentVariant(sec.sectionId, "all");
            if (!picked) return sec;
            return { ...sec, sectionId: picked.id };
          }),
        }));
      },

      shuffleAll: () => {
        get().commitConfig((prev) => ({
          ...prev,
          sections: prev.sections.map((sec) => {
            if (sec.locked) return sec;
            const picked = pickDifferentVariant(sec.sectionId, "all");
            if (!picked) return sec;
            return { ...sec, sectionId: picked.id };
          }),
        }));
      },

      toggleLockSection: (uid) => {
        get().commitConfig((prev) => ({
          ...prev,
          sections: prev.sections.map((sec) =>
            sec.uid === uid ? { ...sec, locked: !sec.locked } : sec
          ),
        }));
      },

      toggleHideSection: (uid) => {
        get().commitConfig((prev) => ({
          ...prev,
          sections: prev.sections.map((sec) =>
            sec.uid === uid ? { ...sec, hidden: !sec.hidden } : sec
          ),
        }));
      },

      duplicateSection: (uid) => {
        const current = get().config;
        const idx = current.sections.findIndex((s) => s.uid === uid);
        if (idx === -1) return null;
        const newUid = createUid();
        get().commitConfig((prev) => {
          const pIdx = prev.sections.findIndex((s) => s.uid === uid);
          if (pIdx === -1) return prev;
          const src = prev.sections[pIdx];
          const copy: PageSectionInstance = {
            ...src,
            uid: newUid,
            locked: false,
            data: src.data ? JSON.parse(JSON.stringify(src.data)) : undefined,
          };
          const next = [...prev.sections];
          next.splice(pIdx + 1, 0, copy);
          return { ...prev, sections: next };
        });
        return newUid;
      },

      removeSection: (uid) => {
        get().commitConfig((prev) => ({
          ...prev,
          sections: prev.sections.filter((s) => s.uid !== uid),
        }));
      },

      updateSectionPadding: (uid, paddingScale) => {
        get().commitConfig((prev) => ({
          ...prev,
          sections: prev.sections.map((s) =>
            s.uid === uid ? { ...s, paddingScale } : s
          ),
        }));
      },

      updateSectionData: (uid, patch) => {
        get().commitConfig((prev) => {
          const target = prev.sections.find((s) => s.uid === uid);
          const entry = target ? getSectionById(target.sectionId) : undefined;
          let nextContent = prev.content;
          if (entry?.category === "header") {
            const brandVal =
              typeof patch.brandName === "string" ? patch.brandName : undefined;
            const ctaVal =
              typeof patch.ctaLabel === "string" ? patch.ctaLabel : undefined;
            if (brandVal !== undefined || ctaVal !== undefined) {
              nextContent = {
                ...prev.content,
                ...(brandVal !== undefined ? { siteName: brandVal } : {}),
                ...(ctaVal !== undefined ? { headerCtaLabel: ctaVal } : {}),
              };
            }
          }
          return {
            ...prev,
            content: nextContent,
            sections: prev.sections.map((s) => {
              if (s.uid !== uid) return s;
              const merged = { ...(s.data ?? {}), ...patch };
              for (const key of Object.keys(merged)) {
                if (merged[key] === undefined) {
                  delete merged[key];
                }
              }
              return {
                ...s,
                data: Object.keys(merged).length > 0 ? merged : undefined,
              };
            }),
          };
        });
      },

      resetSectionData: (uid) => {
        get().commitConfig((prev) => ({
          ...prev,
          sections: prev.sections.map((s) => {
            if (s.uid !== uid) return s;
            const next = { ...s };
            delete next.data;
            return next;
          }),
        }));
      },

      updateSettings: (partial) => {
        get().commitConfig((prev) => ({
          ...prev,
          settings: { ...prev.settings, ...partial },
        }));
      },

      updateContent: (partial) => {
        get().commitConfig((prev) => ({
          ...prev,
          content: { ...prev.content, ...partial },
        }));
      },

      updatePricingPlan: (planId, partial) => {
        get().commitConfig((prev) => ({
          ...prev,
          content: {
            ...prev.content,
            pricingPlans: prev.content.pricingPlans.map((p) =>
              p.id === planId ? { ...p, ...partial } : p
            ),
          },
        }));
      },

      switchPage: (pageId) => {
        get().commitConfig((prev) => {
          const { pages } = resolveConfigPages(prev);
          const target = pages.find((p) => p.id === pageId);
          if (!target) return prev;
          return {
            ...prev,
            pages,
            activePageId: target.id,
            sections: target.sections,
          };
        });
      },

      addPage: (filename) => {
        let created!: SitePage;
        get().commitConfig((prev) => {
          const { pages } = resolveConfigPages(prev);
          const existingNames = new Set(
            pages.map((p) => stripHtmlExt(p.filename).toLowerCase())
          );
          let nextName = stripHtmlExt(filename ?? "");
          if (!nextName) {
            let num = pages.length + 1;
            while (existingNames.has(`page-${num}`)) num++;
            nextName = `page-${num}`;
          }

          const indexPage = findIndexPage(pages);
          const searchOrder = [
            indexPage,
            ...pages.filter((p) => p.id !== indexPage.id),
          ];

          let templateHeader: PageSectionInstance | undefined;
          let templateFooter: PageSectionInstance | undefined;
          for (const page of searchOrder) {
            if (!templateHeader) {
              templateHeader = page.sections.find(
                (s) =>
                  !s.hidden &&
                  getSectionById(s.sectionId)?.category === "header"
              );
            }
            if (!templateFooter) {
              templateFooter = page.sections.find(
                (s) =>
                  !s.hidden &&
                  getSectionById(s.sectionId)?.category === "footer"
              );
            }
            if (templateHeader && templateFooter) break;
          }

          const initialSections: PageSectionInstance[] = [];
          if (templateHeader) {
            initialSections.push({
              ...templateHeader,
              uid: createUid(),
              hidden: false,
              data: templateHeader.data
                ? JSON.parse(JSON.stringify(templateHeader.data))
                : undefined,
            });
          }
          if (templateFooter) {
            initialSections.push({
              ...templateFooter,
              uid: createUid(),
              hidden: false,
              data: templateFooter.data
                ? JSON.parse(JSON.stringify(templateFooter.data))
                : undefined,
            });
          }

          created = {
            id: makeUniqueUid("page"),
            filename: nextName,
            sections: initialSections,
          };
          return {
            ...prev,
            pages: [...pages, created],
            activePageId: created.id,
            sections: initialSections,
          };
        });
        return created;
      },

      duplicatePage: (pageId) => {
        let created: SitePage | null = null;
        get().commitConfig((prev) => {
          const { pages } = resolveConfigPages(prev);
          const source = pages.find((p) => p.id === pageId);
          if (!source) return prev;
          const base = stripHtmlExt(source.filename) || "page";
          const existingNames = new Set(
            pages.map((p) => stripHtmlExt(p.filename).toLowerCase())
          );
          let candidate = `${base}-copy`;
          let n = 2;
          while (existingNames.has(candidate.toLowerCase())) {
            candidate = `${base}-copy-${n++}`;
          }
          const clonedSections = source.sections.map((s) => ({
            ...s,
            uid: createUid(),
            data: s.data ? JSON.parse(JSON.stringify(s.data)) : undefined,
          }));
          created = {
            id: makeUniqueUid("page"),
            filename: candidate,
            sections: clonedSections,
          };
          const idx = pages.findIndex((p) => p.id === pageId);
          const nextPages = [...pages];
          nextPages.splice(idx + 1, 0, created);
          return {
            ...prev,
            pages: nextPages,
            activePageId: created.id,
            sections: clonedSections,
          };
        });
        return created;
      },

      renamePage: (pageId, filename) => {
        const normalized = stripHtmlExt(filename);
        if (!normalized) return;
        get().commitConfig((prev) => {
          const { pages, activePageId } = resolveConfigPages(prev);
          return {
            ...prev,
            pages: pages.map((p) =>
              p.id === pageId ? { ...p, filename: normalized } : p
            ),
            activePageId,
          };
        });
      },

      deletePage: (pageId) => {
        get().commitConfig((prev) => {
          const { pages, activePageId } = resolveConfigPages(prev);
          if (pages.length <= 1) return prev;
          const nextPages = pages.filter((p) => p.id !== pageId);
          const nextActive =
            activePageId === pageId
              ? nextPages[0]
              : nextPages.find((p) => p.id === activePageId) ?? nextPages[0];
          return {
            ...prev,
            pages: nextPages,
            activePageId: nextActive.id,
            sections: nextActive.sections,
          };
        });
      },
    }),
    {
      name: EDITOR_STORE_KEY,
      version: 2,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      migrate: (persistedState: unknown, version: number) => {
        if (!persistedState || typeof persistedState !== "object" || version >= 2) {
          return persistedState as EditorStoreState;
        }
        const s = persistedState as {
          config?: SiteConfig;
          projects?: ShuffleProject[];
        };
        return {
          ...s,
          config: s.config
            ? {
                ...s.config,
                settings: { ...s.config.settings, headerSticky: false },
              }
            : s.config,
          projects: Array.isArray(s.projects)
            ? s.projects.map((p) => ({
                ...p,
                config: {
                  ...p.config,
                  settings: { ...p.config.settings, headerSticky: false },
                },
              }))
            : s.projects,
        };
      },
      partialize: (state) => ({
        editorTheme: state.editorTheme,
        device: state.device,
        config: state.config,
        projects: state.projects,
        activeProjectId: state.activeProjectId,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const sanitizedConfig = sanitizeSiteConfig(
            state.config,
            (id) => Boolean(getSectionById(id))
          );
          const sanitizedProjects = sanitizeProjects(state.projects);
          const activeId =
            state.activeProjectId &&
            sanitizedProjects.some((p) => p.id === state.activeProjectId)
              ? state.activeProjectId
              : null;
          state.config = sanitizedConfig;
          state.projects = sanitizedProjects;
          state.activeProjectId = activeId;
          state.history = [sanitizedConfig];
          state.historyIdx = 0;
          state.setHasHydrated(true);
        }
      },
    }
  )
);

function writeSnapshotCookie(state: {
  editorTheme: EditorThemeMode;
  device: DevicePreset;
  config: SiteConfig;
}) {
  if (typeof document === "undefined") return;
  try {
    const encoded = serializeSnapshotForCookie(state);
    if (encoded.length <= 3800) {
      document.cookie = `${SSR_STATE_COOKIE}=${encoded}; path=/; max-age=31536000; samesite=lax`;
    }
  } catch {
    // Ignore cookie errors
  }
}

function clearSnapshotCookie() {
  if (typeof document === "undefined") return;
  try {
    document.cookie = `${SSR_STATE_COOKIE}=; path=/; max-age=0; samesite=lax`;
  } catch {
    // Ignore cookie errors
  }
}

if (typeof window !== "undefined") {
  useEditorStore.subscribe((state) => {
    if (state.hasHydrated) {
      writeSnapshotCookie({
        editorTheme: state.editorTheme,
        device: state.device,
        config: state.config,
      });
    }
  });
}

export function hydrateEditorStoreSync(force = false): void {
  if (typeof window === "undefined") return;
  if (!force && useEditorStore.getState().hasHydrated) return;

  try {
    const raw = window.localStorage.getItem(EDITOR_STORE_KEY);
    if (!raw) {
      clearSnapshotCookie();
      useEditorStore.setState({
        editorTheme: "light",
        device: "desktop",
        config: DEFAULT_SITE_CONFIG,
        projects: [],
        activeProjectId: null,
        history: [DEFAULT_SITE_CONFIG],
        historyIdx: 0,
        hasHydrated: true,
      });
      return;
    }
    const parsed = JSON.parse(raw) as {
      version?: number;
      state?: Partial<{
        editorTheme: EditorThemeMode;
        device: DevicePreset;
        config: SiteConfig;
        projects: ShuffleProject[];
        activeProjectId: string | null;
      }>;
    };
    const saved = parsed?.state;
    if (!saved) {
      clearSnapshotCookie();
      useEditorStore.setState({ hasHydrated: true });
      return;
    }
    const needsStickyMigration = (parsed.version ?? 0) < 2;
    const rawSanitizedConfig = saved.config
      ? sanitizeSiteConfig(saved.config, (id) => Boolean(getSectionById(id)))
      : DEFAULT_SITE_CONFIG;
    const sanitizedConfig: SiteConfig = needsStickyMigration
      ? {
          ...rawSanitizedConfig,
          settings: { ...rawSanitizedConfig.settings, headerSticky: false },
        }
      : rawSanitizedConfig;
    const rawSanitizedProjects = sanitizeProjects(saved.projects);
    const sanitizedProjects: ShuffleProject[] = needsStickyMigration
      ? rawSanitizedProjects.map((p) => ({
          ...p,
          config: {
            ...p.config,
            settings: { ...p.config.settings, headerSticky: false },
          },
        }))
      : rawSanitizedProjects;
    const activeProjectId =
      saved.activeProjectId &&
      sanitizedProjects.some((p) => p.id === saved.activeProjectId)
        ? saved.activeProjectId
        : null;
    const editorTheme: EditorThemeMode = saved.editorTheme === "dark" ? "dark" : "light";
    const device: DevicePreset =
      saved.device === "large" ||
      saved.device === "desktop" ||
      saved.device === "tablet" ||
      saved.device === "mobile"
        ? saved.device
        : "desktop";

    const nextState = {
      editorTheme,
      device,
      config: sanitizedConfig,
      projects: sanitizedProjects,
      activeProjectId,
      history: [sanitizedConfig],
      historyIdx: 0,
      hasHydrated: true,
    };
    useEditorStore.setState(nextState);
    if (needsStickyMigration) {
      try {
        window.localStorage.setItem(
          EDITOR_STORE_KEY,
          JSON.stringify({
            state: {
              editorTheme,
              device,
              config: sanitizedConfig,
              projects: sanitizedProjects,
              activeProjectId,
            },
            version: 2,
          })
        );
      } catch {
        // Ignore storage write errors
      }
    }
    writeSnapshotCookie({
      editorTheme,
      device,
      config: sanitizedConfig,
    });
  } catch {
    useEditorStore.setState({ hasHydrated: true });
  }
}
