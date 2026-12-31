import { NextRequest, NextResponse } from "next/server";
import { GITHUB_TOKEN_COOKIE } from "@/lib/githubCookie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface GitHubUserApi {
  login: string;
  name: string | null;
  avatar_url: string;
}

interface GitHubOrgApi {
  login: string;
  avatar_url: string;
  description: string | null;
}

interface GitHubRepoApi {
  name: string;
  full_name: string;
  private: boolean;
  default_branch: string;
  html_url: string;
  owner: { login: string; type?: string };
  permissions?: { push?: boolean; admin?: boolean };
}

async function ghFetch<T>(url: string, token: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(err?.message || `GitHub API error (${res.status})`);
  }
  return (await res.json()) as T;
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(GITHUB_TOKEN_COOKIE)?.value;
  if (!token) {
    return NextResponse.json(
      { error: "GitHub account not connected." },
      { status: 401 }
    );
  }

  try {
    const [user, orgs, userRepos] = await Promise.all([
      ghFetch<GitHubUserApi>("https://api.github.com/user", token),
      ghFetch<GitHubOrgApi[]>(
        "https://api.github.com/user/orgs?per_page=100",
        token
      ).catch(() => [] as GitHubOrgApi[]),
      ghFetch<GitHubRepoApi[]>(
        "https://api.github.com/user/repos?per_page=100&sort=updated&affiliation=owner,organization_member",
        token
      ),
    ]);

    const owners = [
      {
        login: user.login,
        name: user.name || user.login,
        type: "user" as const,
        avatarUrl: user.avatar_url,
      },
      ...orgs.map((org) => ({
        login: org.login,
        name: org.login,
        type: "org" as const,
        avatarUrl: org.avatar_url,
      })),
    ];

    const repos = userRepos
      .filter((r) => r.permissions?.push !== false)
      .map((r) => ({
        name: r.name,
        fullName: r.full_name,
        owner: r.owner.login,
        private: r.private,
        defaultBranch: r.default_branch || "main",
        htmlUrl: r.html_url,
      }));

    return NextResponse.json({
      user: {
        login: user.login,
        name: user.name || user.login,
        avatarUrl: user.avatar_url,
      },
      owners,
      repos,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load GitHub repositories.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
