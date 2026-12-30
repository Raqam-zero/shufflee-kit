"use client";

import React, { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { EditorThemeMode, SiteConfig } from "@/types/shufflekit";
import {
  CloseModalIcon,
  HtmlFormatIcon,
  JsxFormatIcon,
  LaravelFormatIcon,
  NextJsFormatIcon,
  PugFormatIcon,
  SymfonyFormatIcon,
} from "@/components/icons/ShuffleIcons";

interface ExportModalProps {
  theme: EditorThemeMode;
  open: boolean;
  config: SiteConfig;
  onClose: () => void;
  onImportConfig: (nextConfig: SiteConfig) => void;
  onClearCanvas: () => void;
}

const DISABLED_FORMATS = [
  { id: "tsx", label: "Next.js (TSX)", Icon: NextJsFormatIcon },
  { id: "jsx", label: "Next.js (JSX)", Icon: JsxFormatIcon },
  { id: "html", label: "Static HTML", Icon: HtmlFormatIcon },
  { id: "pug", label: "Pug", Icon: PugFormatIcon },
  { id: "laravel", label: "Laravel Blade", Icon: LaravelFormatIcon },
  { id: "symfony", label: "Symfony Twig", Icon: SymfonyFormatIcon },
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

export function EditorModals({
  theme,
  open,
  config,
  onClose,
  onImportConfig,
  onClearCanvas,
}: ExportModalProps) {
  const isDark = theme === "dark";
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const jsonString = useMemo(() => JSON.stringify(config, null, 2), [config]);

  const handleDownloadJson = () => {
    const blob = new Blob([jsonString], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${config.content.siteName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-config.json`;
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
        setImportError("Invalid ShuffleKit JSON config. Missing version, sections, settings, or content.");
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
          className={`animate-modal-in fixed left-1/2 top-1/2 z-[240] w-[92vw] max-w-[740px] rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
        >
          <div className="mb-4 flex items-start justify-between">
            <div>
              <Dialog.Title className="text-[19px] font-bold">Export &amp; Import Project</Dialog.Title>
              <Dialog.Description className={`mt-0.5 text-[13px] ${isDark ? "text-[#A3A3A3]" : "text-[#536387]"}`}>
                Export or restore the complete ShuffleKit JSON config. Code exporters are coming soon.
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

          {/* Format Selector Row (JSON Active, others visible & disabled with Coming soon) */}
          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="flex items-center justify-between rounded-lg border-2 border-[#3758F9] bg-[#3758F9]/10 px-3 py-2 text-[12px] font-semibold text-[#3758F9]">
              <span>JSON Config</span>
              <span className="rounded bg-[#3758F9] px-1.5 py-0.5 text-[9.5px] text-white">Active</span>
            </div>
            {DISABLED_FORMATS.slice(0, 3).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                disabled
                className={`flex cursor-not-allowed items-center justify-between rounded-lg border px-2.5 py-2 text-[11.5px] opacity-55 ${
                  isDark ? "border-[#303030] bg-[#242424]" : "border-[#E4EAEE] bg-[#F8FAFC]"
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Icon width={13} height={13} />
                  <span className="truncate">{label}</span>
                </span>
                <span className="shrink-0 text-[9px] font-semibold uppercase opacity-75">Soon</span>
              </button>
            ))}
          </div>

          <Tabs.Root defaultValue="export">
            <Tabs.List className={`mb-4 flex gap-5 border-b ${isDark ? "border-[#2E2E2E]" : "border-[#EEF1F4]"}`}>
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
                <p className="text-[12px] font-medium text-[#DF3C4B]">{importError}</p>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!importText.trim()}
                  onClick={handleImportSubmit}
                  className="rounded-lg bg-[#3758F9] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#2847E0] disabled:opacity-40"
                >
                  Restore Site from JSON
                </button>
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
