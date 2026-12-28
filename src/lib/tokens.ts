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
    id: "power-gym",
    name: "Power Gym Yellow",
    mode: "dark",
    tokens: {
      bg: "#000000",
      surface: "#1a1a1a",
      text: "#ffffff",
      muted: "#989898",
      accent: "#efd915",
      accentContrast: "#000000",
      border: "rgb(38, 38, 38)",
    },
  },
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
    id: "power-gym-display",
    name: "Power Gym (Unbounded)",
    headingLabel: "Unbounded",
    bodyLabel: "Roboto",
    headingVar: "var(--font-unbounded), sans-serif",
    bodyVar: "var(--font-roboto), sans-serif",
  },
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
  const isLight = theme.mode === "light";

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

    // Bridge Power Gym CSS Module tokens directly to ShuffleKit global tokens
    "--color-yellow": theme.tokens.accent,
    "--color-yellow-bright": theme.tokens.accent,
    "--color-yellow-hover": theme.tokens.accent,
    "--color-yellow-dark": theme.tokens.accent,
    "--color-yellow-tint": isLight ? "rgba(0,0,0,0.06)" : "#363105",
    "--color-black": theme.tokens.bg,
    "--color-surface-dark": theme.tokens.surface,
    "--color-divider": theme.tokens.border,
    "--color-dropdown-bg": theme.tokens.surface,
    "--color-dropdown-border": theme.tokens.border,
    "--color-white": theme.tokens.text,
    "--color-off-white": theme.tokens.text,
    "--color-gray-100": theme.tokens.text,
    "--color-gray-200": theme.tokens.muted,
    "--color-gray-300": theme.tokens.muted,
    "--color-gray-400": theme.tokens.muted,
    "--color-gray-500": theme.tokens.muted,
    "--font-display": fonts.headingVar,
    "--font-sans": fonts.bodyVar,
    "--type-hero": "clamp(32px, 5vw, 72px)",
    "--type-section": "clamp(26px, 3.2vw, 46px)",
    "--type-subhead": "clamp(20px, 2.2vw, 32px)",
    "--type-card": "22px",
    "--type-body": "16px",
    "--type-btn": "14px",
    "--radius-sm": `${Math.max(2, Math.round(settings.radius * 0.5))}px`,
    "--radius-md": `${settings.radius}px`,
    "--radius-pill": "40px",
    "--container-max": `${settings.containerWidth}px`,
    "--ease-framer": "cubic-bezier(0.44, 0, 0.56, 1)",
  } as React.CSSProperties;
}

export const DEFAULT_GYM_CONTENT: SiteContent = {
  siteName: "Power Gym",
  tagline: "Eastern Province 24/7 Strength & Recovery Clubs",
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#our-services" },
    { label: "Trainers", href: "#trainers" },
    { label: "Branches", href: "#branches" },
    { label: "Pricing", href: "#pricing" },
  ],
  headerCtaLabel: "Join Now",
  heroBadge: "10 BRANCHES · OPEN 24 HOURS",
  heroHeadline: "UNLEASH YOUR TRUE POWER.",
  heroSubtext:
    "World-class gym equipment, swimming pool, hot & cold jacuzzi, steam room, CrossFit, and group classes across Dammam, Al Khobar, Qatif, and Al-Ahsa.",
  heroPrimaryCta: "Start 7-Day Free Trial",
  heroSecondaryCta: "Explore Branches",
  heroImage: "/images/powergym/hero-desktop.jpg",
  heroStats: [
    { value: "10", label: "Branches Across Eastern Province" },
    { value: "24/7", label: "Open Round the Clock" },
    { value: "50+", label: "Certified Coaches" },
  ],
  pricingBadge: "MEMBERSHIPS",
  pricingHeadline: "Choose the plan that fits your training.",
  pricingSubtext:
    "Full access to equipment, pool, jacuzzi, steam room, and group classes.",
  pricingPlans: [
    {
      id: "plan-3m",
      name: "3 Months",
      price: "999 SAR",
      period: "/ 3 mo",
      description: "Full 24/7 club access to gym floor, pool, jacuzzi, and steam room.",
      features: ["24/7 access", "Swimming pool & jacuzzi", "Group classes"],
      ctaLabel: "Subscribe Now",
      featured: false,
    },
    {
      id: "plan-6m",
      name: "6 Months",
      price: "1,699 SAR",
      period: "/ 6 mo",
      description: "Best value for consistent strength and conditioning results.",
      features: ["All 10 branches access", "CrossFit & Group X", "Free freeze days"],
      ctaLabel: "Subscribe Now",
      featured: true,
    },
    {
      id: "plan-12m",
      name: "12 Months",
      price: "2,699 SAR",
      period: "/ yr",
      description: "Year-round transformation with full facility and coach support.",
      features: ["All 10 branches 24/7", "Priority coach sessions", "Guest passes included"],
      ctaLabel: "Subscribe Now",
      featured: false,
    },
  ],
  footerDescription:
    "Power Gym — 10 branches across Saudi Arabia's Eastern Province open 24 hours.",
  footerAddress: "Dammam, Al Khobar, Qatif & Al-Ahsa, Saudi Arabia",
  footerEmail: "info@powergym.sa",
  footerCopyright: "© 2026 Power Gym. All rights reserved.",
  footerLinks: [
    { label: "Services", href: "#our-services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Branches", href: "#branches" },
    { label: "FAQ", href: "#faq" },
  ],
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  themeId: "power-gym",
  fontPairingId: "power-gym-display",
  radius: 8,
  containerWidth: 1200,
  sectionPadding: 72,
  animationPreset: "calm",
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  version: 1,
  sections: [
    { uid: "pg-sec-header", sectionId: "pg-header-1", locked: false, hidden: false },
    { uid: "pg-sec-hero", sectionId: "pg-hero-1", locked: false, hidden: false },
    { uid: "pg-sec-ticker", sectionId: "pg-ticker-1", locked: false, hidden: false },
    { uid: "pg-sec-services", sectionId: "pg-services-1", locked: false, hidden: false },
    { uid: "pg-sec-features", sectionId: "pg-features-1", locked: false, hidden: false },
    { uid: "pg-sec-transforms", sectionId: "pg-transformations-1", locked: false, hidden: false },
    { uid: "pg-sec-trainers", sectionId: "pg-trainers-1", locked: false, hidden: false },
    { uid: "pg-sec-branches", sectionId: "pg-branches-1", locked: false, hidden: false },
    { uid: "pg-sec-testimonials", sectionId: "pg-testimonials-1", locked: false, hidden: false },
    { uid: "pg-sec-pricing", sectionId: "pg-pricing-1", locked: false, hidden: false },
    { uid: "pg-sec-faq", sectionId: "pg-faq-1", locked: false, hidden: false },
    { uid: "pg-sec-cta", sectionId: "pg-cta-1", locked: false, hidden: false },
    { uid: "pg-sec-footer", sectionId: "pg-footer-1", locked: false, hidden: false },
  ],
  settings: DEFAULT_SITE_SETTINGS,
  content: DEFAULT_GYM_CONTENT,
};
