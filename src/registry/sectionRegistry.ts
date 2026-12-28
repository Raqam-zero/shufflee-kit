"use client";

import {
  NichePack,
  SectionCategory,
  SectionRegistryEntry,
} from "@/types/shufflekit";

export const CATEGORY_LABELS: Record<SectionCategory, string> = {
  header: "Header",
  hero: "Hero Section",
  services: "Services",
  features: "Overview",
  transformations: "Before & After",
  trainers: "Trainers",
  branches: "Branches",
  testimonials: "What People Say",
  pricing: "Pricing",
  faq: "FAQ",
  cta: "7-Day Free Trial",
  footer: "Footer",
};

export const NICHE_LABELS: Record<NichePack, string> = {
  gym: "Gym & Fitness",
  restaurant: "Restaurant",
  clinic: "Clinic & Wellness",
};

/**
 * Single Source of Truth — Section Registry.
 * Empty after removing Power Gym sections; new section modules can be registered here.
 */
export const SECTION_REGISTRY: readonly SectionRegistryEntry[] = [] as const;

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
  _nicheFilter: NichePack | "all" = "all"
): SectionCategory[] {
  void _nicheFilter;
  return Object.keys(CATEGORY_LABELS) as SectionCategory[];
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
