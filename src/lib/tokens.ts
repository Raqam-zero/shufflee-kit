import type React from "react";
import {
  ButtonHoverAnimId,
  ButtonShapeId,
  ButtonSystemConfig,
  FontPairingDefinition,
  FontPairingId,
  SingleButtonStyle,
  SiteConfig,
  SiteContent,
  SiteSettings,
  StrongXAnimationId,
  ThemePresetDefinition,
  ThemePresetId,
} from "@/types/shufflekit";

export const THEME_PRESETS: readonly ThemePresetDefinition[] = [
  {
    id: "strongx",
    name: "Carbon Yellow",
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
    id: "strongx-display",
    name: "Unbounded + Roboto",
    headingLabel: "Unbounded",
    bodyLabel: "Roboto",
    headingVar: "var(--font-unbounded), sans-serif",
    bodyVar: "var(--font-roboto), sans-serif",
  },
  {
    id: "heavyset-volt",
    name: "Unbounded + Geist",
    headingLabel: "Unbounded",
    bodyLabel: "Geist",
    headingVar: "var(--font-unbounded), sans-serif",
    bodyVar: "var(--font-geist), sans-serif",
  },
  {
    id: "rep-republic",
    name: "Clash Grotesk + Inter Display",
    headingLabel: "Clash Grotesk",
    bodyLabel: "Inter Display",
    headingVar: "var(--font-clash-grotesk), sans-serif",
    bodyVar: "var(--font-inter-display), sans-serif",
  },
  {
    id: "shift-tektur",
    name: "Tektur + Inter",
    headingLabel: "Tektur",
    bodyLabel: "Inter",
    headingVar: "var(--font-tektur), sans-serif",
    bodyVar: "var(--font-inter), sans-serif",
  },
  {
    id: "athletic-impact",
    name: "Oswald + Inter",
    headingLabel: "Oswald",
    bodyLabel: "Inter",
    headingVar: "var(--font-oswald), sans-serif",
    bodyVar: "var(--font-inter), sans-serif",
  },
  {
    id: "modern-studio",
    name: "Space Grotesk + DM Sans",
    headingLabel: "Space Grotesk",
    bodyLabel: "DM Sans",
    headingVar: "var(--font-space-grotesk), sans-serif",
    bodyVar: "var(--font-dm-sans), sans-serif",
  },
  {
    id: "editorial-luxury",
    name: "Playfair Display + Plus Jakarta Sans",
    headingLabel: "Playfair Display",
    bodyLabel: "Plus Jakarta Sans",
    headingVar: "var(--font-playfair), serif",
    bodyVar: "var(--font-jakarta), sans-serif",
  },
  {
    id: "tech-sharp",
    name: "Syne + Poppins",
    headingLabel: "Syne",
    bodyLabel: "Poppins",
    headingVar: "var(--font-syne), sans-serif",
    bodyVar: "var(--font-poppins), sans-serif",
  },
] as const;

export const STRONGX_ANIMATIONS: readonly {
  id: StrongXAnimationId;
  label: string;
  desc: string;
}[] = [
  { id: "spring-lift", label: "Spring Lift", desc: "StrongX Hero · stiffness 100, damping 30" },
  { id: "smooth-ease", label: "Smooth Ease", desc: "StrongX Pricing · ease [0.22, 1, 0.36, 1]" },
  { id: "snappy-slide", label: "Snappy Slide", desc: "StrongX Stats · stiffness 500, damping 60" },
  { id: "blur-reveal", label: "Blur Reveal", desc: "Heavyset · blur(10px) + rise [0.22, 1, 0.36, 1]" },
  { id: "none", label: "None", desc: "No entrance animation for this layer" },
] as const;

export function getStrongXAnimation(id: StrongXAnimationId | undefined): StrongXAnimationId {
  return STRONGX_ANIMATIONS.find((a) => a.id === id)?.id ?? "spring-lift";
}

export function getThemePreset(id: ThemePresetId): ThemePresetDefinition {
  return THEME_PRESETS.find((t) => t.id === id) ?? THEME_PRESETS[0];
}

export function getFontPairing(id: FontPairingId): FontPairingDefinition {
  return FONT_PAIRINGS.find((f) => f.id === id) ?? FONT_PAIRINGS[0];
}

function parseRgbFromColor(color: string): [number, number, number] | null {
  const c = color.trim();
  if (c.startsWith("#")) {
    const hex = c.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
  }
  const rgbMatch = c.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  return null;
}

export function computeContrastColor(color: string): "#000000" | "#FFFFFF" {
  const rgb = parseRgbFromColor(color);
  if (!rgb) return "#000000";
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.36 ? "#000000" : "#FFFFFF";
}

export function resolveActiveTheme(settings: SiteSettings) {
  const preset = getThemePreset(settings.themeId);
  const custom = settings.customTheme;
  if (!custom) {
    return {
      mode: preset.mode,
      tokens: {
        ...preset.tokens,
        button: preset.tokens.accent,
        buttonContrast: preset.tokens.accentContrast,
      },
    };
  }
  const isLight = custom.mode === "light";
  const buttonBg = custom.button ?? custom.accent;
  return {
    mode: custom.mode,
    tokens: {
      bg: custom.bg,
      surface: custom.surface,
      text: custom.text,
      muted: custom.muted,
      accent: custom.accent,
      accentContrast: computeContrastColor(custom.accent),
      button: buttonBg,
      buttonContrast: computeContrastColor(buttonBg),
      border: isLight ? "rgba(17, 19, 24, 0.12)" : "rgba(255, 255, 255, 0.14)",
    },
  };
}

export const BUTTON_VARIANTS = [
  { id: "primary", label: "Primary", desc: "Main CTA fill" },
  { id: "secondary", label: "Secondary", desc: "Outlined / surface CTA" },
  { id: "tertiary", label: "Tertiary", desc: "Minimal ghost link" },
] as const;

export const BUTTON_SHAPES = [
  { id: "pill", label: "Pill", radius: "9999px" },
  { id: "rounded", label: "Rounded", radius: "8px" },
  { id: "sharp", label: "Sharp", radius: "0px" },
] as const;

export const BUTTON_HOVER_ANIMS: readonly {
  id: ButtonHoverAnimId;
  label: string;
  desc: string;
}[] = [
  { id: "slide-arrow", label: "Slide Arrow", desc: "Arrow nudges & spring hover" },
  { id: "circle-badge", label: "Circle Badge", desc: "Trailing icon badge lifts & rotates" },
  { id: "rolling-text", label: "Rolling Text", desc: "Kinetic vertical roll on hover" },
  { id: "lift-glow", label: "Lift & Glow", desc: "Soft vertical lift + accent glow" },
  { id: "fill-sweep", label: "Fill Sweep", desc: "Crisp contrast & inner border flash" },
  { id: "none", label: "Static (None)", desc: "Instant hover without motion" },
] as const;

function shapeToRadius(shape: ButtonShapeId): string {
  if (shape === "sharp") return "0px";
  if (shape === "rounded") return "8px";
  return "9999px";
}

export function resolveButtonSystem(settings: SiteSettings): ButtonSystemConfig {
  const { tokens: activeTokens } = resolveActiveTheme(settings);
  const fallbackShape: ButtonShapeId = settings.buttonShape ?? "pill";

  const defaults: ButtonSystemConfig = {
    primary: {
      bg: activeTokens.button,
      text: activeTokens.buttonContrast,
      border: activeTokens.button,
      borderWidth: 0,
      shape: fallbackShape,
      hoverAnim: "slide-arrow",
    },
    secondary: {
      bg: activeTokens.surface,
      text: activeTokens.text,
      border: activeTokens.accent,
      borderWidth: 1.5,
      shape: fallbackShape,
      hoverAnim: "rolling-text",
    },
    tertiary: {
      bg: "transparent",
      text: activeTokens.text,
      border: activeTokens.border,
      borderWidth: 1,
      shape: fallbackShape,
      hoverAnim: "lift-glow",
    },
  };

  const mergeRole = (
    base: SingleButtonStyle,
    override?: Partial<SingleButtonStyle>
  ): SingleButtonStyle => ({
    bg: override?.bg ?? base.bg,
    text: override?.text ?? base.text,
    border: override?.border ?? base.border,
    borderWidth: override?.borderWidth ?? base.borderWidth,
    shape: override?.shape ?? base.shape,
    hoverAnim: override?.hoverAnim ?? base.hoverAnim,
  });

  return {
    primary: mergeRole(defaults.primary, settings.buttonSystem?.primary),
    secondary: mergeRole(defaults.secondary, settings.buttonSystem?.secondary),
    tertiary: mergeRole(defaults.tertiary, settings.buttonSystem?.tertiary),
  };
}

export function getCanvasButtonDataAttrs(settings: SiteSettings): {
  "data-btn-primary-anim": ButtonHoverAnimId;
  "data-btn-secondary-anim": ButtonHoverAnimId;
  "data-btn-tertiary-anim": ButtonHoverAnimId;
} {
  const sys = resolveButtonSystem(settings);
  return {
    "data-btn-primary-anim": sys.primary.hoverAnim,
    "data-btn-secondary-anim": sys.secondary.hoverAnim,
    "data-btn-tertiary-anim": sys.tertiary.hoverAnim,
  };
}

export function buildTokenStyle(settings: SiteSettings): React.CSSProperties {
  const { mode, tokens: activeTokens } = resolveActiveTheme(settings);
  const fonts = getFontPairing(settings.fontPairingId);
  const isLight = mode === "light";
  const btnSys = resolveButtonSystem(settings);

  const primaryRadius = shapeToRadius(btnSys.primary.shape);
  const secondaryRadius = shapeToRadius(btnSys.secondary.shape);
  const tertiaryRadius = shapeToRadius(btnSys.tertiary.shape);

  return {
    // Core ShuffleKit Global Design Tokens
    "--color-bg": activeTokens.bg,
    "--color-surface": activeTokens.surface,
    "--color-text": activeTokens.text,
    "--color-muted": activeTokens.muted,
    "--color-accent": activeTokens.accent,
    "--color-accent-contrast": activeTokens.accentContrast,
    "--color-btn-bg": btnSys.primary.bg,
    "--color-btn-text": btnSys.primary.text,
    "--color-btn-border": `${btnSys.primary.borderWidth}px solid ${btnSys.primary.border}`,
    "--color-border": activeTokens.border,
    "--font-heading": fonts.headingVar,
    "--font-body": fonts.bodyVar,
    "--radius": `${settings.radius}px`,
    "--container-width": `${settings.containerWidth}px`,
    "--section-padding": `${settings.sectionPadding}px`,
    "--site-padding-x": `${Math.max(0, Math.min(140, settings.horizontalPadding ?? 32))}px`,

    // Unified Independent 3-Role Button System (Primary / Secondary / Tertiary)
    "--btn-radius": primaryRadius,
    "--btn-primary-bg": btnSys.primary.bg,
    "--btn-primary-text": btnSys.primary.text,
    "--btn-primary-border-color": btnSys.primary.border,
    "--btn-primary-border-width": `${btnSys.primary.borderWidth}px`,
    "--btn-primary-border": `${btnSys.primary.borderWidth}px solid ${btnSys.primary.border}`,
    "--btn-primary-radius": primaryRadius,

    "--btn-secondary-bg": btnSys.secondary.bg,
    "--btn-secondary-text": btnSys.secondary.text,
    "--btn-secondary-border-color": btnSys.secondary.border,
    "--btn-secondary-border-width": `${btnSys.secondary.borderWidth}px`,
    "--btn-secondary-border": `${btnSys.secondary.borderWidth}px solid ${btnSys.secondary.border}`,
    "--btn-secondary-radius": secondaryRadius,

    "--btn-tertiary-bg": btnSys.tertiary.bg,
    "--btn-tertiary-text": btnSys.tertiary.text,
    "--btn-tertiary-border-color": btnSys.tertiary.border,
    "--btn-tertiary-border-width": `${btnSys.tertiary.borderWidth}px`,
    "--btn-tertiary-border": `${btnSys.tertiary.borderWidth}px solid ${btnSys.tertiary.border}`,
    "--btn-tertiary-radius": tertiaryRadius,

    // Bridge StrongX CSS Module tokens to ShuffleKit global tokens
    "--color-yellow": activeTokens.accent,
    "--color-yellow-bright": activeTokens.accent,
    "--color-yellow-hover": activeTokens.accent,
    "--color-yellow-dark": activeTokens.accent,
    "--color-yellow-tint": isLight ? "rgba(0,0,0,0.06)" : "#363105",
    "--color-black": activeTokens.bg,
    "--color-surface-dark": activeTokens.surface,
    "--color-divider": activeTokens.border,
    "--color-dropdown-bg": activeTokens.surface,
    "--color-dropdown-border": activeTokens.border,
    "--color-white": activeTokens.text,
    "--color-off-white": activeTokens.text,
    "--color-text-light": activeTokens.text,
    "--color-text-muted": activeTokens.muted,
    "--color-gray-100": activeTokens.text,
    "--color-gray-200": activeTokens.muted,
    "--color-gray-300": activeTokens.muted,
    "--color-gray-400": activeTokens.muted,
    "--color-gray-500": activeTokens.muted,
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
    "--radius-pill": primaryRadius,
    "--container-max": `${settings.containerWidth}px`,
    "--ease-framer": "cubic-bezier(0.44, 0, 0.56, 1)",
  } as React.CSSProperties;
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  siteName: "StrongX",
  tagline: "24/7 Strength & Conditioning Clubs",
  navLinks: [
    { label: "Home", href: "#hero-section" },
    { label: "Services", href: "#our-services" },
    { label: "Trainers", href: "#trainers" },
    { label: "Branches", href: "#branches" },
    { label: "Pricing", href: "#pricing" },
  ],
  headerCtaLabel: "Join Now",
  heroBadge: "TRUSTED BY 100K+ CLIENTS",
  heroHeadline: "TRANSFORM BODY AND MIND.",
  heroSubtext:
    "With thirty years of experience in the health and wellness industry, our fitness solution continues to be a top option.",
  heroPrimaryCta: "See more",
  heroSecondaryCta: "Explore Branches",
  heroImage: "/images/powergym/carousel/slide-1.jpg",
  heroStats: [
    { value: "100K+", label: "Clients" },
    { value: "80", label: "Expert trainers" },
    { value: "10", label: "Branches" },
  ],
  pricingBadge: "PRICING",
  pricingHeadline: "Choose the plan that fits your training.",
  pricingSubtext: "Full access to equipment, pool, jacuzzi, steam room, and group classes.",
  pricingPlans: [
    {
      id: "plan-starter",
      name: "Category B",
      price: "1,300 SAR",
      period: "/ 1 year",
      description: "Full access to gym, cardio, pool, jacuzzi, steam room, and group classes.",
      features: ["Gym, cardio and free weights", "Swimming pool & jacuzzi", "Free monthly InBody scan"],
      ctaLabel: "Choose this plan",
      featured: false,
    },
    {
      id: "plan-pro",
      name: "Category B+",
      price: "1,500 SAR",
      period: "/ 1 year",
      description: "Our most popular membership across top branches.",
      features: ["Gym, cardio and free weights", "CrossFit & group classes", "Free monthly nutrition plan"],
      ctaLabel: "Choose this plan",
      featured: true,
    },
    {
      id: "plan-enterprise",
      name: "Category A",
      price: "2,000 SAR",
      period: "/ 1 year",
      description: "Flagship 24/7 branch access with full coach guidance.",
      features: ["Flagship club access 24/7", "Free monthly training plan", "Free coach guidance"],
      ctaLabel: "Choose this plan",
      featured: false,
    },
  ],
  footerDescription: "StrongX — Transform body and mind with world-class fitness facilities.",
  footerAddress: "Eastern Province, Saudi Arabia",
  footerEmail: "hello@strongx.fit",
  footerCopyright: "© 2026 StrongX. All rights reserved.",
  footerLinks: [
    { label: "Services", href: "#our-services" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  themeId: "strongx",
  fontPairingId: "strongx-display",
  buttonVariant: "primary",
  buttonShape: "pill",
  radius: 8,
  containerWidth: 1200,
  sectionPadding: 72,
  horizontalPadding: 32,
  textAnimation: "spring-lift",
  elementsAnimation: "smooth-ease",
  sectionAnimation: "snappy-slide",
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  version: 1,
  sections: [],
  settings: DEFAULT_SITE_SETTINGS,
  content: DEFAULT_SITE_CONTENT,
};

const HEADER_HEIGHT_MAP: Record<string, number> = {
  "strongx-header-1": 72,
  "hs-header-1": 72,
  "rr-header-1": 64,
  "sh-header-1": 84,
  "fm-header-01": 84,
  "fm-header-02": 64,
  "fm-header-03": 64,
  "fm-header-04": 72,
  "fm-header-05": 76,
  "fm-header-06": 64,
  "fm-header-07": 50,
  "fm-header-08": 70,
  "fm-header-09": 72,
  "fm-header-10": 82,
  "fm-header-11": 65,
  "fm-header-12": 76,
  "fm-header-13": 36,
  "fm-header-14": 68,
  "fm-header-15": 80,
};

export function computeHeroHeaderOffset(
  sections: { sectionId: string; hidden?: boolean }[],
  viewportWidth: number
): number {
  const visible = sections.filter((s) => !s.hidden);
  const firstHeroIdx = visible.findIndex((s) => s.sectionId.includes("hero"));
  if (firstHeroIdx <= 0) return 0;
  return visible.slice(0, firstHeroIdx).reduce((sum, s) => {
    if (s.sectionId === "sh-header-1" && viewportWidth < 1024) return sum + 76;
    if (s.sectionId === "strongx-header-1" && viewportWidth < 900) return sum + 64;
    return sum + (HEADER_HEIGHT_MAP[s.sectionId] ?? 0);
  }, 0);
}
