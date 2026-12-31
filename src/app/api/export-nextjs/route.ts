import { NextRequest, NextResponse } from "next/server";
import { buildNextJsExportBundle } from "@/lib/nextjsExporter";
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

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      config?: unknown;
      projectName?: string;
      format?: string;
    };

    if (!isValidSiteConfig(body?.config)) {
      return NextResponse.json(
        { error: "Invalid ShuffleKit site configuration." },
        { status: 400 }
      );
    }

    const format = body?.format === "jsx" ? "jsx" : "tsx";
    const bundle = await buildNextJsExportBundle(
      body.config,
      body.projectName,
      format
    );

    return NextResponse.json(bundle, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to export Next.js project.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
