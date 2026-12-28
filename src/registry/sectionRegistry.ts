"use client";

import React from "react";
import {
  NichePack,
  SectionCategory,
  SectionComponentProps,
  SectionRegistryEntry,
} from "@/types/shufflekit";
import { PowerGymHeader } from "@/components/powergym/PowerGymHeader";
import { HeroSection } from "@/components/powergym/HeroSection";
import { DoubleTicker } from "@/components/powergym/DoubleTicker";
import { OurServices } from "@/components/powergym/OurServices";
import { FeatureOneSection } from "@/components/powergym/FeatureOneSection";
import { BodyTransformSection } from "@/components/powergym/BodyTransformSection";
import { ExpertTrainersSection } from "@/components/powergym/ExpertTrainersSection";
import { AllBranchesSection } from "@/components/powergym/AllBranchesSection";
import { TestimonialsSection } from "@/components/powergym/TestimonialsSection";
import { PricingSection } from "@/components/powergym/PricingSection";
import { FaqSection } from "@/components/powergym/FaqSection";
import { TrialSignupSection } from "@/components/powergym/TrialSignupSection";
import { Footer } from "@/components/powergym/Footer";

export const CATEGORY_LABELS: Record<SectionCategory, string> = {
  header: "Headers",
  hero: "Heroes",
  ticker: "Ticker",
  services: "Services",
  features: "Features",
  transformations: "Transformations",
  trainers: "Trainers",
  branches: "Branches",
  testimonials: "Testimonials",
  pricing: "Pricing",
  faq: "FAQ",
  cta: "Call to Action",
  footer: "Footers",
};

export const NICHE_LABELS: Record<NichePack, string> = {
  gym: "Power Gym",
  restaurant: "Restaurant",
  clinic: "Clinic & Wellness",
};

// Adapters wrapping each real Power-Gym homepage component into SectionComponentProps
const PgHeaderAdapter: React.FC<SectionComponentProps> = ({ compact }) =>
  React.createElement(PowerGymHeader, { compact });
const PgHeroAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeroSection);
const PgTickerAdapter: React.FC<SectionComponentProps> = () => React.createElement(DoubleTicker);
const PgServicesAdapter: React.FC<SectionComponentProps> = () => React.createElement(OurServices);
const PgFeaturesAdapter: React.FC<SectionComponentProps> = () => React.createElement(FeatureOneSection);
const PgTransformAdapter: React.FC<SectionComponentProps> = () => React.createElement(BodyTransformSection);
const PgTrainersAdapter: React.FC<SectionComponentProps> = () => React.createElement(ExpertTrainersSection);
const PgBranchesAdapter: React.FC<SectionComponentProps> = () => React.createElement(AllBranchesSection);
const PgTestimonialsAdapter: React.FC<SectionComponentProps> = () => React.createElement(TestimonialsSection);
const PgPricingAdapter: React.FC<SectionComponentProps> = () => React.createElement(PricingSection);
const PgFaqAdapter: React.FC<SectionComponentProps> = () => React.createElement(FaqSection);
const PgTrialCtaAdapter: React.FC<SectionComponentProps> = () => React.createElement(TrialSignupSection);
const PgFooterAdapter: React.FC<SectionComponentProps> = () => React.createElement(Footer);

/**
 * Single Source of Truth — Section Registry.
 * Populated with all 13 homepage sections extracted from Raqam-zero/Power-Gym.
 */
export const SECTION_REGISTRY: readonly SectionRegistryEntry[] = [
  {
    id: "pg-header-1",
    category: "header",
    name: "Power Gym Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — Power Gym Navbar",
    component: PgHeaderAdapter,
  },
  {
    id: "pg-hero-1",
    category: "hero",
    name: "Power Gym Video Hero",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Hero — Power Gym Video Hero",
    component: PgHeroAdapter,
  },
  {
    id: "pg-ticker-1",
    category: "ticker",
    name: "Crossing Marquee Ticker",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Ticker — Double Ribbon Marquee",
    component: PgTickerAdapter,
  },
  {
    id: "pg-services-1",
    category: "services",
    name: "Our Services (5 Columns)",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Services — 5 Image Columns",
    component: PgServicesAdapter,
  },
  {
    id: "pg-features-1",
    category: "features",
    name: "Stats & Facility Carousel",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Features — Stats + Carousel",
    component: PgFeaturesAdapter,
  },
  {
    id: "pg-transformations-1",
    category: "transformations",
    name: "Body Transformation Slider",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Transformations — Before/After",
    component: PgTransformAdapter,
  },
  {
    id: "pg-trainers-1",
    category: "trainers",
    name: "Expert Trainers Showcase",
    niche: "gym",
    styleTags: ["dark", "luxury"],
    thumbnailLabel: "Trainers — Coaches Grid",
    component: PgTrainersAdapter,
  },
  {
    id: "pg-branches-1",
    category: "branches",
    name: "All 10 Branches & Map",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Branches — 10 Locations + Map",
    component: PgBranchesAdapter,
  },
  {
    id: "pg-testimonials-1",
    category: "testimonials",
    name: "Testimonials Marquee",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Testimonials — Member Reviews",
    component: PgTestimonialsAdapter,
  },
  {
    id: "pg-pricing-1",
    category: "pricing",
    name: "Power Gym Membership Plans",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Pricing — Membership Cards",
    component: PgPricingAdapter,
  },
  {
    id: "pg-faq-1",
    category: "faq",
    name: "Frequently Asked Questions",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "FAQ — Expandable Questions",
    component: PgFaqAdapter,
  },
  {
    id: "pg-cta-1",
    category: "cta",
    name: "Free 7-Day Trial Signup",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "CTA — 7-Day Trial Form",
    component: PgTrialCtaAdapter,
  },
  {
    id: "pg-footer-1",
    category: "footer",
    name: "Power Gym Footer",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Footer — Power Gym Links & Info",
    component: PgFooterAdapter,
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
