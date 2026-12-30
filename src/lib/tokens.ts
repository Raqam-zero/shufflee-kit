import type React from "react";
import {
  ButtonHoverAnimId,
  ButtonShadowId,
  ButtonShapeId,
  ButtonSizeId,
  ButtonSystemConfig,
  ButtonTextCaseId,
  ButtonVariantId,
  ButtonWeightId,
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

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("")
  );
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h / 6, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  ];
}

export function getRelativeLuminance(color: string): number {
  const rgb = parseRgbFromColor(color);
  if (!rgb) return 0;
  const [r, g, b] = rgb.map((v) => {
    const s = Math.max(0, Math.min(255, v)) / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(fg: string, bg: string): number {
  const l1 = getRelativeLuminance(fg);
  const l2 = getRelativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function computeContrastColor(color: string): "#000000" | "#FFFFFF" {
  const blackRatio = getContrastRatio("#000000", color);
  const whiteRatio = getContrastRatio("#FFFFFF", color);
  return blackRatio >= whiteRatio ? "#000000" : "#FFFFFF";
}

export function ensureContrastColor(
  fg: string,
  bg: string,
  minRatio = 4.5
): string {
  const currentRatio = getContrastRatio(fg, bg);
  if (currentRatio >= minRatio) return fg;

  const fgRgb = parseRgbFromColor(fg);
  const bgLum = getRelativeLuminance(bg);
  const goLighter = bgLum < 0.18;

  if (!fgRgb) return goLighter ? "#FFFFFF" : "#000000";

  const [h, s, startL] = rgbToHsl(fgRgb[0], fgRgb[1], fgRgb[2]);
  let bestColor = fg;
  let bestRatio = currentRatio;

  for (let i = 1; i <= 24; i++) {
    const t = i / 24;
    const candidateL = goLighter
      ? startL + (0.98 - startL) * t
      : startL * (1 - t);
    const [cr, cg, cb] = hslToRgb(h, s, candidateL);
    const hex = rgbToHex(cr, cg, cb);
    const ratio = getContrastRatio(hex, bg);
    if (ratio >= minRatio) return hex;
    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestColor = hex;
    }
  }

  const extreme = computeContrastColor(bg);
  return getContrastRatio(extreme, bg) > bestRatio ? extreme : bestColor;
}

export function mixColors(fg: string, bg: string, fgWeight = 0.5): string {
  const a = parseRgbFromColor(fg);
  const b = parseRgbFromColor(bg);
  if (!a || !b) return fg;
  const w = Math.max(0, Math.min(1, fgWeight));
  return rgbToHex(
    a[0] * w + b[0] * (1 - w),
    a[1] * w + b[1] * (1 - w),
    a[2] * w + b[2] * (1 - w)
  );
}

function deriveMutedText(text: string, bg: string, surface: string): string {
  // Aim for ~65-72% visual weight while strictly preserving >= 4.5:1 against both bg & surface
  for (const w of [0.7, 0.78, 0.85, 0.92, 1.0]) {
    const candidate = mixColors(text, bg, w);
    if (
      getContrastRatio(candidate, bg) >= 4.5 &&
      getContrastRatio(candidate, surface) >= 4.5
    ) {
      return candidate;
    }
  }
  return ensureContrastColor(text, bg, 4.5);
}

export function resolveActiveTheme(settings: SiteSettings) {
  const preset = getThemePreset(settings.themeId);
  const custom = settings.customTheme;
  if (!custom) {
    const buttonBg = preset.tokens.accent;
    const textOnBg = ensureContrastColor(preset.tokens.text, preset.tokens.bg, 4.5);
    const muted = deriveMutedText(textOnBg, preset.tokens.bg, preset.tokens.surface);
    return {
      mode: preset.mode,
      tokens: {
        ...preset.tokens,
        text: textOnBg,
        muted,
        accentContrast: computeContrastColor(preset.tokens.accent),
        button: buttonBg,
        buttonContrast: computeContrastColor(buttonBg),
      },
    };
  }
  const bgLum = getRelativeLuminance(custom.bg);
  const isLight = custom.mode ? custom.mode === "light" : bgLum > 0.35;
  const safeText = ensureContrastColor(custom.text, custom.bg, 4.5);
  const safeMuted = deriveMutedText(safeText, custom.bg, custom.surface);
  const buttonBg = custom.button ?? custom.accent;
  const borderBase = computeContrastColor(custom.bg);
  return {
    mode: custom.mode,
    tokens: {
      bg: custom.bg,
      surface: custom.surface,
      text: safeText,
      muted: safeMuted,
      accent: custom.accent,
      accentContrast: computeContrastColor(custom.accent),
      button: buttonBg,
      buttonContrast: computeContrastColor(buttonBg),
      border:
        borderBase === "#000000" || isLight
          ? "rgba(17, 19, 24, 0.14)"
          : "rgba(255, 255, 255, 0.15)",
    },
  };
}

export const BUTTON_VARIANTS: readonly {
  id: ButtonVariantId;
  label: string;
  shortLabel: string;
  desc: string;
  usedIn: readonly string[];
}[] = [
  {
    id: "primary",
    label: "Primary CTA",
    shortLabel: "Primary",
    desc: "Hero, Trial, Form & Featured Plan CTAs",
    usedIn: ["Hero", "Pricing", "Trial CTA", "Footer"],
  },
  {
    id: "secondary",
    label: "Secondary CTA",
    shortLabel: "Secondary",
    desc: "Outlined & section header CTAs",
    usedIn: ["Hero", "Services", "Trainers", "Pricing", "Footer"],
  },
  {
    id: "tertiary",
    label: "Tertiary / Ghost",
    shortLabel: "Tertiary",
    desc: "Minimal text & view-all links",
    usedIn: ["Header", "Services", "Trainers"],
  },
  {
    id: "header",
    label: "Header CTA",
    shortLabel: "Header",
    desc: "Top navbar CTA across all 20 headers",
    usedIn: ["Header (20 variants)"],
  },
  {
    id: "pill",
    label: "Filter & Tab Pills",
    shortLabel: "Pills",
    desc: "Category filters & billing toggles",
    usedIn: ["Trainers", "Pricing"],
  },
  {
    id: "icon",
    label: "Icon & Arrows",
    shortLabel: "Icons",
    desc: "Carousel arrows & modal close buttons",
    usedIn: ["Services", "Before & After", "Footer"],
  },
] as const;

export const BUTTON_SHAPES = [
  { id: "pill", label: "Pill", radius: "9999px" },
  { id: "rounded", label: "Rounded", radius: "8px" },
  { id: "sharp", label: "Sharp", radius: "0px" },
] as const;

export const BUTTON_SIZES: readonly {
  id: ButtonSizeId;
  label: string;
  padY: string;
  padX: string;
  fontSize: string;
}[] = [
  { id: "sm", label: "Compact", padY: "7px", padX: "14px", fontSize: "12.5px" },
  { id: "md", label: "Default", padY: "11px", padX: "22px", fontSize: "14px" },
  { id: "lg", label: "Large", padY: "14px", padX: "28px", fontSize: "15.5px" },
] as const;

export const BUTTON_WEIGHTS: readonly {
  id: ButtonWeightId;
  label: string;
}[] = [
  { id: "500", label: "Medium" },
  { id: "600", label: "Semibold" },
  { id: "700", label: "Bold" },
] as const;

export const BUTTON_TEXT_CASES: readonly {
  id: ButtonTextCaseId;
  label: string;
}[] = [
  { id: "normal", label: "Normal" },
  { id: "uppercase", label: "UPPER" },
] as const;

export const BUTTON_SHADOWS: readonly {
  id: ButtonShadowId;
  label: string;
  css: string;
}[] = [
  { id: "none", label: "None", css: "none" },
  { id: "soft", label: "Soft", css: "0 4px 12px rgba(0, 0, 0, 0.16)" },
  { id: "medium", label: "Medium", css: "0 8px 22px rgba(0, 0, 0, 0.28)" },
  {
    id: "glow",
    label: "Glow",
    css: "0 6px 22px color-mix(in srgb, var(--color-accent, #3758f9) 45%, transparent)",
  },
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

function sizeToTokens(size?: ButtonSizeId) {
  return BUTTON_SIZES.find((s) => s.id === size) ?? BUTTON_SIZES[1];
}

function shadowToCss(shadow?: ButtonShadowId): string {
  return (BUTTON_SHADOWS.find((s) => s.id === shadow) ?? BUTTON_SHADOWS[0]).css;
}

export function resolveButtonSystem(settings: SiteSettings): ButtonSystemConfig {
  const { tokens: activeTokens } = resolveActiveTheme(settings);
  const fallbackShape: ButtonShapeId = settings.buttonShape ?? "pill";

  const surfaceText = ensureContrastColor(activeTokens.text, activeTokens.surface, 4.5);
  const surfaceAccentBorder = ensureContrastColor(
    activeTokens.accent,
    activeTokens.surface,
    3.0
  );

  const primaryDefault: SingleButtonStyle = {
    enabled: true,
    bg: activeTokens.button,
    text: computeContrastColor(activeTokens.button),
    border: activeTokens.button,
    borderWidth: 0,
    shape: fallbackShape,
    hoverAnim: "slide-arrow",
    size: "md",
    fontWeight: "600",
    textCase: "normal",
    shadow: "none",
  };

  const defaults: ButtonSystemConfig = {
    primary: primaryDefault,
    secondary: {
      enabled: true,
      bg: activeTokens.surface,
      text: surfaceText,
      border: surfaceAccentBorder,
      borderWidth: 1.5,
      shape: fallbackShape,
      hoverAnim: "rolling-text",
      size: "md",
      fontWeight: "600",
      textCase: "normal",
      shadow: "none",
    },
    tertiary: {
      enabled: true,
      bg: "transparent",
      text: activeTokens.text,
      border: activeTokens.border,
      borderWidth: 1,
      shape: fallbackShape,
      hoverAnim: "lift-glow",
      size: "sm",
      fontWeight: "600",
      textCase: "normal",
      shadow: "none",
    },
    header: {
      enabled: true,
      bg: activeTokens.button,
      text: computeContrastColor(activeTokens.button),
      border: activeTokens.button,
      borderWidth: 0,
      shape: fallbackShape,
      hoverAnim: "slide-arrow",
      size: "sm",
      fontWeight: "600",
      textCase: "normal",
      shadow: "none",
    },
    pill: {
      enabled: true,
      bg: activeTokens.surface,
      text: surfaceText,
      border: activeTokens.border,
      borderWidth: 1,
      shape: "pill",
      hoverAnim: "none",
      size: "sm",
      fontWeight: "500",
      textCase: "normal",
      shadow: "none",
    },
    icon: {
      enabled: true,
      bg: activeTokens.surface,
      text: surfaceText,
      border: activeTokens.border,
      borderWidth: 1,
      shape: "pill",
      hoverAnim: "lift-glow",
      size: "sm",
      fontWeight: "600",
      textCase: "normal",
      shadow: "none",
    },
  };

  const mergeRole = (
    base: SingleButtonStyle,
    override?: Partial<SingleButtonStyle>
  ): SingleButtonStyle => {
    const resolvedBg = override?.bg ?? base.bg;
    const effectiveBg = resolvedBg === "transparent" ? activeTokens.bg : resolvedBg;
    const candidateText = override?.text ?? base.text;
    const safeText =
      getContrastRatio(candidateText, effectiveBg) >= 3.5
        ? candidateText
        : ensureContrastColor(candidateText, effectiveBg, 4.5);

    const candidateBorder = override?.border ?? base.border;
    const bw = override?.borderWidth ?? base.borderWidth;
    const safeBorder =
      bw > 0 && candidateBorder !== "transparent" && !candidateBorder.startsWith("rgba")
        ? ensureContrastColor(candidateBorder, activeTokens.bg, 2.0)
        : candidateBorder;

    return {
      enabled: override?.enabled ?? base.enabled ?? true,
      bg: resolvedBg,
      text: safeText,
      border: safeBorder,
      borderWidth: bw,
      shape: override?.shape ?? base.shape,
      hoverAnim: override?.hoverAnim ?? base.hoverAnim,
      size: override?.size ?? base.size ?? "md",
      fontWeight: override?.fontWeight ?? base.fontWeight ?? "600",
      textCase: override?.textCase ?? base.textCase ?? "normal",
      shadow: override?.shadow ?? base.shadow ?? "none",
    };
  };

  return {
    primary: mergeRole(defaults.primary, settings.buttonSystem?.primary),
    secondary: mergeRole(defaults.secondary, settings.buttonSystem?.secondary),
    tertiary: mergeRole(defaults.tertiary, settings.buttonSystem?.tertiary),
    header: mergeRole(defaults.header, settings.buttonSystem?.header),
    pill: mergeRole(defaults.pill, settings.buttonSystem?.pill),
    icon: mergeRole(defaults.icon, settings.buttonSystem?.icon),
  };
}

export function getCanvasButtonDataAttrs(settings: SiteSettings): {
  "data-btn-primary-anim": ButtonHoverAnimId;
  "data-btn-secondary-anim": ButtonHoverAnimId;
  "data-btn-tertiary-anim": ButtonHoverAnimId;
  "data-btn-header-anim": ButtonHoverAnimId;
  "data-btn-pill-anim": ButtonHoverAnimId;
  "data-btn-icon-anim": ButtonHoverAnimId;
  "data-btn-unify-primary": "true" | "false";
  "data-btn-unify-secondary": "true" | "false";
  "data-btn-unify-tertiary": "true" | "false";
  "data-btn-unify-header": "true" | "false";
  "data-btn-unify-pill": "true" | "false";
  "data-btn-unify-icon": "true" | "false";
} {
  const sys = resolveButtonSystem(settings);
  return {
    "data-btn-primary-anim": sys.primary.hoverAnim,
    "data-btn-secondary-anim": sys.secondary.hoverAnim,
    "data-btn-tertiary-anim": sys.tertiary.hoverAnim,
    "data-btn-header-anim": sys.header.hoverAnim,
    "data-btn-pill-anim": sys.pill.hoverAnim,
    "data-btn-icon-anim": sys.icon.hoverAnim,
    "data-btn-unify-primary": sys.primary.enabled !== false ? "true" : "false",
    "data-btn-unify-secondary": sys.secondary.enabled !== false ? "true" : "false",
    "data-btn-unify-tertiary": sys.tertiary.enabled !== false ? "true" : "false",
    "data-btn-unify-header": sys.header.enabled !== false ? "true" : "false",
    "data-btn-unify-pill": sys.pill.enabled !== false ? "true" : "false",
    "data-btn-unify-icon": sys.icon.enabled !== false ? "true" : "false",
  };
}

export function buildTokenStyle(settings: SiteSettings): React.CSSProperties {
  const { mode, tokens: activeTokens } = resolveActiveTheme(settings);
  const fonts = getFontPairing(settings.fontPairingId);
  const isLight = mode === "light";
  const btnSys = resolveButtonSystem(settings);

  const primaryRadius = shapeToRadius(btnSys.primary.shape);

  // Context-aware WCAG contrast tokens for every foreground/background pairing
  const textOnSurface = ensureContrastColor(activeTokens.text, activeTokens.surface, 4.5);
  const mutedOnSurface = deriveMutedText(
    textOnSurface,
    activeTokens.surface,
    activeTokens.surface
  );
  const accentOnBg = ensureContrastColor(activeTokens.accent, activeTokens.bg, 4.5);
  const accentOnSurface = ensureContrastColor(
    activeTokens.accent,
    activeTokens.surface,
    4.5
  );
  const accentOnLight = ensureContrastColor(activeTokens.accent, "#f5f5f0", 4.5);
  const accentOnDark = ensureContrastColor(activeTokens.accent, "#0a0a0a", 4.5);

  const accentContrast = activeTokens.accentContrast;
  const accentMuted =
    accentContrast === "#000000" ? "rgba(10, 10, 10, 0.78)" : "rgba(255, 255, 255, 0.82)";
  const accentBorder =
    accentContrast === "#000000" ? "rgba(10, 10, 10, 0.22)" : "rgba(255, 255, 255, 0.26)";
  const accentTint = mixColors(activeTokens.accent, activeTokens.surface, 0.16);
  const accentTintHover = mixColors(activeTokens.accent, activeTokens.surface, 0.26);

  // Button placed on an Accent surface (e.g. Featured Pricing Card / Yellow CTA / Volt Card):
  // If Primary button fill clashes with Accent (< 3.2:1), invert to AccentContrast background so it never disappears!
  const effPrimaryBg =
    btnSys.primary.bg === "transparent" ? activeTokens.bg : btnSys.primary.bg;
  const btnClashesWithAccent = getContrastRatio(effPrimaryBg, activeTokens.accent) < 3.2;
  const btnOnAccentBg = btnClashesWithAccent ? accentContrast : btnSys.primary.bg;
  const btnOnAccentText = btnClashesWithAccent
    ? ensureContrastColor(activeTokens.accent, accentContrast, 4.5)
    : btnSys.primary.text;

  // Button placed on a Light (#f5f5f0) card surface (e.g. Heavyset Bone/Membership cards)
  const btnClashesWithLight = getContrastRatio(effPrimaryBg, "#f5f5f0") < 3.0;
  const btnOnLightBg = btnClashesWithLight ? "#0a0a0a" : btnSys.primary.bg;
  const btnOnLightText = btnClashesWithLight ? "#f5f5f0" : btnSys.primary.text;

  // Button placed on Dark photo/card (#0a0a0a) surface
  const btnClashesWithDark = getContrastRatio(effPrimaryBg, "#0a0a0a") < 3.0;
  const btnOnDarkBg = btnClashesWithDark ? "#ffffff" : btnSys.primary.bg;
  const btnOnDarkText = btnClashesWithDark ? "#0a0a0a" : btnSys.primary.text;

  const buildRoleCssVars = (roleName: ButtonVariantId, s: SingleButtonStyle) => {
    const r = shapeToRadius(s.shape);
    const sz = sizeToTokens(s.size);
    const sh = shadowToCss(s.shadow);
    return {
      [`--btn-${roleName}-bg`]: s.bg,
      [`--btn-${roleName}-text`]: s.text,
      [`--btn-${roleName}-border-color`]: s.border,
      [`--btn-${roleName}-border-width`]: `${s.borderWidth}px`,
      [`--btn-${roleName}-border`]: `${s.borderWidth}px solid ${s.border}`,
      [`--btn-${roleName}-radius`]: r,
      [`--btn-${roleName}-font-weight`]: s.fontWeight ?? "600",
      [`--btn-${roleName}-text-transform`]: s.textCase ?? "normal",
      [`--btn-${roleName}-shadow`]: sh,
      [`--btn-${roleName}-pad-y`]: sz.padY,
      [`--btn-${roleName}-pad-x`]: sz.padX,
      [`--btn-${roleName}-font-size`]: sz.fontSize,
    };
  };

  return {
    // Core ShuffleKit Global Design Tokens
    "--color-bg": activeTokens.bg,
    "--color-surface": activeTokens.surface,
    "--color-text": activeTokens.text,
    "--color-text-on-surface": textOnSurface,
    "--color-muted": activeTokens.muted,
    "--color-muted-on-surface": mutedOnSurface,
    "--color-accent": activeTokens.accent,
    "--color-accent-contrast": accentContrast,
    "--color-accent-muted": accentMuted,
    "--color-accent-border": accentBorder,
    "--color-accent-on-bg": accentOnBg,
    "--color-accent-on-surface": accentOnSurface,
    "--color-accent-on-light": accentOnLight,
    "--color-accent-on-dark": accentOnDark,
    "--color-accent-tint": accentTint,
    "--color-accent-tint-hover": accentTintHover,
    "--color-btn-bg": btnSys.primary.bg,
    "--color-btn-text": btnSys.primary.text,
    "--color-btn-border": `${btnSys.primary.borderWidth}px solid ${btnSys.primary.border}`,
    "--color-btn-on-accent-bg": btnOnAccentBg,
    "--color-btn-on-accent-text": btnOnAccentText,
    "--color-btn-on-light-bg": btnOnLightBg,
    "--color-btn-on-light-text": btnOnLightText,
    "--color-btn-on-dark-bg": btnOnDarkBg,
    "--color-btn-on-dark-text": btnOnDarkText,
    "--color-border": activeTokens.border,
    "--font-heading": fonts.headingVar,
    "--font-body": fonts.bodyVar,
    "--radius": `${settings.radius}px`,
    "--container-width": `${settings.containerWidth}px`,
    "--section-padding": `${settings.sectionPadding}px`,
    "--site-padding-x": `${Math.max(0, Math.min(140, settings.horizontalPadding ?? 32))}px`,
    "--sk-pad-x": `${Math.max(0, Math.min(140, settings.horizontalPadding ?? 32))}px`,

    // Unified 6-Role Button System (Primary / Secondary / Tertiary / Header / Pill / Icon)
    "--btn-radius": primaryRadius,
    ...buildRoleCssVars("primary", btnSys.primary),
    ...buildRoleCssVars("secondary", btnSys.secondary),
    ...buildRoleCssVars("tertiary", btnSys.tertiary),
    ...buildRoleCssVars("header", btnSys.header),
    ...buildRoleCssVars("pill", btnSys.pill),
    ...buildRoleCssVars("icon", btnSys.icon),

    // Bridge StrongX CSS Module tokens to contrast-verified ShuffleKit global tokens
    "--color-yellow": accentOnBg,
    "--color-yellow-bright": activeTokens.accent,
    "--color-yellow-hover": accentOnSurface,
    "--color-yellow-dark": activeTokens.accent,
    "--color-yellow-tint": accentTint,
    "--color-black": activeTokens.bg,
    "--color-surface-dark": activeTokens.surface,
    "--color-divider": activeTokens.border,
    "--color-dropdown-bg": activeTokens.surface,
    "--color-dropdown-border": activeTokens.border,
    "--color-white": activeTokens.text,
    "--color-off-white": activeTokens.text,
    "--color-text-light": textOnSurface,
    "--color-text-muted": mutedOnSurface,
    "--color-gray-100": textOnSurface,
    "--color-gray-200": mutedOnSurface,
    "--color-gray-300": mutedOnSurface,
    "--color-gray-400": mutedOnSurface,
    "--color-gray-500": mutedOnSurface,
    "--color-scrim-text": isLight ? "#ffffff" : activeTokens.text,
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
    "--container-max":
      (settings.containerWidth ?? 1600) >= 1560
        ? "100%"
        : `${Math.max(960, Math.min(1520, settings.containerWidth ?? 1280))}px`,
    "--sk-section-gap": `${Math.max(0, Math.min(96, settings.sectionGap ?? 0))}px`,
    "--sk-section-py": `${Math.max(36, Math.min(144, settings.sectionPadding ?? 88))}px`,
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

export const HEADER_OVERLAY_PRESETS: {
  id: "stacked" | "transparent" | "frosted-glass" | "top-scrim" | "floating-pill";
  name: string;
  hint: string;
}[] = [
  { id: "stacked", name: "Stacked Bar", hint: "Solid bar above Hero" },
  { id: "transparent", name: "Clear Overlay", hint: "Transparent directly on Hero" },
  { id: "frosted-glass", name: "Frosted Glass", hint: "Blurred glass strip on Hero" },
  { id: "top-scrim", name: "Scrim Fade", hint: "Dark gradient fade over Hero" },
  { id: "floating-pill", name: "Floating Pill", hint: "Inset glass capsule on Hero" },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  themeId: "strongx",
  fontPairingId: "strongx-display",
  buttonVariant: "primary",
  buttonShape: "pill",
  headerOverlay: "stacked",
  headerSticky: false,
  radius: 8,
  containerWidth: 1600,
  sectionPadding: 88,
  sectionGap: 0,
  sectionDivider: "none",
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

export const HEADER_HEIGHT_MAP: Record<string, number> = {
  "sx-header-1": 72,
  "sx-header-2": 68,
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
  viewportWidth: number,
  headerOverlay: SiteSettings["headerOverlay"] = "stacked"
): number {
  if (headerOverlay && headerOverlay !== "stacked") return 0;
  const visible = sections.filter((s) => !s.hidden);
  const firstHeroIdx = visible.findIndex((s) => s.sectionId.includes("hero"));
  if (firstHeroIdx <= 0) return 0;
  return visible.slice(0, firstHeroIdx).reduce((sum, s) => {
    if (s.sectionId === "sh-header-1" && viewportWidth < 1024) return sum + 76;
    if ((s.sectionId === "sx-header-1" || s.sectionId === "strongx-header-1") && viewportWidth < 900) {
      return sum + 64;
    }
    return sum + (HEADER_HEIGHT_MAP[s.sectionId] ?? 0);
  }, 0);
}
