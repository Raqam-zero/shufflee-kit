"use client";

import React, { useEffect, useMemo, useState } from "react";
import JSZip from "jszip";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { EditorThemeMode, SiteConfig } from "@/types/shufflekit";
import { resolveConfigPages } from "@/store/useEditorStore";
import {
  CloseModalIcon,
  GitProviderIcon,
  HostingProviderIcon,
  HtmlFormatIcon,
  JsxFormatIcon,
  NextJsFormatIcon,
  SshProviderIcon,
  ZipProviderIcon,
} from "@/components/icons/ShuffleIcons";

export type ActiveExportFormat = "tsx" | "json";

interface ExportModalProps {
  theme: EditorThemeMode;
  open: boolean;
  config: SiteConfig;
  projectName?: string;
  initialFormat?: ActiveExportFormat;
  onClose: () => void;
  onImportConfig: (nextConfig: SiteConfig) => void;
  onClearCanvas: () => void;
  onNotify?: (message: string) => void;
}

const DISABLED_FORMATS = [
  { id: "jsx", label: "Next.js (JSX)", Icon: JsxFormatIcon },
  { id: "html", label: "Static HTML", Icon: HtmlFormatIcon },
] as const;

const DISABLED_DESTINATIONS = [
  { id: "git", label: "Git Repo", Icon: GitProviderIcon },
  { id: "ssh", label: "SSH Server", Icon: SshProviderIcon },
  { id: "hosting", label: "Hosting", Icon: HostingProviderIcon },
] as const;

function isValidSiteConfig(obj: unknown): obj is SiteConfig {
  if (!obj || typeof obj !== "object") return false;
  const candidate = obj as Partial<SiteConfig>;
  return (
    candidate.version === 1 &&
    Array.isArray(candidate.sections) &&
    typeof candidate.settings === "object" &&
    candidate.settings !== null &&
    typeof candidate.content === "object" &&
    candidate.content !== null
  );
}

function filenameToRoute(filename: string): string {
  const cleaned = filename
    .trim()
    .replace(/\.html?$/i, "")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();
  if (!cleaned || cleaned === "index") return "/";
  return `/${cleaned}`;
}

export function EditorModals({
  theme,
  open,
  config,
  projectName,
  initialFormat = "tsx",
  onClose,
  onImportConfig,
  onClearCanvas,
  onNotify,
}: ExportModalProps) {
  const isDark = theme === "dark";
  const [selectedFormat, setSelectedFormat] =
    useState<ActiveExportFormat>(initialFormat);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [exportingZip, setExportingZip] = useState(false);
  const [exportProgress, setExportProgress] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportDoneInfo, setExportDoneInfo] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedFormat(initialFormat);
      setExportProgress(null);
      setExportError(null);
      setExportDoneInfo(null);
    }
  }, [open, initialFormat]);

  const jsonString = useMemo(() => JSON.stringify(config, null, 2), [config]);

  const exportSummary = useMemo(() => {
    const { pages } = resolveConfigPages(config);
    const routes = pages.map((p) => ({
      id: p.id,
      route: filenameToRoute(p.filename),
      visibleCount: p.sections.filter((s) => !s.hidden).length,
    }));
    const totalVisible = routes.reduce((sum, r) => sum + r.visibleCount, 0);
    const slug = (projectName || config.content.siteName || "shufflekit-site")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "shufflekit-site";

    return {
      slug,
      zipFilename: `${slug}-nextjs-tsx.zip`,
      routes,
      totalVisible,
    };
  }, [config, projectName]);

  const handleDownloadNextJsZip = async () => {
    if (exportSummary.totalVisible === 0) {
      setExportError("Add at least one visible section before exporting.");
      return;
    }

    setExportingZip(true);
    setExportProgress("Generating Next.js TSX files...");
    setExportError(null);
    setExportDoneInfo(null);

    try {
      const res = await fetch("/api/export-nextjs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          config,
          projectName: projectName || config.content.siteName,
        }),
      });

      if (!res.ok) {
        let errMsg = "Failed to generate Next.js project bundle.";
        try {
          const data = (await res.json()) as { error?: string };
          if (data?.error) errMsg = data.error;
        } catch {
          // ignore
        }
        throw new Error(errMsg);
      }

      const bundle = (await res.json()) as {
        filename: string;
        files: Record<string, string>;
        assetPaths: string[];
        pageCount: number;
        sectionCount: number;
      };

      const zip = new JSZip();
      for (const [relPath, fileContent] of Object.entries(bundle.files)) {
        zip.file(relPath, fileContent);
      }

      const assets = bundle.assetPaths ?? [];
      let completedAssets = 0;
      const BATCH_SIZE = 8;
      for (let i = 0; i < assets.length; i += BATCH_SIZE) {
        const batch = assets.slice(i, i + BATCH_SIZE);
        setExportProgress(
          `Packaging assets (${Math.min(i + batch.length, assets.length)}/${assets.length})...`
        );
        await Promise.all(
          batch.map(async (assetPath) => {
            try {
              const assetRes = await fetch(assetPath);
              if (!assetRes.ok) return;
              const buf = await assetRes.arrayBuffer();
              const cleanRel = assetPath.replace(/^\/+/, "");
              zip.file(`public/${cleanRel}`, buf);
            } catch {
              // ignore missing optional asset
            } finally {
              completedAssets += 1;
            }
          })
        );
      }

      setExportProgress("Compressing ZIP archive...");
      const blob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });

      const downloadName = bundle.filename || exportSummary.zipFilename;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = downloadName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      const totalFiles = Object.keys(zip.files).length;
      const infoMsg = `Downloaded ${downloadName} (${totalFiles} files, ${completedAssets} assets)`;
      setExportDoneInfo(infoMsg);
      onNotify?.(infoMsg);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : "Failed to export Next.js ZIP."
      );
    } finally {
      setExportingZip(false);
      setExportProgress(null);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonString], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${exportSummary.slug}-config.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(jsonString).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleImportSubmit = () => {
    setImportError(null);
    try {
      const parsed: unknown = JSON.parse(importText);
      if (!isValidSiteConfig(parsed)) {
        setImportError(
          "Invalid ShuffleKit JSON config. Missing version, sections, settings, or content."
        );
        return;
      }
      onImportConfig(parsed);
      setImportText("");
      onClose();
    } catch {
      setImportError("Could not parse JSON. Check syntax and try again.");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImportText(reader.result);
        setImportError(null);
      }
    };
    reader.readAsText(file);
  };

  const surfaceCls = isDark
    ? "bg-[#1D1D1D] text-[#DFDFDF] border border-[#2E2E2E]"
    : "bg-white text-[#161E2E]";

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[240] bg-[#0F172A]/50 backdrop-blur-[5px] animate-fade-in" />
        <Dialog.Content
          className={`animate-modal-in fixed left-1/2 top-1/2 z-[240] w-[92vw] max-w-[760px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
        >
          <div className="mb-4 flex items-start justify-between">
            <div>
              <Dialog.Title className="text-[19px] font-bold">
                Export &amp; Import Project
              </Dialog.Title>
              <Dialog.Description
                className={`mt-0.5 text-[13px] ${
                  isDark ? "text-[#A3A3A3]" : "text-[#536387]"
                }`}
              >
                Export a complete Next.js (TSX) project as a ZIP archive, or export/restore JSON config.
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

          {/* Format Selector Row */}
          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <button
              type="button"
              data-testid="export-format-tsx-btn"
              onClick={() => setSelectedFormat("tsx")}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-[12px] font-semibold transition-colors ${
                selectedFormat === "tsx"
                  ? "border-2 border-[#3758F9] bg-[#3758F9]/10 text-[#3758F9]"
                  : isDark
                  ? "border border-[#303030] bg-[#242424] text-[#DFDFDF] hover:border-[#404040]"
                  : "border border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:border-[#CBD5E1]"
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <NextJsFormatIcon width={14} height={14} />
                <span className="truncate">Next.js (TSX)</span>
              </span>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] ${
                  selectedFormat === "tsx"
                    ? "bg-[#3758F9] text-white"
                    : "bg-[#10B981]/15 text-[#10B981]"
                }`}
              >
                ZIP
              </span>
            </button>

            <button
              type="button"
              data-testid="export-format-json-btn"
              onClick={() => setSelectedFormat("json")}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-[12px] font-semibold transition-colors ${
                selectedFormat === "json"
                  ? "border-2 border-[#3758F9] bg-[#3758F9]/10 text-[#3758F9]"
                  : isDark
                  ? "border border-[#303030] bg-[#242424] text-[#DFDFDF] hover:border-[#404040]"
                  : "border border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:border-[#CBD5E1]"
              }`}
            >
              <span className="truncate">JSON Config</span>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] ${
                  selectedFormat === "json"
                    ? "bg-[#3758F9] text-white"
                    : "bg-black/10 text-current opacity-70 dark:bg-white/10"
                }`}
              >
                Config
              </span>
            </button>

            {DISABLED_FORMATS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                disabled
                className={`flex cursor-not-allowed items-center justify-between rounded-lg border px-2.5 py-2 text-[11.5px] opacity-50 ${
                  isDark
                    ? "border-[#303030] bg-[#242424]"
                    : "border-[#E4EAEE] bg-[#F8FAFC]"
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Icon width={13} height={13} />
                  <span className="truncate">{label}</span>
                </span>
                <span className="shrink-0 text-[9px] font-semibold uppercase opacity-75">
                  Soon
                </span>
              </button>
            ))}
          </div>

          {selectedFormat === "tsx" ? (
            <div className="space-y-4">
              {/* Destination Row (ZIP Active, others Soon) */}
              <div>
                <div
                  className={`mb-2 text-[11px] font-bold uppercase tracking-[0.06em] ${
                    isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                  }`}
                >
                  Destination
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="flex items-center justify-between rounded-lg border-2 border-[#3758F9] bg-[#3758F9]/10 px-3 py-2 text-[12px] font-semibold text-[#3758F9]">
                    <span className="flex items-center gap-1.5 truncate">
                      <ZipProviderIcon width={14} height={14} />
                      <span className="truncate">ZIP archive</span>
                    </span>
                    <span className="rounded bg-[#3758F9] px-1.5 py-0.5 text-[9.5px] text-white">
                      Active
                    </span>
                  </div>
                  {DISABLED_DESTINATIONS.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      disabled
                      className={`flex cursor-not-allowed items-center justify-between rounded-lg border px-2.5 py-2 text-[11.5px] opacity-50 ${
                        isDark
                          ? "border-[#303030] bg-[#242424]"
                          : "border-[#E4EAEE] bg-[#F8FAFC]"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <Icon width={13} height={13} />
                        <span className="truncate">{label}</span>
                      </span>
                      <span className="shrink-0 text-[9px] font-semibold uppercase opacity-75">
                        Soon
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Export Bundle Preview */}
              <div
                className={`rounded-xl border p-4 ${
                  isDark
                    ? "border-[#2D2D2D] bg-[#141414]"
                    : "border-[#E4EAEE] bg-[#F8FAFC]"
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[13px] font-bold">
                      {exportSummary.zipFilename}
                    </div>
                    <div
                      className={`text-[11.5px] ${
                        isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                      }`}
                    >
                      Next.js 15 App Router · TypeScript (.tsx) · Tailwind CSS · Theme &amp; Button Tokens
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-[#3758F9]/15 px-2 py-0.5 text-[11px] font-semibold text-[#3758F9]">
                      {exportSummary.routes.length}{" "}
                      {exportSummary.routes.length === 1 ? "Page" : "Pages"}
                    </span>
                    <span className="rounded-md bg-[#10B981]/15 px-2 py-0.5 text-[11px] font-semibold text-[#10B981]">
                      {exportSummary.totalVisible} Sections
                    </span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-[#0F172A] p-3 font-mono text-[11px] leading-relaxed text-[#E2E8F0]">
                    <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                      Project Structure
                    </div>
                    <div>📦 {exportSummary.slug}/</div>
                    <div className="pl-3">├── package.json</div>
                    <div className="pl-3">├── tsconfig.json</div>
                    <div className="pl-3">├── tailwind.config.ts</div>
                    <div className="pl-3">├── next.config.ts</div>
                    <div className="pl-3">├── src/app/layout.tsx</div>
                    <div className="pl-3">├── src/app/globals.css</div>
                    <div className="pl-3">├── src/data/siteConfig.ts</div>
                    <div className="pl-3">├── src/components/PageRenderer.tsx</div>
                    <div className="pl-3">└── public/ (fonts &amp; used assets)</div>
                  </div>

                  <div
                    className={`rounded-lg border p-3 ${
                      isDark
                        ? "border-[#2A2A2A] bg-[#1C1C1C]"
                        : "border-[#E2E8F0] bg-white"
                    }`}
                  >
                    <div
                      className={`mb-2 text-[10.5px] font-bold uppercase tracking-wider ${
                        isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                      }`}
                    >
                      App Router Routes
                    </div>
                    <div className="max-h-[150px] space-y-1.5 overflow-y-auto">
                      {exportSummary.routes.map((r) => (
                        <div
                          key={r.id}
                          className={`flex items-center justify-between rounded-md px-2.5 py-1.5 text-[11.5px] ${
                            isDark ? "bg-[#262626]" : "bg-[#F8FAFC]"
                          }`}
                        >
                          <span className="font-mono font-semibold text-[#3758F9]">
                            {r.route}
                          </span>
                          <span className="text-[11px] opacity-70">
                            {r.visibleCount} sections
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {exportError && (
                <div className="rounded-lg border border-[#DF3C4B]/40 bg-[#DF3C4B]/10 px-3.5 py-2 text-[12px] font-medium text-[#DF3C4B]">
                  {exportError}
                </div>
              )}

              {exportDoneInfo && (
                <div className="rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-3.5 py-2 text-[12px] font-medium text-[#10B981]">
                  {exportDoneInfo} — Run <code className="font-mono">npm install &amp;&amp; npm run dev</code> inside the extracted folder.
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClearCanvas();
                    onClose();
                  }}
                  className="rounded-lg border border-[#DF3C4B]/40 bg-[#DF3C4B]/10 px-3.5 py-2 text-[12.5px] font-semibold text-[#DF3C4B] hover:bg-[#DF3C4B] hover:text-white"
                >
                  Clear Canvas
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className={`rounded-lg border px-4 py-2 text-[12.5px] font-semibold ${
                      isDark
                        ? "border-[#333333] bg-[#262626] hover:bg-[#333333]"
                        : "border-[#E4EAEE] bg-[#F8FAFC] hover:bg-[#EEF1F4]"
                    }`}
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    data-testid="download-nextjs-zip-btn"
                    disabled={exportingZip || exportSummary.totalVisible === 0}
                    onClick={handleDownloadNextJsZip}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#3758F9] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#2847E0] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ZipProviderIcon width={15} height={15} />
                    <span>
                      {exportingZip
                        ? exportProgress || "Bundling Next.js ZIP..."
                        : "Download Next.js (.tsx) ZIP"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Tabs.Root defaultValue="export">
              <Tabs.List
                className={`mb-4 flex gap-5 border-b ${
                  isDark ? "border-[#2E2E2E]" : "border-[#EEF1F4]"
                }`}
              >
                <Tabs.Trigger
                  value="export"
                  className="border-b-2 border-transparent pb-2 text-[13px] font-semibold data-[state=active]:border-[#3758F9] data-[state=active]:text-[#3758F9]"
                >
                  Export JSON
                </Tabs.Trigger>
                <Tabs.Trigger
                  value="import"
                  className="border-b-2 border-transparent pb-2 text-[13px] font-semibold data-[state=active]:border-[#3758F9] data-[state=active]:text-[#3758F9]"
                >
                  Import JSON
                </Tabs.Trigger>
              </Tabs.List>

              <Tabs.Content value="export" className="space-y-3">
                <pre className="shuffle-scroll max-h-[280px] overflow-auto rounded-xl bg-[#0F172A] p-4 font-mono text-[11.5px] leading-relaxed text-[#E2E8F0]">
                  <code>{jsonString}</code>
                </pre>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onClearCanvas();
                      onClose();
                    }}
                    className="rounded-lg border border-[#DF3C4B]/40 bg-[#DF3C4B]/10 px-3.5 py-2 text-[12.5px] font-semibold text-[#DF3C4B] hover:bg-[#DF3C4B] hover:text-white"
                  >
                    Clear Canvas
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className={`rounded-lg border px-4 py-2 text-[12.5px] font-semibold ${
                        isDark
                          ? "border-[#333333] bg-[#262626] hover:bg-[#333333]"
                          : "border-[#E4EAEE] bg-[#F8FAFC] hover:bg-[#EEF1F4]"
                      }`}
                    >
                      {copied ? "Copied!" : "Copy JSON"}
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadJson}
                      className="rounded-lg bg-[#3758F9] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#2847E0]"
                    >
                      Download .json
                    </button>
                  </div>
                </div>
              </Tabs.Content>

              <Tabs.Content value="import" className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12.5px] opacity-80">
                    Paste an exported ShuffleKit JSON config or upload a `.json` file:
                  </p>
                  <label className="cursor-pointer rounded-lg border border-[#3758F9]/40 bg-[#3758F9]/10 px-3 py-1.5 text-[12px] font-semibold text-[#3758F9] hover:bg-[#3758F9] hover:text-white">
                    Upload .json
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <textarea
                  rows={10}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder='{ "version": 1, "sections": [...], "settings": {...}, "content": {...} }'
                  className={`w-full rounded-xl border p-3 font-mono text-[11.5px] focus:border-[#3758F9] focus:outline-none ${
                    isDark
                      ? "border-[#333333] bg-[#141414] text-white"
                      : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E]"
                  }`}
                />
                {importError && (
                  <p className="text-[12px] font-medium text-[#DF3C4B]">
                    {importError}
                  </p>
                )}
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={!importText.trim()}
                    onClick={handleImportSubmit}
                    className="rounded-lg bg-[#3758F9] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0] disabled:opacity-40"
                  >
                    Import into Canvas
                  </button>
                </div>
              </Tabs.Content>
            </Tabs.Root>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
