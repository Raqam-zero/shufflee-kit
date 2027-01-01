import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const fontData = require("next/dist/compiled/@next/font/dist/google/font-data.json");

function buildCssQuery(family, info) {
  const encodedFamily = family.replace(/ /g, "+");
  const isItalicOnly = !info.styles.includes("normal") && info.styles.includes("italic");
  const isVariable = info.weights.includes("variable");

  let selectedWeights = [];
  if (isVariable) {
    const wAxis = Array.isArray(info.axes)
      ? info.axes.find((a) => a.tag === "wght")
      : null;
    if (wAxis && typeof wAxis.min === "number" && typeof wAxis.max === "number") {
      const preferred = [400, 500, 600, 700].filter(
        (w) => w >= wAxis.min && w <= wAxis.max
      );
      if (preferred.length > 0) {
        selectedWeights = preferred.map(String);
      } else {
        const clamped = Math.round(
          Math.min(wAxis.max, Math.max(wAxis.min, wAxis.defaultValue ?? wAxis.min))
        );
        selectedWeights = [String(clamped)];
      }
    } else {
      selectedWeights = ["400"];
    }
  } else {
    const numeric = info.weights
      .filter((w) => /^\d+$/.test(w))
      .map(Number)
      .sort((a, b) => a - b);
    const preferred = numeric.filter((w) => [400, 500, 600, 700].includes(w));
    if (preferred.length > 0) {
      selectedWeights = preferred.map(String);
    } else if (numeric.length > 0) {
      selectedWeights = [String(numeric[0])];
    } else {
      selectedWeights = ["400"];
    }
  }

  if (isItalicOnly) {
    const pairs = selectedWeights.map((w) => `1,${w}`).join(";");
    return `${encodedFamily}:ital,wght@${pairs}`;
  }
  return `${encodedFamily}:wght@${selectedWeights.join(";")}`;
}

function buildStaticWeights(info) {
  if (info.weights.includes("variable")) return undefined;
  const weights = info.weights.filter((w) => /^\d+$/.test(w));
  if (weights.length === 0) return ["400"];
  const preferred = weights.filter((w) => ["400", "500", "600", "700"].includes(w));
  return preferred.length > 0 ? preferred : [weights[0]];
}

const entries = Object.entries(fontData)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([family, info]) => {
    const cssQuery = buildCssQuery(family, info);
    const staticWeights = buildStaticWeights(info);
    const subsets = Array.isArray(info.subsets) ? info.subsets : [];
    const italicOnly = !info.styles.includes("normal") && info.styles.includes("italic");
    // Compact tuple: [family, cssQuery, subsets, staticWeights | null, italicOnly (0|1)]
    return [family, cssQuery, subsets, staticWeights ?? null, italicOnly ? 1 : 0];
  });

const outPath = path.resolve(process.cwd(), "src/lib/googleFontsCatalog.ts");
const output = `// Auto-generated from Next.js built-in Google Fonts library (next/font/google font-data.json).
// Total fonts: ${entries.length}

export interface GoogleFontMeta {
  id: \`gf:\${string}\`;
  family: string;
  importName: string;
  cssQuery: string;
  subsets: string[];
  staticWeights: string[] | null;
  italicOnly: boolean;
}

type RawGoogleFontTuple = [
  family: string,
  cssQuery: string,
  subsets: string[],
  staticWeights: string[] | null,
  italicOnly: 0 | 1,
];

const RAW_GOOGLE_FONTS: readonly RawGoogleFontTuple[] = ${JSON.stringify(entries)};

export const GOOGLE_FONTS_CATALOG: readonly GoogleFontMeta[] = RAW_GOOGLE_FONTS.map(
  ([family, cssQuery, subsets, staticWeights, italicOnly]) => ({
    id: \`gf:\${family}\`,
    family,
    importName: family.replace(/ /g, "_"),
    cssQuery,
    subsets,
    staticWeights,
    italicOnly: italicOnly === 1,
  })
);

const GOOGLE_FONT_BY_FAMILY = new Map<string, GoogleFontMeta>(
  GOOGLE_FONTS_CATALOG.map((item) => [item.family, item])
);

export function getGoogleFontByFamily(family: string): GoogleFontMeta | undefined {
  return GOOGLE_FONT_BY_FAMILY.get(family);
}

export function getGoogleFontByPairingId(id: string): GoogleFontMeta | undefined {
  if (!id.startsWith("gf:")) return undefined;
  return GOOGLE_FONT_BY_FAMILY.get(id.slice(3).trim());
}
`;

fs.writeFileSync(outPath, output, "utf8");
console.log(`Generated ${entries.length} Google Fonts in ${outPath}`);
