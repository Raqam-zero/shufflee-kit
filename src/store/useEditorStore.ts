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
import { getSectionById, pickDifferentVariant } from "@/registry/sectionRegistry";
import {
  DevicePreset,
  EditorThemeMode,
  PageSectionInstance,
  SectionRegistryEntry,
  SiteConfig,
  SiteContent,
  SiteSettings,
} from "@/types/shufflekit";

export const EDITOR_STORE_KEY = "shufflekit-zustand-storage";

function createUid(): string {
  return `sec_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

interface EditorStoreState {
  editorTheme: EditorThemeMode;
  device: DevicePreset;
  config: SiteConfig;
  history: SiteConfig[];
  historyIdx: number;
  hasHydrated: boolean;

  setHasHydrated: (val: boolean) => void;
  setEditorTheme: (theme: EditorThemeMode) => void;
  setDevice: (device: DevicePreset) => void;
  commitConfig: (updater: (prev: SiteConfig) => SiteConfig) => void;
  undo: () => void;
  redo: () => void;

  insertSection: (entry: SectionRegistryEntry, targetUid?: string) => string;
  reorderSections: (activeUid: string, overUid: string) => void;
  moveSection: (uid: string, dir: -1 | 1) => void;
  shuffleSection: (uid: string) => void;
  shuffleAll: () => void;
  toggleLockSection: (uid: string) => void;
  toggleHideSection: (uid: string) => void;
  duplicateSection: (uid: string) => string | null;
  removeSection: (uid: string) => void;
  updateSectionPadding: (uid: string, paddingScale: "compact" | "normal" | "spacious") => void;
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
      history: [DEFAULT_SITE_CONFIG],
      historyIdx: 0,
      hasHydrated: false,

      setHasHydrated: (val) => set({ hasHydrated: val }),
      setEditorTheme: (editorTheme) => set({ editorTheme }),
      setDevice: (device) => set({ device }),

      commitConfig: (updater) =>
        set((state) => {
          const current = state.history[state.historyIdx] ?? state.config;
          const next = updater(current);
          const sliced = state.history.slice(0, state.historyIdx + 1);
          const nextHistory = [...sliced, next];
          return {
            config: next,
            history: nextHistory,
            historyIdx: nextHistory.length - 1,
          };
        }),

      undo: () =>
        set((state) => {
          const nextIdx = Math.max(0, state.historyIdx - 1);
          return {
            historyIdx: nextIdx,
            config: state.history[nextIdx] ?? state.config,
          };
        }),

      redo: () =>
        set((state) => {
          const nextIdx = Math.min(state.history.length - 1, state.historyIdx + 1);
          return {
            historyIdx: nextIdx,
            config: state.history[nextIdx] ?? state.config,
          };
        }),

      insertSection: (entry, targetUid) => {
        const newUid = createUid();
        get().commitConfig((prev) => {
          const next = [...prev.sections];
          const item: PageSectionInstance = {
            uid: newUid,
            sectionId: entry.id,
            locked: false,
            hidden: false,
          };
          if (targetUid) {
            const targetIdx = prev.sections.findIndex((s) => s.uid === targetUid);
            if (targetIdx >= 0) next.splice(targetIdx, 0, item);
            else next.push(item);
          } else {
            next.push(item);
          }
          return { ...prev, sections: next };
        });
        return newUid;
      },

      reorderSections: (activeUid, overUid) => {
        if (activeUid === overUid) return;
        get().commitConfig((prev) => {
          const oldIdx = prev.sections.findIndex((s) => s.uid === activeUid);
          const newIdx = prev.sections.findIndex((s) => s.uid === overUid);
          if (oldIdx === -1 || newIdx === -1) return prev;
          return { ...prev, sections: arrayMove(prev.sections, oldIdx, newIdx) };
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
          const copy: PageSectionInstance = {
            ...prev.sections[pIdx],
            uid: newUid,
            locked: false,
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
    }),
    {
      name: EDITOR_STORE_KEY,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        editorTheme: state.editorTheme,
        device: state.device,
        config: state.config,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const sanitizedConfig = sanitizeSiteConfig(
            state.config,
            (id) => Boolean(getSectionById(id))
          );
          state.config = sanitizedConfig;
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
      writeSnapshotCookie(state);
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
        history: [DEFAULT_SITE_CONFIG],
        historyIdx: 0,
        hasHydrated: true,
      });
      return;
    }
    const parsed = JSON.parse(raw) as {
      state?: Partial<{
        editorTheme: EditorThemeMode;
        device: DevicePreset;
        config: SiteConfig;
      }>;
    };
    const saved = parsed?.state;
    if (!saved) {
      clearSnapshotCookie();
      useEditorStore.setState({ hasHydrated: true });
      return;
    }
    const sanitizedConfig = saved.config
      ? sanitizeSiteConfig(saved.config, (id) => Boolean(getSectionById(id)))
      : DEFAULT_SITE_CONFIG;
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
      history: [sanitizedConfig],
      historyIdx: 0,
      hasHydrated: true,
    };
    useEditorStore.setState(nextState);
    writeSnapshotCookie(nextState);
  } catch {
    useEditorStore.setState({ hasHydrated: true });
  }
}
