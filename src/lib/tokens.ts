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
      border: "rgba(248, 250, 252, 0.14)",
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
      border: "rgba(17, 19, 24, 0.12)",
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
      border: "rgba(245, 240, 232, 0.14)",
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
      border: "rgba(15, 23, 42, 0.12)",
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
    // Core ShuffleKit Global Design Tokens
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

export const DEFAULT_SITE_CONTENT: SiteContent = {
  siteName: "ShuffleKit Studio",
  tagline: "Modular web experiences built with precision",
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Overview", href: "#overview" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  headerCtaLabel: "Get Started",
  heroBadge: "MODULAR SYSTEM",
  heroHeadline: "BUILD FASTER WITH CLEAN SECTIONS.",
  heroSubtext:
    "Assemble responsive pages with unified typography, color tokens, and smooth motion.",
  heroPrimaryCta: "Start Free Trial",
  heroSecondaryCta: "Learn More",
  heroImage: "",
  heroStats: [
    { value: "10+", label: "Locations" },
    { value: "24/7", label: "Support" },
    { value: "50+", label: "Specialists" },
  ],
  pricingBadge: "PRICING",
  pricingHeadline: "Choose the plan that fits your goals.",
  pricingSubtext: "Simple, transparent pricing for every stage.",
  pricingPlans: [
    {
      id: "plan-starter",
      name: "Starter",
      price: "$49",
      period: "/ mo",
      description: "Essential access for individuals getting started.",
      features: ["Full core access", "Email support", "Monthly updates"],
      ctaLabel: "Choose Plan",
      featured: false,
    },
    {
      id: "plan-pro",
      name: "Pro",
      price: "$99",
      period: "/ mo",
      description: "Best value for growing teams and consistent results.",
      features: ["Everything in Starter", "Priority support", "Advanced tools"],
      ctaLabel: "Choose Plan",
      featured: true,
    },
    {
      id: "plan-enterprise",
      name: "Enterprise",
      price: "$199",
      period: "/ mo",
      description: "Complete solution with dedicated onboarding and support.",
      features: ["Unlimited access", "Dedicated manager", "Custom integrations"],
      ctaLabel: "Choose Plan",
      featured: false,
    },
  ],
  footerDescription: "Modular site builder with shared tokens and consistent motion.",
  footerAddress: "Riyadh, Saudi Arabia",
  footerEmail: "hello@shufflekit.dev",
  footerCopyright: "© 2026 ShuffleKit. All rights reserved.",
  footerLinks: [
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  themeId: "obsidian-volt",
  fontPairingId: "modern-studio",
  radius: 8,
  containerWidth: 1200,
  sectionPadding: 72,
  animationPreset: "calm",
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  version: 1,
  sections: [],
  settings: DEFAULT_SITE_SETTINGS,
  content: DEFAULT_SITE_CONTENT,
};
