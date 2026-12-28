import {
  NichePack,
  SectionCategory,
  SectionRegistryEntry,
} from "@/types/shufflekit";
import {
  GymHeaderCentered,
  GymHeaderMinimal,
  GymHeaderSplit,
} from "@/components/sections/headers";
import {
  GymHeroCentered,
  GymHeroEditorial,
  GymHeroSplit,
} from "@/components/sections/heroes";
import {
  GymPricingCards,
  GymPricingContrast,
  GymPricingRows,
} from "@/components/sections/pricing";
import {
  GymFooterBanner,
  GymFooterColumns,
  GymFooterMinimal,
} from "@/components/sections/footers";

export const CATEGORY_LABELS: Record<SectionCategory, string> = {
  header: "Headers",
  hero: "Heroes",
  features: "Features",
  pricing: "Pricing",
  testimonials: "Testimonials",
  cta: "Call to Action",
  footer: "Footers",
};

export const NICHE_LABELS: Record<NichePack, string> = {
  gym: "Gym & Fitness",
  restaurant: "Restaurant",
  clinic: "Clinic & Wellness",
};

/**
 * Single Source of Truth — Section Registry.
 * Adding a new section variant later = 1 component + 1 entry here. Zero editor changes.
 */
export const SECTION_REGISTRY: readonly SectionRegistryEntry[] = [
  // HEADERS (3)
  {
    id: "gym-header-1",
    category: "header",
    name: "Split Classic Nav",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header 1 — Split Classic",
    component: GymHeaderSplit,
  },
  {
    id: "gym-header-2",
    category: "header",
    name: "Editorial Centered Nav",
    niche: "gym",
    styleTags: ["luxury", "minimal"],
    thumbnailLabel: "Header 2 — Centered Bar",
    component: GymHeaderCentered,
  },
  {
    id: "gym-header-3",
    category: "header",
    name: "Floating Capsule Nav",
    niche: "gym",
    styleTags: ["light", "minimal"],
    thumbnailLabel: "Header 3 — Floating Capsule",
    component: GymHeaderMinimal,
  },

  // HEROES (3)
  {
    id: "gym-hero-1",
    category: "hero",
    name: "Split Performance Hero",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Hero 1 — Split Media + Stats",
    component: GymHeroSplit,
  },
  {
    id: "gym-hero-2",
    category: "hero",
    name: "Centered Impact Hero",
    niche: "gym",
    styleTags: ["bold", "minimal"],
    thumbnailLabel: "Hero 2 — Centered Display",
    component: GymHeroCentered,
  },
  {
    id: "gym-hero-3",
    category: "hero",
    name: "Asymmetric Editorial Hero",
    niche: "gym",
    styleTags: ["luxury", "dark"],
    thumbnailLabel: "Hero 3 — Editorial Grid",
    component: GymHeroEditorial,
  },

  // PRICING (3)
  {
    id: "gym-pricing-1",
    category: "pricing",
    name: "3-Column Cards Pricing",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Pricing 1 — 3-Column Cards",
    component: GymPricingCards,
  },
  {
    id: "gym-pricing-2",
    category: "pricing",
    name: "Accent Spotlight Pricing",
    niche: "gym",
    styleTags: ["bold", "luxury"],
    thumbnailLabel: "Pricing 2 — Contrast Spotlight",
    component: GymPricingContrast,
  },
  {
    id: "gym-pricing-3",
    category: "pricing",
    name: "Stacked Tier Rows",
    niche: "gym",
    styleTags: ["light", "minimal"],
    thumbnailLabel: "Pricing 3 — Stacked Rows",
    component: GymPricingRows,
  },

  // FOOTERS (3)
  {
    id: "gym-footer-1",
    category: "footer",
    name: "3-Column Studio Footer",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Footer 1 — 3-Column",
    component: GymFooterColumns,
  },
  {
    id: "gym-footer-2",
    category: "footer",
    name: "Minimal Centered Footer",
    niche: "gym",
    styleTags: ["light", "minimal"],
    thumbnailLabel: "Footer 2 — Minimal Band",
    component: GymFooterMinimal,
  },
  {
    id: "gym-footer-3",
    category: "footer",
    name: "CTA Banner Footer",
    niche: "gym",
    styleTags: ["bold", "luxury"],
    thumbnailLabel: "Footer 3 — Accent Banner",
    component: GymFooterBanner,
  },
] as const;

export function getSectionById(id: string): SectionRegistryEntry | undefined {
  return SECTION_REGISTRY.find((entry) => entry.id === id);
}

export function getSectionsByCategory(
  category: SectionCategory,
  nicheFilter: NichePack | "all" = "all"
): SectionRegistryEntry[] {
  return SECTION_REGISTRY.filter(
    (entry) =>
      entry.category === category &&
      (nicheFilter === "all" || entry.niche === nicheFilter)
  );
}

export function getAvailableCategories(
  nicheFilter: NichePack | "all" = "all"
): SectionCategory[] {
  const seen = new Set<SectionCategory>();
  const order: SectionCategory[] = [];
  for (const entry of SECTION_REGISTRY) {
    if (nicheFilter !== "all" && entry.niche !== nicheFilter) continue;
    if (!seen.has(entry.category)) {
      seen.add(entry.category);
      order.push(entry.category);
    }
  }
  return order;
}

export function getAvailableNiches(): NichePack[] {
  return Array.from(new Set(SECTION_REGISTRY.map((e) => e.niche)));
}

export function pickDifferentVariant(
  currentSectionId: string,
  nicheFilter: NichePack | "all" = "all"
): SectionRegistryEntry | undefined {
  const current = getSectionById(currentSectionId);
  if (!current) return undefined;
  const pool = getSectionsByCategory(current.category, nicheFilter).filter(
    (e) => e.id !== currentSectionId
  );
  if (pool.length === 0) return current;
  return pool[Math.floor(Math.random() * pool.length)];
}
