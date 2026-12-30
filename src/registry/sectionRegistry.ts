"use client";

import React from "react";
import {
  NichePack,
  SectionCategory,
  SectionComponentProps,
  SectionRegistryEntry,
} from "@/types/shufflekit";
import { StrongXHeader } from "@/components/strongx/StrongXHeader";
import { StrongXQuickPillsHeader } from "@/components/strongx/StrongXQuickPillsHeader";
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
import { HeavysetHeader } from "@/components/heavyset/HeavysetHeader";
import { HeavysetHeroSection } from "@/components/heavyset/HeavysetHeroSection";
import { HeavysetProgramsSection } from "@/components/heavyset/HeavysetProgramsSection";
import { HeavysetStatsSection } from "@/components/heavyset/HeavysetStatsSection";
import { HeavysetBmiSection } from "@/components/heavyset/HeavysetBmiSection";
import { HeavysetCoachesSection } from "@/components/heavyset/HeavysetCoachesSection";
import { HeavysetReviewsSection } from "@/components/heavyset/HeavysetReviewsSection";
import { HeavysetMembershipSection } from "@/components/heavyset/HeavysetMembershipSection";
import { HeavysetFaqSection } from "@/components/heavyset/HeavysetFaqSection";
import { HeavysetCtaSection } from "@/components/heavyset/HeavysetCtaSection";
import { HeavysetFooterSection } from "@/components/heavyset/HeavysetFooterSection";
import { RrHeaderSection } from "@/components/reprepublic/RrHeaderSection";
import { RrHeroSection } from "@/components/reprepublic/RrHeroSection";
import { RrProgramsSection } from "@/components/reprepublic/RrProgramsSection";
import { RrExperienceSection } from "@/components/reprepublic/RrExperienceSection";
import { RrStatsMarqueeSection } from "@/components/reprepublic/RrStatsMarqueeSection";
import { RrProcessSection } from "@/components/reprepublic/RrProcessSection";
import { RrGymClubsSection } from "@/components/reprepublic/RrGymClubsSection";
import { RrTestimonialsSection } from "@/components/reprepublic/RrTestimonialsSection";
import { RrFaqSection } from "@/components/reprepublic/RrFaqSection";
import { RrBlogCtaSection } from "@/components/reprepublic/RrBlogCtaSection";
import { RrFooterSection } from "@/components/reprepublic/RrFooterSection";
import { ShiftHeaderSection } from "@/components/shift/ShiftHeaderSection";
import { ShiftHeroSection } from "@/components/shift/ShiftHeroSection";
import { ShiftManifestoSection } from "@/components/shift/ShiftManifestoSection";
import { ShiftHoursBannerSection } from "@/components/shift/ShiftHoursBannerSection";
import { ShiftTogetherSection } from "@/components/shift/ShiftTogetherSection";
import { ShiftClassesSection } from "@/components/shift/ShiftClassesSection";
import { ShiftTimetableSection } from "@/components/shift/ShiftTimetableSection";
import { ShiftTrainersSection } from "@/components/shift/ShiftTrainersSection";
import { ShiftZonesSection } from "@/components/shift/ShiftZonesSection";
import { ShiftQuoteSection } from "@/components/shift/ShiftQuoteSection";
import { ShiftPricingSection } from "@/components/shift/ShiftPricingSection";
import { ShiftFaqSection } from "@/components/shift/ShiftFaqSection";
import { ShiftJoinCtaSection } from "@/components/shift/ShiftJoinCtaSection";
import { ShiftFooterSection } from "@/components/shift/ShiftFooterSection";
import {
  FmAgelHeader,
  FmAiventraHeader,
  FmCintraHeader,
  FmEditoraHeader,
  FmFinveroHeader,
  FmGreenShiftHeader,
  FmKidoliaHeader,
  FmMorelleHeader,
  FmNordAHeader,
  FmPlatformHeader,
  FmSabiHeader,
  FmShadeHeader,
  FmSorbetHeader,
  FmSpectorHeader,
  FmVeliaHeader,
} from "@/components/navbars/HeaderRegistryWrappers";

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
const SxQuickPillsHeaderAdapter: React.FC<SectionComponentProps> = ({ compact }) =>
  React.createElement(StrongXQuickPillsHeader, { compact });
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

const HsHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetHeader);
const HsHeroAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetHeroSection);
const HsServicesAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetProgramsSection);
const HsStatsAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetStatsSection);
const HsBmiAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetBmiSection);
const HsCoachesAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetCoachesSection);
const HsReviewsAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetReviewsSection);
const HsMembershipAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetMembershipSection);
const HsFaqAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetFaqSection);
const HsCtaAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetCtaSection);
const HsFooterAdapter: React.FC<SectionComponentProps> = () => React.createElement(HeavysetFooterSection);

const RrHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrHeaderSection);
const RrHeroAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrHeroSection);
const RrProgramsAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrProgramsSection);
const RrExperienceAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrExperienceSection);
const RrStatsAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrStatsMarqueeSection);
const RrProcessAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrProcessSection);
const RrClubsAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrGymClubsSection);
const RrTestimonialsAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrTestimonialsSection);
const RrFaqAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrFaqSection);
const RrBlogCtaAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrBlogCtaSection);
const RrFooterAdapter: React.FC<SectionComponentProps> = () => React.createElement(RrFooterSection);

const ShHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftHeaderSection);
const ShHeroAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftHeroSection);
const ShManifestoAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftManifestoSection);
const ShHoursBannerAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftHoursBannerSection);
const ShTogetherAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftTogetherSection);
const ShClassesAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftClassesSection);
const ShTimetableAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftTimetableSection);
const ShTrainersAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftTrainersSection);
const ShZonesAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftZonesSection);
const ShQuoteAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftQuoteSection);
const ShPricingAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftPricingSection);
const ShFaqAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftFaqSection);
const ShJoinCtaAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftJoinCtaSection);
const ShFooterAdapter: React.FC<SectionComponentProps> = () => React.createElement(ShiftFooterSection);

const FmCintraHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmCintraHeader);
const FmPlatformHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmPlatformHeader);
const FmAiventraHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmAiventraHeader);
const FmSorbetHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmSorbetHeader);
const FmMorelleHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmMorelleHeader);
const FmVeliaHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmVeliaHeader);
const FmSpectorHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmSpectorHeader);
const FmFinveroHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmFinveroHeader);
const FmKidoliaHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmKidoliaHeader);
const FmGreenShiftHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmGreenShiftHeader);
const FmEditoraHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmEditoraHeader);
const FmSabiHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmSabiHeader);
const FmShadeHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmShadeHeader);
const FmAgelHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmAgelHeader);
const FmNordAHeaderAdapter: React.FC<SectionComponentProps> = () => React.createElement(FmNordAHeader);

/**
 * Single Source of Truth — Section Registry.
 * Includes StrongX, Heavyset, Rep Republic, SHIFT Gym, and 15 Framer Marketplace Header variants.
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
    id: "sx-header-2",
    category: "header",
    name: "StrongX Quick Pills",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Header — Quick Pills",
    component: SxQuickPillsHeaderAdapter,
  },
  {
    id: "hs-header-1",
    category: "header",
    name: "Heavyset Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — Heavyset Navbar",
    component: HsHeaderAdapter,
  },
  {
    id: "rr-header-1",
    category: "header",
    name: "Rep Republic Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — Rep Republic Navbar",
    component: RrHeaderAdapter,
  },
  {
    id: "sh-header-1",
    category: "header",
    name: "SHIFT Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — SHIFT Navbar",
    component: ShHeaderAdapter,
  },
  {
    id: "fm-header-01",
    category: "header",
    name: "CINTRA Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — CINTRA",
    component: FmCintraHeaderAdapter,
  },
  {
    id: "fm-header-02",
    category: "header",
    name: "Platform Navbar",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Header — plat—form",
    component: FmPlatformHeaderAdapter,
  },
  {
    id: "fm-header-03",
    category: "header",
    name: "Aiventra Navbar",
    niche: "gym",
    styleTags: ["light", "minimal"],
    thumbnailLabel: "Header — Aiventra",
    component: FmAiventraHeaderAdapter,
  },
  {
    id: "fm-header-04",
    category: "header",
    name: "Sorbet Navbar",
    niche: "gym",
    styleTags: ["bold"],
    thumbnailLabel: "Header — Sorbet",
    component: FmSorbetHeaderAdapter,
  },
  {
    id: "fm-header-05",
    category: "header",
    name: "Morelle Navbar",
    niche: "restaurant",
    styleTags: ["dark", "luxury"],
    thumbnailLabel: "Header — Morelle Restaurant",
    component: FmMorelleHeaderAdapter,
  },
  {
    id: "fm-header-06",
    category: "header",
    name: "Velia Navbar",
    niche: "clinic",
    styleTags: ["light", "minimal"],
    thumbnailLabel: "Header — Velia",
    component: FmVeliaHeaderAdapter,
  },
  {
    id: "fm-header-07",
    category: "header",
    name: "Spector Navbar",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Header — SPECTOR*",
    component: FmSpectorHeaderAdapter,
  },
  {
    id: "fm-header-08",
    category: "header",
    name: "Finvero Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — finvero",
    component: FmFinveroHeaderAdapter,
  },
  {
    id: "fm-header-09",
    category: "header",
    name: "KIDOLIA Navbar",
    niche: "clinic",
    styleTags: ["light", "bold"],
    thumbnailLabel: "Header — KIDOLIA",
    component: FmKidoliaHeaderAdapter,
  },
  {
    id: "fm-header-10",
    category: "header",
    name: "GreenShift Navbar",
    niche: "gym",
    styleTags: ["bold"],
    thumbnailLabel: "Header — GreenShift",
    component: FmGreenShiftHeaderAdapter,
  },
  {
    id: "fm-header-11",
    category: "header",
    name: "EDITORA Navbar",
    niche: "clinic",
    styleTags: ["light", "minimal"],
    thumbnailLabel: "Header — EDITORA",
    component: FmEditoraHeaderAdapter,
  },
  {
    id: "fm-header-12",
    category: "header",
    name: "Sabi Navbar",
    niche: "clinic",
    styleTags: ["light", "luxury"],
    thumbnailLabel: "Header — sabi",
    component: FmSabiHeaderAdapter,
  },
  {
    id: "fm-header-13",
    category: "header",
    name: "SHADE Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — SHADE",
    component: FmShadeHeaderAdapter,
  },
  {
    id: "fm-header-14",
    category: "header",
    name: "Agel Navbar",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Header — AGEL",
    component: FmAgelHeaderAdapter,
  },
  {
    id: "fm-header-15",
    category: "header",
    name: "Nord-Å Navbar",
    niche: "clinic",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Header — Nord-Å",
    component: FmNordAHeaderAdapter,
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
    id: "hs-hero-1",
    category: "hero",
    name: "Heavyset Battle Ropes Hero",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Hero Section — Heavyset Hero",
    component: HsHeroAdapter,
  },
  {
    id: "rr-hero-1",
    category: "hero",
    name: "Rep Republic Wordmark Hero",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Hero Section — Rep Republic Hero + Ticker",
    component: RrHeroAdapter,
  },
  {
    id: "sh-hero-1",
    category: "hero",
    name: "SHIFT Tektur Display Hero",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Hero Section — SHIFT Train Hard",
    component: ShHeroAdapter,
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
    id: "hs-services-1",
    category: "services",
    name: "Heavyset Programs Deck",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Services — Sticky Programs Deck",
    component: HsServicesAdapter,
  },
  {
    id: "rr-services-1",
    category: "services",
    name: "Rep Republic Programs Deck",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Services — Rep Republic 5 Programs",
    component: RrProgramsAdapter,
  },
  {
    id: "sh-services-1",
    category: "services",
    name: "SHIFT Group Classes (4 Cards)",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Services — SHIFT 4 Group Classes",
    component: ShClassesAdapter,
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
    id: "hs-features-1",
    category: "features",
    name: "Heavyset Disciplines & Numbers",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Overview — Tilted Marquee + Stats",
    component: HsStatsAdapter,
  },
  {
    id: "hs-features-2",
    category: "features",
    name: "Heavyset BMI Calculator",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Overview — Interactive BMI Sliders",
    component: HsBmiAdapter,
  },
  {
    id: "rr-features-1",
    category: "features",
    name: "Rep Republic Experience",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Overview — Rep Republic Story & Video",
    component: RrExperienceAdapter,
  },
  {
    id: "rr-features-2",
    category: "features",
    name: "Rep Republic Stats Marquee",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Overview — Rep Republic Numbers Strip",
    component: RrStatsAdapter,
  },
  {
    id: "sh-features-1",
    category: "features",
    name: "SHIFT Manifesto Pills",
    niche: "gym",
    styleTags: ["light", "bold"],
    thumbnailLabel: "Overview — SHIFT (01) Pill Manifesto",
    component: ShManifestoAdapter,
  },
  {
    id: "sh-features-2",
    category: "features",
    name: "SHIFT Opening Hours Banner",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Overview — SHIFT 06:00–23:00 Banner",
    component: ShHoursBannerAdapter,
  },
  {
    id: "sh-features-3",
    category: "features",
    name: "SHIFT Together Wordmark & Stats",
    niche: "gym",
    styleTags: ["light", "bold"],
    thumbnailLabel: "Overview — SHIFT Together + Numbers",
    component: ShTogetherAdapter,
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
    id: "rr-transformations-1",
    category: "transformations",
    name: "Rep Republic Floor to Form",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Before & After — 6-Step Process",
    component: RrProcessAdapter,
  },
  {
    id: "sh-transformations-1",
    category: "transformations",
    name: "SHIFT Weekly Timetable",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "Before & After — SHIFT Weekly Timetable",
    component: ShTimetableAdapter,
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
    id: "hs-trainers-1",
    category: "trainers",
    name: "Heavyset Crew Coaches Grid",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Trainers — The Crew 6 Coaches",
    component: HsCoachesAdapter,
  },
  {
    id: "sh-trainers-1",
    category: "trainers",
    name: "SHIFT Interactive Coaches",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Trainers — SHIFT 6 Coaches Switcher",
    component: ShTrainersAdapter,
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
    id: "rr-branches-1",
    category: "branches",
    name: "Rep Republic Gym Clubs",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Branches — 4 Flagship Clubs",
    component: RrClubsAdapter,
  },
  {
    id: "sh-branches-1",
    category: "branches",
    name: "SHIFT Five Floor Zones",
    niche: "gym",
    styleTags: ["light", "minimal"],
    thumbnailLabel: "Branches — SHIFT 5 Training Zones",
    component: ShZonesAdapter,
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
    id: "hs-testimonials-1",
    category: "testimonials",
    name: "Heavyset Reviews Marquee",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "What People Say — Heavyset Reviews",
    component: HsReviewsAdapter,
  },
  {
    id: "rr-testimonials-1",
    category: "testimonials",
    name: "Rep Republic Member Stories",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "What People Say — Rep Republic Cards",
    component: RrTestimonialsAdapter,
  },
  {
    id: "sh-testimonials-1",
    category: "testimonials",
    name: "SHIFT Member Quote Banner",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "What People Say — SHIFT Floor Quote",
    component: ShQuoteAdapter,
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
    id: "hs-pricing-1",
    category: "pricing",
    name: "Heavyset Membership Plans",
    niche: "gym",
    styleTags: ["light", "bold"],
    thumbnailLabel: "Pricing — Basic / Pro / Elite",
    component: HsMembershipAdapter,
  },
  {
    id: "sh-pricing-1",
    category: "pricing",
    name: "SHIFT Simple Pricing",
    niche: "gym",
    styleTags: ["light", "bold"],
    thumbnailLabel: "Pricing — SHIFT Single / Monthly / Yearly",
    component: ShPricingAdapter,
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
    id: "hs-faq-1",
    category: "faq",
    name: "Heavyset FAQ Accordion",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "FAQ — Heavyset Good To Know",
    component: HsFaqAdapter,
  },
  {
    id: "rr-faq-1",
    category: "faq",
    name: "Rep Republic FAQ & Video",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "FAQ — Rep Republic Questions",
    component: RrFaqAdapter,
  },
  {
    id: "sh-faq-1",
    category: "faq",
    name: "SHIFT Good to Know FAQ",
    niche: "gym",
    styleTags: ["dark", "minimal"],
    thumbnailLabel: "FAQ — SHIFT Hairline Accordion",
    component: ShFaqAdapter,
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
    id: "hs-cta-1",
    category: "cta",
    name: "Heavyset Free Trial CTA",
    niche: "gym",
    styleTags: ["light", "bold"],
    thumbnailLabel: "7-Day Free Trial — No Excuses CTA",
    component: HsCtaAdapter,
  },
  {
    id: "rr-cta-1",
    category: "cta",
    name: "Rep Republic Journal & Trial CTA",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "7-Day Free Trial — Blogs & Video CTA",
    component: RrBlogCtaAdapter,
  },
  {
    id: "sh-cta-1",
    category: "cta",
    name: "SHIFT Join Flow CTA",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "7-Day Free Trial — SHIFT 3-Step Join",
    component: ShJoinCtaAdapter,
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
  {
    id: "hs-footer-1",
    category: "footer",
    name: "Heavyset Editorial Footer",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Footer — Heavyset Wordmark & Links",
    component: HsFooterAdapter,
  },
  {
    id: "rr-footer-1",
    category: "footer",
    name: "Rep Republic Ticker Footer",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Footer — Rep Republic Wordmark & Tickers",
    component: RrFooterAdapter,
  },
  {
    id: "sh-footer-1",
    category: "footer",
    name: "SHIFT Atmospheric Footer",
    niche: "gym",
    styleTags: ["dark", "bold"],
    thumbnailLabel: "Footer — SHIFT Photo Backdrop Footer",
    component: ShFooterAdapter,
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
