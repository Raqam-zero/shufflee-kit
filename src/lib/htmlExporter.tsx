"use client";

import React from "react";
import { createRoot } from "react-dom/client";
import { SectionDataProvider, SiteConfigProvider } from "@/context/SiteConfigContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { CanvasScrollProvider } from "@/components/canvas/CanvasScrollContext";
import { MotionWrapper } from "@/components/sections/MotionWrapper";
import {
  getSectionById,
  getSectionCurtainMeta,
} from "@/registry/sectionRegistry";
import { resolveConfigPages } from "@/store/useEditorStore";
import {
  buildTokenStyle,
  computeHeroHeaderOffset,
  getCanvasButtonDataAttrs,
} from "@/lib/tokens";
import {
  matchHeaderClickToPage,
  normalizePageSlug,
} from "@/lib/headerNavLinks";
import type { ExportAssetItem, ExportNextJsBundle } from "@/lib/nextjsExporter";
import { getGoogleFontByPairingId } from "@/lib/googleFontsCatalog";
import { SiteConfig, SitePage } from "@/types/shufflekit";

export interface ExportHtmlBundle {
  filename: string;
  files: Record<string, string>;
  assets: ExportAssetItem[];
  pageCount: number;
  sectionCount: number;
}

const FONT_GOOGLE_SPECS: Record<
  string,
  { familyParam: string; cssFamily: string }
> = {
  "--font-roboto": {
    familyParam: "Roboto:wght@400;500;700",
    cssFamily: "'Roboto', sans-serif",
  },
  "--font-cairo": {
    familyParam: "Cairo:wght@400;500;600;700",
    cssFamily: "'Cairo', sans-serif",
  },
  "--font-ibm-arabic": {
    familyParam: "IBM+Plex+Sans+Arabic:wght@400;500;600;700",
    cssFamily: "'IBM Plex Sans Arabic', sans-serif",
  },
  "--font-oswald": {
    familyParam: "Oswald:wght@400;500;600;700",
    cssFamily: "'Oswald', sans-serif",
  },
  "--font-inter": {
    familyParam: "Inter:wght@400;500;600;700",
    cssFamily: "'Inter', sans-serif",
  },
  "--font-space-grotesk": {
    familyParam: "Space+Grotesk:wght@400;500;600;700",
    cssFamily: "'Space Grotesk', sans-serif",
  },
  "--font-dm-sans": {
    familyParam: "DM+Sans:wght@400;500;600;700",
    cssFamily: "'DM Sans', sans-serif",
  },
  "--font-playfair": {
    familyParam: "Playfair+Display:wght@400;600;700",
    cssFamily: "'Playfair Display', serif",
  },
  "--font-jakarta": {
    familyParam: "Plus+Jakarta+Sans:wght@400;500;600;700",
    cssFamily: "'Plus Jakarta Sans', sans-serif",
  },
  "--font-syne": {
    familyParam: "Syne:wght@400;600;700;800",
    cssFamily: "'Syne', sans-serif",
  },
  "--font-poppins": {
    familyParam: "Poppins:wght@400;500;600;700",
    cssFamily: "'Poppins', sans-serif",
  },
  "--font-tektur": {
    familyParam: "Tektur:wght@400;500;600;700",
    cssFamily: "'Tektur', sans-serif",
  },
  "--font-zilla-slab": {
    familyParam: "Zilla+Slab:wght@600;700",
    cssFamily: "'Zilla Slab', serif",
  },
};

function slugifyProjectName(name: string): string {
  const clean = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean || "static-site";
}

function pageToHtmlFilename(page: SitePage, isFirstIndex: boolean): string {
  const slug = normalizePageSlug(page.filename);
  if (isFirstIndex || !slug || slug === "index") return "index.html";
  return `${slug}.html`;
}

function isEditorOnlySelector(selector: string): boolean {
  const s = selector.trim();
  return (
    s.includes(".browser") ||
    s.includes(".shuffle-scroll") ||
    s.includes(".dark-mode") ||
    s.includes("#content-sidebar-menu") ||
    s.includes("#left-sidebar") ||
    s.includes("#right-inspector") ||
    s.includes("[data-sk-editor")
  );
}

function stripPseudoForMatch(selector: string): string {
  return selector
    .replace(/::(before|after|placeholder|selection|marker|backdrop|file-selector-button)/g, "")
    .replace(/:(hover|focus|focus-visible|focus-within|active|visited|disabled|enabled|checked|first-child|last-child|only-child|nth-child\([^)]*\)|nth-of-type\([^)]*\))/g, "")
    .trim();
}

function selectorMatchesContainer(selectorText: string, roots: HTMLElement[]): boolean {
  const parts = selectorText.split(",");
  for (const rawPart of parts) {
    const part = rawPart.trim();
    if (!part) continue;
    if (isEditorOnlySelector(part)) continue;

    // Always keep base / root / canvas / motion rules
    if (
      part === "*" ||
      part === "html" ||
      part === "body" ||
      part.startsWith(":root") ||
      part.includes(".sk-canvas") ||
      part.includes(".sk-motion") ||
      part.includes("[data-sk-") ||
      part.includes("[data-header-")
    ) {
      return true;
    }

    const probe = stripPseudoForMatch(part);
    if (!probe || probe === "*" || probe === "html" || probe === "body") {
      return true;
    }

    for (const root of roots) {
      try {
        if (root.matches(probe) || root.querySelector(probe)) {
          return true;
        }
      } catch {
        // Unsupported pseudo selector (e.g. :has / @supports): preserve conservatively if not editor-only
        return true;
      }
    }
  }
  return false;
}

function collectRuleListCss(
  rules: CSSRuleList,
  roots: HTMLElement[],
  out: string[]
) {
  for (let i = 0; i < rules.length; i++) {
    const rule = rules[i];
    if (rule instanceof CSSStyleRule) {
      if (selectorMatchesContainer(rule.selectorText, roots)) {
        out.push(rule.cssText);
      }
    } else if (rule instanceof CSSMediaRule) {
      const inner: string[] = [];
      collectRuleListCss(rule.cssRules, roots, inner);
      if (inner.length > 0) {
        out.push(`@media ${rule.conditionText} {\n${inner.join("\n")}\n}`);
      }
    } else if (
      typeof CSSContainerRule !== "undefined" &&
      rule instanceof CSSContainerRule
    ) {
      const inner: string[] = [];
      collectRuleListCss(rule.cssRules, roots, inner);
      if (inner.length > 0) {
        out.push(`@container ${rule.conditionText} {\n${inner.join("\n")}\n}`);
      }
    } else if (
      typeof CSSSupportsRule !== "undefined" &&
      rule instanceof CSSSupportsRule
    ) {
      const inner: string[] = [];
      collectRuleListCss(rule.cssRules, roots, inner);
      if (inner.length > 0) {
        out.push(`@supports ${rule.conditionText} {\n${inner.join("\n")}\n}`);
      }
    } else if (rule instanceof CSSKeyframesRule) {
      out.push(rule.cssText);
    } else if (
      typeof CSSLayerBlockRule !== "undefined" &&
      rule instanceof CSSLayerBlockRule
    ) {
      const inner: string[] = [];
      collectRuleListCss(rule.cssRules, roots, inner);
      if (inner.length > 0) {
        out.push(`@layer ${rule.name} {\n${inner.join("\n")}\n}`);
      }
    }
  }
}

function extractMatchingDocumentCss(roots: HTMLElement[]): string {
  const chunks: string[] = [];
  for (let i = 0; i < document.styleSheets.length; i++) {
    const sheet = document.styleSheets[i];
    try {
      const rules = sheet.cssRules;
      if (!rules) continue;
      collectRuleListCss(rules, roots, chunks);
    } catch {
      // Cross-origin stylesheet (e.g. external font CDN); handled via <link>
    }
  }
  return chunks.join("\n\n");
}

function buildFontSetupFromLayout(
  layoutTsxSource: string,
  assetUrlMap: Record<string, string>,
  fontPairingId?: string
): { googleLink: string; fontCss: string; usedLocalFonts: string[] } {
  const usedGoogleParams: string[] = [];
  const rootVarDecls: string[] = [];
  const fontFaceRules: string[] = [];
  const usedLocalFonts: string[] = [];

  for (const [cssVar, spec] of Object.entries(FONT_GOOGLE_SPECS)) {
    if (layoutTsxSource.includes(cssVar)) {
      usedGoogleParams.push(spec.familyParam);
      rootVarDecls.push(`  ${cssVar}: ${spec.cssFamily};`);
    }
  }

  const customGf = fontPairingId ? getGoogleFontByPairingId(fontPairingId) : undefined;
  if (customGf) {
    usedGoogleParams.push(customGf.cssQuery);
    rootVarDecls.push(`  --font-gf-active: '${customGf.family}', sans-serif;`);
  }

  if (layoutTsxSource.includes("--font-clash-grotesk")) {
    rootVarDecls.push(`  --font-clash-grotesk: 'Clash Grotesk', sans-serif;`);
    for (const weight of [600, 700]) {
      const fontUrl = `/fonts/clash-grotesk-${weight}.woff2`;
      usedLocalFonts.push(fontUrl);
      const mapped = (assetUrlMap[fontUrl] || fontUrl).replace(/^\//, "../");
      fontFaceRules.push(
        `@font-face {\n  font-family: 'Clash Grotesk';\n  src: url('${mapped}') format('woff2');\n  font-weight: ${weight};\n  font-style: normal;\n  font-display: swap;\n}`
      );
    }
  }

  if (layoutTsxSource.includes("--font-inter-display")) {
    rootVarDecls.push(`  --font-inter-display: 'Inter Display', sans-serif;`);
    for (const weight of [400, 500, 600, 700, 800, 900]) {
      const fontUrl = `/fonts/inter-display-${weight}.woff2`;
      usedLocalFonts.push(fontUrl);
      const mapped = (assetUrlMap[fontUrl] || fontUrl).replace(/^\//, "../");
      fontFaceRules.push(
        `@font-face {\n  font-family: 'Inter Display';\n  src: url('${mapped}') format('woff2');\n  font-weight: ${weight};\n  font-style: normal;\n  font-display: swap;\n}`
      );
    }
  }

  const googleLink =
    usedGoogleParams.length > 0
      ? `https://fonts.googleapis.com/css2?${usedGoogleParams
          .map((p) => `family=${p}`)
          .join("&")}&display=swap`
      : "";

  const rootVarsCss =
    rootVarDecls.length > 0 ? `:root {\n${rootVarDecls.join("\n")}\n}` : "";

  return {
    googleLink,
    fontCss: [...fontFaceRules, rootVarsCss].filter(Boolean).join("\n\n"),
    usedLocalFonts,
  };
}

function resolveStaticAssetPath(
  origUrl: string,
  assetUrlMap: Record<string, string>,
  extraAssets: Map<string, string>,
  fromCssDir: boolean
): string {
  const cleanUrl = origUrl.split("#")[0].split("?")[0];
  let mapped = assetUrlMap[cleanUrl];
  if (!mapped) {
    // Check suffix match or fallback flatten
    const basename = cleanUrl.split("/").pop() || "asset";
    const isVideo = /\.(mp4|webm|ogg)$/i.test(basename) || cleanUrl.startsWith("/videos/");
    const isFont = /\.(woff2?|ttf|otf|eot)$/i.test(basename) || cleanUrl.startsWith("/fonts/");
    const folder = isFont ? "fonts" : isVideo ? "videos" : "images";
    mapped = `/${folder}/${basename}`;
    extraAssets.set(cleanUrl, `public${mapped}`);
  }
  const rel = mapped.replace(/^\//, "");
  return fromCssDir ? `../${rel}` : `./${rel}`;
}

function rewriteDomUrlsAndLinks(
  container: HTMLElement,
  pages: SitePage[],
  indexPageId: string,
  assetUrlMap: Record<string, string>,
  extraAssets: Map<string, string>
) {
  const resolveUrl = (raw: string | null) => {
    if (!raw || !raw.startsWith("/")) return raw;
    if (raw.startsWith("//")) return raw;
    return resolveStaticAssetPath(raw, assetUrlMap, extraAssets, false);
  };

  // Rewrite <img src/srcset>, <video src/poster>, <source src>
  container.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    const nextSrc = resolveUrl(src);
    if (nextSrc && nextSrc !== src) img.setAttribute("src", nextSrc);
    const srcset = img.getAttribute("srcset");
    if (srcset) {
      const updated = srcset.replace(/(^|,\s*)(\/[^\s,]+)/g, (_, pre, u) => {
        return `${pre}${resolveUrl(u)}`;
      });
      img.setAttribute("srcset", updated);
    }
  });

  container.querySelectorAll("video, source").forEach((el) => {
    const src = el.getAttribute("src");
    const nextSrc = resolveUrl(src);
    if (nextSrc && nextSrc !== src) el.setAttribute("src", nextSrc);
    const poster = el.getAttribute("poster");
    const nextPoster = resolveUrl(poster);
    if (nextPoster && nextPoster !== poster) el.setAttribute("poster", nextPoster);
  });

  // Inline background-image / url('/...')
  container.querySelectorAll<HTMLElement>("[style*='url(']").forEach((el) => {
    const styleAttr = el.getAttribute("style");
    if (!styleAttr) return;
    const updated = styleAttr.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g, (_, q, u) => {
      return `url(${q}${resolveUrl(u)}${q})`;
    });
    if (updated !== styleAttr) el.setAttribute("style", updated);
  });

  // Make initially visible sections visible for immediate first paint
  container.querySelectorAll(".sk-motion").forEach((el, idx) => {
    if (idx <= 1) el.classList.add("sk-in-view");
  });

  // Resolve header/footer page links -> index.html, about.html, etc.
  container
    .querySelectorAll<HTMLElement>(
      '[data-sk-section-cat="header"], [data-sk-section-cat="footer"]'
    )
    .forEach((navRoot) => {
      navRoot.querySelectorAll<HTMLElement>("a, button").forEach((clickable) => {
        const matched = matchHeaderClickToPage(clickable, pages);
        if (!matched) return;
        const targetHtml = pageToHtmlFilename(
          matched,
          matched.id === indexPageId
        );
        if (clickable.tagName === "A") {
          clickable.setAttribute("href", targetHtml);
        } else {
          clickable.setAttribute("data-sk-href", targetHtml);
        }
      });
    });
}

function StaticCanvasPageView({
  page,
  config,
}: {
  page: SitePage;
  config: SiteConfig;
}) {
  const tokenStyle = {
    ...buildTokenStyle(config.settings),
    "--container-max": "100%",
    "--container-width": `${config.settings.containerWidth}px`,
  } as React.CSSProperties;
  const visibleSections = page.sections.filter((s) => !s.hidden && getSectionById(s.sectionId));
  const dummyScrollRef = React.useRef<HTMLDivElement>(null);

  const firstCategory = visibleSections[0]
    ? getSectionById(visibleSections[0].sectionId)?.category
    : undefined;
  const secondCategory = visibleSections[1]
    ? getSectionById(visibleSections[1].sectionId)?.category
    : undefined;
  const overlayMode = config.settings.headerOverlay ?? "stacked";
  const headerSticky = config.settings.headerSticky ?? false;
  const hasOverlayHeader =
    overlayMode !== "stacked" &&
    firstCategory === "header" &&
    secondCategory === "hero";
  const heroHeaderOffset = computeHeroHeaderOffset(
    visibleSections,
    1440,
    hasOverlayHeader ? overlayMode : "stacked"
  );
  const allowSectionGap = visibleSections.some((s) => {
    const entry = getSectionById(s.sectionId);
    return entry?.category === "header" && entry.id.startsWith("fm-header-");
  });

  const renderSection = (
    sec: (typeof visibleSections)[number],
    idx: number,
    overlaidRole?: "header" | "hero",
    extraStyle?: React.CSSProperties
  ) => {
    const entry = getSectionById(sec.sectionId);
    if (!entry) return null;
    const SectionComp = entry.component;
    const curtain = getSectionCurtainMeta(
      sec.sectionId,
      idx,
      heroHeaderOffset,
      headerSticky
    );

    return (
      <MotionWrapper
        key={`${sec.uid}-${sec.sectionId}`}
        id={`sec-${sec.uid}`}
        textAnimation={config.settings.textAnimation ?? "none"}
        elementsAnimation={config.settings.elementsAnimation ?? "none"}
        sectionAnimation={config.settings.sectionAnimation ?? "none"}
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
        <SectionDataProvider data={sec.data}>
          <SectionComp
            content={config.content}
            compact={false}
            isMobile={false}
            paddingScale={sec.paddingScale}
          />
        </SectionDataProvider>
      </MotionWrapper>
    );
  };

  return (
    <div
      {...getCanvasButtonDataAttrs(config.settings)}
      data-header-overlay={hasOverlayHeader ? overlayMode : "stacked"}
      data-header-sticky={headerSticky ? "true" : "false"}
      data-sk-divider={config.settings.sectionDivider ?? "none"}
      data-sk-custom-py={config.settings.sectionPadding !== 88 ? "true" : undefined}
      className="sk-canvas min-h-screen w-full overflow-x-clip"
      style={
        {
          backgroundColor: "var(--color-bg, #000000)",
          "--sk-stage-h": "100vh",
          "--sk-header-h": `${heroHeaderOffset}px`,
          containerType: "inline-size",
          containerName: "sk-viewport",
          ...tokenStyle,
        } as React.CSSProperties
      }
    >
      <SiteConfigProvider content={config.content} settings={config.settings}>
        <CanvasScrollProvider scrollContainerRef={dummyScrollRef} zoomScale={1}>
          {hasOverlayHeader && visibleSections.length >= 2 ? (
            <div className="relative grid grid-cols-1">
              <div style={{ gridRow: 1, gridColumn: 1 }} className="min-w-0">
                {renderSection(visibleSections[1], 1, "hero")}
                {visibleSections.slice(2).map((sec, o) => renderSection(sec, o + 2))}
              </div>
              {renderSection(visibleSections[0], 0, "header", {
                gridRow: 1,
                gridColumn: 1,
                alignSelf: "start",
                position: headerSticky ? "sticky" : "relative",
                top: 0,
                zIndex: 46,
              })}
            </div>
          ) : (
            visibleSections.map((sec, idx) => renderSection(sec, idx))
          )}
        </CanvasScrollProvider>
      </SiteConfigProvider>
    </div>
  );
}

function generateStaticMainJs(): string {
  return `(function () {
  "use strict";

  // 1. Scroll-reveal animations (.sk-motion -> .sk-in-view)
  var motionEls = Array.prototype.slice.call(document.querySelectorAll(".sk-motion"));
  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || typeof IntersectionObserver === "undefined") {
    motionEls.forEach(function (el) {
      el.classList.add("sk-in-view");
    });
  } else {
    var vh = window.innerHeight || 800;
    motionEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh + 80 && rect.bottom > -80) {
        el.classList.add("sk-in-view");
      }
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("sk-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );
    motionEls.forEach(function (el) {
      if (!el.classList.contains("sk-in-view")) {
        observer.observe(el);
      }
    });
  }

  // 2. Button navigation links inside headers & footers
  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var btn = target.closest("[data-sk-href]");
    if (btn) {
      var href = btn.getAttribute("data-sk-href");
      if (href) {
        e.preventDefault();
        window.location.href = href;
        return;
      }
    }

    // 3. Accordion / FAQ toggles
    var trigger = target.closest("[data-radix-collection-item], button[aria-expanded]");
    if (trigger && trigger.hasAttribute("aria-expanded")) {
      var isExpanded = trigger.getAttribute("aria-expanded") === "true";
      var controlsId = trigger.getAttribute("aria-controls");
      var panel = controlsId ? document.getElementById(controlsId) : null;
      if (!panel) {
        var item = trigger.closest("[data-state]") || trigger.parentElement;
        if (item) panel = item.querySelector('[role="region"]');
      }
      if (panel) {
        trigger.setAttribute("aria-expanded", isExpanded ? "false" : "true");
        trigger.setAttribute("data-state", isExpanded ? "closed" : "open");
        if (isExpanded) {
          panel.setAttribute("hidden", "");
          panel.setAttribute("data-state", "closed");
        } else {
          panel.removeAttribute("hidden");
          panel.setAttribute("data-state", "open");
        }
      }
    }

    // 4. Mobile hamburger drawer toggle inside header
    var menuBtn = target.closest('header button[aria-label*="menu" i], header button[aria-label*="Toggle" i]');
    if (menuBtn) {
      var headerEl = menuBtn.closest("header") || menuBtn.closest('[data-sk-section-cat="header"]');
      if (headerEl) {
        var drawer = headerEl.querySelector("[data-sk-mobile-menu], nav.md\\\\:hidden, div.md\\\\:hidden");
        if (drawer) {
          var isHidden = getComputedStyle(drawer).display === "none";
          drawer.style.display = isHidden ? "block" : "none";
        }
      }
    }
  });
})();
`;
}

function buildHtmlDocument({
  title,
  description,
  googleLink,
  bodyHtml,
}: {
  title: string;
  description: string;
  googleLink: string;
  bodyHtml: string;
}): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const fontLinkTag = googleLink
    ? `\n    <link rel="preconnect" href="https://fonts.googleapis.com" />\n    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n    <link rel="stylesheet" href="${esc(googleLink)}" />`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />${fontLinkTag}
    <link rel="stylesheet" href="./css/styles.css" />
  </head>
  <body class="antialiased overflow-x-clip">
    ${bodyHtml}
    <script src="./js/main.js"></script>
  </body>
</html>
`;
}

export async function buildHtmlExportBundle(
  config: SiteConfig,
  projectName?: string
): Promise<ExportHtmlBundle> {
  // Reuse server exporter for validated asset flatten plan & pruned layout/globals.css
  const res = await fetch("/api/export-nextjs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ config, projectName, format: "tsx" }),
  });

  if (!res.ok) {
    const errBody = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(errBody?.error || `Export preparation failed (${res.status})`);
  }

  const tsxBundle = (await res.json()) as ExportNextJsBundle;
  const { pages } = resolveConfigPages(config);
  const nonEmptyPages = pages.filter((p) => p.sections.some((s) => !s.hidden));
  if (nonEmptyPages.length === 0) {
    throw new Error("No visible sections to export. Add at least one section first.");
  }

  const indexPage =
    nonEmptyPages.find((p) => {
      const slug = normalizePageSlug(p.filename);
      return !slug || slug === "index";
    }) ?? nonEmptyPages[0];

  const effectiveName = (projectName || config.content.siteName || "Static Site").trim();
  const projectSlug = slugifyProjectName(effectiveName);

  const layoutSource = tsxBundle.files["src/app/layout.tsx"] ?? "";
  const rawGlobalsCss = tsxBundle.files["src/app/globals.css"] ?? "";
  const assetUrlMap = tsxBundle.assetUrlMap ?? {};

  const { googleLink, fontCss, usedLocalFonts } = buildFontSetupFromLayout(
    layoutSource,
    assetUrlMap,
    config.settings.fontPairingId
  );

  const extraAssets = new Map<string, string>();
  const renderedContainers: HTMLElement[] = [];
  const pageHtmlBodies: { filename: string; bodyHtml: string; title: string }[] = [];

  const prevLang = document.documentElement.lang;
  const prevDir = document.documentElement.dir;

  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText =
    "position:fixed;left:-20000px;top:0;width:1440px;opacity:0;pointer-events:none;z-index:-1;";
  document.body.appendChild(host);

  const rootsToUnmount: ReturnType<typeof createRoot>[] = [];

  await new Promise<void>((resolve) => setTimeout(resolve, 0));

  try {
    for (const page of nonEmptyPages) {
      const pageMount = document.createElement("div");
      host.appendChild(pageMount);

      const root = createRoot(pageMount);
      rootsToUnmount.push(root);
      root.render(
        <LanguageProvider initialLang="en">
          <StaticCanvasPageView page={page} config={config} />
        </LanguageProvider>
      );

      for (let attempt = 0; attempt < 10; attempt++) {
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        );
        if (pageMount.firstElementChild) break;
      }

      const canvasRoot = pageMount.firstElementChild as HTMLElement | null;
      if (canvasRoot) {
        const clone = canvasRoot.cloneNode(true) as HTMLElement;
        rewriteDomUrlsAndLinks(
          clone,
          nonEmptyPages,
          indexPage.id,
          assetUrlMap,
          extraAssets
        );
        renderedContainers.push(canvasRoot);
        const filename = pageToHtmlFilename(page, page.id === indexPage.id);
        const slugLabel = normalizePageSlug(page.filename);
        const pageTitle =
          page.id === indexPage.id || !slugLabel || slugLabel === "index"
            ? effectiveName
            : `${slugLabel.charAt(0).toUpperCase() + slugLabel.slice(1)} — ${effectiveName}`;
        pageHtmlBodies.push({
          filename,
          bodyHtml: clone.outerHTML,
          title: pageTitle,
        });
      }
    }

    // Collect stylesheet rules matching rendered pages BEFORE unmounting React trees
    const matchedDocCss = extractMatchingDocumentCss(renderedContainers);

    // Strip @tailwind directives & rewrite asset urls inside globals.css to ../
    const cleanGlobalsCss = rawGlobalsCss
      .replace(/@tailwind\s+(base|components|utilities)\s*;\s*/g, "")
      .replace(/url\((['"]?)(\/[^)'"]+)\1\)/g, (_, q, u) => {
        return `url(${q}${resolveStaticAssetPath(u, assetUrlMap, extraAssets, true)}${q})`;
      });

    const rewrittenDocCss = matchedDocCss.replace(
      /url\((['"]?)(\/[^)'"]+)\1\)/g,
      (_, q, u) => {
        return `url(${q}${resolveStaticAssetPath(u, assetUrlMap, extraAssets, true)}${q})`;
      }
    );

    const files: Record<string, string> = {};
    for (const p of pageHtmlBodies) {
      files[p.filename] = buildHtmlDocument({
        title: p.title,
        description: config.content.tagline || effectiveName,
        googleLink,
        bodyHtml: p.bodyHtml,
      });
    }

    files["css/styles.css"] = [
      "/* Exported Static Stylesheet */",
      fontCss,
      rewrittenDocCss,
      cleanGlobalsCss,
    ]
      .filter(Boolean)
      .join("\n\n");

    files["js/main.js"] = generateStaticMainJs();

    files["README.md"] = `# ${effectiveName}

Static HTML / CSS / JS multi-page website exported from canvas.

## Pages Included
${pageHtmlBodies.map((p) => `- \`${p.filename}\``).join("\n")}

## Preview Locally
Open \`index.html\` with any static server (for example \`npx serve .\` or VS Code Live Server).
`;

    // Convert public/ zipPaths -> root-relative static zipPaths (images/, videos/, fonts/)
    const assetMap = new Map<string, ExportAssetItem>();
    for (const a of tsxBundle.assets) {
      const htmlZipPath = a.zipPath.replace(/^public\//, "");
      assetMap.set(a.sourceUrl, {
        sourceUrl: a.sourceUrl,
        zipPath: htmlZipPath,
      });
    }
    for (const localFontUrl of usedLocalFonts) {
      if (!assetMap.has(localFontUrl)) {
        assetMap.set(localFontUrl, {
          sourceUrl: localFontUrl,
          zipPath: localFontUrl.replace(/^\//, ""),
        });
      }
    }
    for (const [srcUrl, zipPath] of extraAssets.entries()) {
      if (!assetMap.has(srcUrl)) {
        assetMap.set(srcUrl, {
          sourceUrl: srcUrl,
          zipPath: zipPath.replace(/^public\//, ""),
        });
      }
    }

    const totalSections = nonEmptyPages.reduce(
      (sum, p) => sum + p.sections.filter((s) => !s.hidden).length,
      0
    );

    return {
      filename: `${projectSlug}-html.zip`,
      files,
      assets: Array.from(assetMap.values()),
      pageCount: pageHtmlBodies.length,
      sectionCount: totalSections,
    };
  } finally {
    for (const root of rootsToUnmount) {
      try {
        root.unmount();
      } catch {
        // ignore
      }
    }
    document.body.removeChild(host);
    document.documentElement.lang = prevLang || "en";
    document.documentElement.dir = prevDir || "ltr";
  }
}
