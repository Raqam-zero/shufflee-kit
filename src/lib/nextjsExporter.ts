import fs from "node:fs/promises";
import path from "node:path";
import ts from "typescript";
import { sanitizeSiteConfig } from "@/lib/ssrState";
import { buildTokenStyle, getFontPairing } from "@/lib/tokens";
import { getGoogleFontByPairingId } from "@/lib/googleFontsCatalog";
import { SiteConfig, SitePage } from "@/types/shufflekit";

export type ExportNextJsFormat = "tsx" | "jsx";

interface SectionMeta {
  importPath: string;
  exportName: string;
  category: string;
  propsMode: "none" | "compact" | "fm-header";
  extraStagePaddingBottom?: string;
}

export const EXPORT_SECTION_META: Record<string, SectionMeta> = {
  // Headers
  "sx-header-1": {
    importPath: "@/components/strongx/StrongXHeader",
    exportName: "StrongXHeader",
    category: "header",
    propsMode: "compact",
  },
  "sx-header-2": {
    importPath: "@/components/strongx/StrongXQuickPillsHeader",
    exportName: "StrongXQuickPillsHeader",
    category: "header",
    propsMode: "compact",
  },
  "hs-header-1": {
    importPath: "@/components/heavyset/HeavysetHeader",
    exportName: "HeavysetHeader",
    category: "header",
    propsMode: "none",
  },
  "rr-header-1": {
    importPath: "@/components/reprepublic/RrHeaderSection",
    exportName: "RrHeaderSection",
    category: "header",
    propsMode: "none",
  },
  "sh-header-1": {
    importPath: "@/components/shift/ShiftHeaderSection",
    exportName: "ShiftHeaderSection",
    category: "header",
    propsMode: "none",
  },
  "fm-header-01": {
    importPath: "@/components/navbars/Navbar01",
    exportName: "Navbar01",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-02": {
    importPath: "@/components/navbars/Navbar02",
    exportName: "Navbar02",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-03": {
    importPath: "@/components/navbars/Navbar03",
    exportName: "Navbar03",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-04": {
    importPath: "@/components/navbars/Navbar04",
    exportName: "Navbar04",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-05": {
    importPath: "@/components/navbars/Navbar05",
    exportName: "Navbar05",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-06": {
    importPath: "@/components/navbars/Navbar06",
    exportName: "Navbar06",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-07": {
    importPath: "@/components/navbars/Navbar07",
    exportName: "Navbar07",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-08": {
    importPath: "@/components/navbars/Navbar08",
    exportName: "Navbar08",
    category: "header",
    propsMode: "fm-header",
    extraStagePaddingBottom: "14px",
  },
  "fm-header-09": {
    importPath: "@/components/navbars/Navbar09",
    exportName: "Navbar09",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-10": {
    importPath: "@/components/navbars/Navbar10",
    exportName: "Navbar10",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-11": {
    importPath: "@/components/navbars/Navbar11",
    exportName: "Navbar11",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-12": {
    importPath: "@/components/navbars/Navbar12",
    exportName: "Navbar12",
    category: "header",
    propsMode: "fm-header",
    extraStagePaddingBottom: "8px",
  },
  "fm-header-13": {
    importPath: "@/components/navbars/Navbar13",
    exportName: "Navbar13",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-14": {
    importPath: "@/components/navbars/Navbar14",
    exportName: "Navbar14",
    category: "header",
    propsMode: "fm-header",
  },
  "fm-header-15": {
    importPath: "@/components/navbars/Navbar15",
    exportName: "Navbar15",
    category: "header",
    propsMode: "fm-header",
  },

  // Heroes
  "sx-hero-1": {
    importPath: "@/components/strongx/HeroSection",
    exportName: "HeroSection",
    category: "hero",
    propsMode: "none",
  },
  "hs-hero-1": {
    importPath: "@/components/heavyset/HeavysetHeroSection",
    exportName: "HeavysetHeroSection",
    category: "hero",
    propsMode: "none",
  },
  "rr-hero-1": {
    importPath: "@/components/reprepublic/RrHeroSection",
    exportName: "RrHeroSection",
    category: "hero",
    propsMode: "none",
  },
  "sh-hero-1": {
    importPath: "@/components/shift/ShiftHeroSection",
    exportName: "ShiftHeroSection",
    category: "hero",
    propsMode: "none",
  },

  // Services
  "sx-services-1": {
    importPath: "@/components/strongx/OurServices",
    exportName: "OurServices",
    category: "services",
    propsMode: "compact",
  },
  "hs-services-1": {
    importPath: "@/components/heavyset/HeavysetProgramsSection",
    exportName: "HeavysetProgramsSection",
    category: "services",
    propsMode: "none",
  },
  "rr-services-1": {
    importPath: "@/components/reprepublic/RrProgramsSection",
    exportName: "RrProgramsSection",
    category: "services",
    propsMode: "none",
  },
  "sh-services-1": {
    importPath: "@/components/shift/ShiftClassesSection",
    exportName: "ShiftClassesSection",
    category: "services",
    propsMode: "none",
  },

  // Features
  "sx-features-1": {
    importPath: "@/components/strongx/FeatureOneSection",
    exportName: "FeatureOneSection",
    category: "features",
    propsMode: "none",
  },
  "hs-features-1": {
    importPath: "@/components/heavyset/HeavysetStatsSection",
    exportName: "HeavysetStatsSection",
    category: "features",
    propsMode: "none",
  },
  "hs-features-2": {
    importPath: "@/components/heavyset/HeavysetBmiSection",
    exportName: "HeavysetBmiSection",
    category: "features",
    propsMode: "none",
  },
  "rr-features-1": {
    importPath: "@/components/reprepublic/RrExperienceSection",
    exportName: "RrExperienceSection",
    category: "features",
    propsMode: "none",
  },
  "rr-features-2": {
    importPath: "@/components/reprepublic/RrStatsMarqueeSection",
    exportName: "RrStatsMarqueeSection",
    category: "features",
    propsMode: "none",
  },
  "sh-features-1": {
    importPath: "@/components/shift/ShiftManifestoSection",
    exportName: "ShiftManifestoSection",
    category: "features",
    propsMode: "none",
  },
  "sh-features-2": {
    importPath: "@/components/shift/ShiftHoursBannerSection",
    exportName: "ShiftHoursBannerSection",
    category: "features",
    propsMode: "none",
  },
  "sh-features-3": {
    importPath: "@/components/shift/ShiftTogetherSection",
    exportName: "ShiftTogetherSection",
    category: "features",
    propsMode: "none",
  },

  // Transformations
  "sx-transformations-1": {
    importPath: "@/components/strongx/BodyTransformSection",
    exportName: "BodyTransformSection",
    category: "transformations",
    propsMode: "compact",
  },
  "rr-transformations-1": {
    importPath: "@/components/reprepublic/RrProcessSection",
    exportName: "RrProcessSection",
    category: "transformations",
    propsMode: "none",
  },
  "sh-transformations-1": {
    importPath: "@/components/shift/ShiftTimetableSection",
    exportName: "ShiftTimetableSection",
    category: "transformations",
    propsMode: "none",
  },

  // Trainers
  "sx-trainers-1": {
    importPath: "@/components/strongx/ExpertTrainersSection",
    exportName: "ExpertTrainersSection",
    category: "trainers",
    propsMode: "none",
  },
  "hs-trainers-1": {
    importPath: "@/components/heavyset/HeavysetCoachesSection",
    exportName: "HeavysetCoachesSection",
    category: "trainers",
    propsMode: "none",
  },
  "sh-trainers-1": {
    importPath: "@/components/shift/ShiftTrainersSection",
    exportName: "ShiftTrainersSection",
    category: "trainers",
    propsMode: "none",
  },

  // Branches
  "sx-branches-1": {
    importPath: "@/components/strongx/AllBranchesSection",
    exportName: "AllBranchesSection",
    category: "branches",
    propsMode: "none",
  },
  "rr-branches-1": {
    importPath: "@/components/reprepublic/RrGymClubsSection",
    exportName: "RrGymClubsSection",
    category: "branches",
    propsMode: "none",
  },
  "sh-branches-1": {
    importPath: "@/components/shift/ShiftZonesSection",
    exportName: "ShiftZonesSection",
    category: "branches",
    propsMode: "none",
  },

  // Testimonials
  "sx-testimonials-1": {
    importPath: "@/components/strongx/TestimonialsSection",
    exportName: "TestimonialsSection",
    category: "testimonials",
    propsMode: "none",
  },
  "hs-testimonials-1": {
    importPath: "@/components/heavyset/HeavysetReviewsSection",
    exportName: "HeavysetReviewsSection",
    category: "testimonials",
    propsMode: "none",
  },
  "rr-testimonials-1": {
    importPath: "@/components/reprepublic/RrTestimonialsSection",
    exportName: "RrTestimonialsSection",
    category: "testimonials",
    propsMode: "none",
  },
  "sh-testimonials-1": {
    importPath: "@/components/shift/ShiftQuoteSection",
    exportName: "ShiftQuoteSection",
    category: "testimonials",
    propsMode: "none",
  },

  // Pricing
  "sx-pricing-1": {
    importPath: "@/components/strongx/PricingSection",
    exportName: "PricingSection",
    category: "pricing",
    propsMode: "none",
  },
  "hs-pricing-1": {
    importPath: "@/components/heavyset/HeavysetMembershipSection",
    exportName: "HeavysetMembershipSection",
    category: "pricing",
    propsMode: "none",
  },
  "sh-pricing-1": {
    importPath: "@/components/shift/ShiftPricingSection",
    exportName: "ShiftPricingSection",
    category: "pricing",
    propsMode: "none",
  },

  // FAQ
  "sx-faq-1": {
    importPath: "@/components/strongx/FaqSection",
    exportName: "FaqSection",
    category: "faq",
    propsMode: "none",
  },
  "hs-faq-1": {
    importPath: "@/components/heavyset/HeavysetFaqSection",
    exportName: "HeavysetFaqSection",
    category: "faq",
    propsMode: "none",
  },
  "rr-faq-1": {
    importPath: "@/components/reprepublic/RrFaqSection",
    exportName: "RrFaqSection",
    category: "faq",
    propsMode: "none",
  },
  "sh-faq-1": {
    importPath: "@/components/shift/ShiftFaqSection",
    exportName: "ShiftFaqSection",
    category: "faq",
    propsMode: "none",
  },

  // CTA
  "sx-cta-1": {
    importPath: "@/components/strongx/TrialSignupSection",
    exportName: "TrialSignupSection",
    category: "cta",
    propsMode: "none",
  },
  "hs-cta-1": {
    importPath: "@/components/heavyset/HeavysetCtaSection",
    exportName: "HeavysetCtaSection",
    category: "cta",
    propsMode: "none",
  },
  "rr-cta-1": {
    importPath: "@/components/reprepublic/RrBlogCtaSection",
    exportName: "RrBlogCtaSection",
    category: "cta",
    propsMode: "none",
  },
  "sh-cta-1": {
    importPath: "@/components/shift/ShiftJoinCtaSection",
    exportName: "ShiftJoinCtaSection",
    category: "cta",
    propsMode: "none",
  },

  // Footers
  "sx-footer-1": {
    importPath: "@/components/strongx/Footer",
    exportName: "Footer",
    category: "footer",
    propsMode: "none",
  },
  "hs-footer-1": {
    importPath: "@/components/heavyset/HeavysetFooterSection",
    exportName: "HeavysetFooterSection",
    category: "footer",
    propsMode: "none",
  },
  "rr-footer-1": {
    importPath: "@/components/reprepublic/RrFooterSection",
    exportName: "RrFooterSection",
    category: "footer",
    propsMode: "none",
  },
  "sh-footer-1": {
    importPath: "@/components/shift/ShiftFooterSection",
    exportName: "ShiftFooterSection",
    category: "footer",
    propsMode: "none",
  },
};

function resolvePagesForExport(config: SiteConfig): SitePage[] {
  const sourcePages =
    config.pages && config.pages.length > 0
      ? (() => {
          const activePageId = config.pages.some((p) => p.id === config.activePageId)
            ? (config.activePageId as string)
            : config.pages[0].id;
          return config.pages.map((p) =>
            p.id === activePageId ? { ...p, sections: config.sections } : p
          );
        })()
      : [
          {
            id: "page_index",
            filename: "index",
            sections: config.sections,
          },
        ];

  // Keep only visible sections in exported pages
  return sourcePages.map((p) => ({
    ...p,
    filename: p.filename.trim().replace(/\.html?$/i, "") || "index",
    sections: p.sections.filter((s) => !s.hidden),
  }));
}

function pageFilenameToRouteSegments(filename: string): string[] {
  const cleaned = filename
    .trim()
    .replace(/\.html?$/i, "")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();
  if (!cleaned || cleaned === "index") return [];
  return cleaned
    .split("/")
    .map((seg) => seg.replace(/[^a-z0-9-_]+/g, "-").replace(/^-+|-+$/g, ""))
    .filter(Boolean);
}

export function slugifyProjectName(name: string): string {
  const s = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || "shufflekit-nextjs-site";
}

async function resolveExistingSourceFile(
  rootDir: string,
  relNoExtOrWithExt: string
): Promise<string | null> {
  const normalized = relNoExtOrWithExt.replace(/\\/g, "/");
  const candidates = [
    normalized,
    `${normalized}.tsx`,
    `${normalized}.ts`,
    `${normalized}.css`,
    `${normalized}/index.tsx`,
    `${normalized}/index.ts`,
  ];
  for (const cand of candidates) {
    const full = path.join(rootDir, cand);
    try {
      const st = await fs.stat(full);
      if (st.isFile()) return cand;
    } catch {
      // continue
    }
  }
  return null;
}

function extractLocalSpecifiers(source: string): string[] {
  const specifiers = new Set<string>();
  const importRe = /(?:import|export)\s+(?:[^"']*?\s+from\s+)?["']([^"']+)["']/g;
  const sideEffectRe = /^\s*import\s+["']([^"']+)["']/gm;
  let m: RegExpExecArray | null;
  while ((m = importRe.exec(source)) !== null) {
    if (m[1].startsWith("./") || m[1].startsWith("../") || m[1].startsWith("@/")) {
      specifiers.add(m[1]);
    }
  }
  while ((m = sideEffectRe.exec(source)) !== null) {
    if (m[1].startsWith("./") || m[1].startsWith("../") || m[1].startsWith("@/")) {
      specifiers.add(m[1]);
    }
  }
  return Array.from(specifiers);
}

function extractNamedImportsForModule(
  source: string,
  moduleBasename: string
): Set<string> {
  const symbols = new Set<string>();
  const re = new RegExp(
    `import\\s*\\{([^}]+)\\}\\s*from\\s*["'][^"']*${moduleBasename}["']`,
    "g"
  );
  let m: RegExpExecArray | null;
  while ((m = re.exec(source)) !== null) {
    const parts = m[1].split(",");
    for (const part of parts) {
      const clean = part
        .trim()
        .replace(/^type\s+/, "")
        .split(/\s+as\s+/)[0]
        .trim();
      if (clean) symbols.add(clean);
    }
  }
  return symbols;
}

/**
 * Splits a TypeScript data module into top-level export blocks by tracking
 * braces/brackets/parens/strings/comments accurately, and retains only
 * interfaces/types plus `export const` blocks that are actually imported.
 */
function pruneDataModuleSource(
  rawSource: string,
  usedSymbols: Set<string>,
  usedAssetsSubkeys?: Set<string>
): string {
  const blocks: {
    kind: "interface" | "type" | "const" | "other";
    name: string;
    text: string;
  }[] = [];

  const len = rawSource.length;
  let i = 0;

  while (i < len) {
    // Skip leading whitespace
    const start = i;
    while (i < len && /\s/.test(rawSource[i])) i++;
    if (i >= len) break;

    const rest = rawSource.slice(i);
    const constMatch = rest.match(/^export\s+const\s+([A-Za-z0-9_]+)/);
    const ifaceMatch = rest.match(/^export\s+interface\s+([A-Za-z0-9_]+)/);
    const typeMatch = rest.match(/^export\s+type\s+([A-Za-z0-9_]+)/);

    let depthBrace = 0;
    let depthBracket = 0;
    let depthParen = 0;
    let inString: string | null = null;
    let inLineComment = false;
    let inBlockComment = false;
    let sawEquals = false;

    while (i < len) {
      const ch = rawSource[i];
      const next = rawSource[i + 1];

      if (inLineComment) {
        if (ch === "\n") inLineComment = false;
        i++;
        continue;
      }
      if (inBlockComment) {
        if (ch === "*" && next === "/") {
          inBlockComment = false;
          i += 2;
          continue;
        }
        i++;
        continue;
      }
      if (inString) {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === inString) inString = null;
        i++;
        continue;
      }

      if (ch === "/" && next === "/") {
        inLineComment = true;
        i += 2;
        continue;
      }
      if (ch === "/" && next === "*") {
        inBlockComment = true;
        i += 2;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") {
        inString = ch;
        i++;
        continue;
      }

      if (ch === "=" && depthBrace === 0 && depthBracket === 0 && depthParen === 0) {
        sawEquals = true;
      }
      if (ch === "{") depthBrace++;
      else if (ch === "}") {
        depthBrace--;
        if (ifaceMatch && depthBrace === 0) {
          i++;
          break;
        }
      } else if (ch === "[") depthBracket++;
      else if (ch === "]") depthBracket--;
      else if (ch === "(") depthParen++;
      else if (ch === ")") depthParen--;
      else if (
        ch === ";" &&
        depthBrace === 0 &&
        depthBracket === 0 &&
        depthParen === 0 &&
        (sawEquals || typeMatch || (!ifaceMatch && !constMatch))
      ) {
        i++;
        break;
      }
      i++;
    }

    const blockText = rawSource.slice(start, i);
    if (constMatch) {
      blocks.push({ kind: "const", name: constMatch[1], text: blockText });
    } else if (ifaceMatch) {
      blocks.push({ kind: "interface", name: ifaceMatch[1], text: blockText });
    } else if (typeMatch) {
      blocks.push({ kind: "type", name: typeMatch[1], text: blockText });
    } else {
      blocks.push({ kind: "other", name: "", text: blockText });
    }
  }

  // If a kept const (like STATS_MARQUEE_ITEMS) references ASSETS.<subkey>, ensure ASSETS and those subkeys are kept
  const effectiveSymbols = new Set(usedSymbols);
  const effectiveAssetKeys = new Set(usedAssetsSubkeys ?? []);

  for (const b of blocks) {
    if (b.kind === "const" && effectiveSymbols.has(b.name) && b.name !== "ASSETS") {
      const assetRefRe = /\bASSETS\.([A-Za-z0-9_]+)/g;
      let m: RegExpExecArray | null;
      while ((m = assetRefRe.exec(b.text)) !== null) {
        effectiveSymbols.add("ASSETS");
        effectiveAssetKeys.add(m[1]);
      }
    }
  }

  const keptParts: string[] = [];
  for (const b of blocks) {
    if (b.kind !== "const") {
      keptParts.push(b.text);
      continue;
    }
    if (!effectiveSymbols.has(b.name)) continue;

    if (b.name === "ASSETS" && usedAssetsSubkeys) {
      keptParts.push(pruneRepRepublicAssetsBlock(b.text, effectiveAssetKeys));
    } else {
      keptParts.push(b.text);
    }
  }

  return `${keptParts.join("\n").trim()}\n`;
}

function pruneRepRepublicAssetsBlock(
  assetsBlock: string,
  usedKeys: Set<string>
): string {
  // Parse top-level entries inside `export const ASSETS = { ... } as const;`
  const openBrace = assetsBlock.indexOf("{");
  const closeBrace = assetsBlock.lastIndexOf("}");
  if (openBrace === -1 || closeBrace === -1) return assetsBlock;

  const prefix = assetsBlock.slice(0, openBrace + 1);
  const inner = assetsBlock.slice(openBrace + 1, closeBrace);
  const suffix = assetsBlock.slice(closeBrace);

  const entries: { key: string; text: string }[] = [];
  let idx = 0;
  while (idx < inner.length) {
    while (idx < inner.length && /[\s,]/.test(inner[idx])) idx++;
    if (idx >= inner.length) break;
    const keyMatch = inner.slice(idx).match(/^([A-Za-z0-9_]+)\s*:/);
    if (!keyMatch) break;
    const entryStart = idx;
    const key = keyMatch[1];
    idx += keyMatch[0].length;
    while (idx < inner.length && /\s/.test(inner[idx])) idx++;

    if (inner[idx] === "{") {
      let depth = 0;
      let inStr: string | null = null;
      while (idx < inner.length) {
        const ch = inner[idx];
        if (inStr) {
          if (ch === "\\") {
            idx += 2;
            continue;
          }
          if (ch === inStr) inStr = null;
        } else {
          if (ch === '"' || ch === "'" || ch === "`") inStr = ch;
          else if (ch === "{") depth++;
          else if (ch === "}") {
            depth--;
            if (depth === 0) {
              idx++;
              break;
            }
          }
        }
        idx++;
      }
    }
    if (inner[idx] === ",") idx++;
    entries.push({ key, text: inner.slice(entryStart, idx) });
  }

  const kept = entries.filter((e) => usedKeys.has(e.key)).map((e) => `  ${e.text.trim()}`);
  return `${prefix}\n${kept.join("\n")}\n${suffix}`;
}

function extractExternalPackages(source: string): string[] {
  const pkgs = new Set<string>();
  const importRe = /(?:import|export)\s+(?:[^"']*?\s+from\s+)?["']([^"']+)["']/g;
  let m: RegExpExecArray | null;
  while ((m = importRe.exec(source)) !== null) {
    const spec = m[1];
    if (
      spec.startsWith("./") ||
      spec.startsWith("../") ||
      spec.startsWith("@/") ||
      spec.startsWith("next/") ||
      spec === "next" ||
      spec === "react" ||
      spec === "react-dom"
    ) {
      continue;
    }
    if (spec.startsWith("@")) {
      const parts = spec.split("/");
      if (parts.length >= 2) pkgs.add(`${parts[0]}/${parts[1]}`);
    } else {
      pkgs.add(spec.split("/")[0]);
    }
  }
  return Array.from(pkgs);
}

function extractPublicAssetPaths(text: string): string[] {
  const found = new Set<string>();
  const assetRe =
    /["'`(](\/(?:images|videos|icons|assets)\/[^"'`\s)]+\.(?:png|jpg|jpeg|webp|svg|mp4|webm|gif|ico))["'`)]/gi;
  let m: RegExpExecArray | null;
  while ((m = assetRe.exec(text)) !== null) {
    found.add(m[1]);
  }
  const fontRe = /["'`(](?:\/|(?:\.\.\/)*public\/)(fonts\/[^"'`\s)]+\.woff2)["'`)]/gi;
  while ((m = fontRe.exec(text)) !== null) {
    found.add(`/${m[1]}`);
  }
  return Array.from(found);
}

function extractFontVarsFromSource(text: string): Set<string> {
  // Ignore fallback defaults inside var(--font-heading, var(--font-xxx)) and
  // var(--font-body, var(--font-xxx)) because .sk-canvas always binds both tokens
  // from the active font pairing.
  const withoutFallbacks = text.replace(
    /var\(\s*--font-(?:heading|body)\s*,\s*var\(\s*--font-[a-z0-9-]+\s*\)/gi,
    "var(--font-token)"
  );
  const vars = new Set<string>();
  const re = /var\((--font-[a-z0-9-]+)\)/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(withoutFallbacks)) !== null) {
    vars.add(m[1]);
  }
  return vars;
}

const ANIMATION_KEYFRAMES: Record<string, string> = {
  sxSpringLift: `@keyframes sxSpringLift {
  0% {
    opacity: 0;
    transform: translateY(24px);
  }
  65% {
    opacity: 1;
    transform: translateY(-2px);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}`,
  sxSmoothEase: `@keyframes sxSmoothEase {
  0% {
    opacity: 0;
    transform: translateY(26px);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}`,
  sxTextSmoothReveal: `@keyframes sxTextSmoothReveal {
  0% {
    opacity: 0;
    transform: translateY(20px);
    clip-path: inset(0 0 100% 0);
  }
  100% {
    opacity: 1;
    transform: none;
    clip-path: inset(0 0 0% 0);
  }
}`,
  sxTextSnappySlide: `@keyframes sxTextSnappySlide {
  0% {
    opacity: 0;
    transform: translateX(-28px);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}`,
  sxElemSnappySlide: `@keyframes sxElemSnappySlide {
  0% {
    opacity: 0;
    transform: translateX(-36px) scale(0.96);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}`,
  sxSectionSnappyScale: `@keyframes sxSectionSnappyScale {
  0% {
    opacity: 0;
    transform: scale(0.97);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}`,
  hsBlurReveal: `@keyframes hsBlurReveal {
  0% {
    opacity: 0;
    transform: translate3d(0, 32px, 0);
    filter: blur(10px);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    filter: blur(0px);
  }
}`,
  hsBlurText: `@keyframes hsBlurText {
  0% {
    opacity: 0;
    transform: translate3d(0, 36px, 0);
    filter: blur(10px);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    filter: blur(0px);
  }
}`,
  sxOpaqueSlide: `@keyframes sxOpaqueSlide {
  0% {
    transform: translateY(18px);
  }
  100% {
    transform: none;
  }
}`,
};

function generatePrunedGlobalsCss({
  settings,
  pages,
  usedSectionIds,
  visitedFiles,
}: {
  settings: SiteConfig["settings"];
  pages: SitePage[];
  usedSectionIds: string[];
  visitedFiles: Map<string, string>;
}): string {
  const tokenMap = buildTokenStyle(settings) as Record<string, string>;
  const siteBg = tokenMap["--color-bg"] || "#000000";
  const siteText = tokenMap["--color-text"] || "#ffffff";
  const siteAccent = tokenMap["--color-accent"] || "#3758f9";

  const blocks: string[] = [
    `@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, ${siteText} 28%, transparent) ${siteBg};
}

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-height: 100%;
  overflow-x: clip;
  background-color: ${siteBg};
  -webkit-font-smoothing: antialiased;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: ${siteBg};
}

::-webkit-scrollbar-thumb {
  background-color: color-mix(in srgb, ${siteText} 26%, transparent);
  border-radius: 9999px;
  border: 2px solid transparent;
  background-clip: content-box;
  transition: background-color 160ms ease;
}

::-webkit-scrollbar-thumb:hover,
::-webkit-scrollbar-thumb:active {
  background-color: ${siteAccent};
}

::-webkit-scrollbar-corner {
  background: transparent;
}`,
  ];

  const hasSx = usedSectionIds.some((id) => id.startsWith("sx-"));
  const hasHs = usedSectionIds.some((id) => id.startsWith("hs-"));
  const hasRr = usedSectionIds.some((id) => id.startsWith("rr-"));
  const hasSh = usedSectionIds.some((id) => id.startsWith("sh-"));
  const hasFmHeader = usedSectionIds.some(
    (id) => EXPORT_SECTION_META[id]?.propsMode === "fm-header"
  );

  const allTsx = Array.from(visitedFiles.entries())
    .filter(([rel]) => rel.endsWith(".tsx"))
    .map(([, src]) => src)
    .join("\n");

  const sectionAnim = settings.sectionAnimation ?? "none";
  const textAnim = settings.textAnimation ?? "none";
  const elementsAnim = settings.elementsAnimation ?? "none";

  const animRules: string[] = [];
  const neededKeyframes = new Set<string>();

  if (sectionAnim !== "none") {
    neededKeyframes.add("sxOpaqueSlide");
    animRules.push(
      `.sk-motion[data-visible="false"]:not([data-section-anim="none"]):not([data-opaque-shell="true"]) {
  opacity: 0;
}
.sk-motion[data-visible="true"][data-opaque-shell="true"]:not([data-section-anim="none"]) {
  opacity: 1;
  animation: sxOpaqueSlide 460ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}`
    );
    if (sectionAnim === "spring-lift") {
      neededKeyframes.add("sxSpringLift");
      animRules.push(
        `.sk-motion[data-visible="true"][data-section-anim="spring-lift"]:not([data-opaque-shell="true"]) {
  animation: sxSpringLift 680ms cubic-bezier(0.16, 1, 0.3, 1) backwards;
}`
      );
    } else if (sectionAnim === "smooth-ease") {
      neededKeyframes.add("sxSmoothEase");
      animRules.push(
        `.sk-motion[data-visible="true"][data-section-anim="smooth-ease"]:not([data-opaque-shell="true"]) {
  animation: sxSmoothEase 600ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}`
      );
    } else if (sectionAnim === "snappy-slide") {
      neededKeyframes.add("sxSectionSnappyScale");
      animRules.push(
        `.sk-motion[data-visible="true"][data-section-anim="snappy-slide"]:not([data-opaque-shell="true"]) {
  animation: sxSectionSnappyScale 480ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}`
      );
    } else if (sectionAnim === "blur-reveal") {
      neededKeyframes.add("hsBlurReveal");
      animRules.push(
        `.sk-motion[data-visible="true"][data-section-anim="blur-reveal"]:not([data-opaque-shell="true"]) {
  animation: hsBlurReveal 820ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}`
      );
    }
  }

  if (textAnim !== "none") {
    const usesSkWord = allTsx.includes("sk-word");
    const textTargets = ["h1", "h2", "h3", "h4", "p", "blockquote"];
    if (hasSx || hasRr || hasSh || hasHs) {
      textTargets.push(
        '[class*="headlineLine"]',
        '[class*="headingLine"]',
        '[class*="statLabel"]',
        '[class*="question"]',
        '[class*="cellLabel"]',
        '[class*="hoursText"]',
        '[class*="copyright"]'
      );
    }
    if (hasHs) {
      textTargets.push('[class*="hsMonoLabel"]', '[class*="hsBlurLine"]');
    }
    const textWhere = `:where(${textTargets.join(", ")})${
      usesSkWord ? ":not(:has(.sk-word))" : ""
    }${hasSx ? ':not(#results [class*="splitWord"])' : ""}`;

    if (usesSkWord) {
      animRules.push(`.sk-word {
  display: inline-block;
  will-change: transform, opacity, filter;
}`);
    }

    const hiddenTargets: string[] = [];
    if (usesSkWord) {
      hiddenTargets.push(`.sk-motion[data-visible="false"]:not([data-text-anim="none"]) .sk-word`);
    }
    hiddenTargets.push(
      `.sk-motion[data-visible="false"]:not([data-text-anim="none"]) ${textWhere}`
    );
    animRules.push(`${hiddenTargets.join(",\n")} {\n  opacity: 0;\n}`);

    const wordAnimDecl: Record<string, { kf: string; decl: string }> = {
      "spring-lift": {
        kf: "sxSpringLift",
        decl: "animation: sxSpringLift 660ms cubic-bezier(0.16, 1, 0.3, 1) var(--sk-word-delay, 0ms) backwards;",
      },
      "smooth-ease": {
        kf: "sxTextSmoothReveal",
        decl: "animation: sxTextSmoothReveal 560ms cubic-bezier(0.22, 1, 0.36, 1) var(--sk-word-delay, 0ms) backwards;",
      },
      "snappy-slide": {
        kf: "sxTextSnappySlide",
        decl: "animation: sxTextSnappySlide 440ms cubic-bezier(0.2, 0.9, 0.25, 1) var(--sk-word-delay, 0ms) backwards;",
      },
      "blur-reveal": {
        kf: "hsBlurText",
        decl: "animation: hsBlurText 800ms cubic-bezier(0.22, 1, 0.36, 1) var(--sk-word-delay, 0ms) backwards;",
      },
    };
    const blockAnimDecl: Record<string, { kf: string; decl: string }> = {
      "spring-lift": {
        kf: "sxSpringLift",
        decl: "animation: sxSpringLift 660ms cubic-bezier(0.16, 1, 0.3, 1) var(--sk-text-delay, 0ms) backwards;",
      },
      "smooth-ease": {
        kf: "sxTextSmoothReveal",
        decl: "animation: sxTextSmoothReveal 560ms cubic-bezier(0.22, 1, 0.36, 1) var(--sk-text-delay, 0ms) backwards;",
      },
      "snappy-slide": {
        kf: "sxTextSnappySlide",
        decl: "animation: sxTextSnappySlide 440ms cubic-bezier(0.2, 0.9, 0.25, 1) var(--sk-text-delay, 0ms) backwards;",
      },
      "blur-reveal": {
        kf: "hsBlurText",
        decl: "animation: hsBlurText 800ms cubic-bezier(0.22, 1, 0.36, 1) var(--sk-text-delay, 0ms) backwards;",
      },
    };

    const wSpec = wordAnimDecl[textAnim];
    const bSpec = blockAnimDecl[textAnim];
    if (usesSkWord && wSpec) {
      neededKeyframes.add(wSpec.kf);
      animRules.push(
        `.sk-motion[data-visible="true"][data-text-anim="${textAnim}"] .sk-word {\n  ${wSpec.decl}\n}`
      );
    }
    if (bSpec) {
      neededKeyframes.add(bSpec.kf);
      animRules.push(
        `.sk-motion[data-visible="true"][data-text-anim="${textAnim}"] ${textWhere} {\n  ${bSpec.decl}\n}`
      );
    }

    const line1 = hasHs
      ? ':where([class*="headlineLine"]:nth-child(1), [class*="hsBlurLine"]:nth-child(1))'
      : '[class*="headlineLine"]:nth-child(1)';
    const line2 = hasHs
      ? ':where([class*="headlineLine"]:nth-child(2), [class*="headingLine"]:nth-child(2), [class*="hsBlurLine"]:nth-child(2))'
      : ':where([class*="headlineLine"]:nth-child(2), [class*="headingLine"]:nth-child(2))';
    const line3 = hasHs
      ? ':where([class*="headlineLine"]:nth-child(3), [class*="hsBlurLine"]:nth-child(3))'
      : '[class*="headlineLine"]:nth-child(3)';
    const notSkWord = usesSkWord ? ":not(:has(.sk-word))" : "";

    animRules.push(
      `.sk-motion[data-visible="true"]:not([data-text-anim="none"]) ${line1}${notSkWord} {
  animation-delay: 40ms;
}
.sk-motion[data-visible="true"]:not([data-text-anim="none"]) ${line2}${notSkWord} {
  animation-delay: 120ms;
}
.sk-motion[data-visible="true"]:not([data-text-anim="none"]) ${line3}${notSkWord} {
  animation-delay: 180ms;
}
.sk-motion[data-visible="true"]:not([data-text-anim="none"]) :where(p, blockquote)${notSkWord} {
  animation-delay: var(--sk-text-delay, 180ms);
}`
    );
  }

  if (elementsAnim !== "none") {
    const elemTargets: string[] = [
      hasRr ? 'article:not([class*="rrCardStack"])' : "article",
      hasSx ? '[class*="card"]:not(#results [class*="card"])' : '[class*="card"]',
    ];
    if (hasSx) {
      elemTargets.push(
        '[class*="columnOuter"]',
        '[class*="statItem"]',
        '[class*="carouselViewport"]',
        '[class*="filterBar"]',
        '[class*="filterTabs"]',
        '[class*="durationBar"]',
        '[class*="panel"]',
        '[class*="mapWrap"]',
        '[class*="faqItem"]',
        '[class*="ctaRow"]',
        '[class*="ctaDesktop"]',
        '[class*="ctaSlot"]',
        '[class*="ctaBtn"]',
        '[class*="badge"]',
        '[class*="socialBox"]',
        '[class*="creditPill"]',
        '[class*="logoWrap"]',
        '[class*="viewAllWrap"]'
      );
    }
    if (hasHs) {
      elemTargets.push(
        '[class*="hsPill"]',
        '[class*="hsCard"]',
        '[class*="hsPanel"]',
        '[class*="hsStatCell"]',
        '[class*="hsBadge"]',
        '[class*="hsRevealElem"]'
      );
    }
    if (hasRr) {
      elemTargets.push(
        '[class*="rrPill"]',
        '[class*="rrCard"]',
        '[class*="rrPanel"]',
        '[class*="rrStatCell"]',
        '[class*="rrBadge"]'
      );
    }
    if (hasSh) {
      elemTargets.push(
        '[class*="shPill"]',
        '[class*="shCard"]',
        '[class*="shPanel"]',
        '[class*="shStatCell"]',
        '[class*="shBadge"]'
      );
    }

    const visibleElemTargets = [...elemTargets];
    if (hasFmHeader) {
      visibleElemTargets.push("[data-fm-cta]", "[data-fm-brand]");
    }

    animRules.push(
      `.sk-motion[data-visible="false"]:not([data-elements-anim="none"]) :where(${elemTargets.join(
        ", "
      )}) {
  opacity: 0;
}`
    );

    const elemSpecMap: Record<string, { kf: string; decl: string }> = {
      "spring-lift": {
        kf: "sxSpringLift",
        decl: "animation: sxSpringLift 680ms cubic-bezier(0.16, 1, 0.3, 1) var(--sk-elem-delay, 0ms) backwards;",
      },
      "smooth-ease": {
        kf: "sxSmoothEase",
        decl: "animation: sxSmoothEase 560ms cubic-bezier(0.22, 1, 0.36, 1) var(--sk-elem-delay, 0ms) backwards;",
      },
      "snappy-slide": {
        kf: "sxElemSnappySlide",
        decl: "animation: sxElemSnappySlide 460ms cubic-bezier(0.2, 0.9, 0.25, 1) var(--sk-elem-delay, 0ms) backwards;",
      },
      "blur-reveal": {
        kf: "hsBlurReveal",
        decl: "animation: hsBlurReveal 820ms cubic-bezier(0.22, 1, 0.36, 1) var(--sk-elem-delay, 0ms) backwards;",
      },
    };
    const eSpec = elemSpecMap[elementsAnim];
    if (eSpec) {
      neededKeyframes.add(eSpec.kf);
      animRules.push(
        `.sk-motion[data-visible="true"][data-elements-anim="${elementsAnim}"] :where(${visibleElemTargets.join(
          ", "
        )}) {\n  ${eSpec.decl}\n}`
      );
    }

    const staggerTargets = ['[class*="card"]'];
    if (hasSx) {
      staggerTargets.push(
        '[class*="columnOuter"]',
        '[class*="statItem"]',
        '[class*="faqItem"]',
        '[class*="socialBox"]'
      );
    }
    if (hasHs) staggerTargets.push('[class*="hsCard"]', '[class*="hsStatCell"]');
    if (hasRr) staggerTargets.push('[class*="rrCard"]', '[class*="rrStatCell"]');
    if (hasSh) staggerTargets.push('[class*="shCard"]', '[class*="shStatCell"]');

    const staggerWhere = `:where(${staggerTargets.join(", ")})`;
    animRules.push(
      `.sk-motion[data-visible="true"]:not([data-elements-anim="none"]) ${staggerWhere}:nth-child(2):not([style*="--sk-elem-delay"]) {
  animation-delay: 80ms;
}
.sk-motion[data-visible="true"]:not([data-elements-anim="none"]) ${staggerWhere}:nth-child(3):not([style*="--sk-elem-delay"]) {
  animation-delay: 160ms;
}
.sk-motion[data-visible="true"]:not([data-elements-anim="none"]) ${staggerWhere}:nth-child(4):not([style*="--sk-elem-delay"]) {
  animation-delay: 240ms;
}
.sk-motion[data-visible="true"]:not([data-elements-anim="none"]) ${staggerWhere}:nth-child(5):not([style*="--sk-elem-delay"]) {
  animation-delay: 320ms;
}`
    );
  }

  if (sectionAnim !== "none" || textAnim !== "none" || elementsAnim !== "none") {
    for (const kf of Array.from(neededKeyframes)) {
      if (ANIMATION_KEYFRAMES[kf]) {
        blocks.push(ANIMATION_KEYFRAMES[kf]);
      }
    }
    blocks.push(...animRules);
    blocks.push(`@media (prefers-reduced-motion: reduce) {
  .sk-motion,
  .sk-motion * {
    animation: none !important;
    transition: none !important;
    opacity: 1 !important;
  }
}`);
  }

  // Canvas scope
  blocks.push(`.sk-canvas {
  background-color: var(--color-bg, #000000);
  color: var(--color-text);
  font-family: var(--font-body);
  --sk-pad-x: var(--site-padding-x, 32px);
}

@container sk-viewport (max-width: 639px) {
  .sk-canvas > div > * {
    --sk-pad-x: min(var(--site-padding-x, 20px), 64px);
  }
}

.sk-canvas h1,
.sk-canvas h2,
.sk-canvas h3,
.sk-canvas h4 {
  font-family: var(--font-heading);
}`);

  // Pruned button system rules (only button roles & hover animations used by project)
  const usesDynamicBtn = allTsx.includes("data-sk-btn={");
  const usesPrimaryBtn =
    hasFmHeader ||
    usesDynamicBtn ||
    allTsx.includes('data-sk-btn="primary"') ||
    allTsx.includes("PrimaryButton");
  const usesSecondaryBtn =
    usesDynamicBtn || allTsx.includes('data-sk-btn="secondary"');
  const usesTertiaryBtn = allTsx.includes('data-sk-btn="tertiary"');
  const usesBtnBadge = allTsx.includes("data-sk-btn-badge");

  const primarySelectors = ['.sk-canvas [data-sk-btn="primary"]'];
  if (hasFmHeader) primarySelectors.push(".sk-canvas [data-fm-cta]");
  if (allTsx.includes("PrimaryButton")) {
    primarySelectors.push('.sk-canvas [class*="PrimaryButton_button"]');
  }

  const transitionDecl = `transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 200ms ease,
    opacity 200ms ease !important;`;

  if (usesPrimaryBtn) {
    blocks.push(`${primarySelectors.join(",\n")} {
  border-radius: var(--btn-primary-radius, 9999px) !important;
  background-color: var(--btn-primary-bg, var(--color-btn-bg)) !important;
  color: var(--btn-primary-text, var(--color-btn-text)) !important;
  border: var(--btn-primary-border, 0px solid transparent) !important;
  font-family: var(--font-heading), sans-serif !important;
  ${transitionDecl}
}`);
  }

  if (usesSecondaryBtn) {
    blocks.push(`.sk-canvas [data-sk-btn="secondary"] {
  border-radius: var(--btn-secondary-radius, 9999px) !important;
  background-color: var(--btn-secondary-bg, var(--color-surface)) !important;
  color: var(--btn-secondary-text, var(--color-text)) !important;
  border: var(--btn-secondary-border, 1.5px solid var(--color-accent)) !important;
  font-family: var(--font-heading), sans-serif !important;
  ${transitionDecl}
}`);
  }

  if (usesTertiaryBtn) {
    blocks.push(`.sk-canvas [data-sk-btn="tertiary"] {
  border-radius: var(--btn-tertiary-radius, 9999px) !important;
  background-color: var(--btn-tertiary-bg, transparent) !important;
  color: var(--btn-tertiary-text, var(--color-text)) !important;
  border: var(--btn-tertiary-border, 1px solid var(--color-border)) !important;
  font-family: var(--font-heading), sans-serif !important;
  ${transitionDecl}
}`);
  }

  if (usesPrimaryBtn && allTsx.includes("data-sk-surface")) {
    if (allTsx.includes('"accent"')) {
      blocks.push(`.sk-canvas [data-sk-surface="accent"] [data-sk-btn="primary"] {
  background-color: var(--color-btn-on-accent-bg, var(--color-accent-contrast)) !important;
  color: var(--color-btn-on-accent-text, var(--color-accent)) !important;
  border-color: transparent !important;
}`);
    }
    if (allTsx.includes('"light"')) {
      blocks.push(`.sk-canvas [data-sk-surface="light"] [data-sk-btn="primary"] {
  background-color: var(--color-btn-on-light-bg, #0a0a0a) !important;
  color: var(--color-btn-on-light-text, #f5f5f0) !important;
}`);
    }
    if (allTsx.includes('"dark"') || allTsx.includes("surfaceTag")) {
      blocks.push(`.sk-canvas [data-sk-surface="dark"] [data-sk-btn="primary"] {
  background-color: var(--color-btn-on-dark-bg, #ffffff) !important;
  color: var(--color-btn-on-dark-text, #0a0a0a) !important;
}`);
    }
  }

  if (usesBtnBadge) {
    if (usesPrimaryBtn) {
      blocks.push(`.sk-canvas [data-sk-btn="primary"] [data-sk-btn-badge] {
  border-radius: var(--btn-primary-radius, 9999px) !important;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1) !important;
}`);
    }
    if (usesSecondaryBtn) {
      blocks.push(`.sk-canvas [data-sk-btn="secondary"] [data-sk-btn-badge] {
  border-radius: var(--btn-secondary-radius, 9999px) !important;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1) !important;
}`);
    }
    if (usesTertiaryBtn) {
      blocks.push(`.sk-canvas [data-sk-btn="tertiary"] [data-sk-btn-badge] {
  border-radius: var(--btn-tertiary-radius, 9999px) !important;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1) !important;
}`);
    }
  }

  const activeRoles: {
    role: "primary" | "secondary" | "tertiary";
    hoverAnim: string;
    selector: string;
  }[] = [];

  if (usesPrimaryBtn) {
    activeRoles.push({
      role: "primary",
      hoverAnim: settings.buttonSystem?.primary?.hoverAnim ?? "none",
      selector: hasFmHeader
        ? ':where([data-sk-btn="primary"], [data-fm-cta])'
        : '[data-sk-btn="primary"]',
    });
  }
  if (usesSecondaryBtn) {
    activeRoles.push({
      role: "secondary",
      hoverAnim: settings.buttonSystem?.secondary?.hoverAnim ?? "none",
      selector: '[data-sk-btn="secondary"]',
    });
  }
  if (usesTertiaryBtn) {
    activeRoles.push({
      role: "tertiary",
      hoverAnim: settings.buttonSystem?.tertiary?.hoverAnim ?? "none",
      selector: '[data-sk-btn="tertiary"]',
    });
  }

  const rollingActive = activeRoles.some((r) => r.hoverAnim === "rolling-text");
  if (rollingActive) {
    blocks.push(`@keyframes skBtnRollY {
  0% {
    transform: translateY(0%);
    opacity: 1;
  }
  45% {
    transform: translateY(-32%);
    opacity: 0;
  }
  55% {
    transform: translateY(32%);
    opacity: 0;
  }
  100% {
    transform: translateY(0%);
    opacity: 1;
  }
}`);
  }

  for (const { role, hoverAnim, selector } of activeRoles) {
    if (hoverAnim === "lift-glow") {
      blocks.push(`.sk-canvas[data-btn-${role}-anim="lift-glow"] ${selector}:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px -4px color-mix(in srgb, var(--color-accent, #3758f9) 45%, transparent);
}`);
    } else if (hoverAnim === "slide-arrow") {
      blocks.push(`.sk-canvas[data-btn-${role}-anim="slide-arrow"] ${selector}:hover svg {
  transform: translateX(4px);
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}`);
    } else if (hoverAnim === "circle-badge" && usesBtnBadge) {
      blocks.push(`.sk-canvas[data-btn-${role}-anim="circle-badge"] ${selector}:hover [data-sk-btn-badge] {
  transform: scale(1.12) rotate(12deg);
}`);
    } else if (hoverAnim === "rolling-text") {
      blocks.push(`.sk-canvas[data-btn-${role}-anim="rolling-text"] ${selector}:hover > span:first-child {
  display: inline-block;
  animation: skBtnRollY 340ms cubic-bezier(0.22, 1, 0.36, 1);
}`);
    } else if (hoverAnim === "fill-sweep") {
      blocks.push(`.sk-canvas[data-btn-${role}-anim="fill-sweep"] ${selector}:hover {
  filter: brightness(1.08);
  box-shadow: inset 0 0 0 1px currentColor;
}`);
    }
  }

  // Header overlay (ONLY when active overlay mode !== "stacked")
  const overlay = settings.headerOverlay ?? "stacked";
  if (overlay !== "stacked") {
    blocks.push(`.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-header="true"] {
  --color-text: #ffffff;
  --color-text-on-surface: #ffffff;
  --color-muted: rgba(255, 255, 255, 0.8);
  --color-border: rgba(255, 255, 255, 0.2);
}

.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-header="true"] header {
  color: #ffffff !important;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.35);
}

.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-header="true"] header nav a,
.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-header="true"] header nav span {
  color: #ffffff !important;
}`);

    if (hasFmHeader) {
      blocks.push(`.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-header="true"] [class*="fmHeaderStage"] {
  background-color: transparent !important;
  color: #ffffff !important;
}

.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-header="true"] header [data-fm-brand],
.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-header="true"] header [data-fm-brand] span,
.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-header="true"] header [data-fm-link] {
  color: #ffffff !important;
}`);
    }

    if (overlay === "transparent") {
      blocks.push(`.sk-canvas[data-header-overlay="transparent"] [data-sk-overlaid-header="true"] header {
  background: transparent !important;
  background-color: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}`);
    } else if (overlay === "frosted-glass") {
      blocks.push(`.sk-canvas[data-header-overlay="frosted-glass"] [data-sk-overlaid-header="true"] header {
  background: rgba(10, 12, 16, 0.42) !important;
  background-color: rgba(10, 12, 16, 0.42) !important;
  backdrop-filter: blur(16px) saturate(150%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(150%) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.16) !important;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.18) !important;
}`);
    } else if (overlay === "top-scrim") {
      blocks.push(`.sk-canvas[data-header-overlay="top-scrim"] [data-sk-overlaid-header="true"] header {
  background: linear-gradient(
    180deg,
    rgba(6, 8, 12, 0.82) 0%,
    rgba(6, 8, 12, 0.42) 64%,
    rgba(6, 8, 12, 0) 100%
  ) !important;
  background-color: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
  padding-bottom: 14px !important;
}`);
    } else if (overlay === "floating-pill") {
      blocks.push(`.sk-canvas[data-header-overlay="floating-pill"] [data-sk-overlaid-header="true"] {
  padding: 12px var(--sk-pad-x, 28px) 0 !important;
}

.sk-canvas[data-header-overlay="floating-pill"] [data-sk-overlaid-header="true"] header {
  background: rgba(12, 14, 18, 0.62) !important;
  background-color: rgba(12, 14, 18, 0.62) !important;
  backdrop-filter: blur(16px) saturate(150%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(150%) !important;
  border: 1px solid rgba(255, 255, 255, 0.18) !important;
  border-radius: min(var(--btn-primary-radius, 9999px), 22px) !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.34) !important;
  max-width: var(--container-max, 1280px) !important;
  margin-inline: auto !important;
}`);
    }

    const heroClearanceSelectors: string[] = [];
    if (hasRr) heroClearanceSelectors.push('.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-hero="true"] #rr-hero');
    if (hasSh) heroClearanceSelectors.push('.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-hero="true"] #sh-hero');
    if (heroClearanceSelectors.length > 0) {
      blocks.push(`${heroClearanceSelectors.join(",\n")} {
  padding-top: max(84px, calc(var(--sk-header-safe-top, 76px) + 12px)) !important;
}`);
    }
    if (hasHs) {
      blocks.push(`.sk-canvas[data-header-overlay]:not([data-header-overlay="stacked"]) [data-sk-overlaid-hero="true"] section[class*="hsHero"] {
  padding-top: max(92px, calc(var(--sk-header-safe-top, 76px) + 20px)) !important;
}`);
    }
  }

  if (settings.headerSticky === false) {
    blocks.push(`.sk-canvas[data-header-sticky="false"] [data-sk-section-cat="header"] header,
.sk-canvas[data-header-sticky="false"] [data-sk-section-cat="header"] [data-navbar] {
  position: relative !important;
  top: auto !important;
}`);
  }

  if ((settings.sectionGap ?? 0) > 0) {
    blocks.push(`.sk-canvas [data-sk-gap-eligible="true"] {
  margin-top: var(--sk-section-gap, 0px);
}`);
  }

  if (settings.sectionPadding !== 88) {
    blocks.push(`.sk-canvas[data-sk-custom-py="true"]
  .sk-motion[data-sk-section-cat]:not([data-sk-section-cat="header"]):not([data-sk-section-cat="hero"]):not([data-sk-density="compact"]):not([data-sk-density="spacious"])
  section {
  padding-top: var(--sk-section-py, 88px) !important;
  padding-bottom: var(--sk-section-py, 88px) !important;
}`);
  }

  if (settings.sectionDivider === "hairline") {
    blocks.push(`.sk-canvas[data-sk-divider="hairline"] [data-sk-gap-eligible="true"] {
  border-top: 1px solid var(--color-border, rgba(128, 128, 128, 0.2));
}`);
  } else if (settings.sectionDivider === "framed") {
    blocks.push(`.sk-canvas[data-sk-divider="framed"]
  .sk-motion[data-sk-section-cat]:not([data-sk-section-cat="header"]):not([data-sk-section-cat="hero"]) {
  margin-inline: clamp(8px, 2vw, 24px);
  border: 1px solid var(--color-border, rgba(128, 128, 128, 0.2));
  border-radius: clamp(12px, var(--radius-md, 12px), 24px);
  overflow: clip;
}`);
  }

  const hasCompactDensity = pages.some((p) =>
    p.sections.some((s) => s.paddingScale === "compact")
  );
  const hasSpaciousDensity = pages.some((p) =>
    p.sections.some((s) => s.paddingScale === "spacious")
  );

  if (hasCompactDensity) {
    blocks.push(`.sk-canvas [data-sk-density="compact"]:not([data-sk-section-cat="header"]):not([data-sk-section-cat="hero"]) section {
  padding-top: clamp(32px, 4vw, 48px) !important;
  padding-bottom: clamp(32px, 4vw, 48px) !important;
}`);
  }

  if (hasSpaciousDensity) {
    blocks.push(`.sk-canvas [data-sk-density="spacious"]:not([data-sk-section-cat="header"]):not([data-sk-section-cat="hero"]) section {
  padding-top: clamp(96px, 11vw, 152px) !important;
  padding-bottom: clamp(96px, 11vw, 152px) !important;
}`);
  }

  return `${blocks.join("\n\n")}\n`;
}

interface FontDefEntry {
  cssVar: string;
  constName: string;
  kind: "local" | "google";
  googleImport?: string;
  code: string;
}

const FONT_DEFINITIONS: readonly FontDefEntry[] = [
  {
    cssVar: "--font-basier",
    constName: "basierCircle",
    kind: "local",
    code: `const basierCircle = localFont({
  src: [
    { path: "../../public/fonts/basiercircle-regular-webfont.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/basiercircle-medium-webfont.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/basiercircle-semibold-webfont.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/basiercircle-bold-webfont.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-basier",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-unbounded",
    constName: "unbounded",
    kind: "google",
    googleImport: "Unbounded",
    code: `const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-geist",
    constName: "geist",
    kind: "local",
    code: `const geist = localFont({
  src: [
    { path: "../../public/fonts/geist-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/geist-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/geist-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/geist-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/geist-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-jetbrains-mono",
    constName: "jetbrainsMono",
    kind: "local",
    code: `const jetbrainsMono = localFont({
  src: [
    { path: "../../public/fonts/jetbrains-mono-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/jetbrains-mono-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-clash-grotesk",
    constName: "clashGrotesk",
    kind: "local",
    code: `const clashGrotesk = localFont({
  src: [
    { path: "../../public/fonts/clash-grotesk-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/clash-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash-grotesk",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-inter-display",
    constName: "interDisplay",
    kind: "local",
    code: `const interDisplay = localFont({
  src: [
    { path: "../../public/fonts/inter-display-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/inter-display-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/inter-display-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/inter-display-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/inter-display-800.woff2", weight: "800", style: "normal" },
    { path: "../../public/fonts/inter-display-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-inter-display",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-roboto",
    constName: "roboto",
    kind: "google",
    googleImport: "Roboto",
    code: `const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-cairo",
    constName: "cairo",
    kind: "google",
    googleImport: "Cairo",
    code: `const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-ibm-arabic",
    constName: "ibmArabic",
    kind: "google",
    googleImport: "IBM_Plex_Sans_Arabic",
    code: `const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-oswald",
    constName: "oswald",
    kind: "google",
    googleImport: "Oswald",
    code: `const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-inter",
    constName: "inter",
    kind: "google",
    googleImport: "Inter",
    code: `const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-space-grotesk",
    constName: "spaceGrotesk",
    kind: "google",
    googleImport: "Space_Grotesk",
    code: `const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-dm-sans",
    constName: "dmSans",
    kind: "google",
    googleImport: "DM_Sans",
    code: `const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-playfair",
    constName: "playfair",
    kind: "google",
    googleImport: "Playfair_Display",
    code: `const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-jakarta",
    constName: "plusJakarta",
    kind: "google",
    googleImport: "Plus_Jakarta_Sans",
    code: `const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-syne",
    constName: "syne",
    kind: "google",
    googleImport: "Syne",
    code: `const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-poppins",
    constName: "poppins",
    kind: "google",
    googleImport: "Poppins",
    code: `const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-tektur",
    constName: "tektur",
    kind: "google",
    googleImport: "Tektur",
    code: `const tektur = Tektur({
  subsets: ["latin"],
  variable: "--font-tektur",
  display: "swap",
});`,
  },
  {
    cssVar: "--font-zilla-slab",
    constName: "zillaSlab",
    kind: "google",
    googleImport: "Zilla_Slab",
    code: `const zillaSlab = Zilla_Slab({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-zilla-slab",
  display: "swap",
});`,
  },
];

function generatePrunedLayoutSource(
  usedFontVars: Set<string>,
  siteName: string,
  tagline: string,
  fontPairingId?: string
): string {
  const activeDefs = FONT_DEFINITIONS.filter((f) => usedFontVars.has(f.cssVar));
  const hasLocal = activeDefs.some((f) => f.kind === "local");
  const googleNameSet = new Set<string>(
    activeDefs
      .filter((f) => f.kind === "google" && f.googleImport)
      .map((f) => f.googleImport as string)
  );

  const customGf = fontPairingId ? getGoogleFontByPairingId(fontPairingId) : undefined;
  let customFontBlock = "";
  const extraClassVars: string[] = [];
  if (customGf) {
    googleNameSet.add(customGf.importName);
    const optLines: string[] = [];
    if (customGf.subsets.includes("latin")) {
      optLines.push(`  subsets: ["latin"],`);
    } else if (customGf.subsets.length > 0) {
      optLines.push(`  subsets: [${JSON.stringify(customGf.subsets[0])}],`);
    } else {
      optLines.push(`  preload: false,`);
    }
    if (customGf.staticWeights && customGf.staticWeights.length > 0) {
      optLines.push(`  weight: ${JSON.stringify(customGf.staticWeights)},`);
    }
    if (customGf.italicOnly) {
      optLines.push(`  style: ["italic"],`);
    }
    optLines.push(`  variable: "--font-gf-active",`);
    optLines.push(`  display: "swap",`);
    customFontBlock = `const gfActiveFont = ${customGf.importName}({\n${optLines.join("\n")}\n});`;
    extraClassVars.push("gfActiveFont.variable");
  }

  const googleNames = Array.from(googleNameSet);
  const importLines: string[] = [`import type { Metadata } from "next";`];
  if (hasLocal) {
    importLines.push(`import localFont from "next/font/local";`);
  }
  if (googleNames.length > 0) {
    importLines.push(
      `import {\n  ${googleNames.join(",\n  ")},\n} from "next/font/google";`
    );
  }
  importLines.push(`import { LanguageProvider } from "@/context/LanguageContext";`);
  importLines.push(`import "./globals.css";`);

  const fontBlocks = [
    ...activeDefs.map((f) => f.code),
    ...(customFontBlock ? [customFontBlock] : []),
  ].join("\n\n");
  const classList = [
    ...activeDefs.map((f) => `${f.constName}.variable`),
    ...extraClassVars,
  ].join(",\n    ");

  const safeTitle = JSON.stringify(siteName || "Next.js Site");
  const safeDesc = JSON.stringify(tagline || "Built with ShuffleKit");

  return `${importLines.join("\n")}

${fontBlocks}

export const metadata: Metadata = {
  title: ${safeTitle},
  description: ${safeDesc},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [${classList ? `\n    ${classList},\n  ` : ""}].join(" ");

  return (
    <html lang="en"${classList ? " className={fontClasses}" : ""}>
      <body className="antialiased overflow-x-clip">
        <LanguageProvider initialLang="en">{children}</LanguageProvider>
      </body>
    </html>
  );
}
`;
}

function toAliasImport(destRelPath: string): string {
  return `@/${destRelPath.replace(/^src\//, "").replace(/\.(tsx|ts)$/, "")}`;
}

function generateExportedSectionRegistry(
  usedSectionIds: string[],
  relPathMap: Map<string, string>
): string {
  const uniqueIds = Array.from(new Set(usedSectionIds)).filter(
    (id) => Boolean(EXPORT_SECTION_META[id])
  );

  const usesFmHeader = uniqueIds.some(
    (id) => EXPORT_SECTION_META[id].propsMode === "fm-header"
  );

  const importsByPath = new Map<string, Set<string>>();
  for (const id of uniqueIds) {
    const meta = EXPORT_SECTION_META[id];
    const origNoExt = meta.importPath.replace(/^@\//, "src/");
    const mappedDest =
      relPathMap.get(`${origNoExt}.tsx`) ??
      relPathMap.get(`${origNoExt}.ts`) ??
      `${origNoExt}.tsx`;
    const finalImportPath = toAliasImport(mappedDest);
    const set = importsByPath.get(finalImportPath) ?? new Set<string>();
    set.add(meta.exportName);
    importsByPath.set(finalImportPath, set);
  }

  const importLines: string[] = [];
  if (usesFmHeader) {
    const headerCssDest =
      relPathMap.get("src/components/navbars/HeaderWrapper.module.css") ??
      "src/components/ui/HeaderWrapper.module.css";
    importLines.push(`import { useSectionData, useSiteConfig } from "@/context/SiteConfigContext";`);
    importLines.push(`import headerStyles from "${toAliasImport(headerCssDest)}";`);
  }
  for (const [impPath, names] of importsByPath.entries()) {
    importLines.push(
      `import { ${Array.from(names).sort().join(", ")} } from "${impPath}";`
    );
  }

  const fmHelper = usesFmHeader
    ? `
function FmHeaderStage({
  Component,
  paddingBottom,
}: {
  Component: React.ComponentType<{
    brandName?: string;
    ctaLabel?: string;
    ctaHref?: string;
    logoImage?: string;
    avatarImage?: string;
    navLinks?: { label: string; href: string }[];
    announcementText?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
    badgeText?: string;
    menuLabel?: string;
    unified?: boolean;
  }>;
  paddingBottom?: string;
}) {
  const { content } = useSiteConfig();
  const sec = useSectionData<{
    brandName?: string;
    ctaLabel?: string;
    ctaHref?: string;
    logoImage?: string;
    avatarImage?: string;
    navLinks?: { label: string; href: string }[];
    announcementText?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
    badgeText?: string;
    menuLabel?: string;
  }>();
  return React.createElement(
    "div",
    {
      className: \`\${headerStyles.fmHeaderStage} \${headerStyles.skUnifiedHeader}\`,
      style: paddingBottom ? { paddingBottom } : undefined,
    },
    React.createElement(Component, {
      brandName:
        typeof sec.brandName === "string" && sec.brandName.trim() !== ""
          ? sec.brandName
          : content.siteName || "StrongX",
      ctaLabel:
        typeof sec.ctaLabel === "string" && sec.ctaLabel.trim() !== ""
          ? sec.ctaLabel
          : content.headerCtaLabel || "Join Now",
      ctaHref: typeof sec.ctaHref === "string" ? sec.ctaHref : undefined,
      logoImage: typeof sec.logoImage === "string" && sec.logoImage ? sec.logoImage : undefined,
      avatarImage:
        typeof sec.avatarImage === "string" && sec.avatarImage ? sec.avatarImage : undefined,
      navLinks: Array.isArray(sec.navLinks) ? sec.navLinks : undefined,
      announcementText:
        typeof sec.announcementText === "string" ? sec.announcementText : undefined,
      secondaryLabel:
        typeof sec.secondaryLabel === "string" ? sec.secondaryLabel : undefined,
      secondaryHref:
        typeof sec.secondaryHref === "string" ? sec.secondaryHref : undefined,
      badgeText: typeof sec.badgeText === "string" ? sec.badgeText : undefined,
      menuLabel: typeof sec.menuLabel === "string" ? sec.menuLabel : undefined,
      unified: true,
    })
  );
}
`
    : "";

  const entryLines = uniqueIds.map((id) => {
    const meta = EXPORT_SECTION_META[id];
    let renderBody: string;
    if (meta.propsMode === "compact") {
      renderBody = `({ compact }) => React.createElement(${meta.exportName}, { compact })`;
    } else if (meta.propsMode === "fm-header") {
      const pbArg = meta.extraStagePaddingBottom
        ? `, paddingBottom: ${JSON.stringify(meta.extraStagePaddingBottom)}`
        : "";
      renderBody = `() => React.createElement(FmHeaderStage, { Component: ${meta.exportName}${pbArg} })`;
    } else {
      renderBody = `() => React.createElement(${meta.exportName})`;
    }
    return `  "${id}": {
    id: "${id}",
    category: "${meta.category}",
    component: ${renderBody},
  },`;
  });

  return `"use client";

import React from "react";
import type { SectionCategory, SectionComponentProps } from "@/types/shufflekit";
${importLines.join("\n")}

export interface ExportedSectionEntry {
  id: string;
  category: SectionCategory;
  component: React.ComponentType<SectionComponentProps>;
}
${fmHelper}
const SECTION_MAP: Record<string, ExportedSectionEntry> = {
${entryLines.join("\n")}
};

export function getSectionById(id: string): ExportedSectionEntry | undefined {
  return SECTION_MAP[id];
}

export type CurtainRole = "header" | "hero-curtain" | "break-curtain" | "normal";

export function getSectionCurtainMeta(
  sectionId: string,
  index: number,
  stickyHeaderHeight = 0,
  headerSticky = false
): {
  role: CurtainRole;
  style: React.CSSProperties;
} {
  if (
    sectionId === "sx-header-1" ||
    sectionId === "sx-header-2" ||
    sectionId === "rr-header-1" ||
    sectionId === "hs-header-1" ||
    sectionId === "sh-header-1" ||
    sectionId.startsWith("fm-header-")
  ) {
    return {
      role: "header",
      style: headerSticky
        ? {
            position: "sticky",
            top: 0,
            zIndex: 46,
          }
        : {
            position: "relative",
            zIndex: 46,
          },
    };
  }

  if (sectionId === "rr-hero-1") {
    return {
      role: "hero-curtain",
      style: {
        position: "sticky",
        top: stickyHeaderHeight,
        zIndex: 1,
      },
    };
  }

  if (sectionId === "rr-features-2") {
    return {
      role: "break-curtain",
      style: {
        position: "sticky",
        top: stickyHeaderHeight,
        zIndex: 2,
      },
    };
  }

  return {
    role: "normal",
    style: {
      position: "relative",
      zIndex: 10 + index,
    },
  };
}
`;
}

function generatePageRendererSource(): string {
  return `"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import {
  buildTokenStyle,
  computeHeroHeaderOffset,
  getCanvasButtonDataAttrs,
} from "@/lib/tokens";
import { getSectionById, getSectionCurtainMeta } from "@/registry/sectionRegistry";
import { CanvasScrollProvider } from "@/components/ui/CanvasScrollContext";
import { SectionDataProvider, SiteConfigProvider } from "@/context/SiteConfigContext";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

const AR_HEADER_SLUG_MAP: Record<string, string> = {
  "الرئيسية": "index",
  "الخدمات": "services",
  "المدربون": "trainers",
  "الفروع": "branches",
  "الباقات والأسعار": "pricing",
  "الأسئلة الشائعة": "faq",
  "مواعيد العمل": "schedule",
  "من نحن": "about",
  "تواصل معنا": "contact",
};

const HEADER_HASH_PREFIX_RE =
  /^(?:cintra|platform|aiventra|sorbet|morelle|velia|spector|finvero|kidolia|greenshift|editora|sabi|shade|agel|norda|sh|rr|hs)-/i;

function normalizeExportPageSlug(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/\\.html?$/i, "")
    .replace(/^\\/+|\\/+$/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!cleaned || cleaned === "index") return "index";
  return cleaned;
}

function getExportPageRoute(filename: string): string {
  const slug = normalizeExportPageSlug(filename);
  return slug === "index" ? "/" : \`/\${slug}\`;
}

function getVisibleHeaderElText(el: HTMLElement): string {
  const clone = el.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  return (clone.textContent || "").replace(/\\s+/g, " ").trim();
}

function resolveRouteForHeaderElement(
  el: HTMLElement,
  pages: { filename: string }[]
): string | null {
  const aria = (el.getAttribute("aria-label") || "").toLowerCase();
  if (
    aria.includes("menu") ||
    aria.includes("close") ||
    aria.includes("toggle") ||
    aria.includes("language")
  ) {
    return null;
  }

  const label = getVisibleHeaderElText(el);
  if (
    el.tagName === "BUTTON" &&
    (!label ||
      label.toLowerCase() === "menu" ||
      label.toLowerCase() === "close" ||
      label.toLowerCase() === "ar" ||
      label.toLowerCase() === "en")
  ) {
    return null;
  }

  const rawHref = el.getAttribute("href")?.trim();
  if (rawHref && /^(?:https?:|mailto:|tel:)/i.test(rawHref)) {
    return null;
  }

  const candidates: string[] = [];
  const pushSlug = (s: string | null | undefined) => {
    if (s && !candidates.includes(s)) candidates.push(s);
  };

  if (el.hasAttribute("data-fm-brand") || el.hasAttribute("data-sk-brand")) {
    pushSlug("index");
  }

  if (label) {
    const mapped = AR_HEADER_SLUG_MAP[label] ?? normalizeExportPageSlug(label);
    pushSlug(mapped);
    if (mapped === "home") pushSlug("index");
  }

  const href = rawHref;
  if (href) {
    if (
      href === "/" ||
      href === "#top" ||
      href === "#hero-section" ||
      href === "#sh-hero"
    ) {
      pushSlug("index");
    } else if (href.startsWith("/")) {
      pushSlug(normalizeExportPageSlug(href));
    } else if (href.startsWith("#")) {
      const stripped = href.slice(1).replace(HEADER_HASH_PREFIX_RE, "");
      if (
        stripped === "top" ||
        stripped === "hero" ||
        stripped === "hero-section"
      ) {
        pushSlug("index");
      } else if (stripped === "our-services") {
        pushSlug("services");
      } else if (stripped === "about-us" || stripped === "manifesto") {
        pushSlug("about");
      } else if (stripped === "contact-us" || stripped === "footer") {
        pushSlug("contact");
      } else if (stripped === "timetable") {
        pushSlug("schedule");
      } else {
        pushSlug(normalizeExportPageSlug(stripped));
      }
    }
  }

  for (const cand of candidates) {
    const match = pages.find((p) => normalizeExportPageSlug(p.filename) === cand);
    if (match) return getExportPageRoute(match.filename);
  }
  return null;
}

export function PageRenderer({ pageId }: { pageId?: string }) {
  const router = useRouter();
  // Keep scrollContainerRef.current === null so all scroll listeners attach to window
  // and IntersectionObserver observes against the browser viewport.
  const windowScrollRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(1440);

  useEffect(() => {
    const updateWidth = () => {
      setViewportWidth(window.innerWidth || 1440);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const exportPages = useMemo(
    () =>
      siteConfig.pages && siteConfig.pages.length > 0
        ? siteConfig.pages
        : [
            {
              id: "page_index",
              filename: "index",
              sections: siteConfig.sections,
            },
          ],
    []
  );

  const targetPage = useMemo(() => {
    if (pageId) {
      const match = exportPages.find((p) => p.id === pageId);
      if (match) return match;
    }
    return exportPages[0];
  }, [pageId, exportPages]);

  const visibleSections = useMemo(
    () => targetPage.sections.filter((s) => !s.hidden),
    [targetPage.sections]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const anchors = root.querySelectorAll<HTMLAnchorElement>(
      '[data-sk-section-cat="header"] a, [data-sk-section-cat="footer"] a'
    );
    anchors.forEach((a) => {
      const route = resolveRouteForHeaderElement(a, exportPages);
      if (route) {
        a.setAttribute("href", route);
      }
    });
  }, [exportPages, visibleSections]);

  const tokenStyle = useMemo(() => {
    const base = buildTokenStyle(siteConfig.settings);
    return {
      ...base,
      "--container-max": "100%",
      "--container-width": \`\${siteConfig.settings.containerWidth}px\`,
    } as React.CSSProperties;
  }, []);

  const overlayMode = siteConfig.settings.headerOverlay ?? "stacked";
  const hasOverlayHeader = useMemo(() => {
    if (overlayMode === "stacked" || visibleSections.length < 2) return false;
    return getSectionById(visibleSections[0].sectionId)?.category === "header";
  }, [overlayMode, visibleSections]);

  const heroHeaderOffset = useMemo(
    () =>
      computeHeroHeaderOffset(
        visibleSections,
        viewportWidth,
        hasOverlayHeader ? overlayMode : "stacked"
      ),
    [visibleSections, viewportWidth, hasOverlayHeader, overlayMode]
  );

  const isMobile = viewportWidth < 640;
  const compact = viewportWidth < 900;
  const headerSticky = siteConfig.settings.headerSticky ?? false;

  const renderSectionItem = (
    sec: (typeof visibleSections)[number],
    idx: number,
    overlaidRole?: "header" | "hero",
    extraStyle?: React.CSSProperties
  ) => {
    const entry = getSectionById(sec.sectionId);
    if (!entry) return null;
    const SectionComp = entry.component;

    const precedingRr =
      headerSticky &&
      !hasOverlayHeader &&
      visibleSections.slice(0, idx).some((s) => s.sectionId === "rr-header-1");
    const precedingHs =
      headerSticky &&
      !hasOverlayHeader &&
      visibleSections
        .slice(0, idx)
        .some(
          (s) =>
            s.sectionId === "sx-header-1" ||
            s.sectionId === "sx-header-2" ||
            s.sectionId === "hs-header-1" ||
            s.sectionId === "sh-header-1" ||
            s.sectionId.startsWith("fm-header-")
        );
    const stickyHeaderHeight = precedingRr ? 64 : precedingHs ? 72 : 0;

    const prevSec = idx > 0 ? visibleSections[idx - 1] : null;
    const prevEntry = prevSec ? getSectionById(prevSec.sectionId) : undefined;
    const curtain = getSectionCurtainMeta(
      sec.sectionId,
      idx,
      stickyHeaderHeight,
      headerSticky
    );
    const prevCurtain = prevSec
      ? getSectionCurtainMeta(
          prevSec.sectionId,
          idx - 1,
          stickyHeaderHeight,
          headerSticky
        )
      : null;

    const allowSectionGap =
      idx > 0 &&
      entry.category !== "header" &&
      prevEntry?.category !== "header" &&
      curtain.role === "normal" &&
      prevCurtain?.role === "normal";

    return (
      <MotionWrapper
        key={\`\${sec.uid}-\${sec.sectionId}\`}
        id={\`sec-\${sec.uid}\`}
        textAnimation={siteConfig.settings.textAnimation}
        elementsAnimation={siteConfig.settings.elementsAnimation}
        sectionAnimation={siteConfig.settings.sectionAnimation}
        replayKey={0}
        immediate={idx <= 1}
        opaqueShell={curtain.role === "normal"}
        overlaidRole={overlaidRole}
        allowSectionGap={allowSectionGap}
        density={sec.paddingScale ?? "normal"}
        sectionCategory={entry.category}
        style={{
          ...curtain.style,
          ...extraStyle,
        }}
      >
        <SectionDataProvider data={sec.data}>
          <SectionComp
            content={siteConfig.content}
            compact={compact}
            isMobile={isMobile}
            paddingScale={sec.paddingScale}
          />
        </SectionDataProvider>
      </MotionWrapper>
    );
  };

  return (
    <div
      ref={rootRef}
      {...getCanvasButtonDataAttrs(siteConfig.settings)}
      data-header-overlay={hasOverlayHeader ? overlayMode : "stacked"}
      data-header-sticky={headerSticky ? "true" : "false"}
      data-sk-divider={siteConfig.settings.sectionDivider ?? "none"}
      data-sk-custom-py={siteConfig.settings.sectionPadding !== 88 ? "true" : undefined}
      onClickCapture={(e) => {
        if (!(e.target instanceof HTMLElement)) return;
        const navRoot = e.target.closest(
          '[data-sk-section-cat="header"], [data-sk-section-cat="footer"]'
        );
        if (!navRoot) return;
        const clickable = e.target.closest("a, button") as HTMLElement | null;
        if (!clickable || !navRoot.contains(clickable)) return;
        const route = resolveRouteForHeaderElement(clickable, exportPages);
        if (route) {
          e.preventDefault();
          router.push(route);
        }
      }}
      className="sk-canvas min-h-screen w-full overflow-x-clip"
      style={
        {
          backgroundColor: "var(--color-bg, #000000)",
          "--sk-stage-h": "100vh",
          "--sk-header-h": \`\${heroHeaderOffset}px\`,
          containerType: "inline-size",
          containerName: "sk-viewport",
          ...tokenStyle,
        } as React.CSSProperties
      }
    >
      <SiteConfigProvider content={siteConfig.content} settings={siteConfig.settings}>
        <CanvasScrollProvider scrollContainerRef={windowScrollRef} zoomScale={1}>
          {hasOverlayHeader && visibleSections.length >= 2 ? (
            <div className="relative grid grid-cols-1">
              <div style={{ gridRow: 1, gridColumn: 1 }} className="min-w-0">
                {renderSectionItem(visibleSections[1], 1, "hero")}
                {visibleSections
                  .slice(2)
                  .map((sec, offset) => renderSectionItem(sec, offset + 2))}
              </div>
              {renderSectionItem(visibleSections[0], 0, "header", {
                gridRow: 1,
                gridColumn: 1,
                alignSelf: "start",
                position: headerSticky ? "sticky" : "relative",
                top: 0,
                zIndex: 46,
              })}
            </div>
          ) : (
            visibleSections.map((sec, idx) => renderSectionItem(sec, idx))
          )}
        </CanvasScrollProvider>
      </SiteConfigProvider>
    </div>
  );
}
`;
}

function generateCleanTailwindConfig(format: ExportNextJsFormat = "tsx"): string {
  if (format === "jsx") {
    return `/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,jsx,mdx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
`;
  }
  return `import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
`;
}

function generatePackageJson(
  projectSlug: string,
  rootPkg: {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  },
  detectedPackages: Set<string>,
  format: ExportNextJsFormat = "tsx"
): string {
  const deps: Record<string, string> = {};
  const allRootDeps = rootPkg.dependencies ?? {};

  const coreDeps = ["next", "react", "react-dom"];
  for (const pkg of coreDeps) {
    if (allRootDeps[pkg]) deps[pkg] = allRootDeps[pkg];
  }
  for (const pkg of Array.from(detectedPackages).sort()) {
    if (allRootDeps[pkg]) {
      deps[pkg] = allRootDeps[pkg];
    }
  }

  const devDeps: Record<string, string> = {};
  const rootDevDeps = rootPkg.devDependencies ?? {};
  const devList =
    format === "jsx"
      ? ["autoprefixer", "eslint", "eslint-config-next", "postcss", "tailwindcss"]
      : [
          "@types/node",
          "@types/react",
          "@types/react-dom",
          "autoprefixer",
          "eslint",
          "eslint-config-next",
          "postcss",
          "tailwindcss",
          "typescript",
        ];

  for (const pkg of devList) {
    if (rootDevDeps[pkg]) devDeps[pkg] = rootDevDeps[pkg];
  }

  return JSON.stringify(
    {
      name: projectSlug,
      version: "1.0.0",
      private: true,
      scripts: {
        dev: "next dev",
        build: "next build",
        start: "next start",
        lint: "next lint",
      },
      dependencies: deps,
      devDependencies: devDeps,
    },
    null,
    2
  );
}

function generateReadme(
  siteName: string,
  pages: SitePage[],
  format: ExportNextJsFormat = "tsx"
): string {
  const pageList = pages
    .map((p) => {
      const segs = pageFilenameToRouteSegments(p.filename);
      const route = segs.length === 0 ? "/" : `/${segs.join("/")}`;
      return `- \`${route}\` (${p.sections.length} sections)`;
    })
    .join("\n");

  const stackLabel =
    format === "jsx"
      ? "Next.js (App Router + JavaScript JSX)"
      : "Next.js (App Router + TypeScript TSX)";

  return `# ${siteName}

${stackLabel} project exported from canvas.

## Pages Included
${pageList}

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

\`\`\`bash
npm run build
npm run start
\`\`\`
`;
}

export interface ExportAssetItem {
  sourceUrl: string;
  zipPath: string;
}

export interface ExportNextJsBundle {
  filename: string;
  files: Record<string, string>;
  assets: ExportAssetItem[];
  assetUrlMap: Record<string, string>;
  pageCount: number;
  sectionCount: number;
}

const UI_COMPONENT_BASENAMES = new Set<string>([
  "CanvasScrollContext.tsx",
  "MotionWrapper.tsx",
  "AnimatedWords.tsx",
  "PrimaryButton.tsx",
  "PrimaryButton.module.css",
  "StrongXLogo.tsx",
  "HeavysetPrimitives.tsx",
  "HeavysetIcons.tsx",
  "RepRepublicPrimitives.tsx",
  "RepRepublicIcons.tsx",
  "ShiftIcons.tsx",
  "HeaderWrapper.module.css",
  "types.ts",
]);

const DATA_MODULE_BASENAMES = new Set<string>([
  "heavysetData.ts",
  "repRepublicData.ts",
  "shiftData.ts",
]);

function computeExportRelPath(origRelPath: string): string {
  if (
    origRelPath.startsWith("src/types/") ||
    origRelPath.startsWith("src/lib/") ||
    origRelPath.startsWith("src/context/")
  ) {
    return origRelPath;
  }

  const base = path.posix.basename(origRelPath);
  if (DATA_MODULE_BASENAMES.has(base)) {
    return `src/data/${base}`;
  }
  if (UI_COMPONENT_BASENAMES.has(base)) {
    return `src/components/ui/${base}`;
  }
  if (origRelPath.startsWith("src/components/")) {
    return `src/components/sections/${base}`;
  }
  return origRelPath;
}

function buildRelPathMap(visitedKeys: Iterable<string>): Map<string, string> {
  const relPathMap = new Map<string, string>();
  const usedDest = new Set<string>();

  for (const origRel of visitedKeys) {
    const baseDest = computeExportRelPath(origRel);
    let finalDest = baseDest;

    if (usedDest.has(finalDest)) {
      const parentDir = path.posix.basename(path.posix.dirname(origRel));
      const dir = path.posix.dirname(baseDest);
      const ext = baseDest.endsWith(".module.css")
        ? ".module.css"
        : path.posix.extname(baseDest);
      const stem = path.posix.basename(baseDest, ext);
      let candidate = `${dir}/${parentDir}-${stem}${ext}`;
      let counter = 2;
      while (usedDest.has(candidate)) {
        candidate = `${dir}/${parentDir}-${stem}-${counter}${ext}`;
        counter++;
      }
      finalDest = candidate;
    }

    usedDest.add(finalDest);
    relPathMap.set(origRel, finalDest);
  }

  return relPathMap;
}

function resolveImportToRelPath(
  spec: string,
  origImporterRelPath: string,
  relPathMap: Map<string, string>
): string | null {
  const targetNoExtOrWithExt = spec.startsWith("@/")
    ? spec.replace(/^@\//, "src/")
    : path.posix.normalize(
        path.posix.join(path.posix.dirname(origImporterRelPath), spec)
      );

  const candidates = [
    targetNoExtOrWithExt,
    `${targetNoExtOrWithExt}.tsx`,
    `${targetNoExtOrWithExt}.ts`,
    `${targetNoExtOrWithExt}.css`,
    `${targetNoExtOrWithExt}/index.tsx`,
    `${targetNoExtOrWithExt}/index.ts`,
  ];

  for (const cand of candidates) {
    if (relPathMap.has(cand)) return cand;
  }
  return null;
}

function formatRewrittenSpecifier(destRelPath: string): string {
  if (destRelPath.endsWith(".css")) {
    return `@/${destRelPath.replace(/^src\//, "")}`;
  }
  return toAliasImport(destRelPath);
}

function rewriteLocalImportsInSource(
  source: string,
  origImporterRelPath: string,
  relPathMap: Map<string, string>
): string {
  const rewriteSpec = (spec: string): string => {
    if (
      !spec.startsWith("./") &&
      !spec.startsWith("../") &&
      !spec.startsWith("@/")
    ) {
      return spec;
    }
    const resolvedOrig = resolveImportToRelPath(
      spec,
      origImporterRelPath,
      relPathMap
    );
    if (!resolvedOrig) return spec;
    const destRel = relPathMap.get(resolvedOrig);
    if (!destRel) return spec;
    return formatRewrittenSpecifier(destRel);
  };

  let out = source.replace(
    /((?:import|export)\s+(?:[^"']*?\s+from\s+)?)["']([^"']+)["']/g,
    (full, prefix, spec) => {
      const next = rewriteSpec(spec);
      return next === spec ? full : `${prefix}"${next}"`;
    }
  );

  out = out.replace(
    /(import\s*\(\s*)["']([^"']+)["'](\s*\))/g,
    (full, prefix, spec, suffix) => {
      const next = rewriteSpec(spec);
      return next === spec ? full : `${prefix}"${next}"${suffix}`;
    }
  );

  return out;
}

function buildAssetFlattenPlan(publicAssets: Iterable<string>): {
  assetUrlMap: Map<string, string>;
  assets: ExportAssetItem[];
} {
  const sorted = Array.from(new Set(publicAssets)).sort();
  const assetUrlMap = new Map<string, string>();
  const assets: ExportAssetItem[] = [];
  const usedImageNames = new Set<string>();
  const usedVideoNames = new Set<string>();

  for (const origUrl of sorted) {
    if (origUrl.startsWith("/fonts/")) {
      assetUrlMap.set(origUrl, origUrl);
      assets.push({
        sourceUrl: origUrl,
        zipPath: `public${origUrl}`,
      });
      continue;
    }

    if (origUrl === "/favicon.ico") {
      assetUrlMap.set(origUrl, "/favicon.ico");
      assets.push({
        sourceUrl: origUrl,
        zipPath: "public/favicon.ico",
      });
      continue;
    }

    const isVideo = origUrl.startsWith("/videos/");
    const targetFolder = isVideo ? "videos" : "images";
    const usedNames = isVideo ? usedVideoNames : usedImageNames;

    const rawBase = path.posix.basename(origUrl);
    let flatName = rawBase;

    if (usedNames.has(flatName)) {
      const dirParts = path.posix
        .dirname(origUrl)
        .split("/")
        .filter(
          (seg) =>
            seg &&
            seg !== "images" &&
            seg !== "videos" &&
            seg !== "icons" &&
            seg !== "assets"
        );
      const ext = path.posix.extname(rawBase);
      const stem = path.posix.basename(rawBase, ext);
      const prefix = dirParts.join("-");
      let candidate = prefix ? `${prefix}-${stem}${ext}` : `${stem}-2${ext}`;
      let counter = 2;
      while (usedNames.has(candidate)) {
        candidate = prefix
          ? `${prefix}-${stem}-${counter}${ext}`
          : `${stem}-${counter}${ext}`;
        counter++;
      }
      flatName = candidate;
    }

    usedNames.add(flatName);
    const flatUrl = `/${targetFolder}/${flatName}`;
    assetUrlMap.set(origUrl, flatUrl);
    assets.push({
      sourceUrl: origUrl,
      zipPath: `public/${targetFolder}/${flatName}`,
    });
  }

  return { assetUrlMap, assets };
}

function rewriteAssetUrlsInText(
  text: string,
  assetUrlMap: Map<string, string>
): string {
  let out = text;
  const entries = Array.from(assetUrlMap.entries()).sort(
    (a, b) => b[0].length - a[0].length
  );
  for (const [origUrl, flatUrl] of entries) {
    if (origUrl === flatUrl) continue;
    if (out.includes(origUrl)) {
      out = out.split(origUrl).join(flatUrl);
    }
  }
  return out;
}

function rewriteAssetUrlsInValue<T>(
  value: T,
  assetUrlMap: Map<string, string>
): T {
  if (typeof value === "string") {
    return (assetUrlMap.get(value) ?? rewriteAssetUrlsInText(value, assetUrlMap)) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => rewriteAssetUrlsInValue(item, assetUrlMap)) as T;
  }
  if (value && typeof value === "object") {
    const record: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      record[k] = rewriteAssetUrlsInValue(v, assetUrlMap);
    }
    return record as T;
  }
  return value;
}

function convertTsToJsSource(source: string, isTsx: boolean): string {
  const result = ts.transpileModule(source, {
    fileName: isTsx ? "module.tsx" : "module.ts",
    compilerOptions: {
      jsx: isTsx ? ts.JsxEmit.Preserve : ts.JsxEmit.None,
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      removeComments: false,
      esModuleInterop: true,
    },
  });
  return result.outputText.replace(/\n{3,}/g, "\n\n");
}

export async function buildNextJsExportBundle(
  rawConfig: SiteConfig,
  projectName?: string,
  format: ExportNextJsFormat = "tsx"
): Promise<ExportNextJsBundle> {
  const rootDir = process.cwd();
  const sanitized = sanitizeSiteConfig(rawConfig, (id) =>
    Boolean(EXPORT_SECTION_META[id])
  );
  const pages = resolvePagesForExport(sanitized);

  const usedSectionIds = Array.from(
    new Set(pages.flatMap((p) => p.sections.map((s) => s.sectionId)))
  ).filter((id) => Boolean(EXPORT_SECTION_META[id]));

  if (usedSectionIds.length === 0) {
    throw new Error("No visible sections to export. Add at least one section first.");
  }

  const files: Record<string, string> = {};
  const effectiveName = (
    projectName ||
    sanitized.content.siteName ||
    "nextjs-site"
  ).trim();
  const projectSlug = slugifyProjectName(effectiveName);

  // Seed ONLY the runtime files & used section components
  const seedFiles = new Set<string>([
    "src/types/shufflekit.ts",
    "src/lib/tokens.ts",
    "src/context/LanguageContext.tsx",
    "src/context/SiteConfigContext.tsx",
    "src/components/canvas/CanvasScrollContext.tsx",
    "src/components/sections/MotionWrapper.tsx",
  ]);

  let usesFmHeader = false;
  for (const id of usedSectionIds) {
    const meta = EXPORT_SECTION_META[id];
    if (meta.propsMode === "fm-header") usesFmHeader = true;
    const rel = meta.importPath.replace(/^@\//, "src/");
    const resolved = await resolveExistingSourceFile(rootDir, rel);
    if (resolved) seedFiles.add(resolved);
  }
  if (usesFmHeader) {
    seedFiles.add("src/components/navbars/HeaderWrapper.module.css");
  }

  // BFS transitive closure of local imports from ONLY the canvas sections
  const visitedFiles = new Map<string, string>();
  const queue = Array.from(seedFiles);
  const externalPackages = new Set<string>();

  while (queue.length > 0) {
    const relPath = queue.shift()!;
    if (visitedFiles.has(relPath)) continue;

    const absPath = path.join(rootDir, relPath);
    let content: string;
    try {
      content = await fs.readFile(absPath, "utf8");
    } catch {
      continue;
    }

    visitedFiles.set(relPath, content);

    for (const pkg of extractExternalPackages(content)) {
      externalPackages.add(pkg);
    }

    if (!relPath.endsWith(".css")) {
      const specs = extractLocalSpecifiers(content);
      const baseDir = path.dirname(relPath);
      for (const spec of specs) {
        let targetRel: string;
        if (spec.startsWith("@/")) {
          targetRel = spec.replace(/^@\//, "src/");
        } else {
          targetRel = path.posix.normalize(path.posix.join(baseDir, spec));
        }
        const resolved = await resolveExistingSourceFile(rootDir, targetRel);
        if (resolved && !visitedFiles.has(resolved)) {
          queue.push(resolved);
        }
      }
    }
  }

  // Prune shared *Data.ts files so ONLY data/assets for used canvas sections remain
  const nonDataSources = Array.from(visitedFiles.entries())
    .filter(
      ([p]) =>
        !p.endsWith("heavysetData.ts") &&
        !p.endsWith("repRepublicData.ts") &&
        !p.endsWith("shiftData.ts")
    )
    .map(([, c]) => c)
    .join("\n");

  for (const dataRelPath of [
    "src/components/heavyset/heavysetData.ts",
    "src/components/shift/shiftData.ts",
    "src/components/reprepublic/repRepublicData.ts",
  ]) {
    const rawData = visitedFiles.get(dataRelPath);
    if (!rawData) continue;

    const baseName = path.basename(dataRelPath, ".ts");
    const usedSymbols = extractNamedImportsForModule(nonDataSources, baseName);

    let usedAssetSubkeys: Set<string> | undefined;
    if (baseName === "repRepublicData") {
      usedAssetSubkeys = new Set<string>();
      const assetRe = /\bASSETS\.([A-Za-z0-9_]+)/g;
      let m: RegExpExecArray | null;
      while ((m = assetRe.exec(nonDataSources)) !== null) {
        usedAssetSubkeys.add(m[1]);
      }
    }

    visitedFiles.set(
      dataRelPath,
      pruneDataModuleSource(rawData, usedSymbols, usedAssetSubkeys)
    );
  }

  // Collect public assets ONLY from the pruned visitedFiles + exported siteConfig
  const publicAssets = new Set<string>();
  for (const [relPath, content] of visitedFiles.entries()) {
    if (relPath === "src/lib/tokens.ts") continue;
    for (const asset of extractPublicAssetPaths(content)) {
      publicAssets.add(asset);
    }
  }

  // Baked siteConfig.ts with ONLY active pages & visible sections
  const anyComponentUsesHeroImage = Array.from(visitedFiles.entries()).some(
    ([relPath, content]) =>
      relPath.startsWith("src/components/") && content.includes("heroImage")
  );
  const cleanedContent = {
    ...sanitized.content,
    heroImage: anyComponentUsesHeroImage ? sanitized.content.heroImage : "",
  };
  const normalizedExportConfig: SiteConfig = {
    version: 1,
    sections: pages[0]?.sections ?? [],
    pages: pages.map((p) => ({
      id: p.id,
      filename: p.filename,
      sections: p.sections,
    })),
    activePageId: pages[0]?.id,
    settings: sanitized.settings,
    content: cleanedContent,
  };

  for (const asset of extractPublicAssetPaths(JSON.stringify(normalizedExportConfig))) {
    publicAssets.add(asset);
  }

  // Collect ONLY font CSS variables actually used by active font pairing & exported components
  const usedFontVars = new Set<string>();
  const activePairing = getFontPairing(sanitized.settings.fontPairingId);
  for (const fv of extractFontVarsFromSource(
    `${activePairing.headingVar} ${activePairing.bodyVar}`
  )) {
    usedFontVars.add(fv);
  }
  for (const [relPath, content] of visitedFiles.entries()) {
    if (relPath === "src/lib/tokens.ts") continue;
    // Unified fm-header navbars inherit --font-heading / --font-body via HeaderWrapper.module.css (!important)
    if (
      usesFmHeader &&
      /^src\/components\/navbars\/Navbar\d+\.tsx$/.test(relPath)
    ) {
      continue;
    }
    for (const fv of extractFontVarsFromSource(content)) {
      usedFontVars.add(fv);
    }
  }
  // Include Arabic fonts ONLY if a section with the language switcher (sx-header-1) is present
  if (usedSectionIds.includes("sx-header-1")) {
    usedFontVars.add("--font-cairo");
    usedFontVars.add("--font-ibm-arabic");
  }

  const generatedLayout = generatePrunedLayoutSource(
    usedFontVars,
    effectiveName,
    sanitized.content.tagline,
    sanitized.settings.fontPairingId
  );
  files["src/app/layout.tsx"] = generatedLayout;

  // Extract ONLY the .woff2 font files used by the pruned layout.tsx
  for (const asset of extractPublicAssetPaths(generatedLayout)) {
    publicAssets.add(asset);
  }

  // Flatten assets (all images/icons/svgs -> public/images/<file>, videos -> public/videos/<file>)
  const { assetUrlMap, assets } = buildAssetFlattenPlan(publicAssets);

  // Build clean standard component/data path map (no pack/project subfolders)
  const relPathMap = buildRelPathMap(visitedFiles.keys());

  // Rewrite local imports + asset URLs and write all traced source files into standard folders
  for (const [origRelPath, content] of visitedFiles.entries()) {
    const destRelPath = relPathMap.get(origRelPath) ?? origRelPath;
    let rewritten = origRelPath.endsWith(".css")
      ? content
      : rewriteLocalImportsInSource(content, origRelPath, relPathMap);
    if (origRelPath !== "src/lib/tokens.ts") {
      rewritten = rewriteAssetUrlsInText(rewritten, assetUrlMap);
    }
    files[destRelPath] = rewritten;
  }

  // Tailored sectionRegistry.ts
  files["src/registry/sectionRegistry.ts"] =
    generateExportedSectionRegistry(usedSectionIds, relPathMap);

  // Baked siteConfig.ts with flattened asset URLs
  const flattenedExportConfig = rewriteAssetUrlsInValue(
    normalizedExportConfig,
    assetUrlMap
  );
  files["src/data/siteConfig.ts"] =
    `import type { SiteConfig } from "@/types/shufflekit";\n\nexport const siteConfig: SiteConfig = ${JSON.stringify(
      flattenedExportConfig,
      null,
      2
    )};\n`;

  // PageRenderer.tsx
  const pageRendererCode = generatePageRendererSource();
  files["src/components/PageRenderer.tsx"] = pageRendererCode;

  // Determine index page & additional pages
  const indexPage =
    pages.find((p) => pageFilenameToRouteSegments(p.filename).length === 0) ??
    pages[0];

  files["src/app/page.tsx"] =
    `import { PageRenderer } from "@/components/PageRenderer";\n\nexport default function HomePage() {\n  return <PageRenderer pageId=${JSON.stringify(
      indexPage.id
    )} />;\n}\n`;

  const generatedRoutes = new Set<string>(["/"]);
  for (const p of pages) {
    if (p.id === indexPage.id) continue;
    const segments = pageFilenameToRouteSegments(p.filename);
    if (segments.length === 0) continue;
    const routeKey = `/${segments.join("/")}`;
    if (generatedRoutes.has(routeKey)) continue;
    generatedRoutes.add(routeKey);

    files[`src/app/${segments.join("/")}/page.tsx`] =
      `import { PageRenderer } from "@/components/PageRenderer";\n\nexport default function Page() {\n  return <PageRenderer pageId=${JSON.stringify(
        p.id
      )} />;\n}\n`;
  }

  // Strictly pruned globals.css containing ONLY styles for active sections, animations, buttons & layout settings
  files["src/app/globals.css"] = generatePrunedGlobalsCss({
    settings: sanitized.settings,
    pages,
    usedSectionIds,
    visitedFiles,
  });

  // Config files
  const rootPkgRaw = await fs.readFile(path.join(rootDir, "package.json"), "utf8");
  const rootPkg = JSON.parse(rootPkgRaw) as {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };

  files["package.json"] = generatePackageJson(
    projectSlug,
    rootPkg,
    externalPackages,
    format
  );

  if (format === "jsx") {
    files["next.config.mjs"] = `/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
`;
    files["tailwind.config.mjs"] = generateCleanTailwindConfig("jsx");
    files["jsconfig.json"] = JSON.stringify(
      {
        compilerOptions: {
          paths: {
            "@/*": ["./src/*"],
          },
        },
      },
      null,
      2
    ) + "\n";

    try {
      files["postcss.config.mjs"] = await fs.readFile(
        path.join(rootDir, "postcss.config.mjs"),
        "utf8"
      );
    } catch {
      // optional
    }

    files["eslint.config.mjs"] = `import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals"),
];

export default eslintConfig;
`;
  } else {
    files["next.config.ts"] = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
`;

    files["tailwind.config.ts"] = generateCleanTailwindConfig("tsx");

    for (const cfgFile of [
      "tsconfig.json",
      "postcss.config.mjs",
      "eslint.config.mjs",
    ]) {
      try {
        files[cfgFile] = await fs.readFile(path.join(rootDir, cfgFile), "utf8");
      } catch {
        // optional
      }
    }
  }

  files[".gitignore"] =
    `# dependencies\n/node_modules\n/.pnp\n.pnp.*\n\n# next.js\n/.next/\n/out/\n\n# production\n/build\n\n# misc\n.DS_Store\n*.pem\nnpm-debug.log*\n.env*.local\n.vercel\n*.tsbuildinfo\nnext-env.d.ts\n`;
  files["README.md"] = generateReadme(effectiveName, pages, format);

  let finalFiles = files;
  if (format === "jsx") {
    finalFiles = {};
    for (const [filePath, fileContent] of Object.entries(files)) {
      if (filePath === "src/types/shufflekit.ts") {
        continue;
      }
      if (filePath.endsWith(".tsx") || filePath.endsWith(".ts")) {
        const isTsx = filePath.endsWith(".tsx");
        const converted = convertTsToJsSource(fileContent, isTsx);
        const trimmed = converted.trim();
        if (!trimmed || trimmed === "export {};") {
          continue;
        }
        const jsPath = isTsx
          ? filePath.replace(/\.tsx$/, ".jsx")
          : filePath.replace(/\.ts$/, ".js");
        finalFiles[jsPath] = converted;
      } else {
        finalFiles[filePath] = fileContent;
      }
    }
  }

  const totalSections = pages.reduce((sum, p) => sum + p.sections.length, 0);

  return {
    filename: `${projectSlug}-nextjs-${format}.zip`,
    files: finalFiles,
    assets,
    assetUrlMap: Object.fromEntries(assetUrlMap),
    pageCount: pages.length,
    sectionCount: totalSections,
  };
}
