import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { GITHUB_TOKEN_COOKIE } from "@/lib/githubCookie";
import {
  buildNextJsExportBundle,
  ExportAssetItem,
} from "@/lib/nextjsExporter";
import { SiteConfig } from "@/types/shufflekit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

async function ghRequest<T>(
  url: string,
  token: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const errBody = (await res.json().catch(() => null)) as {
      message?: string;
    } | null;
    throw new Error(
      errBody?.message || `GitHub API request failed (${res.status})`
    );
  }

  return (await res.json()) as T;
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ensureRepoAndBranch(opts: {
  token: string;
  owner: string;
  ownerType: "user" | "org";
  repoName: string;
  createNew: boolean;
  isPrivate: boolean;
  requestedBranch?: string;
  siteTitle: string;
}): Promise<{
  branch: string;
  parentCommitSha: string;
  baseTreeSha: string;
  repoHtmlUrl: string;
  createNewBranchRef: boolean;
}> {
  const {
    token,
    owner,
    ownerType,
    repoName,
    createNew,
    isPrivate,
    requestedBranch,
    siteTitle,
  } = opts;

  let repoInfo: { default_branch: string; html_url: string };

  if (createNew) {
    const endpoint =
      ownerType === "org"
        ? `https://api.github.com/orgs/${encodeURIComponent(owner)}/repos`
        : "https://api.github.com/user/repos";

    repoInfo = await ghRequest<{ default_branch: string; html_url: string }>(
      endpoint,
      token,
      {
        method: "POST",
        body: JSON.stringify({
          name: repoName,
          private: isPrivate,
          auto_init: true,
          description: `${siteTitle} — Exported with ShuffleKit`,
        }),
      }
    );
    await sleep(600);
  } else {
    repoInfo = await ghRequest<{ default_branch: string; html_url: string }>(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`,
      token
    );
  }

  const defaultBranch = repoInfo.default_branch || "main";
  const targetBranch = requestedBranch?.trim() || defaultBranch;

  const tryGetRef = async (branch: string) => {
    const encoded = encodeURIComponent(branch);
    return ghRequest<{ object: { sha: string } }>(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/ref/heads/${encoded}`,
      token
    );
  };

  let refData: { object: { sha: string } } | null = null;
  let createNewBranchRef = false;

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      refData = await tryGetRef(targetBranch);
      break;
    } catch {
      if (targetBranch !== defaultBranch) {
        try {
          refData = await tryGetRef(defaultBranch);
          createNewBranchRef = true;
          break;
        } catch {
          // maybe repo is completely empty
        }
      }
      if (attempt < 2) await sleep(500);
    }
  }

  // Bootstrap an empty repo cleanly so Git Data API has a valid parent commit
  if (!refData) {
    await ghRequest(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/contents/README.md`,
      token,
      {
        method: "PUT",
        body: JSON.stringify({
          message: "Initialize repository",
          content: Buffer.from(`# ${siteTitle}\n`, "utf8").toString("base64"),
          branch: targetBranch,
        }),
      }
    );
    refData = await tryGetRef(targetBranch);
    createNewBranchRef = false;
  }

  const parentCommitSha = refData.object.sha;
  const commitInfo = await ghRequest<{ tree: { sha: string } }>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/commits/${parentCommitSha}`,
    token
  );

  return {
    branch: targetBranch,
    parentCommitSha,
    baseTreeSha: commitInfo.tree.sha,
    repoHtmlUrl: repoInfo.html_url,
    createNewBranchRef,
  };
}

async function readPublicAssetBase64(
  sourceUrl: string,
  originUrl: string
): Promise<string | null> {
  const cleanRel = sourceUrl.split("#")[0].split("?")[0].replace(/^\/+/, "");
  const publicRoot = path.resolve(process.cwd(), "public");
  const candidate = path.resolve(publicRoot, cleanRel);

  if (candidate.startsWith(publicRoot + path.sep)) {
    try {
      const buf = await fs.readFile(candidate);
      return buf.toString("base64");
    } catch {
      // Fallback below
    }
  }

  try {
    const res = await fetch(new URL(sourceUrl, originUrl).toString());
    if (!res.ok) return null;
    const arr = await res.arrayBuffer();
    return Buffer.from(arr).toString("base64");
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get(GITHUB_TOKEN_COOKIE)?.value;
  if (!token) {
    return NextResponse.json(
      { error: "Connect your GitHub account before pushing." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      owner?: string;
      ownerType?: "user" | "org";
      repoName?: string;
      createNew?: boolean;
      isPrivate?: boolean;
      branch?: string;
      commitMessage?: string;
      format?: "tsx" | "jsx" | "html";
      projectName?: string;
      config?: unknown;
      htmlBundle?: {
        files: Record<string, string>;
        assets: ExportAssetItem[];
      };
    };

    const owner = body.owner?.trim();
    const repoName = body.repoName
      ?.trim()
      .replace(/[^a-zA-Z0-9._-]/g, "-");
    if (!owner || !repoName) {
      return NextResponse.json(
        { error: "Repository owner and name are required." },
        { status: 400 }
      );
    }

    const format = body.format ?? "tsx";
    let textFiles: Record<string, string> = {};
    let assets: ExportAssetItem[] = [];
    const effectiveTitle = body.projectName?.trim() || repoName;

    if (format === "html") {
      if (!body.htmlBundle?.files || Object.keys(body.htmlBundle.files).length === 0) {
        return NextResponse.json(
          { error: "Missing static HTML bundle payload." },
          { status: 400 }
        );
      }
      textFiles = body.htmlBundle.files;
      assets = body.htmlBundle.assets ?? [];
    } else {
      if (!isValidSiteConfig(body.config)) {
        return NextResponse.json(
          { error: "Invalid ShuffleKit site configuration." },
          { status: 400 }
        );
      }
      const bundle = await buildNextJsExportBundle(
        body.config,
        body.projectName,
        format === "jsx" ? "jsx" : "tsx"
      );
      textFiles = bundle.files;
      assets = bundle.assets;
    }

    const repoState = await ensureRepoAndBranch({
      token,
      owner,
      ownerType: body.ownerType === "org" ? "org" : "user",
      repoName,
      createNew: Boolean(body.createNew),
      isPrivate: Boolean(body.isPrivate),
      requestedBranch: body.branch,
      siteTitle: effectiveTitle,
    });

    // Build all blob payloads (text + binary assets)
    const entries: {
      path: string;
      content: string;
      encoding: "utf-8" | "base64";
    }[] = [];

    for (const [filePath, fileContent] of Object.entries(textFiles)) {
      entries.push({
        path: filePath.replace(/^\/+/, ""),
        content: fileContent,
        encoding: "utf-8",
      });
    }

    const seenPaths = new Set(entries.map((e) => e.path));
    for (const asset of assets) {
      const cleanPath = asset.zipPath.replace(/^\/+/, "");
      if (seenPaths.has(cleanPath)) continue;
      const b64 = await readPublicAssetBase64(asset.sourceUrl, req.nextUrl.origin);
      if (b64) {
        seenPaths.add(cleanPath);
        entries.push({
          path: cleanPath,
          content: b64,
          encoding: "base64",
        });
      }
    }

    // Create GitHub blobs in bounded parallel batches
    const treeItems: {
      path: string;
      mode: "100644";
      type: "blob";
      sha: string;
    }[] = [];
    const BATCH_SIZE = 8;

    for (let i = 0; i < entries.length; i += BATCH_SIZE) {
      const batch = entries.slice(i, i + BATCH_SIZE);
      const blobs = await Promise.all(
        batch.map(async (item) => {
          const blob = await ghRequest<{ sha: string }>(
            `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/blobs`,
            token,
            {
              method: "POST",
              body: JSON.stringify({
                content: item.content,
                encoding: item.encoding,
              }),
            }
          );
          return {
            path: item.path,
            mode: "100644" as const,
            type: "blob" as const,
            sha: blob.sha,
          };
        })
      );
      treeItems.push(...blobs);
    }

    const treeResp = await ghRequest<{ sha: string }>(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/trees`,
      token,
      {
        method: "POST",
        body: JSON.stringify({
          base_tree: repoState.baseTreeSha,
          tree: treeItems,
        }),
      }
    );

    const commitMsg =
      body.commitMessage?.trim() ||
      `Export ${format.toUpperCase()} site from ShuffleKit`;

    const commitResp = await ghRequest<{ sha: string; html_url?: string }>(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/commits`,
      token,
      {
        method: "POST",
        body: JSON.stringify({
          message: commitMsg,
          tree: treeResp.sha,
          parents: [repoState.parentCommitSha],
        }),
      }
    );

    if (repoState.createNewBranchRef) {
      await ghRequest(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/refs`,
        token,
        {
          method: "POST",
          body: JSON.stringify({
            ref: `refs/heads/${repoState.branch}`,
            sha: commitResp.sha,
          }),
        }
      );
    } else {
      await ghRequest(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/refs/heads/${encodeURIComponent(repoState.branch)}`,
        token,
        {
          method: "PATCH",
          body: JSON.stringify({
            sha: commitResp.sha,
            force: false,
          }),
        }
      );
    }

    const repoFullName = `${owner}/${repoName}`;
    return NextResponse.json(
      {
        ok: true,
        repoFullName,
        repoUrl: repoState.repoHtmlUrl,
        commitSha: commitResp.sha,
        commitUrl: `${repoState.repoHtmlUrl}/commit/${commitResp.sha}`,
        branch: repoState.branch,
        fileCount: treeItems.length,
      },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to push to GitHub.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
