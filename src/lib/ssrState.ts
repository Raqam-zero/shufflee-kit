import {
  DEFAULT_SITE_CONFIG,
  DEFAULT_SITE_SETTINGS,
  getFontPairing,
  getStrongXAnimation,
  getThemePreset,
} from "@/lib/tokens";
import {
  DevicePreset,
  EditorThemeMode,
  PageSectionInstance,
  SiteConfig,
  SiteSettings,
} from "@/types/shufflekit";

export const SSR_STATE_COOKIE = "shufflekit_ssr_state";

export interface InitialEditorSnapshot {
  editorTheme: EditorThemeMode;
  device: DevicePreset;
  config: SiteConfig;
}

type CompactSectionTuple = [
  uid: string,
  sectionId: string,
  locked: 0 | 1,
  hidden: 0 | 1,
  paddingScale: "" | "compact" | "normal" | "spacious",
];

interface CompactCookiePayload {
  t: EditorThemeMode;
  d: DevicePreset;
  s: CompactSectionTuple[];
  cfg: Partial<SiteSettings>;
}

export function sanitizeSiteConfig(
  rawConfig: SiteConfig,
  isValidSection: (sectionId: string) => boolean = (id) => id.trim().length > 0
): SiteConfig {
  const validSections = (rawConfig.sections ?? []).filter((s) =>
    isValidSection(s.sectionId)
  );
  const validPages = Array.isArray(rawConfig.pages)
    ? rawConfig.pages
        .filter((p) => p && typeof p.id === "string" && typeof p.filename === "string")
        .map((p) => ({
          id: p.id,
          filename: p.filename.trim().replace(/\.html?$/i, "") || "index",
          sections: (p.sections ?? []).filter((s) => isValidSection(s.sectionId)),
        }))
    : undefined;
  const activePageId =
    validPages && validPages.length > 0
      ? validPages.some((p) => p.id === rawConfig.activePageId)
        ? rawConfig.activePageId
        : validPages[0].id
      : undefined;
  const syncedSections =
    validPages && activePageId
      ? (validPages.find((p) => p.id === activePageId)?.sections ?? validSections)
      : validSections;

  return {
    ...DEFAULT_SITE_CONFIG,
    ...rawConfig,
    sections: syncedSections,
    ...(validPages && validPages.length > 0 ? { pages: validPages, activePageId } : {}),
    settings: {
      ...DEFAULT_SITE_SETTINGS,
      ...(rawConfig.settings ?? {}),
      themeId: getThemePreset(rawConfig.settings?.themeId ?? DEFAULT_SITE_SETTINGS.themeId).id,
      fontPairingId: getFontPairing(
        rawConfig.settings?.fontPairingId ?? DEFAULT_SITE_SETTINGS.fontPairingId
      ).id,
      buttonVariant:
        rawConfig.settings?.buttonVariant === "secondary" ||
        rawConfig.settings?.buttonVariant === "tertiary"
          ? rawConfig.settings.buttonVariant
          : "primary",
      buttonShape:
        rawConfig.settings?.buttonShape === "rounded" ||
        rawConfig.settings?.buttonShape === "sharp"
          ? rawConfig.settings.buttonShape
          : "pill",
      buttonSystem: rawConfig.settings?.buttonSystem,
      headerOverlay:
        rawConfig.settings?.headerOverlay === "transparent" ||
        rawConfig.settings?.headerOverlay === "frosted-glass" ||
        rawConfig.settings?.headerOverlay === "top-scrim" ||
        rawConfig.settings?.headerOverlay === "floating-pill"
          ? rawConfig.settings.headerOverlay
          : "stacked",
      headerSticky:
        typeof rawConfig.settings?.headerSticky === "boolean"
          ? rawConfig.settings.headerSticky
          : DEFAULT_SITE_SETTINGS.headerSticky,
      textAnimation: getStrongXAnimation(
        rawConfig.settings?.textAnimation ?? DEFAULT_SITE_SETTINGS.textAnimation
      ),
      elementsAnimation: getStrongXAnimation(
        rawConfig.settings?.elementsAnimation ?? DEFAULT_SITE_SETTINGS.elementsAnimation
      ),
      sectionAnimation: getStrongXAnimation(
        rawConfig.settings?.sectionAnimation ?? DEFAULT_SITE_SETTINGS.sectionAnimation
      ),
      horizontalPadding:
        typeof rawConfig.settings?.horizontalPadding === "number" &&
        Number.isFinite(rawConfig.settings.horizontalPadding)
          ? Math.max(0, Math.min(140, Math.round(rawConfig.settings.horizontalPadding)))
          : DEFAULT_SITE_SETTINGS.horizontalPadding,
      sectionGap:
        typeof rawConfig.settings?.sectionGap === "number" &&
        Number.isFinite(rawConfig.settings.sectionGap)
          ? Math.max(0, Math.min(96, Math.round(rawConfig.settings.sectionGap)))
          : DEFAULT_SITE_SETTINGS.sectionGap,
      sectionPadding:
        typeof rawConfig.settings?.sectionPadding === "number" &&
        Number.isFinite(rawConfig.settings.sectionPadding)
          ? Math.max(36, Math.min(144, Math.round(rawConfig.settings.sectionPadding)))
          : DEFAULT_SITE_SETTINGS.sectionPadding,
      containerWidth:
        typeof rawConfig.settings?.containerWidth === "number" &&
        Number.isFinite(rawConfig.settings.containerWidth)
          ? Math.max(960, Math.min(1680, Math.round(rawConfig.settings.containerWidth)))
          : DEFAULT_SITE_SETTINGS.containerWidth,
      sectionDivider:
        rawConfig.settings?.sectionDivider === "hairline" ||
        rawConfig.settings?.sectionDivider === "framed"
          ? rawConfig.settings.sectionDivider
          : "none",
    },
  };
}

export function serializeSnapshotForCookie(snap: InitialEditorSnapshot): string {
  const payload: CompactCookiePayload = {
    t: snap.editorTheme === "dark" ? "dark" : "light",
    d: snap.device,
    s: snap.config.sections.map((sec) => [
      sec.uid,
      sec.sectionId,
      sec.locked ? 1 : 0,
      sec.hidden ? 1 : 0,
      sec.paddingScale ?? "",
    ]),
    cfg: {
      themeId: snap.config.settings.themeId,
      customTheme: snap.config.settings.customTheme,
      fontPairingId: snap.config.settings.fontPairingId,
      buttonVariant: snap.config.settings.buttonVariant,
      buttonShape: snap.config.settings.buttonShape,
      buttonSystem: snap.config.settings.buttonSystem,
      headerOverlay: snap.config.settings.headerOverlay,
      horizontalPadding: snap.config.settings.horizontalPadding,
      textAnimation: snap.config.settings.textAnimation,
      elementsAnimation: snap.config.settings.elementsAnimation,
      sectionAnimation: snap.config.settings.sectionAnimation,
    },
  };
  return encodeURIComponent(JSON.stringify(payload));
}

export function parseSnapshotCookie(raw: string | undefined): InitialEditorSnapshot | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Partial<CompactCookiePayload>;
    if (!parsed || typeof parsed !== "object") return null;

    const editorTheme: EditorThemeMode = parsed.t === "dark" ? "dark" : "light";
    const device: DevicePreset =
      parsed.d === "large" ||
      parsed.d === "desktop" ||
      parsed.d === "tablet" ||
      parsed.d === "mobile"
        ? parsed.d
        : "desktop";

    const sections: PageSectionInstance[] = Array.isArray(parsed.s)
      ? parsed.s
          .filter(
            (item): item is CompactSectionTuple =>
              Array.isArray(item) &&
              typeof item[0] === "string" &&
              typeof item[1] === "string" &&
              item[1].trim().length > 0
          )
          .map((item) => ({
            uid: item[0],
            sectionId: item[1],
            locked: item[2] === 1,
            hidden: item[3] === 1,
            ...(item[4] === "compact" || item[4] === "normal" || item[4] === "spacious"
              ? { paddingScale: item[4] }
              : {}),
          }))
      : [];

    const config = sanitizeSiteConfig({
      ...DEFAULT_SITE_CONFIG,
      sections,
      settings: {
        ...DEFAULT_SITE_SETTINGS,
        ...(parsed.cfg ?? {}),
      },
    });

    return { editorTheme, device, config };
  } catch {
    return null;
  }
}
