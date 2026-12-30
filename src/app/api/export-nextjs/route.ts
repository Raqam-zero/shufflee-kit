import { NextRequest, NextResponse } from "next/server";
import { buildNextJsZipArchive } from "@/lib/nextjsExporter";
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
    };

    if (!isValidSiteConfig(body?.config)) {
      return NextResponse.json(
        { error: "Invalid ShuffleKit site configuration." },
        { status: 400 }
      );
    }

    const result = await buildNextJsZipArchive(body.config, body.projectName);

    return new NextResponse(new Uint8Array(result.buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${result.filename}"`,
        "X-Export-Files": String(result.fileCount),
        "X-Export-Pages": String(result.pageCount),
        "X-Export-Sections": String(result.sectionCount),
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to export Next.js project.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
