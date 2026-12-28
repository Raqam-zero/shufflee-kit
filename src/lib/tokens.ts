import type React from "react";
import {
  AnimationPreset,
  FontPairingDefinition,
  FontPairingId,
  SiteConfig,
  SiteContent,
  SiteSettings,
  ThemePresetDefinition,
  ThemePresetId,
} from "@/types/shufflekit";

export const THEME_PRESETS: readonly ThemePresetDefinition[] = [
  {
    id: "obsidian-volt",
    name: "Obsidian Volt",
    mode: "dark",
    tokens: {
      bg: "#0B0D10",
      surface: "#151921",
      text: "#F8FAFC",
      muted: "#94A3B8",
      accent: "#C8FF2E",
      accentContrast: "#0B0D10",
      border: "rgba(248, 250, 252, 0.12)",
    },
  },
  {
    id: "chalk-crimson",
    name: "Chalk Crimson",
    mode: "light",
    tokens: {
      bg: "#FAFAFA",
      surface: "#FFFFFF",
      text: "#111318",
      muted: "#525866",
      accent: "#E11D48",
      accentContrast: "#FFFFFF",
      border: "rgba(17, 19, 24, 0.10)",
    },
  },
  {
    id: "sandstone-gold",
    name: "Sandstone Gold",
    mode: "dark",
    tokens: {
      bg: "#161412",
      surface: "#211E1A",
      text: "#F5F0E8",
      muted: "#A89F91",
      accent: "#D4A359",
      accentContrast: "#161412",
      border: "rgba(245, 240, 232, 0.13)",
    },
  },
  {
    id: "cobalt-ice",
    name: "Cobalt Ice",
    mode: "light",
    tokens: {
      bg: "#F4F7FB",
      surface: "#FFFFFF",
      text: "#0F172A",
      muted: "#475569",
      accent: "#2563EB",
      accentContrast: "#FFFFFF",
      border: "rgba(15, 23, 42, 0.10)",
    },
  },
] as const;

export const FONT_PAIRINGS: readonly FontPairingDefinition[] = [
  {
    id: "athletic-impact",
    name: "Athletic Impact",
    headingLabel: "Oswald",
    bodyLabel: "Inter",
    headingVar: "var(--font-oswald), sans-serif",
    bodyVar: "var(--font-inter), sans-serif",
  },
  {
    id: "modern-studio",
    name: "Modern Studio",
    headingLabel: "Space Grotesk",
    bodyLabel: "DM Sans",
    headingVar: "var(--font-space-grotesk), sans-serif",
    bodyVar: "var(--font-dm-sans), sans-serif",
  },
  {
    id: "editorial-luxury",
    name: "Editorial Luxury",
    headingLabel: "Playfair Display",
    bodyLabel: "Plus Jakarta Sans",
    headingVar: "var(--font-playfair), serif",
    bodyVar: "var(--font-jakarta), sans-serif",
  },
  {
    id: "tech-sharp",
    name: "Tech Sharp",
    headingLabel: "Syne",
    bodyLabel: "Poppins",
    headingVar: "var(--font-syne), sans-serif",
    bodyVar: "var(--font-poppins), sans-serif",
  },
] as const;

export const ANIMATION_PRESETS: readonly {
  id: AnimationPreset;
  label: string;
  desc: string;
}[] = [
  { id: "calm", label: "Calm", desc: "Fade-up entrance, 600ms" },
  { id: "bold", label: "Bold", desc: "Masked rise + stagger, 800ms" },
  { id: "luxury", label: "Luxury", desc: "Slow fade + subtle scale, 1000ms" },
] as const;

export function getThemePreset(id: ThemePresetId): ThemePresetDefinition {
  return THEME_PRESETS.find((t) => t.id === id) ?? THEME_PRESETS[0];
}

export function getFontPairing(id: FontPairingId): FontPairingDefinition {
  return FONT_PAIRINGS.find((f) => f.id === id) ?? FONT_PAIRINGS[0];
}

export function buildTokenStyle(settings: SiteSettings): React.CSSProperties {
  const theme = getThemePreset(settings.themeId);
  const fonts = getFontPairing(settings.fontPairingId);
  return {
    "--color-bg": theme.tokens.bg,
    "--color-surface": theme.tokens.surface,
    "--color-text": theme.tokens.text,
    "--color-muted": theme.tokens.muted,
    "--color-accent": theme.tokens.accent,
    "--color-accent-contrast": theme.tokens.accentContrast,
    "--color-border": theme.tokens.border,
    "--font-heading": fonts.headingVar,
    "--font-body": fonts.bodyVar,
    "--radius": `${settings.radius}px`,
    "--container-width": `${settings.containerWidth}px`,
    "--section-padding": `${settings.sectionPadding}px`,
  } as React.CSSProperties;
}

export const DEFAULT_GYM_CONTENT: SiteContent = {
  siteName: "IRONPULSE Gym",
  tagline: "Strength, Conditioning & Recovery Club",
  navLinks: [
    { label: "Programs", href: "#programs" },
    { label: "Coaches", href: "#coaches" },
    { label: "Memberships", href: "#pricing" },
    { label: "Schedule", href: "#schedule" },
  ],
  headerCtaLabel: "Book Free Trial",
  heroBadge: "24/7 PERFORMANCE LAB",
  heroHeadline: "Train harder. Recover smarter. Built for real strength.",
  heroSubtext:
    "Competition-grade racks, turf conditioning lanes, cold plunge recovery suites, and small-group coaching under one roof.",
  heroPrimaryCta: "Start 7-Day Pass",
  heroSecondaryCta: "Tour the Club",
  heroImage: "/flex-ui-assets/images/headers/header.jpg",
  heroStats: [
    { value: "18,000", label: "Sq Ft Training Floor" },
    { value: "42+", label: "Weekly Coach-Led Classes" },
    { value: "4.9/5", label: "Verified Member Rating" },
  ],
  pricingBadge: "MEMBERSHIPS",
  pricingHeadline: "Simple plans with zero annual lock-in.",
  pricingSubtext:
    "Every membership includes full open-gym access, locker rooms, and an onboarding movement assessment.",
  pricingPlans: [
    {
      id: "plan-open",
      name: "Open Floor",
      price: "$59",
      period: "/mo",
      description: "Full 24/7 access to strength racks, free weights, and cardio zone.",
      features: [
        "24/7 keycard access",
        "Competition Eleiko & Rogue racks",
        "1 onboarding coach session",
      ],
      ctaLabel: "Choose Open Floor",
      featured: false,
    },
    {
      id: "plan-performance",
      name: "Performance Club",
      price: "$119",
      period: "/mo",
      description: "Unlimited group conditioning classes plus sauna & cold plunge recovery.",
      features: [
        "Everything in Open Floor",
        "Unlimited HIIT & barbell classes",
        "Infrared sauna & cold plunge suite",
        "Monthly InBody composition scan",
      ],
      ctaLabel: "Join Performance",
      featured: true,
    },
    {
      id: "plan-pro",
      name: "1-on-1 Coaching",
      price: "$249",
      period: "/mo",
      description: "Dedicated personal coach, custom programming, and nutrition check-ins.",
      features: [
        "Everything in Performance Club",
        "4 private coaching sessions / mo",
        "Custom training app & macros",
        "Priority recovery lounge booking",
      ],
      ctaLabel: "Apply for Coaching",
      featured: false,
    },
  ],
  footerDescription:
    "IRONPULSE Gym is an athletic training club engineered for strength athletes, runners, and busy professionals.",
  footerAddress: "742 Foundry Ave, Suite 100 — Open 24/7",
  footerEmail: "hello@ironpulsegym.com",
  footerCopyright: "© 2026 IRONPULSE Gym. All rights reserved.",
  footerLinks: [
    { label: "Programs", href: "#programs" },
    { label: "Memberships", href: "#pricing" },
    { label: "Recovery Lab", href: "#recovery" },
    { label: "Contact", href: "#contact" },
  ],
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  themeId: "obsidian-volt",
  fontPairingId: "athletic-impact",
  radius: 10,
  containerWidth: 1200,
  sectionPadding: 72,
  animationPreset: "bold",
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  version: 1,
  sections: [
    { uid: "sec-header-init", sectionId: "gym-header-1", locked: false, hidden: false },
    { uid: "sec-hero-init", sectionId: "gym-hero-1", locked: false, hidden: false },
    { uid: "sec-pricing-init", sectionId: "gym-pricing-1", locked: false, hidden: false },
    { uid: "sec-footer-init", sectionId: "gym-footer-1", locked: false, hidden: false },
  ],
  settings: DEFAULT_SITE_SETTINGS,
  content: DEFAULT_GYM_CONTENT,
};
