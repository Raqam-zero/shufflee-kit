"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import JSZip from "jszip";
import * as Dialog from "@radix-ui/react-dialog";
import * as Select from "@radix-ui/react-select";
import * as Switch from "@radix-ui/react-switch";
import * as Tabs from "@radix-ui/react-tabs";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EditorThemeMode, SiteConfig } from "@/types/shufflekit";
import { resolveConfigPages } from "@/store/useEditorStore";
import { buildHtmlExportBundle } from "@/lib/htmlExporter";
import {
  buildFigmaExportBundle,
  FigmaExportBundle,
} from "@/lib/figmaExporter";
import {
  CloseModalIcon,
  FigmaProviderIcon,
  GitProviderIcon,
  HtmlFormatIcon,
  JsxFormatIcon,
  NextJsFormatIcon,
  ZipProviderIcon,
} from "@/components/icons/ShuffleIcons";

export type ActiveExportFormat = "tsx" | "jsx" | "html" | "json";
export type ActiveExportDestination = "zip" | "git" | "figma";

interface ExportModalProps {
  theme: EditorThemeMode;
  open: boolean;
  config: SiteConfig;
  projectName?: string;
  initialFormat?: ActiveExportFormat;
  initialDestination?: ActiveExportDestination;
  onChangeFormat?: (format: ActiveExportFormat) => void;
  onChangeDestination?: (destination: ActiveExportDestination) => void;
  onClose: () => void;
  onImportConfig: (nextConfig: SiteConfig) => void;
  onClearCanvas: () => void;
  onNotify?: (message: string) => void;
}

interface GitHubUser {
  login: string;
  name: string;
  avatarUrl: string;
  htmlUrl?: string;
}

interface GitHubOwnerOption {
  login: string;
  name: string;
  type: "user" | "org";
  avatarUrl: string;
}

interface GitHubRepoItem {
  name: string;
  fullName: string;
  owner: string;
  private: boolean;
  defaultBranch: string;
  htmlUrl: string;
}

const FORMAT_OPTIONS = [
  {
    id: "tsx" as const,
    label: "Next.js (TSX)",
    badge: "TS",
    Icon: NextJsFormatIcon,
  },
  {
    id: "jsx" as const,
    label: "Next.js (JSX)",
    badge: "JS",
    Icon: JsxFormatIcon,
  },
  {
    id: "html" as const,
    label: "HTML",
    badge: "Static",
    Icon: HtmlFormatIcon,
  },
] as const;

const DESTINATION_OPTIONS = [
  { id: "zip" as const, label: "ZIP archive", Icon: ZipProviderIcon },
  { id: "git" as const, label: "Git repository", Icon: GitProviderIcon },
  { id: "figma" as const, label: "Figma", Icon: FigmaProviderIcon },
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

function filenameToRoute(
  filename: string,
  format: ActiveExportFormat
): string {
  const cleaned = filename
    .trim()
    .replace(/\.html?$/i, "")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();
  if (format === "html") {
    return !cleaned || cleaned === "index" ? "index.html" : `${cleaned}.html`;
  }
  if (!cleaned || cleaned === "index") return "/";
  return `/${cleaned}`;
}

export function EditorModals({
  theme,
  open,
  config,
  projectName,
  initialFormat = "tsx",
  initialDestination = "zip",
  onChangeFormat,
  onChangeDestination,
  onClose,
  onImportConfig,
  onClearCanvas,
  onNotify,
}: ExportModalProps) {
  const isDark = theme === "dark";
  const [selectedFormat, setSelectedFormat] =
    useState<ActiveExportFormat>(initialFormat);
  const [selectedDestination, setSelectedDestination] =
    useState<ActiveExportDestination>(initialDestination);

  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [exportingZip, setExportingZip] = useState(false);
  const [exportProgress, setExportProgress] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportDoneInfo, setExportDoneInfo] = useState<string | null>(null);

  // GitHub destination state
  const [ghLoading, setGhLoading] = useState(false);
  const [ghUser, setGhUser] = useState<GitHubUser | null>(null);
  const [ghTokenInput, setGhTokenInput] = useState("");
  const [ghConnecting, setGhConnecting] = useState(false);
  const [ghOwners, setGhOwners] = useState<GitHubOwnerOption[]>([]);
  const [ghRepos, setGhRepos] = useState<GitHubRepoItem[]>([]);
  const [ghSelectedOwner, setGhSelectedOwner] = useState<string>("");
  const [ghRepoMode, setGhRepoMode] = useState<"existing" | "new">("new");
  const [ghSelectedRepo, setGhSelectedRepo] = useState<string>("");
  const [ghNewRepoName, setGhNewRepoName] = useState<string>("");
  const [ghIsPrivate, setGhIsPrivate] = useState(false);
  const [ghBranch, setGhBranch] = useState("main");
  const [ghCommitMsg, setGhCommitMsg] = useState("Export site from ShuffleKit");
  const [ghPushing, setGhPushing] = useState(false);
  const [ghResult, setGhResult] = useState<{
    repoFullName: string;
    repoUrl: string;
    commitUrl: string;
    branch: string;
    fileCount: number;
  } | null>(null);

  // Figma destination state
  const [figmaLoading, setFigmaLoading] = useState(false);
  const [figmaBundle, setFigmaBundle] = useState<FigmaExportBundle | null>(null);
  const [figmaCopiedPageId, setFigmaCopiedPageId] = useState<string | null>(null);

  const jsonString = useMemo(() => JSON.stringify(config, null, 2), [config]);

  const exportSummary = useMemo(() => {
    const { pages } = resolveConfigPages(config);
    const routes = pages.map((p) => ({
      id: p.id,
      route: filenameToRoute(p.filename, selectedFormat),
      visibleCount: p.sections.filter((s) => !s.hidden).length,
    }));
    const totalVisible = routes.reduce((sum, r) => sum + r.visibleCount, 0);
    const slug =
      (projectName || config.content.siteName || "shufflekit-site")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "shufflekit-site";

    const zipFilename =
      selectedFormat === "jsx"
        ? `${slug}-nextjs-jsx.zip`
        : selectedFormat === "html"
          ? `${slug}-html.zip`
          : `${slug}-nextjs-tsx.zip`;

    return {
      slug,
      zipFilename,
      routes,
      totalVisible,
    };
  }, [config, projectName, selectedFormat]);

  useEffect(() => {
    if (open) {
      setSelectedFormat(initialFormat);
      setSelectedDestination(initialDestination);
      setExportProgress(null);
      setExportError(null);
      setExportDoneInfo(null);
      setGhResult(null);
      setFigmaBundle(null);
      setGhNewRepoName(exportSummary.slug);
    }
  }, [open, initialFormat, initialDestination, exportSummary.slug]);

  const handleSelectFormat = (fmt: ActiveExportFormat) => {
    setSelectedFormat(fmt);
    setExportError(null);
    setExportDoneInfo(null);
    setGhResult(null);
    onChangeFormat?.(fmt);
  };

  const handleSelectDestination = (dest: ActiveExportDestination) => {
    setSelectedDestination(dest);
    setExportError(null);
    setExportDoneInfo(null);
    setGhResult(null);
    onChangeDestination?.(dest);
  };

  const loadGitHubSession = useCallback(async () => {
    setGhLoading(true);
    try {
      const authRes = await fetch("/api/github/auth", { cache: "no-store" });
      const authData = (await authRes.json()) as {
        connected?: boolean;
        user?: GitHubUser;
      };
      if (!authData.connected || !authData.user) {
        setGhUser(null);
        setGhOwners([]);
        setGhRepos([]);
        return;
      }

      setGhUser(authData.user);
      const reposRes = await fetch("/api/github/repos", { cache: "no-store" });
      if (reposRes.ok) {
        const data = (await reposRes.json()) as {
          owners?: GitHubOwnerOption[];
          repos?: GitHubRepoItem[];
        };
        const owners = data.owners ?? [];
        const repos = data.repos ?? [];
        setGhOwners(owners);
        setGhRepos(repos);
        if (owners.length > 0) {
          setGhSelectedOwner((prev) => prev || owners[0].login);
        }
        if (repos.length > 0) {
          setGhSelectedRepo((prev) => prev || repos[0].name);
        }
      }
    } catch {
      // ignore initial check errors
    } finally {
      setGhLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open && selectedFormat !== "json" && selectedDestination === "git") {
      loadGitHubSession();
    }
  }, [open, selectedFormat, selectedDestination, loadGitHubSession]);

  const ownerRepos = useMemo(() => {
    if (!ghSelectedOwner) return ghRepos;
    return ghRepos.filter(
      (r) => r.owner.toLowerCase() === ghSelectedOwner.toLowerCase()
    );
  }, [ghRepos, ghSelectedOwner]);

  useEffect(() => {
    if (ownerRepos.length > 0) {
      const exists = ownerRepos.some((r) => r.name === ghSelectedRepo);
      if (!exists) {
        setGhSelectedRepo(ownerRepos[0].name);
        setGhBranch(ownerRepos[0].defaultBranch || "main");
      }
    }
  }, [ownerRepos, ghSelectedRepo]);

  const handleConnectGitHub = async () => {
    if (!ghTokenInput.trim()) {
      setExportError("Enter your GitHub Personal Access Token.");
      return;
    }
    setGhConnecting(true);
    setExportError(null);
    try {
      const res = await fetch("/api/github/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: ghTokenInput.trim() }),
      });
      const data = (await res.json()) as {
        connected?: boolean;
        user?: GitHubUser;
        error?: string;
      };
      if (!res.ok || !data.connected) {
        throw new Error(data.error || "Failed to connect GitHub account.");
      }
      setGhTokenInput("");
      await loadGitHubSession();
      onNotify?.(`Connected GitHub as @${data.user?.login}`);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : "Failed to connect GitHub account."
      );
    } finally {
      setGhConnecting(false);
    }
  };

  const handleDisconnectGitHub = async () => {
    await fetch("/api/github/auth", { method: "DELETE" });
    setGhUser(null);
    setGhOwners([]);
    setGhRepos([]);
    setGhResult(null);
    onNotify?.("Disconnected GitHub account");
  };

  const handleDownloadZip = async () => {
    if (exportSummary.totalVisible === 0) {
      setExportError("Add at least one visible section before exporting.");
      return;
    }

    setExportingZip(true);
    setExportError(null);
    setExportDoneInfo(null);

    try {
      let files: Record<string, string> = {};
      let assets: { sourceUrl: string; zipPath: string }[] = [];
      let filename = exportSummary.zipFilename;

      if (selectedFormat === "html") {
        setExportProgress("Rendering static HTML pages & CSS...");
        const htmlBundle = await buildHtmlExportBundle(
          config,
          projectName || config.content.siteName
        );
        files = htmlBundle.files;
        assets = htmlBundle.assets;
        filename = htmlBundle.filename;
      } else {
        setExportProgress(
          selectedFormat === "jsx"
            ? "Generating Next.js JSX files..."
            : "Generating Next.js TSX files..."
        );
        const res = await fetch("/api/export-nextjs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            config,
            projectName: projectName || config.content.siteName,
            format: selectedFormat === "jsx" ? "jsx" : "tsx",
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
          assets: { sourceUrl: string; zipPath: string }[];
        };
        files = bundle.files;
        assets = bundle.assets ?? [];
        filename = bundle.filename || filename;
      }

      const zip = new JSZip();
      for (const [relPath, fileContent] of Object.entries(files)) {
        zip.file(relPath, fileContent);
      }

      let completedAssets = 0;
      const BATCH_SIZE = 8;
      for (let i = 0; i < assets.length; i += BATCH_SIZE) {
        const batch = assets.slice(i, i + BATCH_SIZE);
        setExportProgress(
          `Packaging assets (${Math.min(i + batch.length, assets.length)}/${assets.length})...`
        );
        await Promise.all(
          batch.map(async (asset) => {
            try {
              const assetRes = await fetch(asset.sourceUrl);
              if (!assetRes.ok) return;
              const buf = await assetRes.arrayBuffer();
              zip.file(asset.zipPath, buf);
            } catch {
              // ignore optional asset fetch failures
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

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      const totalFiles = Object.keys(zip.files).length;
      const infoMsg = `Downloaded ${filename} (${totalFiles} files, ${completedAssets} assets)`;
      setExportDoneInfo(infoMsg);
      onNotify?.(infoMsg);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : "Failed to export ZIP archive."
      );
    } finally {
      setExportingZip(false);
      setExportProgress(null);
    }
  };

  const handlePushToGitHub = async () => {
    if (exportSummary.totalVisible === 0) {
      setExportError("Add at least one visible section before pushing.");
      return;
    }
    const ownerObj =
      ghOwners.find((o) => o.login === ghSelectedOwner) ?? ghOwners[0];
    if (!ownerObj) {
      setExportError("Select a GitHub account or organization.");
      return;
    }
    const repoName =
      ghRepoMode === "new" ? ghNewRepoName.trim() : ghSelectedRepo.trim();
    if (!repoName) {
      setExportError("Enter or select a target repository.");
      return;
    }

    setGhPushing(true);
    setExportError(null);
    setGhResult(null);

    try {
      const targetFmt =
        selectedFormat === "html" || selectedFormat === "jsx"
          ? selectedFormat
          : "tsx";

      let htmlBundle:
        | {
            files: Record<string, string>;
            assets: { sourceUrl: string; zipPath: string }[];
          }
        | undefined;

      if (targetFmt === "html") {
        setExportProgress("Rendering static HTML pages for push...");
        const built = await buildHtmlExportBundle(
          config,
          projectName || config.content.siteName
        );
        htmlBundle = { files: built.files, assets: built.assets };
      } else {
        setExportProgress(
          `Uploading ${targetFmt.toUpperCase()} project files to ${ownerObj.login}/${repoName}...`
        );
      }

      const res = await fetch("/api/github/push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          owner: ownerObj.login,
          ownerType: ownerObj.type,
          repoName,
          createNew: ghRepoMode === "new",
          isPrivate: ghIsPrivate,
          branch: ghBranch.trim() || "main",
          commitMessage: ghCommitMsg.trim(),
          format: targetFmt,
          projectName: projectName || config.content.siteName,
          config: targetFmt === "html" ? undefined : config,
          htmlBundle,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        repoFullName?: string;
        repoUrl?: string;
        commitUrl?: string;
        branch?: string;
        fileCount?: number;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "GitHub push failed.");
      }

      setGhResult({
        repoFullName: data.repoFullName || `${ownerObj.login}/${repoName}`,
        repoUrl: data.repoUrl || `https://github.com/${ownerObj.login}/${repoName}`,
        commitUrl: data.commitUrl || "",
        branch: data.branch || "main",
        fileCount: data.fileCount || 0,
      });
      await loadGitHubSession();
      onNotify?.(`Pushed to ${ownerObj.login}/${repoName}`);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : "Failed to push to GitHub."
      );
    } finally {
      setGhPushing(false);
      setExportProgress(null);
    }
  };

  const ensureFigmaBundle = useCallback(
    async (forceRefresh = false) => {
      if (exportSummary.totalVisible === 0) {
        setExportError(
          "Add at least one visible section before exporting to Figma."
        );
        return null;
      }
      if (!forceRefresh && figmaBundle && figmaBundle.pages.length > 0) {
        return figmaBundle;
      }
      setFigmaLoading(true);
      setExportError(null);
      try {
        const built = await buildFigmaExportBundle(
          config,
          projectName || config.content.siteName
        );
        setFigmaBundle(built);
        return built;
      } catch (err) {
        setExportError(
          err instanceof Error ? err.message : "Failed to generate Figma export."
        );
        return null;
      } finally {
        setFigmaLoading(false);
      }
    },
    [config, projectName, exportSummary.totalVisible, figmaBundle]
  );

  useEffect(() => {
    if (
      open &&
      selectedFormat !== "json" &&
      selectedDestination === "figma" &&
      !figmaBundle &&
      !figmaLoading &&
      !exportError &&
      exportSummary.totalVisible > 0
    ) {
      ensureFigmaBundle();
    }
  }, [
    open,
    selectedFormat,
    selectedDestination,
    figmaBundle,
    figmaLoading,
    exportError,
    exportSummary.totalVisible,
    ensureFigmaBundle,
  ]);

  const handleCopyPageSvgForFigma = async (pageId: string) => {
    const bundle = await ensureFigmaBundle();
    if (!bundle) return;
    const target = bundle.pages.find((p) => p.id === pageId);
    if (!target) return;
    await navigator.clipboard.writeText(target.svg);
    setFigmaCopiedPageId(pageId);
    onNotify?.(`Copied ${target.name} — paste inside Figma with Ctrl/Cmd+V`);
    setTimeout(() => setFigmaCopiedPageId(null), 2500);
  };

  const handleDownloadFigmaZip = async () => {
    const bundle = await ensureFigmaBundle(true);
    if (!bundle) return;
    setExportingZip(true);
    try {
      const zip = new JSZip();
      for (const [relPath, fileContent] of Object.entries(bundle.files)) {
        zip.file(relPath, fileContent);
      }
      const blob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = bundle.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setExportDoneInfo(
        `Downloaded ${bundle.filename} (${bundle.pageCount} SVG pages + Figma Plugin)`
      );
      onNotify?.(`Downloaded ${bundle.filename}`);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : "Failed to package Figma ZIP."
      );
    } finally {
      setExportingZip(false);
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

  const inputCls = isDark
    ? "h-9 w-full rounded-lg border border-[#333333] bg-[#141414] px-3 py-2 text-[12.5px] text-white placeholder:text-[#737373] focus-visible:border-[#3758F9] focus-visible:ring-[#3758F9]/25"
    : "h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[12.5px] text-[#0F172A] placeholder:text-[#94A3B8] focus-visible:border-[#3758F9] focus-visible:ring-[#3758F9]/25";

  const selectTriggerCls = isDark
    ? "flex h-9 w-full items-center justify-between rounded-lg border border-[#333333] bg-[#141414] px-3 text-[12.5px] font-medium text-white transition-colors hover:border-[#444444] focus:border-[#3758F9] focus:outline-none"
    : "flex h-9 w-full items-center justify-between rounded-lg border border-[#CBD5E1] bg-white px-3 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:border-[#94A3B8] focus:border-[#3758F9] focus:outline-none";

  const selectContentCls = isDark
    ? "z-[270] max-h-[240px] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-[#333333] bg-[#242424] p-1 text-white shadow-xl"
    : "z-[270] max-h-[240px] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-[#E4EAEE] bg-white text-[#161E2E] shadow-xl";

  const outlineBtnCls = isDark
    ? "border-[#333333] bg-[#262626] text-[#DFDFDF] hover:bg-[#333333] hover:text-white"
    : "border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:bg-[#EEF1F4]";

  const primaryBtnCls =
    "bg-[#3758F9] text-white hover:bg-[#2847E0] focus-visible:ring-[#3758F9]/40";

  const dangerBtnCls =
    "border border-[#DF3C4B]/40 bg-[#DF3C4B]/10 text-[#DF3C4B] hover:bg-[#DF3C4B] hover:text-white";

  const formatSubtitle =
    selectedFormat === "jsx"
      ? "Next.js 15 App Router · JavaScript (.jsx) · Tailwind CSS · Theme & Button Tokens"
      : selectedFormat === "html"
        ? "Static Multi-Page HTML5 · CSS3 Stylesheet · Vanilla JS Animations & Navigation"
        : "Next.js 15 App Router · TypeScript (.tsx) · Tailwind CSS · Theme & Button Tokens";

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[240] bg-[#0F172A]/50 backdrop-blur-[5px] animate-fade-in" />
        <Dialog.Content
          className={`shuffle-scroll animate-modal-in fixed left-1/2 top-1/2 z-[240] max-h-[90vh] w-[92vw] max-w-[780px] overflow-y-auto rounded-[16px] p-6 shadow-shuffle-modal focus:outline-none ${surfaceCls}`}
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
                Export as Next.js (TSX / JSX) or Static HTML to ZIP, GitHub, or Figma — or manage JSON config.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close"
                className="text-[#64748B] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <CloseModalIcon />
              </Button>
            </Dialog.Close>
          </div>

          {/* Radix Format Tabs (TSX / JSX / HTML / JSON) */}
          <Tabs.Root
            value={selectedFormat}
            onValueChange={(val) =>
              handleSelectFormat(val as ActiveExportFormat)
            }
          >
            <Tabs.List
              aria-label="Export format"
              className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {FORMAT_OPTIONS.map(({ id, label, badge, Icon }) => (
                <Tabs.Trigger
                  key={id}
                  value={id}
                  data-testid={`export-format-${id}-btn`}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-[12px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#3758F9]/40 data-[state=active]:border-2 data-[state=active]:border-[#3758F9] data-[state=active]:bg-[#3758F9]/10 data-[state=active]:text-[#3758F9] ${
                    isDark
                      ? "border border-[#303030] bg-[#242424] text-[#DFDFDF] hover:border-[#404040]"
                      : "border border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:border-[#CBD5E1]"
                  }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <Icon width={14} height={14} />
                    <span className="truncate">{label}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] ${
                      selectedFormat === id
                        ? "bg-[#3758F9] text-white"
                        : "bg-[#10B981]/15 text-[#10B981]"
                    }`}
                  >
                    {badge}
                  </span>
                </Tabs.Trigger>
              ))}

              <Tabs.Trigger
                value="json"
                data-testid="export-format-json-btn"
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-[12px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#3758F9]/40 data-[state=active]:border-2 data-[state=active]:border-[#3758F9] data-[state=active]:bg-[#3758F9]/10 data-[state=active]:text-[#3758F9] ${
                  isDark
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
              </Tabs.Trigger>
            </Tabs.List>
          </Tabs.Root>

          {selectedFormat !== "json" ? (
            <div className="space-y-4">
              {/* Radix Destination Tabs (ZIP / Git repository / Figma) */}
              <Tabs.Root
                value={selectedDestination}
                onValueChange={(val) =>
                  handleSelectDestination(val as ActiveExportDestination)
                }
              >
                <div
                  className={`mb-2 text-[11px] font-bold uppercase tracking-[0.06em] ${
                    isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                  }`}
                >
                  Destination
                </div>
                <Tabs.List
                  aria-label="Export destination"
                  className="grid grid-cols-3 gap-2"
                >
                  {DESTINATION_OPTIONS.map(({ id, label, Icon }) => (
                    <Tabs.Trigger
                      key={id}
                      value={id}
                      data-testid={`export-dest-${id}-btn`}
                      className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#3758F9]/40 data-[state=active]:border-2 data-[state=active]:border-[#3758F9] data-[state=active]:bg-[#3758F9]/10 data-[state=active]:text-[#3758F9] ${
                        isDark
                          ? "border border-[#303030] bg-[#242424] text-[#DFDFDF] hover:border-[#404040]"
                          : "border border-[#E4EAEE] bg-[#F8FAFC] text-[#161E2E] hover:border-[#CBD5E1]"
                      }`}
                    >
                      <Icon width={14} height={14} />
                      <span className="truncate">{label}</span>
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>
              </Tabs.Root>

              {/* Destination Body */}
              {selectedDestination === "zip" && (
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
                        {formatSubtitle}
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
                      {selectedFormat === "html" ? (
                        <>
                          <div className="pl-3">├── index.html &amp; pages (*.html)</div>
                          <div className="pl-3">├── css/styles.css</div>
                          <div className="pl-3">├── js/main.js</div>
                          <div className="pl-3">├── images/ (flat used images)</div>
                          <div className="pl-3">└── fonts/ &amp; videos/</div>
                        </>
                      ) : selectedFormat === "jsx" ? (
                        <>
                          <div className="pl-3">├── src/app/ (layout.jsx, globals, pages)</div>
                          <div className="pl-3">├── src/components/sections/ (.jsx)</div>
                          <div className="pl-3">├── src/components/ui/ (.jsx)</div>
                          <div className="pl-3">├── src/components/PageRenderer.jsx</div>
                          <div className="pl-3">├── src/data/ (siteConfig.js &amp; data)</div>
                          <div className="pl-3">└── public/images/ (flat used assets)</div>
                        </>
                      ) : (
                        <>
                          <div className="pl-3">├── src/app/ (layout.tsx, globals, pages)</div>
                          <div className="pl-3">├── src/components/sections/</div>
                          <div className="pl-3">├── src/components/ui/</div>
                          <div className="pl-3">├── src/components/PageRenderer.tsx</div>
                          <div className="pl-3">├── src/data/ (siteConfig.ts &amp; data)</div>
                          <div className="pl-3">└── public/images/ (flat used assets)</div>
                        </>
                      )}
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
                        {selectedFormat === "html" ? "HTML Pages" : "App Router Routes"}
                      </div>
                      <div className="shuffle-scroll max-h-[150px] space-y-1.5 overflow-y-auto pr-1">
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
              )}

              {selectedDestination === "git" && (
                <div
                  className={`rounded-xl border p-4 ${
                    isDark
                      ? "border-[#2D2D2D] bg-[#141414]"
                      : "border-[#E4EAEE] bg-[#F8FAFC]"
                  }`}
                >
                  {ghLoading && !ghUser ? (
                    <div className="py-6 text-center text-[12.5px] opacity-70">
                      Checking GitHub connection...
                    </div>
                  ) : !ghUser ? (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-[13.5px] font-bold">
                            Connect your GitHub Account
                          </div>
                          <div
                            className={`text-[12px] ${
                              isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                            }`}
                          >
                            Push directly to any personal repository or GitHub Organization you belong to.
                          </div>
                        </div>
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="border-[#3758F9]/40 bg-[#3758F9]/10 text-[11.5px] font-semibold text-[#3758F9] hover:bg-[#3758F9] hover:text-white"
                        >
                          <a
                            href="https://github.com/settings/tokens/new?scopes=repo,read:org&description=ShuffleKit+Export"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Generate GitHub Token ↗
                          </a>
                        </Button>
                      </div>

                      <div className="flex flex-col gap-2 sm:flex-row">
                        <Input
                          type="password"
                          value={ghTokenInput}
                          onChange={(e) => setGhTokenInput(e.target.value)}
                          placeholder="Paste GitHub Personal Access Token (ghp_... or github_pat_...)"
                          className={inputCls}
                        />
                        <Button
                          type="button"
                          disabled={ghConnecting || !ghTokenInput.trim()}
                          onClick={handleConnectGitHub}
                          className={`h-9 shrink-0 px-4 text-[12.5px] font-semibold ${primaryBtnCls}`}
                        >
                          {ghConnecting ? "Connecting..." : "Connect GitHub"}
                        </Button>
                      </div>
                      <p className="text-[11px] opacity-65">
                        Required scopes: <code className="font-mono">repo</code> (plus{" "}
                        <code className="font-mono">read:org</code> for organization repositories). Stored securely in an HTTP-only cookie.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={ghUser.avatarUrl}
                            alt={ghUser.login}
                            className="h-8 w-8 rounded-full border border-black/10"
                          />
                          <div>
                            <div className="text-[13px] font-bold">
                              {ghUser.name}
                            </div>
                            <div className="text-[11.5px] opacity-70">
                              @{ghUser.login} · Pushing as{" "}
                              <span className="font-semibold text-[#3758F9]">
                                {selectedFormat.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={loadGitHubSession}
                            disabled={ghLoading}
                            className={`text-[11.5px] font-semibold ${outlineBtnCls}`}
                          >
                            {ghLoading ? "Refreshing..." : "Refresh"}
                          </Button>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={handleDisconnectGitHub}
                            className={`text-[11.5px] font-semibold ${dangerBtnCls}`}
                          >
                            Disconnect
                          </Button>
                        </div>
                      </div>

                      {/* Owner / Org (Radix Select) + Mode (Radix Tabs) */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                            Account / Organization
                          </label>
                          <Select.Root
                            value={ghSelectedOwner}
                            onValueChange={(val) => setGhSelectedOwner(val)}
                          >
                            <Select.Trigger
                              aria-label="Account or organization"
                              className={selectTriggerCls}
                            >
                              <Select.Value placeholder="Select account..." />
                              <Select.Icon>
                                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                              </Select.Icon>
                            </Select.Trigger>
                            <Select.Portal>
                              <Select.Content
                                position="popper"
                                sideOffset={4}
                                className={selectContentCls}
                              >
                                <Select.Viewport className="shuffle-scroll max-h-[220px] overflow-y-auto">
                                  {ghOwners.map((owner) => (
                                    <Select.Item
                                      key={owner.login}
                                      value={owner.login}
                                      className="flex cursor-pointer items-center justify-between gap-2 rounded px-2.5 py-1.5 text-[12px] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                                    >
                                      <span className="truncate font-medium">
                                        <Select.ItemText>
                                          {owner.type === "org"
                                            ? `Org: ${owner.login}`
                                            : `Personal: @${owner.login}`}
                                        </Select.ItemText>
                                      </span>
                                      <Select.ItemIndicator>
                                        <Check className="h-3.5 w-3.5" />
                                      </Select.ItemIndicator>
                                    </Select.Item>
                                  ))}
                                </Select.Viewport>
                              </Select.Content>
                            </Select.Portal>
                          </Select.Root>
                        </div>

                        <div>
                          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                            Repository Mode
                          </label>
                          <Tabs.Root
                            value={ghRepoMode}
                            onValueChange={(v) =>
                              setGhRepoMode(v as "existing" | "new")
                            }
                          >
                            <Tabs.List className="grid grid-cols-2 gap-1.5">
                              <Tabs.Trigger
                                value="new"
                                className={`h-9 rounded-lg text-[12px] font-semibold transition-colors outline-none data-[state=active]:bg-[#3758F9] data-[state=active]:text-white ${
                                  isDark
                                    ? "bg-[#222222] text-[#CCCCCC] hover:bg-[#2C2C2C]"
                                    : "border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC]"
                                }`}
                              >
                                + Create New
                              </Tabs.Trigger>
                              <Tabs.Trigger
                                value="existing"
                                className={`h-9 rounded-lg text-[12px] font-semibold transition-colors outline-none data-[state=active]:bg-[#3758F9] data-[state=active]:text-white ${
                                  isDark
                                    ? "bg-[#222222] text-[#CCCCCC] hover:bg-[#2C2C2C]"
                                    : "border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC]"
                                }`}
                              >
                                Existing ({ownerRepos.length})
                              </Tabs.Trigger>
                            </Tabs.List>
                          </Tabs.Root>
                        </div>
                      </div>

                      {/* Repo (Input / Radix Select) & Branch */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        {ghRepoMode === "new" ? (
                          <div>
                            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                              New Repository Name
                            </label>
                            <Input
                              type="text"
                              value={ghNewRepoName}
                              onChange={(e) => setGhNewRepoName(e.target.value)}
                              placeholder={exportSummary.slug}
                              className={inputCls}
                            />
                          </div>
                        ) : (
                          <div>
                            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                              Select Repository
                            </label>
                            <Select.Root
                              value={ghSelectedRepo || undefined}
                              disabled={ownerRepos.length === 0}
                              onValueChange={(val) => {
                                setGhSelectedRepo(val);
                                const found = ownerRepos.find(
                                  (r) => r.name === val
                                );
                                if (found) setGhBranch(found.defaultBranch || "main");
                              }}
                            >
                              <Select.Trigger
                                aria-label="Select repository"
                                className={`${selectTriggerCls} disabled:cursor-not-allowed disabled:opacity-50`}
                              >
                                <Select.Value
                                  placeholder={
                                    ownerRepos.length === 0
                                      ? "No repositories in this account"
                                      : "Choose a repository..."
                                  }
                                />
                                <Select.Icon>
                                  <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                                </Select.Icon>
                              </Select.Trigger>
                              <Select.Portal>
                                <Select.Content
                                  position="popper"
                                  sideOffset={4}
                                  className={selectContentCls}
                                >
                                  <Select.Viewport className="shuffle-scroll max-h-[220px] overflow-y-auto">
                                    {ownerRepos.map((r) => (
                                      <Select.Item
                                        key={r.fullName}
                                        value={r.name}
                                        className="flex cursor-pointer items-center justify-between gap-2 rounded px-2.5 py-1.5 text-[12px] outline-none data-[highlighted]:bg-[#3758F9] data-[highlighted]:text-white"
                                      >
                                        <span className="truncate font-medium">
                                          <Select.ItemText>{r.name}</Select.ItemText>
                                        </span>
                                        <span className="flex shrink-0 items-center gap-1.5 text-[10px] opacity-75">
                                          <span>{r.private ? "Private" : "Public"}</span>
                                          <Select.ItemIndicator>
                                            <Check className="h-3 w-3" />
                                          </Select.ItemIndicator>
                                        </span>
                                      </Select.Item>
                                    ))}
                                  </Select.Viewport>
                                </Select.Content>
                              </Select.Portal>
                            </Select.Root>
                          </div>
                        )}

                        <div>
                          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                            Target Branch
                          </label>
                          <Input
                            type="text"
                            value={ghBranch}
                            onChange={(e) => setGhBranch(e.target.value)}
                            placeholder="main"
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                            Commit Message
                          </label>
                          <Input
                            type="text"
                            value={ghCommitMsg}
                            onChange={(e) => setGhCommitMsg(e.target.value)}
                            placeholder="Export site from ShuffleKit"
                            className={inputCls}
                          />
                        </div>
                        {ghRepoMode === "new" && (
                          <div className="flex items-end pb-1.5">
                            <label className="flex cursor-pointer items-center gap-2.5 text-[12.5px] font-medium select-none">
                              <Switch.Root
                                checked={ghIsPrivate}
                                onCheckedChange={setGhIsPrivate}
                                aria-label="Private repository"
                                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3758F9]/40 data-[state=checked]:bg-[#3758F9] ${
                                  isDark ? "bg-[#333333]" : "bg-[#CBD5E1]"
                                }`}
                              >
                                <Switch.Thumb className="pointer-events-none block h-4 w-4 translate-x-0.5 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-[18px]" />
                              </Switch.Root>
                              <span>Private repository</span>
                            </label>
                          </div>
                        )}
                      </div>

                      {ghResult && (
                        <div className="rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-3.5 py-2.5 text-[12px] text-[#10B981]">
                          <div className="font-semibold">
                            Pushed {ghResult.fileCount} files to {ghResult.repoFullName} ({ghResult.branch})
                          </div>
                          <div className="mt-1 flex flex-wrap gap-3 text-[11.5px] underline">
                            <a
                              href={ghResult.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Open Repository ↗
                            </a>
                            {ghResult.commitUrl && (
                              <a
                                href={ghResult.commitUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                View Commit ↗
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {selectedDestination === "figma" && (
                <div
                  className={`rounded-xl border p-4 ${
                    isDark
                      ? "border-[#2D2D2D] bg-[#141414]"
                      : "border-[#E4EAEE] bg-[#F8FAFC]"
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-[13.5px] font-bold">
                        Send Pages to Figma
                      </div>
                      <div
                        className={`text-[11.5px] ${
                          isDark ? "text-[#8C8C8C]" : "text-[#64748B]"
                        }`}
                      >
                        Export every canvas page as editable Figma frames, shapes, text layers, and images.
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={figmaLoading}
                      onClick={() => ensureFigmaBundle(true)}
                      className={`text-[11.5px] font-semibold ${outlineBtnCls}`}
                    >
                      {figmaLoading ? "Rendering..." : "Refresh Pages"}
                    </Button>
                  </div>

                  {/* Quick How-to Box */}
                  <div
                    className={`mb-3 grid gap-2 rounded-lg border p-3 text-[11.5px] sm:grid-cols-2 ${
                      isDark
                        ? "border-[#2A2A2A] bg-[#1A1A1A] text-[#D4D4D4]"
                        : "border-[#E2E8F0] bg-white text-[#475569]"
                    }`}
                  >
                    <div>
                      <div className="font-bold text-[#3758F9]">
                        1. Instant Copy &amp; Paste (Web &amp; Desktop)
                      </div>
                      <p className="mt-0.5 leading-relaxed">
                        Click <strong>Copy for Figma</strong> on any page below, open your Figma file, and press{" "}
                        <code className="rounded bg-black/10 px-1 py-0.5 font-mono text-[10.5px] dark:bg-white/10">
                          Ctrl+V
                        </code>{" "}
                        /{" "}
                        <code className="rounded bg-black/10 px-1 py-0.5 font-mono text-[10.5px] dark:bg-white/10">
                          Cmd+V
                        </code>
                        .
                      </p>
                    </div>
                    <div>
                      <div className="font-bold text-[#3758F9]">
                        2. All Pages at Once (Figma Package ZIP)
                      </div>
                      <p className="mt-0.5 leading-relaxed">
                        Extract the ZIP and either drag <code className="font-mono">pages/*.svg</code> into Figma, or in Figma Desktop go to{" "}
                        <strong>Plugins → Development → Import plugin from manifest…</strong> and pick{" "}
                        <code className="font-mono">figma-plugin/manifest.json</code>.
                      </p>
                    </div>
                  </div>

                  {figmaLoading ? (
                    <div className="py-6 text-center text-[12.5px] opacity-70">
                      Rendering canvas pages into editable Figma layers &amp; SVGs...
                    </div>
                  ) : figmaBundle && figmaBundle.pages.length > 0 ? (
                    <div className="shuffle-scroll max-h-[220px] space-y-2 overflow-y-auto pr-1">
                      {figmaBundle.pages.map((page) => (
                        <div
                          key={page.id}
                          className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2.5 ${
                            isDark
                              ? "border-[#2A2A2A] bg-[#1C1C1C]"
                              : "border-[#E2E8F0] bg-white"
                          }`}
                        >
                          <div>
                            <div className="text-[12.5px] font-semibold">
                              {page.name}
                            </div>
                            <div className="text-[11px] opacity-70">
                              {page.width} × {page.height}px · {page.sectionCount} sections · {page.svgFilename}
                            </div>
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => handleCopyPageSvgForFigma(page.id)}
                            className="bg-[#3758F9]/15 px-3 text-[11.5px] font-semibold text-[#3758F9] hover:bg-[#3758F9] hover:text-white"
                          >
                            {figmaCopiedPageId === page.id
                              ? "Copied! Paste in Figma"
                              : "Copy for Figma"}
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-4 text-center text-[12px] opacity-70">
                      Add at least one visible section to preview Figma pages.
                    </div>
                  )}
                </div>
              )}

              {exportError && (
                <div className="rounded-lg border border-[#DF3C4B]/40 bg-[#DF3C4B]/10 px-3.5 py-2 text-[12px] font-medium text-[#DF3C4B]">
                  {exportError}
                </div>
              )}

              {exportDoneInfo && (
                <div className="rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-3.5 py-2 text-[12px] font-medium text-[#10B981]">
                  {exportDoneInfo}
                  {selectedFormat !== "html" && selectedDestination === "zip" && (
                    <>
                      {" "}
                      — Run <code className="font-mono">npm install &amp;&amp; npm run dev</code> inside the extracted folder.
                    </>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => {
                    onClearCanvas();
                    onClose();
                  }}
                  className={`h-9 px-3.5 text-[12.5px] font-semibold ${dangerBtnCls}`}
                >
                  Clear Canvas
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className={`h-9 px-4 text-[12.5px] font-semibold ${outlineBtnCls}`}
                  >
                    Close
                  </Button>

                  {selectedDestination === "zip" && (
                    <Button
                      type="button"
                      data-testid="download-export-zip-btn"
                      disabled={exportingZip || exportSummary.totalVisible === 0}
                      onClick={handleDownloadZip}
                      className={`h-9 gap-2 px-5 text-[12.5px] font-semibold ${primaryBtnCls}`}
                    >
                      <ZipProviderIcon width={15} height={15} />
                      <span>
                        {exportingZip
                          ? exportProgress || "Bundling ZIP..."
                          : selectedFormat === "jsx"
                            ? "Download Next.js (.jsx) ZIP"
                            : selectedFormat === "html"
                              ? "Download Static HTML ZIP"
                              : "Download Next.js (.tsx) ZIP"}
                      </span>
                    </Button>
                  )}

                  {selectedDestination === "git" && ghUser && (
                    <Button
                      type="button"
                      data-testid="push-github-btn"
                      disabled={ghPushing || exportSummary.totalVisible === 0}
                      onClick={handlePushToGitHub}
                      className={`h-9 gap-2 px-5 text-[12.5px] font-semibold ${primaryBtnCls}`}
                    >
                      <GitProviderIcon width={15} height={15} />
                      <span>
                        {ghPushing
                          ? exportProgress || "Pushing to GitHub..."
                          : `Push ${selectedFormat.toUpperCase()} to GitHub`}
                      </span>
                    </Button>
                  )}

                  {selectedDestination === "figma" && (
                    <Button
                      type="button"
                      data-testid="download-figma-zip-btn"
                      disabled={
                        figmaLoading ||
                        exportingZip ||
                        exportSummary.totalVisible === 0
                      }
                      onClick={handleDownloadFigmaZip}
                      className={`h-9 gap-2 px-5 text-[12.5px] font-semibold ${primaryBtnCls}`}
                    >
                      <FigmaProviderIcon width={15} height={15} />
                      <span>
                        {exportingZip
                          ? "Packaging Figma ZIP..."
                          : "Download Figma Package (.zip)"}
                      </span>
                    </Button>
                  )}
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
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => {
                      onClearCanvas();
                      onClose();
                    }}
                    className={`h-9 px-3.5 text-[12.5px] font-semibold ${dangerBtnCls}`}
                  >
                    Clear Canvas
                  </Button>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCopyJson}
                      className={`h-9 px-4 text-[12.5px] font-semibold ${outlineBtnCls}`}
                    >
                      {copied ? "Copied!" : "Copy JSON"}
                    </Button>
                    <Button
                      type="button"
                      onClick={handleDownloadJson}
                      className={`h-9 px-4 text-[12.5px] font-semibold ${primaryBtnCls}`}
                    >
                      Download .json
                    </Button>
                  </div>
                </div>
              </Tabs.Content>

              <Tabs.Content value="import" className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12.5px] opacity-80">
                    Paste an exported ShuffleKit JSON config or upload a `.json` file:
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="cursor-pointer border-[#3758F9]/40 bg-[#3758F9]/10 text-[12px] font-semibold text-[#3758F9] hover:bg-[#3758F9] hover:text-white"
                  >
                    <label>
                      Upload .json
                      <input
                        type="file"
                        accept=".json,application/json"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </Button>
                </div>
                <Textarea
                  rows={10}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder='{ "version": 1, "sections": [...], "settings": {...}, "content": {...} }'
                  className={`shuffle-scroll min-h-[200px] rounded-xl p-3 font-mono text-[11.5px] focus-visible:border-[#3758F9] focus-visible:ring-[#3758F9]/25 ${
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
                  <Button
                    type="button"
                    disabled={!importText.trim()}
                    onClick={handleImportSubmit}
                    className={`h-9 px-5 text-[13px] font-semibold ${primaryBtnCls}`}
                  >
                    Import into Canvas
                  </Button>
                </div>
              </Tabs.Content>
            </Tabs.Root>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
