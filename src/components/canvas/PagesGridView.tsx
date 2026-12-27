"use client";

import React, { useState } from "react";
import { EditorPage, StyleThemeConfig, ThemeMode } from "@/types/editor";
import { BrowserViewIcon } from "@/components/icons/ShuffleIcons";
import { SectionRenderer } from "./SectionRenderer";

interface PagesGridViewProps {
  theme: ThemeMode;
  pages: EditorPage[];
  activePageId: string;
  styleTheme: StyleThemeConfig;
  onSelectPage: (pageId: string) => void;
  onEditInBrowser: (pageId: string) => void;
  onAddPage: (name: string) => void;
}

export function PagesGridView({
  theme,
  pages,
  activePageId,
  styleTheme,
  onSelectPage,
  onEditInBrowser,
  onAddPage,
}: PagesGridViewProps) {
  const isDark = theme === "dark";
  const [newName, setNewName] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newName.trim().replace(/\.html$/i, "");
    if (!cleaned) return;
    onAddPage(`${cleaned.toLowerCase().replace(/[^a-z0-9-_]/g, "-")}.html`);
    setNewName("");
    setShowForm(false);
  };

  return (
    <section
      id="pages-grid"
      className="shuffle-scroll flex-1 overflow-y-auto px-6 pb-6"
      style={{
        backgroundImage: isDark
          ? "radial-gradient(#2D2D2D 1px, transparent 1px)"
          : "radial-gradient(#D5DAE1 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-6 py-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => {
          const isActive = page.id === activePageId;
          return (
            <div
              key={page.id}
              onClick={() => onSelectPage(page.id)}
              onDoubleClick={() => onEditInBrowser(page.id)}
              className={`group cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-150 ${
                isActive
                  ? "border-[#3758F9] shadow-lg"
                  : isDark
                    ? "border-[#2E2E2E] bg-[#1F1F1F] hover:border-[#4B5563]"
                    : "border-[#E4EAEE] bg-white hover:border-[#94A3B8]"
              }`}
            >
              {/* Miniature Preview Header */}
              <div
                className={`flex items-center justify-between border-b px-3 py-2 text-[12px] font-medium ${
                  isDark
                    ? "border-[#2E2E2E] bg-[#242424] text-[#DFDFDF]"
                    : "border-[#EEF1F4] bg-[#F8FAFC] text-[#161E2E]"
                }`}
              >
                <span className="truncate">{page.name}</span>
                {isActive && (
                  <span className="rounded bg-[#3758F9]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#3758F9]">
                    Active
                  </span>
                )}
              </div>

              {/* Scaled Preview */}
              <div className="relative h-[190px] overflow-hidden bg-white">
                <div className="pointer-events-none origin-top-left scale-[0.34] w-[294%]">
                  {page.sections.slice(0, 2).map((sec) => (
                    <SectionRenderer
                      key={sec.uid}
                      section={sec}
                      device="desktop"
                      selectedNodeId={null}
                      styleTheme={styleTheme}
                      onSelectNode={() => {}}
                    />
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/25 group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditInBrowser(page.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#3758F9] px-3.5 py-2 text-[12px] font-medium text-white shadow-md hover:bg-[#2847E0]"
                  >
                    <BrowserViewIcon width={14} height={14} />
                    <span>Edit page</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Add Page Card matching 01_desktop_initial.png Grid View illustration */}
        <div
          className={`flex min-h-[230px] flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
            isDark
              ? "border-[#383838] bg-[#1C1C1C]/70 hover:border-[#22C55E]"
              : "border-[#86EFAC] bg-[#F0FDF4]/70 hover:border-[#22C55E]"
          }`}
        >
          {!showForm ? (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="flex flex-col items-center gap-3 focus:outline-none"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#16A34A]">
                <i className="icon-sidebar-plus text-[16px]" />
              </span>
              <span className="rounded-lg bg-[#22C55E] px-4 py-1.5 text-[12.5px] font-semibold text-white shadow-sm hover:bg-[#16A34A]">
                + Add page
              </span>
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="w-full max-w-[200px] space-y-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="pricing.html"
                autoFocus
                className={`w-full rounded-lg border px-3 py-1.5 text-[12.5px] focus:outline-none ${
                  isDark
                    ? "border-[#383838] bg-[#262626] text-white"
                    : "border-[#D5DAE1] bg-white text-[#161E2E]"
                }`}
              />
              <div className="flex gap-1.5">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#22C55E] py-1.5 text-[12px] font-semibold text-white hover:bg-[#16A34A]"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg px-2.5 py-1.5 text-[12px] text-[#536387] hover:bg-black/5"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
