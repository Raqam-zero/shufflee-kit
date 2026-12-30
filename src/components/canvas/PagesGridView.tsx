"use client";

import React from "react";
import { EditorThemeMode, ShuffleProject, SiteConfig } from "@/types/shufflekit";
import { CATEGORY_LABELS, getSectionById } from "@/registry/sectionRegistry";
import {
  GridDuplicateIcon,
  GridViewIcon,
  OpenTabIcon,
} from "@/components/icons/ShuffleIcons";

interface PagesGridViewProps {
  theme: EditorThemeMode;
  projects: ShuffleProject[];
  activeProjectId: string | null;
  activeConfig: SiteConfig;
  onReturnToBrowser: () => void;
  onSwitchProject: (projectId: string) => void;
  onCreateProject: () => void;
  onDuplicateProject: (projectId: string) => void;
  onDeleteProject: (projectId: string) => void;
  onShuffleAll: () => void;
  onOpenGenerate: () => void;
  onPreviewNewTab: () => void;
}

export function PagesGridView({
  theme,
  projects,
  activeProjectId,
  activeConfig,
  onReturnToBrowser,
  onSwitchProject,
  onCreateProject,
  onDuplicateProject,
  onDeleteProject,
  onShuffleAll,
  onOpenGenerate,
  onPreviewNewTab,
}: PagesGridViewProps) {
  const isDark = theme === "dark";

  return (
    <div className="flex min-h-0 flex-1 flex-col px-5 pb-4">
      <div
        className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-[12px] ${
          isDark
            ? "border border-[#2C2C2C] bg-[#1F1F1F] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : "bg-white shadow-shuffle-card"
        }`}
      >
        {/* Grid View Header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 ${
            isDark ? "border-[#2E2E2E] bg-[#242424]" : "border-[#EEF1F4] bg-white"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3758F9]/12 text-[#3758F9]">
              <GridViewIcon width={16} height={16} />
            </span>
            <div>
              <h2
                className={`text-[14px] font-bold ${
                  isDark ? "text-white" : "text-[#161E2E]"
                }`}
              >
                Pages &amp; Projects Overview
              </h2>
              <p className={`text-[11.5px] ${isDark ? "text-[#9CA3AF]" : "text-[#64748B]"}`}>
                Switch between client websites, shuffle current sections, or batch-generate new sites.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onShuffleAll}
              className={`rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                isDark
                  ? "border-[#333333] bg-[#2B2B2B] text-white hover:border-[#444]"
                  : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:bg-[#EEF1F4]"
              }`}
            >
              Shuffle All
            </button>
            <button
              type="button"
              onClick={onOpenGenerate}
              className={`rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                isDark
                  ? "border-[#333333] bg-[#2B2B2B] text-white hover:border-[#444]"
                  : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:bg-[#EEF1F4]"
              }`}
            >
              Batch Generate
            </button>
            <button
              type="button"
              onClick={onCreateProject}
              className="rounded-lg bg-[#3758F9] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#2847E0]"
            >
              + New Project
            </button>
          </div>
        </div>

        {/* Grid Cards */}
        <div className="shuffle-scroll flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {/* Active Current Page Card */}
            <div
              className={`flex flex-col justify-between rounded-xl border-2 p-4 transition-shadow ${
                isDark
                  ? "border-[#3758F9] bg-[#181C28]"
                  : "border-[#3758F9] bg-[#F8FAFF] shadow-sm"
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                      style={{
                        backgroundColor:
                          activeConfig.settings.customTheme?.accent ?? "#3758F9",
                      }}
                    />
                    <span className="truncate text-[13.5px] font-bold">
                      {activeConfig.content.siteName || "index.html"}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#3758F9] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                    Active
                  </span>
                </div>

                <div
                  className={`mb-3 rounded-lg border p-3 ${
                    isDark
                      ? "border-[#2D3348] bg-[#12151E]"
                      : "border-[#E2E8F0] bg-white"
                  }`}
                >
                  <p className="mb-2 text-[11px] font-semibold opacity-70">
                    index.html · {activeConfig.sections.length} sections
                  </p>
                  {activeConfig.sections.length === 0 ? (
                    <p className="text-[11.5px] opacity-60">Empty canvas</p>
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {activeConfig.sections.slice(0, 6).map((s) => {
                        const entry = getSectionById(s.sectionId);
                        return (
                          <span
                            key={s.uid}
                            className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                              isDark
                                ? "bg-[#242938] text-[#CBD5E1]"
                                : "bg-[#F1F5F9] text-[#475569]"
                            }`}
                          >
                            {entry ? CATEGORY_LABELS[entry.category] : s.sectionId}
                          </span>
                        );
                      })}
                      {activeConfig.sections.length > 6 && (
                        <span className="px-1 text-[10px] opacity-65">
                          +{activeConfig.sections.length - 6} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={onReturnToBrowser}
                  className="flex-1 rounded-lg bg-[#3758F9] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#2847E0]"
                >
                  Edit in Browser view
                </button>
                <button
                  type="button"
                  onClick={onPreviewNewTab}
                  title="Preview in new tab"
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                    isDark
                      ? "border-[#333333] bg-[#242424] text-[#DFDFDF] hover:bg-[#2E2E2E]"
                      : "border-[#E4EAEE] bg-white text-[#3758F9] hover:bg-[#F1F5F9]"
                  }`}
                >
                  <OpenTabIcon width={14} height={14} />
                </button>
              </div>
            </div>

            {/* Saved Projects Cards */}
            {projects
              .filter((p) => p.id !== activeProjectId)
              .map((proj) => {
                const accent = proj.config.settings.customTheme?.accent ?? "#3758F9";
                return (
                  <div
                    key={proj.id}
                    className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                      isDark
                        ? "border-[#2E2E2E] bg-[#242424] hover:border-[#404040]"
                        : "border-[#E4EAEE] bg-[#FAFBFD] hover:border-[#CBD5E1]"
                    }`}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                            style={{ backgroundColor: accent }}
                          />
                          <span className="truncate text-[13.5px] font-bold">
                            {proj.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-[11px] font-medium opacity-60">
                          {proj.config.sections.length}s
                        </span>
                      </div>

                      <div
                        className={`mb-3 rounded-lg border p-3 ${
                          isDark
                            ? "border-[#2E2E2E] bg-[#1A1A1A]"
                            : "border-[#E9EEF3] bg-white"
                        }`}
                      >
                        <div className="flex flex-wrap gap-1">
                          {proj.config.sections.slice(0, 6).map((s) => {
                            const entry = getSectionById(s.sectionId);
                            return (
                              <span
                                key={s.uid}
                                className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                  isDark
                                    ? "bg-[#2C2C2C] text-[#D4D4D4]"
                                    : "bg-[#F1F5F9] text-[#475569]"
                                }`}
                              >
                                {entry ? CATEGORY_LABELS[entry.category] : s.sectionId}
                              </span>
                            );
                          })}
                          {proj.config.sections.length === 0 && (
                            <span className="text-[11px] opacity-60">Empty project</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          onSwitchProject(proj.id);
                          onReturnToBrowser();
                        }}
                        className={`flex-1 rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                          isDark
                            ? "border-[#383838] bg-[#2D2D2D] text-white hover:bg-[#383838]"
                            : "border-[#CBD5E1] bg-white text-[#161E2E] hover:bg-[#F1F5F9]"
                        }`}
                      >
                        Open Project
                      </button>
                      <button
                        type="button"
                        onClick={() => onDuplicateProject(proj.id)}
                        title="Duplicate project"
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isDark
                            ? "border-[#333333] bg-[#2A2A2A] text-[#DFDFDF] hover:bg-[#343434]"
                            : "border-[#E4EAEE] bg-white text-[#536387] hover:bg-[#F1F5F9]"
                        }`}
                      >
                        <GridDuplicateIcon width={13} height={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProject(proj.id)}
                        title="Delete project"
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isDark
                            ? "border-[#333333] bg-[#2A2A2A] text-[#F87171] hover:bg-[#EF4444]/20"
                            : "border-[#E4EAEE] bg-white text-[#DC2626] hover:bg-[#FEE2E2]"
                        }`}
                      >
                        <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                          <path
                            d="M2.5 3.8H11.5M5.2 3.8V2.5C5.2 2.1 5.5 1.8 5.9 1.8H8.1C8.5 1.8 8.8 2.1 8.8 2.5V3.8M10.2 3.8V11.2C10.2 11.8 9.7 12.2 9.2 12.2H4.8C4.3 12.2 3.8 11.8 3.8 11.2V3.8"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}

            {/* Add New Project Dashed Tile */}
            <button
              type="button"
              onClick={onCreateProject}
              className={`flex min-h-[168px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                isDark
                  ? "border-[#333333] bg-[#1B1B1B] text-[#9CA3AF] hover:border-[#3758F9] hover:text-white"
                  : "border-[#CBD5E1] bg-[#FAFBFD] text-[#64748B] hover:border-[#3758F9] hover:text-[#3758F9]"
              }`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3758F9]/12 text-[18px] font-bold text-[#3758F9]">
                +
              </span>
              <span className="text-[13px] font-semibold">Create New Project</span>
              <span className="text-[11px] opacity-75">
                Start a fresh client site or clone current config
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
