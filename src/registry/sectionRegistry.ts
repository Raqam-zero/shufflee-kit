"use client";

import React from "react";
import {
  NichePack,
  SectionCategory,
  SectionComponentProps,
  SectionRegistryEntry,
} from "@/types/shufflekit";
import { StrongXHeader } from "@/components/strongx/StrongXHeader";
import { HeroSection } from "@/components/strongx/HeroSection";
import { OurServices } from "@/components/strongx/OurServices";
import { FeatureOneSection } from "@/components/strongx/FeatureOneSection";
import { BodyTransformSection } from "@/components/strongx/BodyTransformSection";
import { ExpertTrainersSection } from "@/components/strongx/ExpertTrainersSection";
import { AllBranchesSection } from "@/components/strongx/AllBranchesSection";
import { TestimonialsSection } from "@/components/strongx/TestimonialsSection";
import { PricingSection } from "@/components/strongx/PricingSection";
import { FaqSection } from "@/components/strongx/FaqSection";
import { TrialSignupSection } from "@/components/strongx/TrialSignupSection";
import { Footer } from "@/components/strongx/Footer";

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
  gym: "StrongX",
  restaurant: "Restaurant",
  clinic: "Clinic & Wellness",
};

const SxHeaderAdapter: React.FC<SectionComponentProps> = ({ compact }) =>
  React.createElement(StrongXHeader, { compact });
const SxHeroAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeroSection);
const SxServicesAdapter: React.FC<SectionComponentProps> = ({ compact }) =>
  React.createElement(OurServices, { compact });
const SxFeaturesAdapter: React.FC<SectionComponentProps> = () => React.createElement(FeatureOneSection);
const SxTransformAdapter: React.FC<SectionComponentProps> = ({ compact }) =>
  React.createElement(BodyTransformSection, { compact });
const SxTrainersAdapter: React.FC<SectionComponentProps> = () => React.createElement(ExpertTrainersSection);
const SxBranchesAdapter: React.FC<SectionComponentProps> = () => React.createElement(AllBranchesSection);
const SxTestimonialsAdapter: React.FC<SectionComponentProps> = () => React.createElement(TestimonialsSection);
const SxPricingAdapter: React.FC<SectionComponentProps> = () => React.createElement(PricingSection);
const SxFaqAdapter: React.FC<SectionComponentProps> = () => React.createElement(FaqSection);
const SxTrialCtaAdapter: React.FC<SectionComponentProps> = () => React.createElement(TrialSignupSection);
const SxFooterAdapter: React.FC<SectionComponentProps> = () => React.createElement(Footer);

/**
 * Single Source of Truth — Section Registry.
 * Populated with all 12 sections extracted from Raqam-zero/StrongX matching the 12 sidebar categories.
 */
export const SECTION_REGISTRY: readonly SectionRegistryEntry[] = [
  {
    id: "sx-header-1",
    category: "header",
    name: "StrongX Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — StrongX Navbar",
    component: SxHeaderAdapter,
  },
  {
    id: "sx-hero-1",
    category: "hero",
    name: "StrongX Video Hero",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Hero Section — Video Hero",
    component: SxHeroAdapter,
  },
  {
    id: "sx-services-1",
    category: "services",
    name: "Our Services (5 Columns)",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Services — 5 Image Columns",
    component: SxServicesAdapter,
  },
  {
    id: "sx-features-1",
    category: "features",
    name: "Stats & Facility Carousel",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Overview — Stats + Carousel",
    component: SxFeaturesAdapter,
  },
  {
    id: "sx-transformations-1",
    category: "transformations",
    name: "Body Transformation Slider",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Before & After — Transformation Slider",
    component: SxTransformAdapter,
  },
  {
    id: "sx-trainers-1",
    category: "trainers",
    name: "Expert Trainers Showcase",
    niche: "gym",
    styleTags: ["dark", "luxury"],
    thumbnailLabel: "Trainers — Coaches Grid",
    component: SxTrainersAdapter,
  },
  {
    id: "sx-branches-1",
    category: "branches",
    name: "All 10 Branches & Map",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Branches — 10 Locations + Map",
    component: SxBranchesAdapter,
  },
  {
    id: "sx-testimonials-1",
    category: "testimonials",
    name: "Testimonials Marquee",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "What People Say — Member Reviews",
    component: SxTestimonialsAdapter,
  },
  {
    id: "sx-pricing-1",
    category: "pricing",
    name: "StrongX Membership Plans",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Pricing — Membership Cards",
    component: SxPricingAdapter,
  },
  {
    id: "sx-faq-1",
    category: "faq",
    name: "Frequently Asked Questions",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "FAQ — Expandable Questions",
    component: SxFaqAdapter,
  },
  {
    id: "sx-cta-1",
    category: "cta",
    name: "Free 7-Day Trial Signup",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "7-Day Free Trial — Signup Form",
    component: SxTrialCtaAdapter,
  },
  {
    id: "sx-footer-1",
    category: "footer",
    name: "StrongX Footer",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Footer — StrongX Links & Info",
    component: SxFooterAdapter,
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
