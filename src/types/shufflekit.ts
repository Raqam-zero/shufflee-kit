import type React from "react";

export type EditorThemeMode = "light" | "dark";
export type DevicePreset = "large" | "desktop" | "tablet" | "mobile";

export type SectionCategory =
  | "header"
  | "hero"
  | "services"
  | "features"
  | "transformations"
  | "trainers"
  | "branches"
  | "testimonials"
  | "pricing"
  | "faq"
  | "cta"
  | "footer";

export type NichePack = "gym" | "restaurant" | "clinic";

export type StyleTag = "dark" | "light" | "bold" | "minimal" | "luxury";

export type StrongXAnimationId =
  | "none"
  | "spring-lift"
  | "smooth-ease"
  | "snappy-slide"
  | "blur-reveal";
export type AnimationLayer = "text" | "elements" | "section";

export type ThemePresetId =
  | "strongx"
  | "obsidian-volt"
  | "chalk-crimson"
  | "sandstone-gold"
  | "cobalt-ice";

export type FontPairingId =
  | "strongx-display"
  | "heavyset-volt"
  | "rep-republic"
  | "shift-tektur"
  | "athletic-impact"
  | "modern-studio"
  | "editorial-luxury"
  | "tech-sharp";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroStatItem {
  value: string;
  label: string;
}

export interface PricingPlanItem {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export interface SiteContent {
  siteName: string;
  tagline: string;
  navLinks: NavLinkItem[];
  headerCtaLabel: string;
  heroBadge: string;
  heroHeadline: string;
  heroSubtext: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImage: string;
  heroStats: HeroStatItem[];
  pricingBadge: string;
  pricingHeadline: string;
  pricingSubtext: string;
  pricingPlans: PricingPlanItem[];
  footerDescription: string;
  footerAddress: string;
  footerEmail: string;
  footerCopyright: string;
  footerLinks: NavLinkItem[];
}

export type ThemeColorRole = "accent" | "button" | "bg" | "surface" | "text";

export interface CustomThemeColors {
  mode: "dark" | "light";
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  button?: string;
}

export type ButtonVariantId =
  | "primary"
  | "secondary"
  | "tertiary"
  | "header"
  | "pill"
  | "icon";
export type ButtonShapeId = "pill" | "rounded" | "sharp";
export type ButtonSizeId = "sm" | "md" | "lg";
export type ButtonWeightId = "500" | "600" | "700";
export type ButtonTextCaseId = "normal" | "uppercase";
export type ButtonShadowId = "none" | "soft" | "medium" | "glow";
export type ButtonHoverAnimId =
  | "none"
  | "slide-arrow"
  | "circle-badge"
  | "rolling-text"
  | "lift-glow"
  | "fill-sweep";

export interface SingleButtonStyle {
  enabled?: boolean;
  bg: string;
  text: string;
  border: string;
  borderWidth: 0 | 1 | 1.5 | 2;
  shape: ButtonShapeId;
  hoverAnim: ButtonHoverAnimId;
  size?: ButtonSizeId;
  fontWeight?: ButtonWeightId;
  textCase?: ButtonTextCaseId;
  shadow?: ButtonShadowId;
}

export interface ButtonSystemConfig {
  primary: SingleButtonStyle;
  secondary: SingleButtonStyle;
  tertiary: SingleButtonStyle;
  header: SingleButtonStyle;
  pill: SingleButtonStyle;
  icon: SingleButtonStyle;
}

export type HeaderOverlayStyleId =
  | "stacked"
  | "transparent"
  | "frosted-glass"
  | "top-scrim"
  | "floating-pill";

export type SectionDividerStyleId = "none" | "hairline" | "framed";

export interface SiteSettings {
  themeId: ThemePresetId;
  customTheme?: CustomThemeColors;
  fontPairingId: FontPairingId;
  buttonVariant?: ButtonVariantId;
  buttonShape?: ButtonShapeId;
  buttonSystem?: Partial<ButtonSystemConfig>;
  headerOverlay?: HeaderOverlayStyleId;
  headerSticky?: boolean;
  radius: number;
  containerWidth: number;
  sectionPadding: number;
  sectionGap?: number;
  sectionDivider?: SectionDividerStyleId;
  horizontalPadding?: number;
  textAnimation: StrongXAnimationId;
  elementsAnimation: StrongXAnimationId;
  sectionAnimation: StrongXAnimationId;
}

export interface SectionDropIndicator {
  targetUid: string;
  position: "above" | "below";
}

export interface PageSectionInstance {
  uid: string;
  sectionId: string;
  locked: boolean;
  hidden: boolean;
  paddingScale?: "compact" | "normal" | "spacious";
}

export interface SitePage {
  id: string;
  filename: string;
  sections: PageSectionInstance[];
}

export interface SiteConfig {
  version: 1;
  sections: PageSectionInstance[];
  pages?: SitePage[];
  activePageId?: string;
  settings: SiteSettings;
  content: SiteContent;
}

export interface SavedTemplate {
  id: string;
  name: string;
  savedAt: number;
  config: SiteConfig;
}

export interface ProjectMetadata {
  location?: string;
  notes?: string;
  sourceMode?: "manual" | "generated";
  paletteName?: string;
  uniquenessScore?: number;
}

export interface ShuffleProject {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  meta?: ProjectMetadata;
  config: SiteConfig;
}

export interface SectionComponentProps {
  content: SiteContent;
  compact: boolean;
  isMobile: boolean;
  paddingScale?: "compact" | "normal" | "spacious";
}

export interface SectionRegistryEntry {
  id: string;
  category: SectionCategory;
  name: string;
  niche: NichePack;
  styleTags: readonly StyleTag[];
  thumbnailLabel: string;
  component: React.ComponentType<SectionComponentProps>;
}

export interface ThemePresetDefinition {
  id: ThemePresetId;
  name: string;
  mode: "dark" | "light";
  tokens: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accentContrast: string;
    border: string;
  };
}

export interface FontPairingDefinition {
  id: FontPairingId;
  name: string;
  headingLabel: string;
  bodyLabel: string;
  headingVar: string;
  bodyVar: string;
}
