import fs from "node:fs/promises";
import path from "node:path";
import JSZip from "jszip";
import { sanitizeSiteConfig } from "@/lib/ssrState";
import { SiteConfig, SitePage } from "@/types/shufflekit";

interface SectionMeta {
  importPath: string;
  exportName: string;
  category: string;
  propsMode: "none" | "compact";
}

export const EXPORT_SECTION_META: Record<string, SectionMeta> = {
  // Headers
  "sx-header-1": {
    importPath: "@/components/strongx/StrongXHeader",
    exportName: "StrongXHeader",
    category: "header",
    propsMode: "compact",
  },
  "sx-header-2": {
    importPath: "@/components/strongx/StrongXQuickPillsHeader",
    exportName: "StrongXQuickPillsHeader",
    category: "header",
    propsMode: "compact",
  },
  "hs-header-1": {
    importPath: "@/components/heavyset/HeavysetHeader",
    exportName: "HeavysetHeader",
    category: "header",
    propsMode: "none",
  },
  "rr-header-1": {
    importPath: "@/components/reprepublic/RrHeaderSection",
    exportName: "RrHeaderSection",
    category: "header",
    propsMode: "none",
  },
  "sh-header-1": {
    importPath: "@/components/shift/ShiftHeaderSection",
    exportName: "ShiftHeaderSection",
    category: "header",
    propsMode: "none",
  },
  "fm-header-01": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmCintraHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-02": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmPlatformHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-03": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmAiventraHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-04": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmSorbetHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-05": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmMorelleHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-06": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmVeliaHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-07": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmSpectorHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-08": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmFinveroHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-09": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmKidoliaHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-10": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmGreenShiftHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-11": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmEditoraHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-12": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmSabiHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-13": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmShadeHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-14": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmAgelHeader",
    category: "header",
    propsMode: "none",
  },
  "fm-header-15": {
    importPath: "@/components/navbars/HeaderRegistryWrappers",
    exportName: "FmNordAHeader",
    category: "header",
    propsMode: "none",
  },

  // Heroes
  "sx-hero-1": {
    importPath: "@/components/strongx/HeroSection",
    exportName: "HeroSection",
    category: "hero",
    propsMode: "none",
  },
  "hs-hero-1": {
    importPath: "@/components/heavyset/HeavysetHeroSection",
    exportName: "HeavysetHeroSection",
    category: "hero",
    propsMode: "none",
  },
  "rr-hero-1": {
    importPath: "@/components/reprepublic/RrHeroSection",
    exportName: "RrHeroSection",
    category: "hero",
    propsMode: "none",
  },
  "sh-hero-1": {
    importPath: "@/components/shift/ShiftHeroSection",
    exportName: "ShiftHeroSection",
    category: "hero",
    propsMode: "none",
  },

  // Services
  "sx-services-1": {
    importPath: "@/components/strongx/OurServices",
    exportName: "OurServices",
    category: "services",
    propsMode: "compact",
  },
  "hs-services-1": {
    importPath: "@/components/heavyset/HeavysetProgramsSection",
    exportName: "HeavysetProgramsSection",
    category: "services",
    propsMode: "none",
  },
  "rr-services-1": {
    importPath: "@/components/reprepublic/RrProgramsSection",
    exportName: "RrProgramsSection",
    category: "services",
    propsMode: "none",
  },
  "sh-services-1": {
    importPath: "@/components/shift/ShiftClassesSection",
    exportName: "ShiftClassesSection",
    category: "services",
    propsMode: "none",
  },

  // Features
  "sx-features-1": {
    importPath: "@/components/strongx/FeatureOneSection",
    exportName: "FeatureOneSection",
    category: "features",
    propsMode: "none",
  },
  "hs-features-1": {
    importPath: "@/components/heavyset/HeavysetStatsSection",
    exportName: "HeavysetStatsSection",
    category: "features",
    propsMode: "none",
  },
  "hs-features-2": {
    importPath: "@/components/heavyset/HeavysetBmiSection",
    exportName: "HeavysetBmiSection",
    category: "features",
    propsMode: "none",
  },
  "rr-features-1": {
    importPath: "@/components/reprepublic/RrExperienceSection",
    exportName: "RrExperienceSection",
    category: "features",
    propsMode: "none",
  },
  "rr-features-2": {
    importPath: "@/components/reprepublic/RrStatsMarqueeSection",
    exportName: "RrStatsMarqueeSection",
    category: "features",
    propsMode: "none",
  },
  "sh-features-1": {
    importPath: "@/components/shift/ShiftManifestoSection",
    exportName: "ShiftManifestoSection",
    category: "features",
    propsMode: "none",
  },
  "sh-features-2": {
    importPath: "@/components/shift/ShiftHoursBannerSection",
    exportName: "ShiftHoursBannerSection",
    category: "features",
    propsMode: "none",
  },
  "sh-features-3": {
    importPath: "@/components/shift/ShiftTogetherSection",
    exportName: "ShiftTogetherSection",
    category: "features",
    propsMode: "none",
  },

  // Transformations
  "sx-transformations-1": {
    importPath: "@/components/strongx/BodyTransformSection",
    exportName: "BodyTransformSection",
    category: "transformations",
    propsMode: "compact",
  },
  "rr-transformations-1": {
    importPath: "@/components/reprepublic/RrProcessSection",
    exportName: "RrProcessSection",
    category: "transformations",
    propsMode: "none",
  },
  "sh-transformations-1": {
    importPath: "@/components/shift/ShiftTimetableSection",
    exportName: "ShiftTimetableSection",
    category: "transformations",
    propsMode: "none",
  },

  // Trainers
  "sx-trainers-1": {
    importPath: "@/components/strongx/ExpertTrainersSection",
    exportName: "ExpertTrainersSection",
    category: "trainers",
    propsMode: "none",
  },
  "hs-trainers-1": {
    importPath: "@/components/heavyset/HeavysetCoachesSection",
    exportName: "HeavysetCoachesSection",
    category: "trainers",
    propsMode: "none",
  },
  "sh-trainers-1": {
    importPath: "@/components/shift/ShiftTrainersSection",
    exportName: "ShiftTrainersSection",
    category: "trainers",
    propsMode: "none",
  },

  // Branches
  "sx-branches-1": {
    importPath: "@/components/strongx/AllBranchesSection",
    exportName: "AllBranchesSection",
    category: "branches",
    propsMode: "none",
  },
  "rr-branches-1": {
    importPath: "@/components/reprepublic/RrGymClubsSection",
    exportName: "RrGymClubsSection",
    category: "branches",
    propsMode: "none",
  },
  "sh-branches-1": {
    importPath: "@/components/shift/ShiftZonesSection",
    exportName: "ShiftZonesSection",
    category: "branches",
    propsMode: "none",
  },

  // Testimonials
  "sx-testimonials-1": {
    importPath: "@/components/strongx/TestimonialsSection",
    exportName: "TestimonialsSection",
    category: "testimonials",
    propsMode: "none",
  },
  "hs-testimonials-1": {
    importPath: "@/components/heavyset/HeavysetReviewsSection",
    exportName: "HeavysetReviewsSection",
    category: "testimonials",
    propsMode: "none",
  },
  "rr-testimonials-1": {
    importPath: "@/components/reprepublic/RrTestimonialsSection",
    exportName: "RrTestimonialsSection",
    category: "testimonials",
    propsMode: "none",
  },
  "sh-testimonials-1": {
    importPath: "@/components/shift/ShiftQuoteSection",
    exportName: "ShiftQuoteSection",
    category: "testimonials",
    propsMode: "none",
  },

  // Pricing
  "sx-pricing-1": {
    importPath: "@/components/strongx/PricingSection",
    exportName: "PricingSection",
    category: "pricing",
    propsMode: "none",
  },
  "hs-pricing-1": {
    importPath: "@/components/heavyset/HeavysetMembershipSection",
    exportName: "HeavysetMembershipSection",
    category: "pricing",
    propsMode: "none",
  },
  "sh-pricing-1": {
    importPath: "@/components/shift/ShiftPricingSection",
    exportName: "ShiftPricingSection",
    category: "pricing",
    propsMode: "none",
  },

  // FAQ
  "sx-faq-1": {
    importPath: "@/components/strongx/FaqSection",
    exportName: "FaqSection",
    category: "faq",
    propsMode: "none",
  },
  "hs-faq-1": {
    importPath: "@/components/heavyset/HeavysetFaqSection",
    exportName: "HeavysetFaqSection",
    category: "faq",
    propsMode: "none",
  },
  "rr-faq-1": {
    importPath: "@/components/reprepublic/RrFaqSection",
    exportName: "RrFaqSection",
    category: "faq",
    propsMode: "none",
  },
  "sh-faq-1": {
    importPath: "@/components/shift/ShiftFaqSection",
    exportName: "ShiftFaqSection",
    category: "faq",
    propsMode: "none",
  },

  // CTA
  "sx-cta-1": {
    importPath: "@/components/strongx/TrialSignupSection",
    exportName: "TrialSignupSection",
    category: "cta",
    propsMode: "none",
  },
  "hs-cta-1": {
    importPath: "@/components/heavyset/HeavysetCtaSection",
    exportName: "HeavysetCtaSection",
    category: "cta",
    propsMode: "none",
  },
  "rr-cta-1": {
    importPath: "@/components/reprepublic/RrBlogCtaSection",
    exportName: "RrBlogCtaSection",
    category: "cta",
    propsMode: "none",
  },
  "sh-cta-1": {
    importPath: "@/components/shift/ShiftJoinCtaSection",
    exportName: "ShiftJoinCtaSection",
    category: "cta",
    propsMode: "none",
  },

  // Footers
  "sx-footer-1": {
    importPath: "@/components/strongx/Footer",
    exportName: "Footer",
    category: "footer",
    propsMode: "none",
  },
  "hs-footer-1": {
    importPath: "@/components/heavyset/HeavysetFooterSection",
    exportName: "HeavysetFooterSection",
    category: "footer",
    propsMode: "none",
  },
  "rr-footer-1": {
    importPath: "@/components/reprepublic/RrFooterSection",
    exportName: "RrFooterSection",
    category: "footer",
    propsMode: "none",
  },
  "sh-footer-1": {
    importPath: "@/components/shift/ShiftFooterSection",
    exportName: "ShiftFooterSection",
    category: "footer",
    propsMode: "none",
  },
};

function resolvePagesForExport(config: SiteConfig): SitePage[] {
  if (config.pages && config.pages.length > 0) {
    const activePageId = config.pages.some((p) => p.id === config.activePageId)
      ? (config.activePageId as string)
      : config.pages[0].id;
    return config.pages.map((p) =>
      p.id === activePageId ? { ...p, sections: config.sections } : p
    );
  }
  return [
    {
      id: "page_index",
      filename: "index.html",
      sections: config.sections,
    },
  ];
}

function pageFilenameToRouteSegments(filename: string): string[] {
  const cleaned = filename
    .trim()
    .replace(/\.html?$/i, "")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();
  if (!cleaned || cleaned === "index") return [];
  return cleaned
    .split("/")
    .map((seg) => seg.replace(/[^a-z0-9-_]+/g, "-").replace(/^-+|-+$/g, ""))
    .filter(Boolean);
}

export function slugifyProjectName(name: string): string {
  const s = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || "shufflekit-nextjs-site";
}

async function resolveExistingSourceFile(
  rootDir: string,
  relNoExtOrWithExt: string
): Promise<string | null> {
  const normalized = relNoExtOrWithExt.replace(/\\/g, "/");
  const candidates = [
    normalized,
    `${normalized}.tsx`,
    `${normalized}.ts`,
    `${normalized}.css`,
    `${normalized}/index.tsx`,
    `${normalized}/index.ts`,
  ];
  for (const cand of candidates) {
    const full = path.join(rootDir, cand);
    try {
      const st = await fs.stat(full);
      if (st.isFile()) return cand;
    } catch {
      // continue
    }
  }
  return null;
}

function extractLocalSpecifiers(source: string): string[] {
  const specifiers = new Set<string>();
  const importRe = /(?:import|export)\s+(?:[^"']*?\s+from\s+)?["']([^"']+)["']/g;
  const sideEffectRe = /^\s*import\s+["']([^"']+)["']/gm;
  let m: RegExpExecArray | null;
  while ((m = importRe.exec(source)) !== null) {
    if (m[1].startsWith("./") || m[1].startsWith("../") || m[1].startsWith("@/")) {
      specifiers.add(m[1]);
    }
  }
  while ((m = sideEffectRe.exec(source)) !== null) {
    if (m[1].startsWith("./") || m[1].startsWith("../") || m[1].startsWith("@/")) {
      specifiers.add(m[1]);
    }
  }
  return Array.from(specifiers);
}

function extractExternalPackages(source: string): string[] {
  const pkgs = new Set<string>();
  const importRe = /(?:import|export)\s+(?:[^"']*?\s+from\s+)?["']([^"']+)["']/g;
  let m: RegExpExecArray | null;
  while ((m = importRe.exec(source)) !== null) {
    const spec = m[1];
    if (
      spec.startsWith("./") ||
      spec.startsWith("../") ||
      spec.startsWith("@/") ||
      spec.startsWith("next/") ||
      spec === "next" ||
      spec === "react" ||
      spec === "react-dom"
    ) {
      continue;
    }
    if (spec.startsWith("@")) {
      const parts = spec.split("/");
      if (parts.length >= 2) pkgs.add(`${parts[0]}/${parts[1]}`);
    } else {
      pkgs.add(spec.split("/")[0]);
    }
  }
  return Array.from(pkgs);
}

function extractPublicAssetPaths(text: string): string[] {
  const found = new Set<string>();
  const assetRe = /["'`](\/(?:images|videos|icons|assets)\/[^"'`\s)]+\.(?:png|jpg|jpeg|webp|svg|mp4|webm|gif|ico))["'`]/gi;
  let m: RegExpExecArray | null;
  while ((m = assetRe.exec(text)) !== null) {
    found.add(m[1]);
  }
  return Array.from(found);
}

function generateExportedSectionRegistry(usedSectionIds: string[]): string {
  const uniqueIds = Array.from(new Set(usedSectionIds)).filter(
    (id) => Boolean(EXPORT_SECTION_META[id])
  );

  // Group imports by importPath
  const importsByPath = new Map<string, Set<string>>();
  for (const id of uniqueIds) {
    const meta = EXPORT_SECTION_META[id];
    const set = importsByPath.get(meta.importPath) ?? new Set<string>();
    set.add(meta.exportName);
    importsByPath.set(meta.importPath, set);
  }

  const importLines: string[] = [];
  for (const [impPath, names] of importsByPath.entries()) {
    importLines.push(
      `import { ${Array.from(names).sort().join(", ")} } from "${impPath}";`
    );
  }

  const entryLines = uniqueIds.map((id) => {
    const meta = EXPORT_SECTION_META[id];
    const renderBody =
      meta.propsMode === "compact"
        ? `({ compact }) => React.createElement(${meta.exportName}, { compact })`
        : `() => React.createElement(${meta.exportName})`;
    return `  "${id}": {
    id: "${id}",
    category: "${meta.category}",
    component: ${renderBody},
  },`;
  });

  return `"use client";

import React from "react";
import type { SectionCategory, SectionComponentProps } from "@/types/shufflekit";
${importLines.join("\n")}

export interface ExportedSectionEntry {
  id: string;
  category: SectionCategory;
  component: React.ComponentType<SectionComponentProps>;
}

const SECTION_MAP: Record<string, ExportedSectionEntry> = {
${entryLines.join("\n")}
};

export function getSectionById(id: string): ExportedSectionEntry | undefined {
  return SECTION_MAP[id];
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
`;
}

function generatePageRendererSource(): string {
  return `"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import {
  buildTokenStyle,
  computeHeroHeaderOffset,
  getCanvasButtonDataAttrs,
} from "@/lib/tokens";
import { getSectionById, getSectionCurtainMeta } from "@/registry/sectionRegistry";
import { CanvasScrollProvider } from "@/components/canvas/CanvasScrollContext";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import { MotionWrapper } from "@/components/sections/MotionWrapper";

export function PageRenderer({ pageId }: { pageId?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(1440);

  useEffect(() => {
    const updateWidth = () => {
      setViewportWidth(window.innerWidth || 1440);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const targetPage = useMemo(() => {
    if (siteConfig.pages && siteConfig.pages.length > 0) {
      if (pageId) {
        const match = siteConfig.pages.find((p) => p.id === pageId);
        if (match) return match;
      }
      return siteConfig.pages[0];
    }
    return {
      id: "page_index",
      filename: "index.html",
      sections: siteConfig.sections,
    };
  }, [pageId]);

  const visibleSections = useMemo(
    () => targetPage.sections.filter((s) => !s.hidden),
    [targetPage.sections]
  );

  const tokenStyle = useMemo(() => {
    const base = buildTokenStyle(siteConfig.settings);
    return {
      ...base,
      "--container-max": "100%",
      "--container-width": \`\${siteConfig.settings.containerWidth}px\`,
    } as React.CSSProperties;
  }, []);

  const overlayMode = siteConfig.settings.headerOverlay ?? "stacked";
  const hasOverlayHeader = useMemo(() => {
    if (overlayMode === "stacked" || visibleSections.length < 2) return false;
    return getSectionById(visibleSections[0].sectionId)?.category === "header";
  }, [overlayMode, visibleSections]);

  const heroHeaderOffset = useMemo(
    () =>
      computeHeroHeaderOffset(
        visibleSections,
        viewportWidth,
        hasOverlayHeader ? overlayMode : "stacked"
      ),
    [visibleSections, viewportWidth, hasOverlayHeader, overlayMode]
  );

  const isMobile = viewportWidth < 640;
  const compact = viewportWidth < 900;
  const headerSticky = siteConfig.settings.headerSticky ?? false;

  const renderSectionItem = (
    sec: (typeof visibleSections)[number],
    idx: number,
    overlaidRole?: "header" | "hero",
    extraStyle?: React.CSSProperties
  ) => {
    const entry = getSectionById(sec.sectionId);
    if (!entry) return null;
    const SectionComp = entry.component;

    const precedingRr =
      headerSticky &&
      !hasOverlayHeader &&
      visibleSections.slice(0, idx).some((s) => s.sectionId === "rr-header-1");
    const precedingHs =
      headerSticky &&
      !hasOverlayHeader &&
      visibleSections
        .slice(0, idx)
        .some(
          (s) =>
            s.sectionId === "sx-header-1" ||
            s.sectionId === "sx-header-2" ||
            s.sectionId === "hs-header-1" ||
            s.sectionId === "sh-header-1" ||
            s.sectionId.startsWith("fm-header-")
        );
    const stickyHeaderHeight = precedingRr ? 64 : precedingHs ? 72 : 0;

    const prevSec = idx > 0 ? visibleSections[idx - 1] : null;
    const prevEntry = prevSec ? getSectionById(prevSec.sectionId) : undefined;
    const curtain = getSectionCurtainMeta(
      sec.sectionId,
      idx,
      stickyHeaderHeight,
      headerSticky
    );
    const prevCurtain = prevSec
      ? getSectionCurtainMeta(
          prevSec.sectionId,
          idx - 1,
          stickyHeaderHeight,
          headerSticky
        )
      : null;

    const allowSectionGap =
      idx > 0 &&
      entry.category !== "header" &&
      prevEntry?.category !== "header" &&
      curtain.role === "normal" &&
      prevCurtain?.role === "normal";

    return (
      <MotionWrapper
        key={\`\${sec.uid}-\${sec.sectionId}\`}
        id={\`sec-\${sec.uid}\`}
        textAnimation={siteConfig.settings.textAnimation}
        elementsAnimation={siteConfig.settings.elementsAnimation}
        sectionAnimation={siteConfig.settings.sectionAnimation}
        replayKey={0}
        immediate={idx <= 1}
        opaqueShell={curtain.role === "normal"}
        overlaidRole={overlaidRole}
        allowSectionGap={allowSectionGap}
        density={sec.paddingScale ?? "normal"}
        sectionCategory={entry.category}
        style={{
          ...curtain.style,
          ...extraStyle,
        }}
      >
        <SectionComp
          content={siteConfig.content}
          compact={compact}
          isMobile={isMobile}
          paddingScale={sec.paddingScale}
        />
      </MotionWrapper>
    );
  };

  return (
    <div
      ref={containerRef}
      {...getCanvasButtonDataAttrs(siteConfig.settings)}
      data-header-overlay={hasOverlayHeader ? overlayMode : "stacked"}
      data-header-sticky={headerSticky ? "true" : "false"}
      data-sk-divider={siteConfig.settings.sectionDivider ?? "none"}
      data-sk-custom-py={siteConfig.settings.sectionPadding !== 88 ? "true" : undefined}
      className="sk-canvas min-h-screen w-full overflow-x-clip"
      style={
        {
          backgroundColor: "var(--color-bg, #000000)",
          "--sk-stage-h": "100vh",
          "--sk-header-h": \`\${heroHeaderOffset}px\`,
          containerType: "inline-size",
          containerName: "sk-viewport",
          ...tokenStyle,
        } as React.CSSProperties
      }
    >
      <SiteConfigProvider content={siteConfig.content} settings={siteConfig.settings}>
        <CanvasScrollProvider scrollContainerRef={containerRef} zoomScale={1}>
          {hasOverlayHeader && visibleSections.length >= 2 ? (
            <div className="relative grid grid-cols-1">
              <div style={{ gridRow: 1, gridColumn: 1 }} className="min-w-0">
                {renderSectionItem(visibleSections[1], 1, "hero")}
                {visibleSections
                  .slice(2)
                  .map((sec, offset) => renderSectionItem(sec, offset + 2))}
              </div>
              {renderSectionItem(visibleSections[0], 0, "header", {
                gridRow: 1,
                gridColumn: 1,
                alignSelf: "start",
                position: headerSticky ? "sticky" : "relative",
                top: 0,
                zIndex: 46,
              })}
            </div>
          ) : (
            visibleSections.map((sec, idx) => renderSectionItem(sec, idx))
          )}
        </CanvasScrollProvider>
      </SiteConfigProvider>
    </div>
  );
}
`;
}

function generateLayoutSource(
  rawLayout: string,
  siteName: string,
  tagline: string
): string {
  const safeTitle = JSON.stringify(siteName || "ShuffleKit Next.js Site");
  const safeDesc = JSON.stringify(
    tagline || "Exported Next.js TypeScript website built with ShuffleKit."
  );

  return rawLayout.replace(
    /export const metadata: Metadata = \{[\s\S]*?\};/,
    `export const metadata: Metadata = {
  title: ${safeTitle},
  description: ${safeDesc},
};`
  );
}

function generatePackageJson(
  projectSlug: string,
  rootPkg: {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  },
  detectedPackages: Set<string>
): string {
  const deps: Record<string, string> = {};
  const allRootDeps = rootPkg.dependencies ?? {};

  const coreDeps = ["next", "react", "react-dom"];
  for (const pkg of coreDeps) {
    if (allRootDeps[pkg]) deps[pkg] = allRootDeps[pkg];
  }
  for (const pkg of Array.from(detectedPackages).sort()) {
    if (allRootDeps[pkg]) {
      deps[pkg] = allRootDeps[pkg];
    }
  }

  const devDeps: Record<string, string> = {};
  const rootDevDeps = rootPkg.devDependencies ?? {};
  for (const pkg of [
    "@types/node",
    "@types/react",
    "@types/react-dom",
    "autoprefixer",
    "eslint",
    "eslint-config-next",
    "postcss",
    "tailwindcss",
    "typescript",
  ]) {
    if (rootDevDeps[pkg]) devDeps[pkg] = rootDevDeps[pkg];
  }

  return JSON.stringify(
    {
      name: projectSlug,
      version: "1.0.0",
      private: true,
      scripts: {
        dev: "next dev",
        build: "next build",
        start: "next start",
        lint: "next lint",
      },
      dependencies: deps,
      devDependencies: devDeps,
    },
    null,
    2
  );
}

function generateReadme(siteName: string, pages: SitePage[]): string {
  const pageList = pages
    .map((p) => {
      const segs = pageFilenameToRouteSegments(p.filename);
      const route = segs.length === 0 ? "/" : `/${segs.join("/")}`;
      return `- \`${route}\` (${p.sections.filter((s) => !s.hidden).length} sections)`;
    })
    .join("\n");

  return `# ${siteName}

Exported **Next.js (App Router + TypeScript TSX)** project generated by ShuffleKit.

## Pages Included
${pageList}

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

\`\`\`bash
npm run build
npm run start
\`\`\`
`;
}

export interface ExportNextJsSummary {
  filename: string;
  buffer: Buffer;
  fileCount: number;
  pageCount: number;
  sectionCount: number;
}

export async function buildNextJsZipArchive(
  rawConfig: SiteConfig,
  projectName?: string
): Promise<ExportNextJsSummary> {
  const rootDir = process.cwd();
  const sanitized = sanitizeSiteConfig(rawConfig, (id) =>
    Boolean(EXPORT_SECTION_META[id])
  );
  const pages = resolvePagesForExport(sanitized);

  const usedSectionIds = Array.from(
    new Set(
      pages.flatMap((p) => p.sections.filter((s) => !s.hidden).map((s) => s.sectionId))
    )
  ).filter((id) => Boolean(EXPORT_SECTION_META[id]));

  if (usedSectionIds.length === 0) {
    throw new Error("No visible sections to export. Add at least one section first.");
  }

  const zip = new JSZip();
  const effectiveName = (projectName || sanitized.content.siteName || "shufflekit-site").trim();
  const projectSlug = slugifyProjectName(effectiveName);

  // Seed files that must be traced for local imports & assets
  const seedFiles = new Set<string>([
    "src/types/shufflekit.ts",
    "src/lib/tokens.ts",
    "src/context/LanguageContext.tsx",
    "src/context/SiteConfigContext.tsx",
    "src/components/canvas/CanvasScrollContext.tsx",
    "src/components/sections/AnimatedWords.tsx",
    "src/components/sections/MotionWrapper.tsx",
  ]);

  for (const id of usedSectionIds) {
    const meta = EXPORT_SECTION_META[id];
    const rel = meta.importPath.replace(/^@\//, "src/");
    const resolved = await resolveExistingSourceFile(rootDir, rel);
    if (resolved) seedFiles.add(resolved);
  }

  // BFS transitive closure of all local imports
  const visitedFiles = new Map<string, string>();
  const queue = Array.from(seedFiles);
  const externalPackages = new Set<string>();
  const publicAssets = new Set<string>();

  while (queue.length > 0) {
    const relPath = queue.shift()!;
    if (visitedFiles.has(relPath)) continue;

    const absPath = path.join(rootDir, relPath);
    let content: string;
    try {
      content = await fs.readFile(absPath, "utf8");
    } catch {
      continue;
    }

    visitedFiles.set(relPath, content);

    for (const pkg of extractExternalPackages(content)) {
      externalPackages.add(pkg);
    }
    for (const asset of extractPublicAssetPaths(content)) {
      publicAssets.add(asset);
    }

    if (!relPath.endsWith(".css")) {
      const specs = extractLocalSpecifiers(content);
      const baseDir = path.dirname(relPath);
      for (const spec of specs) {
        let targetRel: string;
        if (spec.startsWith("@/")) {
          targetRel = spec.replace(/^@\//, "src/");
        } else {
          targetRel = path.posix.normalize(path.posix.join(baseDir, spec));
        }
        const resolved = await resolveExistingSourceFile(rootDir, targetRel);
        if (resolved && !visitedFiles.has(resolved)) {
          queue.push(resolved);
        }
      }
    }
  }

  // Special case: HeaderRegistryWrappers imports all Navbar01..15; keep them all cleanly resolved (BFS already handles it),
  // or if HeaderRegistryWrappers was included, its Navbar imports are already in visitedFiles.

  // Also scan siteConfig JSON for any custom /images /videos /icons /assets URLs
  const configJson = JSON.stringify(sanitized);
  for (const asset of extractPublicAssetPaths(configJson)) {
    publicAssets.add(asset);
  }

  // Write all traced source files into zip
  for (const [relPath, content] of visitedFiles.entries()) {
    zip.file(relPath, content);
  }

  // Write tailored sectionRegistry.ts
  zip.file(
    "src/registry/sectionRegistry.ts",
    generateExportedSectionRegistry(usedSectionIds)
  );

  // Write baked siteConfig.ts
  const normalizedExportConfig: SiteConfig = {
    ...sanitized,
    pages,
    activePageId: pages[0]?.id,
    sections: pages[0]?.sections ?? sanitized.sections,
  };
  zip.file(
    "src/data/siteConfig.ts",
    `import type { SiteConfig } from "@/types/shufflekit";\n\nexport const siteConfig: SiteConfig = ${JSON.stringify(
      normalizedExportConfig,
      null,
      2
    )};\n`
  );

  // Write PageRenderer.tsx
  zip.file("src/components/PageRenderer.tsx", generatePageRendererSource());

  // Determine index page & additional pages
  const indexPage =
    pages.find((p) => pageFilenameToRouteSegments(p.filename).length === 0) ??
    pages[0];

  zip.file(
    "src/app/page.tsx",
    `import { PageRenderer } from "@/components/PageRenderer";\n\nexport default function HomePage() {\n  return <PageRenderer pageId=${JSON.stringify(
      indexPage.id
    )} />;\n}\n`
  );

  const generatedRoutes = new Set<string>(["/"]);
  for (const p of pages) {
    if (p.id === indexPage.id) continue;
    const segments = pageFilenameToRouteSegments(p.filename);
    if (segments.length === 0) continue;
    const routeKey = `/${segments.join("/")}`;
    if (generatedRoutes.has(routeKey)) continue;
    generatedRoutes.add(routeKey);

    zip.file(
      `src/app/${segments.join("/")}/page.tsx`,
      `import { PageRenderer } from "@/components/PageRenderer";\n\nexport default function Page() {\n  return <PageRenderer pageId=${JSON.stringify(
        p.id
      )} />;\n}\n`
    );
  }

  // Layout & globals.css
  const rawLayout = await fs.readFile(path.join(rootDir, "src/app/layout.tsx"), "utf8");
  zip.file(
    "src/app/layout.tsx",
    generateLayoutSource(rawLayout, effectiveName, sanitized.content.tagline)
  );

  const rawGlobalsCss = await fs.readFile(
    path.join(rootDir, "src/app/globals.css"),
    "utf8"
  );
  zip.file("src/app/globals.css", rawGlobalsCss);

  // Config files
  const rootPkgRaw = await fs.readFile(path.join(rootDir, "package.json"), "utf8");
  const rootPkg = JSON.parse(rootPkgRaw) as {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };

  zip.file(
    "package.json",
    generatePackageJson(projectSlug, rootPkg, externalPackages)
  );

  for (const cfgFile of [
    "next.config.ts",
    "tsconfig.json",
    "tailwind.config.ts",
    "postcss.config.mjs",
    "eslint.config.mjs",
  ]) {
    try {
      const cfgContent = await fs.readFile(path.join(rootDir, cfgFile), "utf8");
      zip.file(cfgFile, cfgContent);
    } catch {
      // optional
    }
  }

  zip.file(
    ".gitignore",
    `# dependencies\n/node_modules\n/.pnp\n.pnp.*\n\n# next.js\n/.next/\n/out/\n\n# production\n/build\n\n# misc\n.DS_Store\n*.pem\nnpm-debug.log*\n.env*.local\n.vercel\n*.tsbuildinfo\nnext-env.d.ts\n`
  );
  zip.file("README.md", generateReadme(effectiveName, pages));

  // Copy fonts (used by layout.tsx & globals.css)
  try {
    const fontFiles = await fs.readdir(path.join(rootDir, "public/fonts"));
    for (const f of fontFiles) {
      const full = path.join(rootDir, "public/fonts", f);
      const st = await fs.stat(full);
      if (st.isFile()) {
        zip.file(`public/fonts/${f}`, await fs.readFile(full));
      }
    }
  } catch {
    // ignore
  }

  // Copy favicon if present
  try {
    const fav = await fs.readFile(path.join(rootDir, "public/favicon.ico"));
    zip.file("public/favicon.ico", fav);
  } catch {
    // ignore
  }

  // Copy referenced public assets
  for (const assetWebPath of publicAssets) {
    const relPublic = assetWebPath.replace(/^\/+/, "");
    const absPublic = path.join(rootDir, "public", relPublic);
    try {
      const st = await fs.stat(absPublic);
      if (st.isFile()) {
        zip.file(`public/${relPublic}`, await fs.readFile(absPublic));
      }
    } catch {
      // ignore missing optional asset
    }
  }

  const buffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  const totalSections = pages.reduce(
    (sum, p) => sum + p.sections.filter((s) => !s.hidden).length,
    0
  );

  return {
    filename: `${projectSlug}-nextjs-tsx.zip`,
    buffer,
    fileCount: Object.keys(zip.files).length,
    pageCount: pages.length,
    sectionCount: totalSections,
  };
}
