import { FONT_PAIRINGS, DEFAULT_SITE_CONTENT, DEFAULT_SITE_SETTINGS } from "@/lib/tokens";
import { SECTION_REGISTRY } from "@/registry/sectionRegistry";
import {
  ButtonShapeId,
  ButtonVariantId,
  CustomThemeColors,
  FontPairingId,
  PageSectionInstance,
  SectionCategory,
  ShuffleProject,
  SiteConfig,
  SiteContent,
  SiteSettings,
  StrongXAnimationId,
  ThemePresetId,
} from "@/types/shufflekit";

export const FULL_GYM_CATEGORIES: readonly SectionCategory[] = [
  "header",
  "hero",
  "services",
  "features",
  "transformations",
  "trainers",
  "branches",
  "testimonials",
  "pricing",
  "faq",
  "cta",
  "footer",
] as const;

export interface GeneratedPalettePreset {
  id: string;
  baseThemeId: ThemePresetId;
  name: string;
  customTheme: CustomThemeColors;
}

export const GENERATED_PALETTES: readonly GeneratedPalettePreset[] = [
  {
    id: "carbon-gold",
    baseThemeId: "strongx",
    name: "Carbon Gold",
    customTheme: {
      mode: "dark",
      bg: "#000000",
      surface: "#181818",
      text: "#FFFFFF",
      muted: "#989898",
      accent: "#EFD915",
      button: "#EFD915",
    },
  },
  {
    id: "chalk-crimson",
    baseThemeId: "chalk-crimson",
    name: "Chalk Crimson",
    customTheme: {
      mode: "light",
      bg: "#FAFAFA",
      surface: "#FFFFFF",
      text: "#111318",
      muted: "#525866",
      accent: "#E11D48",
      button: "#E11D48",
    },
  },
  {
    id: "obsidian-volt",
    baseThemeId: "obsidian-volt",
    name: "Obsidian Volt",
    customTheme: {
      mode: "dark",
      bg: "#0B0D10",
      surface: "#151921",
      text: "#F8FAFC",
      muted: "#94A3B8",
      accent: "#C8FF2E",
      button: "#C8FF2E",
    },
  },
  {
    id: "cobalt-ice",
    baseThemeId: "cobalt-ice",
    name: "Cobalt Ice",
    customTheme: {
      mode: "light",
      bg: "#F4F7FB",
      surface: "#FFFFFF",
      text: "#0F172A",
      muted: "#475569",
      accent: "#2563EB",
      button: "#2563EB",
    },
  },
  {
    id: "republic-amber",
    baseThemeId: "obsidian-volt",
    name: "Republic Amber",
    customTheme: {
      mode: "dark",
      bg: "#0D0B0A",
      surface: "#1A1614",
      text: "#FAF8F5",
      muted: "#A8A29E",
      accent: "#FF6B2C",
      button: "#FF6B2C",
    },
  },
  {
    id: "editorial-emerald",
    baseThemeId: "cobalt-ice",
    name: "Editorial Emerald",
    customTheme: {
      mode: "light",
      bg: "#F5F3EE",
      surface: "#FFFFFF",
      text: "#171717",
      muted: "#57534E",
      accent: "#059669",
      button: "#059669",
    },
  },
  {
    id: "midnight-coral",
    baseThemeId: "strongx",
    name: "Midnight Coral",
    customTheme: {
      mode: "dark",
      bg: "#090D16",
      surface: "#121A2B",
      text: "#F8FAFC",
      muted: "#94A3B8",
      accent: "#FF4D6D",
      button: "#FF4D6D",
    },
  },
  {
    id: "mineral-violet",
    baseThemeId: "chalk-crimson",
    name: "Mineral Violet",
    customTheme: {
      mode: "light",
      bg: "#F1F5F9",
      surface: "#FFFFFF",
      text: "#0F172A",
      muted: "#475569",
      accent: "#7C3AED",
      button: "#7C3AED",
    },
  },
  {
    id: "bronzed-espresso",
    baseThemeId: "sandstone-gold",
    name: "Bronzed Espresso",
    customTheme: {
      mode: "dark",
      bg: "#161412",
      surface: "#221E1A",
      text: "#F5F0E8",
      muted: "#A89F91",
      accent: "#D4A359",
      button: "#D4A359",
    },
  },
  {
    id: "forest-lime",
    baseThemeId: "obsidian-volt",
    name: "Forest Lime",
    customTheme: {
      mode: "dark",
      bg: "#07130E",
      surface: "#0F241B",
      text: "#F2FBF6",
      muted: "#8DB6A0",
      accent: "#A3E635",
      button: "#A3E635",
    },
  },
] as const;

export interface AnimationComboPreset {
  id: string;
  label: string;
  textAnimation: StrongXAnimationId;
  elementsAnimation: StrongXAnimationId;
  sectionAnimation: StrongXAnimationId;
}

export const ANIMATION_COMBOS: readonly AnimationComboPreset[] = [
  {
    id: "spring-snappy",
    label: "Spring Snappy",
    textAnimation: "spring-lift",
    elementsAnimation: "smooth-ease",
    sectionAnimation: "snappy-slide",
  },
  {
    id: "smooth-kinetic",
    label: "Smooth Kinetic",
    textAnimation: "smooth-ease",
    elementsAnimation: "spring-lift",
    sectionAnimation: "blur-reveal",
  },
  {
    id: "blur-editorial",
    label: "Blur Editorial",
    textAnimation: "blur-reveal",
    elementsAnimation: "smooth-ease",
    sectionAnimation: "spring-lift",
  },
  {
    id: "sharp-slide",
    label: "Sharp Slide",
    textAnimation: "snappy-slide",
    elementsAnimation: "blur-reveal",
    sectionAnimation: "smooth-ease",
  },
  {
    id: "athletic-lift",
    label: "Athletic Lift",
    textAnimation: "spring-lift",
    elementsAnimation: "snappy-slide",
    sectionAnimation: "blur-reveal",
  },
  {
    id: "editorial-calm",
    label: "Editorial Calm",
    textAnimation: "smooth-ease",
    elementsAnimation: "blur-reveal",
    sectionAnimation: "snappy-slide",
  },
] as const;

const DIVERSE_HEADLINES: readonly string[] = [
  "BUILT FOR RELENTLESS PROGRESS.",
  "ENGINEERED FOR PEAK PERFORMANCE.",
  "STRENGTH WITHOUT COMPROMISE.",
  "TRAIN SMARTER. MOVE STRONGER.",
  "ELEVATE EVERY SINGLE REP.",
  "WHERE DISCIPLINE MEETS POWER.",
  "PRECISION CONDITIONING CLUB.",
  "PUSH PAST EVERY LIMIT.",
  "MODERN ATHLETIC ARCHITECTURE.",
  "CRAFTED FOR SERIOUS LIFTERS.",
] as const;

const DIVERSE_TAGLINES: readonly string[] = [
  "24/7 Strength & Conditioning Clubs",
  "Performance Lab & Recovery Suites",
  "Elite Coaching & Olympic Lifting",
  "High-Intensity Athletic Collective",
  "Precision Strength & Mobility Studio",
  "Private Conditioning & Nutrition Hub",
] as const;

function createRng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function shuffleArray<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function slugifySiteName(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 24);
  return cleaned || "gymclub";
}

export function makeUniqueUid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export interface ProjectSiteInputSpec {
  name: string;
  tagline?: string;
  location?: string;
  email?: string;
  headline?: string;
  notes?: string;
}

export interface GenerateWebsitesOptions {
  specs: readonly ProjectSiteInputSpec[];
  categories: readonly SectionCategory[];
  baseContent?: SiteContent;
  varySectionOrder?: boolean;
  startingSeed?: number;
}

const ANCHOR_START_CATEGORIES = new Set<SectionCategory>(["header", "hero"]);
const ANCHOR_END_CATEGORIES = new Set<SectionCategory>(["cta", "footer"]);

function buildCategoryOrder(
  baseCategories: readonly SectionCategory[],
  siteIndex: number,
  varyOrder: boolean,
  rng: () => number
): SectionCategory[] {
  const cats = baseCategories.length > 0 ? [...baseCategories] : [...FULL_GYM_CATEGORIES];
  if (!varyOrder || siteIndex === 0 || cats.length <= 4) {
    return cats;
  }

  const startAnchors: SectionCategory[] = [];
  const middle: SectionCategory[] = [];
  const endAnchors: SectionCategory[] = [];

  for (const cat of cats) {
    if (ANCHOR_START_CATEGORIES.has(cat)) {
      startAnchors.push(cat);
    } else if (ANCHOR_END_CATEGORIES.has(cat)) {
      endAnchors.push(cat);
    } else {
      middle.push(cat);
    }
  }

  if (middle.length <= 1) return cats;
  const shuffledMid = shuffleArray(middle, rng);
  // Ensure order actually shifts from base when possible
  if (
    shuffledMid.every((c, idx) => c === middle[idx]) &&
    shuffledMid.length >= 2
  ) {
    [shuffledMid[0], shuffledMid[1]] = [shuffledMid[1], shuffledMid[0]];
  }

  return [...startAnchors, ...shuffledMid, ...endAnchors];
}

function scorePairwiseDifference(a: ShuffleProject, b: ShuffleProject): number {
  const aIds = a.config.sections.map((s) => s.sectionId);
  const bIds = b.config.sections.map((s) => s.sectionId);
  const maxLen = Math.max(aIds.length, bIds.length, 1);

  let samePositionMatches = 0;
  for (let i = 0; i < Math.min(aIds.length, bIds.length); i += 1) {
    if (aIds[i] === bIds[i]) samePositionMatches += 1;
  }

  const bSet = new Set(bIds);
  let sharedIds = 0;
  for (const id of aIds) {
    if (bSet.has(id)) sharedIds += 1;
  }

  const sectionDiff =
    0.5 * (1 - samePositionMatches / maxLen) + 0.5 * (1 - sharedIds / maxLen);
  const paletteDiff =
    a.config.settings.customTheme?.accent !== b.config.settings.customTheme?.accent ||
    a.config.settings.customTheme?.bg !== b.config.settings.customTheme?.bg
      ? 1
      : 0;
  const fontDiff =
    a.config.settings.fontPairingId !== b.config.settings.fontPairingId ? 1 : 0;
  const animDiff =
    a.config.settings.textAnimation !== b.config.settings.textAnimation ||
    a.config.settings.sectionAnimation !== b.config.settings.sectionAnimation
      ? 1
      : 0;

  return Math.round(
    (sectionDiff * 0.55 + paletteDiff * 0.25 + fontDiff * 0.12 + animDiff * 0.08) *
      100
  );
}

export function attachUniquenessScores(
  projects: readonly ShuffleProject[]
): ShuffleProject[] {
  if (projects.length <= 1) {
    return projects.map((p) => ({
      ...p,
      meta: { ...p.meta, uniquenessScore: 100 },
    }));
  }

  return projects.map((proj, idx) => {
    let minDiff = 100;
    for (let j = 0; j < projects.length; j += 1) {
      if (idx === j) continue;
      const diff = scorePairwiseDifference(proj, projects[j]);
      if (diff < minDiff) minDiff = diff;
    }
    return {
      ...proj,
      meta: {
        ...proj.meta,
        uniquenessScore: minDiff,
      },
    };
  });
}

function pickDistinctSections(
  orderedCategories: readonly SectionCategory[],
  usageCount: Map<string, number>,
  priorSignatures: Set<string>,
  rng: () => number
): PageSectionInstance[] {
  const chosenIds: string[] = [];

  for (const category of orderedCategories) {
    const candidates = SECTION_REGISTRY.filter((item) => item.category === category);
    if (candidates.length === 0) continue;

    // Shuffle first for random tie-breaking, then pick least-used variant
    const shuffled = shuffleArray(candidates, rng);
    shuffled.sort((a, b) => {
      const ua = usageCount.get(a.id) ?? 0;
      const ub = usageCount.get(b.id) ?? 0;
      return ua - ub;
    });

    const chosen = shuffled[0];
    chosenIds.push(chosen.id);
    usageCount.set(chosen.id, (usageCount.get(chosen.id) ?? 0) + 1);
  }

  // If the full sequence matches an existing signature, mutate 1+ categories
  let signature = chosenIds.join("|");
  if (priorSignatures.has(signature) && chosenIds.length > 0) {
    for (let idx = 0; idx < orderedCategories.length; idx += 1) {
      const cat = orderedCategories[idx];
      const candidates = SECTION_REGISTRY.filter((item) => item.category === cat);
      const alt = candidates.find((c) => c.id !== chosenIds[idx]);
      if (alt) {
        chosenIds[idx] = alt.id;
        signature = chosenIds.join("|");
        if (!priorSignatures.has(signature)) break;
      }
    }
  }
  priorSignatures.add(signature);

  return chosenIds.map((sectionId, idx) => ({
    uid: makeUniqueUid(`sec_gen_${idx}`),
    sectionId,
    locked: false,
    hidden: false,
  }));
}

export function buildBrandedSiteContent(
  base: SiteContent,
  spec: ProjectSiteInputSpec,
  indexHint = 0
): SiteContent {
  const siteName = spec.name.trim() || `Club ${indexHint + 1}`;
  const slug = slugifySiteName(siteName);
  const tagline =
    spec.tagline?.trim() ||
    DIVERSE_TAGLINES[indexHint % DIVERSE_TAGLINES.length];
  const location = spec.location?.trim() || base.footerAddress;
  const email = spec.email?.trim() || `hello@${slug}.fit`;
  const headline =
    spec.headline?.trim() ||
    DIVERSE_HEADLINES[indexHint % DIVERSE_HEADLINES.length];

  return {
    ...base,
    siteName,
    tagline,
    heroHeadline: headline,
    footerAddress: location,
    footerEmail: email,
    footerDescription: `${siteName} — ${tagline}.`,
    footerCopyright: `© 2026 ${siteName}. All rights reserved.`,
  };
}

export function generateDistinctWebsites(
  options: GenerateWebsitesOptions
): ShuffleProject[] {
  const {
    specs,
    categories,
    baseContent = DEFAULT_SITE_CONTENT,
    varySectionOrder = true,
    startingSeed = Date.now(),
  } = options;

  const validSpecs = specs.filter((s) => s.name.trim().length > 0);
  if (validSpecs.length === 0) return [];

  const buttonCombos: readonly { variant: ButtonVariantId; shape: ButtonShapeId }[] = [
    { variant: "primary", shape: "pill" },
    { variant: "primary", shape: "rounded" },
    { variant: "primary", shape: "sharp" },
    { variant: "secondary", shape: "pill" },
    { variant: "secondary", shape: "rounded" },
    { variant: "tertiary", shape: "rounded" },
  ];

  const rng = createRng(startingSeed);
  const palettes = shuffleArray(GENERATED_PALETTES, rng);
  const fonts = shuffleArray(FONT_PAIRINGS, rng);
  const anims = shuffleArray(ANIMATION_COMBOS, rng);
  const buttons = shuffleArray(buttonCombos, rng);

  const usageCount = new Map<string, number>();
  const priorSignatures = new Set<string>();
  const now = Date.now();

  const projects: ShuffleProject[] = validSpecs.map((spec, idx) => {
    const palette = palettes[idx % palettes.length];
    const font = fonts[idx % fonts.length];
    const anim = anims[idx % anims.length];
    const btnCombo = buttons[idx % buttons.length];

    const orderedCategories = buildCategoryOrder(
      categories,
      idx,
      varySectionOrder,
      rng
    );
    const sections = pickDistinctSections(
      orderedCategories,
      usageCount,
      priorSignatures,
      rng
    );

    const content = buildBrandedSiteContent(baseContent, spec, idx);
    const settings: SiteSettings = {
      ...DEFAULT_SITE_SETTINGS,
      themeId: palette.baseThemeId,
      customTheme: { ...palette.customTheme },
      fontPairingId: font.id,
      buttonVariant: btnCombo.variant,
      buttonShape: btnCombo.shape,
      textAnimation: anim.textAnimation,
      elementsAnimation: anim.elementsAnimation,
      sectionAnimation: anim.sectionAnimation,
    };

    return {
      id: makeUniqueUid(`proj_${idx}`),
      name: content.siteName,
      createdAt: now + idx,
      updatedAt: now + idx,
      meta: {
        location: spec.location?.trim() || undefined,
        notes: spec.notes?.trim() || undefined,
        sourceMode: "generated",
        paletteName: palette.name,
      },
      config: {
        version: 1,
        sections,
        settings,
        content,
      },
    };
  });

  return attachUniquenessScores(projects);
}

export function rerollSingleProjectDesign(
  target: ShuffleProject,
  siblings: readonly ShuffleProject[],
  seed = Date.now()
): ShuffleProject {
  const rng = createRng(seed);
  const usedAccents = new Set(
    siblings
      .filter((s) => s.id !== target.id)
      .map((s) => s.config.settings.customTheme?.accent)
  );
  const unusedPalettes = GENERATED_PALETTES.filter(
    (p) =>
      p.customTheme.accent !== target.config.settings.customTheme?.accent &&
      !usedAccents.has(p.customTheme.accent)
  );
  const palettePool =
    unusedPalettes.length > 0
      ? unusedPalettes
      : GENERATED_PALETTES.filter(
          (p) => p.customTheme.accent !== target.config.settings.customTheme?.accent
        );
  const nextPalette =
    palettePool[Math.floor(rng() * palettePool.length)] ?? GENERATED_PALETTES[0];

  const usedFonts = new Set(
    siblings
      .filter((s) => s.id !== target.id)
      .map((s) => s.config.settings.fontPairingId)
  );
  const unusedFonts = FONT_PAIRINGS.filter(
    (f) => f.id !== target.config.settings.fontPairingId && !usedFonts.has(f.id)
  );
  const fontPool =
    unusedFonts.length > 0
      ? unusedFonts
      : FONT_PAIRINGS.filter((f) => f.id !== target.config.settings.fontPairingId);
  const nextFontId: FontPairingId =
    fontPool[Math.floor(rng() * fontPool.length)]?.id ??
    FONT_PAIRINGS[0].id;

  const nextAnim = ANIMATION_COMBOS[Math.floor(rng() * ANIMATION_COMBOS.length)];

  const usageCount = new Map<string, number>();
  const priorSignatures = new Set<string>();
  for (const sib of siblings) {
    if (sib.id === target.id) continue;
    priorSignatures.add(sib.config.sections.map((s) => s.sectionId).join("|"));
    for (const sec of sib.config.sections) {
      usageCount.set(sec.sectionId, (usageCount.get(sec.sectionId) ?? 0) + 1);
    }
  }
  // Penalize the target project's own previous section IDs so re-rolling gives visibly different sections
  for (const sec of target.config.sections) {
    usageCount.set(sec.sectionId, (usageCount.get(sec.sectionId) ?? 0) + 3);
  }

  const targetCategories: SectionCategory[] =
    target.config.sections.length > 0
      ? target.config.sections
          .map(
            (s) =>
              SECTION_REGISTRY.find((r) => r.id === s.sectionId)?.category ??
              "features"
          )
      : [...FULL_GYM_CATEGORIES];

  const nextSections = pickDistinctSections(
    targetCategories,
    usageCount,
    priorSignatures,
    rng
  );

  const updated: ShuffleProject = {
    ...target,
    updatedAt: Date.now(),
    meta: {
      ...target.meta,
      paletteName: nextPalette.name,
    },
    config: {
      ...target.config,
      sections: nextSections,
      settings: {
        ...target.config.settings,
        themeId: nextPalette.baseThemeId,
        customTheme: { ...nextPalette.customTheme },
        fontPairingId: nextFontId,
        textAnimation: nextAnim.textAnimation,
        elementsAnimation: nextAnim.elementsAnimation,
        sectionAnimation: nextAnim.sectionAnimation,
      },
    },
  };

  const withScores = attachUniquenessScores(
    siblings.map((s) => (s.id === target.id ? updated : s))
  );
  return withScores.find((s) => s.id === target.id) ?? updated;
}

export function createStarterProjectConfig(
  mode: "current" | "full-template" | "empty",
  currentConfig: SiteConfig,
  spec: ProjectSiteInputSpec
): SiteConfig {
  const brandedContent = buildBrandedSiteContent(
    mode === "current" ? currentConfig.content : DEFAULT_SITE_CONTENT,
    spec,
    0
  );

  if (mode === "empty") {
    return {
      version: 1,
      sections: [],
      settings: { ...DEFAULT_SITE_SETTINGS },
      content: brandedContent,
    };
  }

  if (mode === "current") {
    return {
      version: 1,
      sections: currentConfig.sections.map((s) => ({
        ...s,
        uid: makeUniqueUid("sec"),
      })),
      settings: { ...currentConfig.settings },
      content: brandedContent,
    };
  }

  // full-template: build standard 12-section layout cleanly
  const usageCount = new Map<string, number>();
  const priorSignatures = new Set<string>();
  const sections = pickDistinctSections(
    FULL_GYM_CATEGORIES,
    usageCount,
    priorSignatures,
    createRng(Date.now())
  );

  return {
    version: 1,
    sections,
    settings: { ...DEFAULT_SITE_SETTINGS },
    content: brandedContent,
  };
}

export function getCategoriesFromConfig(
  config: SiteConfig
): SectionCategory[] {
  const derived: SectionCategory[] = [];
  for (const sec of config.sections) {
    const reg = SECTION_REGISTRY.find((r) => r.id === sec.sectionId);
    if (reg) derived.push(reg.category);
  }
  return derived.length > 0 ? derived : [...FULL_GYM_CATEGORIES];
}

export function exportProjectsBundleJson(
  projects: readonly ShuffleProject[]
): string {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      count: projects.length,
      projects: projects.map((p) => ({
        id: p.id,
        name: p.name,
        meta: p.meta ?? {},
        theme: p.config.settings.customTheme ?? p.config.settings.themeId,
        fontPairingId: p.config.settings.fontPairingId,
        animations: {
          text: p.config.settings.textAnimation,
          elements: p.config.settings.elementsAnimation,
          section: p.config.settings.sectionAnimation,
        },
        sections: p.config.sections.map((s) => s.sectionId),
        content: p.config.content,
        config: p.config,
      })),
    },
    null,
    2
  );
}
