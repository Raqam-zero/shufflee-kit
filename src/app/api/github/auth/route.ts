import { NextRequest, NextResponse } from "next/server";
import { GITHUB_TOKEN_COOKIE } from "@/lib/githubCookie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface GitHubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
}

async function fetchGitHubUser(token: string) {
  const res = await fetch("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });
  if (!res.ok) {
    return null;
  }
  const data = (await res.json()) as GitHubUserResponse;
  const scopesHeader = res.headers.get("x-oauth-scopes") || "";
  return {
    user: {
      login: data.login,
      name: data.name || data.login,
      avatarUrl: data.avatar_url,
      htmlUrl: data.html_url,
    },
    scopes: scopesHeader
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  };
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(GITHUB_TOKEN_COOKIE)?.value;
  if (!token) {
    return NextResponse.json({ connected: false }, { status: 200 });
  }

  const info = await fetchGitHubUser(token);
  if (!info) {
    const res = NextResponse.json({ connected: false }, { status: 200 });
    res.cookies.delete(GITHUB_TOKEN_COOKIE);
    return res;
  }

  return NextResponse.json(
    {
      connected: true,
      user: info.user,
      scopes: info.scopes,
    },
    { status: 200 }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { token?: string };
    const token = body?.token?.trim();
    if (!token) {
      return NextResponse.json(
        { error: "Please enter a valid GitHub Personal Access Token." },
        { status: 400 }
      );
    }

    const info = await fetchGitHubUser(token);
    if (!info) {
      return NextResponse.json(
        { error: "GitHub rejected this token. Check that it is active and valid." },
        { status: 401 }
      );
    }

    const res = NextResponse.json(
      {
        connected: true,
        user: info.user,
        scopes: info.scopes,
      },
      { status: 200 }
    );

    res.cookies.set(GITHUB_TOKEN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Failed to connect GitHub account." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ connected: false }, { status: 200 });
  res.cookies.delete(GITHUB_TOKEN_COOKIE);
  return res;
}
