"use client";

import React from "react";
import { createRoot } from "react-dom/client";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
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
import { normalizePageSlug } from "@/lib/headerNavLinks";
import { SiteConfig, SitePage } from "@/types/shufflekit";

export interface FigmaPageExportItem {
  id: string;
  name: string;
  slug: string;
  svgFilename: string;
  width: number;
  height: number;
  svg: string;
  sectionCount: number;
}

export interface FigmaExportBundle {
  filename: string;
  projectName: string;
  pages: FigmaPageExportItem[];
  files: Record<string, string>;
  pageCount: number;
  sectionCount: number;
}

interface ParsedColor {
  hex: string;
  alpha: number;
  rgb: { r: number; g: number; b: number };
}

interface SceneRectNode {
  type: "RECT";
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: ParsedColor;
  stroke?: ParsedColor;
  strokeWidth?: number;
  radius?: number;
  opacity?: number;
}

interface SceneTextNode {
  type: "TEXT";
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  color: ParsedColor;
  textAlign: "LEFT" | "CENTER" | "RIGHT";
  opacity?: number;
}

interface SceneImageNode {
  type: "IMAGE";
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  src: string;
  radius?: number;
  opacity?: number;
}

interface SceneVectorNode {
  type: "VECTOR";
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  svgMarkup: string;
  opacity?: number;
}

type SceneNode = SceneRectNode | SceneTextNode | SceneImageNode | SceneVectorNode;

interface ScenePage {
  name: string;
  slug: string;
  width: number;
  height: number;
  background: ParsedColor;
  nodes: SceneNode[];
}

function slugifyProjectName(name: string): string {
  const clean = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean || "figma-export";
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function parseCssColor(raw: string | null | undefined): ParsedColor | null {
  if (!raw) return null;
  const s = raw.trim().toLowerCase();
  if (!s || s === "transparent" || s === "none") return null;

  const rgbaMatch = s.match(
    /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)$/
  );
  if (rgbaMatch) {
    const r = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[1]))));
    const g = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[2]))));
    const b = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[3]))));
    let a = 1;
    if (rgbaMatch[4]) {
      a = rgbaMatch[4].endsWith("%")
        ? parseFloat(rgbaMatch[4]) / 100
        : parseFloat(rgbaMatch[4]);
    }
    if (Number.isNaN(a) || a <= 0.004) return null;
    const hex = `#${[r, g, b]
      .map((c) => c.toString(16).padStart(2, "0"))
      .join("")}`;
    return {
      hex,
      alpha: Math.max(0, Math.min(1, a)),
      rgb: { r: r / 255, g: g / 255, b: b / 255 },
    };
  }

  if (s.startsWith("#")) {
    let hex = s.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (hex.length === 6 || hex.length === 8) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
      if (a <= 0.004) return null;
      return {
        hex: `#${hex.slice(0, 6)}`,
        alpha: a,
        rgb: { r: r / 255, g: g / 255, b: b / 255 },
      };
    }
  }

  return null;
}

function extractBackgroundGradientColor(bgImage: string): ParsedColor | null {
  if (!bgImage || bgImage === "none") return null;
  const match = bgImage.match(/rgba?\([^)]+\)|#[0-9a-fA-F]{3,8}/);
  return match ? parseCssColor(match[0]) : null;
}

function cleanFontFamily(raw: string): string {
  const first = raw.split(",")[0]?.replace(/['"]/g, "").trim() || "Inter";
  // Next.js local/google variable names sometimes look like __Inter_12345
  const nextJsFontMatch = first.match(/^__([A-Za-z0-9]+)(?:_[A-Za-z0-9]+)?$/);
  if (nextJsFontMatch) {
    return nextJsFontMatch[1].replace(/_/g, " ");
  }
  return first;
}

async function fetchAsDataUri(
  url: string,
  cache: Map<string, string>
): Promise<string> {
  if (!url) return "";
  if (url.startsWith("data:")) return url;
  if (cache.has(url)) return cache.get(url)!;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      cache.set(url, url);
      return url;
    }
    const blob = await res.blob();
    const dataUri = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === "string" ? reader.result : url);
      reader.onerror = () => resolve(url);
      reader.readAsDataURL(blob);
    });
    cache.set(url, dataUri);
    return dataUri;
  } catch {
    cache.set(url, url);
    return url;
  }
}

function serializeSvgElementForFigma(
  svgEl: SVGSVGElement,
  rect: DOMRect,
  rootRect: DOMRect,
  computedColor: string
): SceneVectorNode | null {
  if (rect.width < 1 || rect.height < 1) return null;
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  const x = Math.round((rect.left - rootRect.left) * 10) / 10;
  const y = Math.round((rect.top - rootRect.top) * 10) / 10;
  const w = Math.round(rect.width * 10) / 10;
  const h = Math.round(rect.height * 10) / 10;

  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  if (!clone.getAttribute("viewBox")) {
    const vbW = svgEl.viewBox?.baseVal?.width || w;
    const vbH = svgEl.viewBox?.baseVal?.height || h;
    clone.setAttribute("viewBox", `0 0 ${vbW} ${vbH}`);
  }
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  const resolvedColor = parseCssColor(computedColor)?.hex || "#ffffff";
  const applyColors = (el: Element) => {
    const stroke = el.getAttribute("stroke");
    if (stroke === "currentColor") el.setAttribute("stroke", resolvedColor);
    const fill = el.getAttribute("fill");
    if (fill === "currentColor") el.setAttribute("fill", resolvedColor);
    for (let i = 0; i < el.children.length; i++) {
      applyColors(el.children[i]);
    }
  };
  applyColors(clone);

  const serializer = new XMLSerializer();
  const rawMarkup = serializer.serializeToString(clone);

  return {
    type: "VECTOR",
    name: svgEl.getAttribute("aria-label") || "Icon",
    x,
    y,
    width: w,
    height: h,
    svgMarkup: rawMarkup,
  };
}

function FigmaCanvasPageView({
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
  const visibleSections = page.sections.filter(
    (s) => !s.hidden && getSectionById(s.sectionId)
  );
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
        textAnimation="none"
        elementsAnimation="none"
        sectionAnimation="none"
        replayKey={0}
        immediate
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
          content={config.content}
          compact={false}
          isMobile={false}
          paddingScale={sec.paddingScale}
        />
      </MotionWrapper>
    );
  };

  return (
    <div
      {...getCanvasButtonDataAttrs(config.settings)}
      data-header-overlay={hasOverlayHeader ? overlayMode : "stacked"}
      data-header-sticky={headerSticky ? "true" : "false"}
      data-sk-divider={config.settings.sectionDivider ?? "none"}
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
                position: "relative",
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

async function extractSceneFromRenderedCanvas(
  canvasRoot: HTMLElement,
  pageName: string,
  slug: string,
  imageCache: Map<string, string>
): Promise<ScenePage> {
  // Ensure all animated wrappers are fully visible for capture
  canvasRoot.querySelectorAll(".sk-motion").forEach((el) => {
    el.classList.add("sk-in-view");
  });

  const rootRect = canvasRoot.getBoundingClientRect();
  const rootStyle = getComputedStyle(canvasRoot);
  const bg = parseCssColor(rootStyle.backgroundColor) ?? {
    hex: "#09090b",
    alpha: 1,
    rgb: { r: 0.035, g: 0.035, b: 0.043 },
  };

  const width = Math.max(1440, Math.round(rootRect.width));
  const height = Math.max(800, Math.round(rootRect.height));

  const nodes: SceneNode[] = [];
  const pendingImageFetches: { node: SceneImageNode; url: string }[] = [];

  const walk = (el: Element) => {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") return;
    const opacity = parseFloat(style.opacity || "1");
    if (opacity <= 0.01) return;

    const rect = el.getBoundingClientRect();
    if (rect.width < 0.5 || rect.height < 0.5) return;

    const x = Math.round((rect.left - rootRect.left) * 10) / 10;
    const y = Math.round((rect.top - rootRect.top) * 10) / 10;
    const w = Math.round(rect.width * 10) / 10;
    const h = Math.round(rect.height * 10) / 10;

    if (el instanceof SVGSVGElement) {
      const vec = serializeSvgElementForFigma(el, rect, rootRect, style.color);
      if (vec) {
        vec.opacity = opacity < 0.99 ? opacity : undefined;
        nodes.push(vec);
      }
      return;
    }

    if (el instanceof HTMLImageElement) {
      const src = el.currentSrc || el.getAttribute("src") || "";
      if (src) {
        const radius = parseFloat(style.borderTopLeftRadius || "0") || 0;
        const imgNode: SceneImageNode = {
          type: "IMAGE",
          name: el.alt || "Image",
          x,
          y,
          width: w,
          height: h,
          src,
          radius: radius > 0 ? Math.min(radius, Math.min(w, h) / 2) : undefined,
          opacity: opacity < 0.99 ? opacity : undefined,
        };
        nodes.push(imgNode);
        pendingImageFetches.push({ node: imgNode, url: src });
      }
      return;
    }

    if (el instanceof HTMLVideoElement) {
      const poster = el.getAttribute("poster");
      if (poster) {
        const imgNode: SceneImageNode = {
          type: "IMAGE",
          name: "Video Poster",
          x,
          y,
          width: w,
          height: h,
          src: poster,
          opacity: opacity < 0.99 ? opacity : undefined,
        };
        nodes.push(imgNode);
        pendingImageFetches.push({ node: imgNode, url: poster });
      } else {
        nodes.push({
          type: "RECT",
          name: "Video Frame",
          x,
          y,
          width: w,
          height: h,
          fill: { hex: "#111827", alpha: 1, rgb: { r: 0.07, g: 0.09, b: 0.15 } },
        });
      }
      return;
    }

    // Background / Border box for non-root containers
    if (el !== canvasRoot) {
      const fill =
        parseCssColor(style.backgroundColor) ??
        extractBackgroundGradientColor(style.backgroundImage);
      const borderWidth = parseFloat(style.borderTopWidth || "0") || 0;
      const stroke =
        borderWidth > 0 ? parseCssColor(style.borderTopColor) : null;
      const radius = parseFloat(style.borderTopLeftRadius || "0") || 0;

      if (fill || (stroke && borderWidth > 0)) {
        const secId = el.getAttribute("data-sk-section-id");
        const name = secId
          ? `Section (${secId})`
          : el.tagName === "BUTTON" || el.tagName === "A"
            ? el.tagName
            : "Container";
        nodes.push({
          type: "RECT",
          name,
          x,
          y,
          width: w,
          height: h,
          fill: fill ?? undefined,
          stroke: stroke ?? undefined,
          strokeWidth: stroke ? borderWidth : undefined,
          radius: radius > 0 ? Math.min(radius, Math.min(w, h) / 2) : undefined,
          opacity: opacity < 0.99 ? opacity : undefined,
        });
      }

      // Check CSS background-image url(...)
      const bgImgMatch = style.backgroundImage?.match(/url\(["']?([^"')]+)["']?\)/);
      if (bgImgMatch && bgImgMatch[1]) {
        const bgUrl = bgImgMatch[1];
        const imgNode: SceneImageNode = {
          type: "IMAGE",
          name: "Background Image",
          x,
          y,
          width: w,
          height: h,
          src: bgUrl,
          opacity: opacity < 0.99 ? opacity : undefined,
        };
        nodes.push(imgNode);
        pendingImageFetches.push({ node: imgNode, url: bgUrl });
      }
    }

    // Child traversal (text nodes + element children)
    for (let i = 0; i < el.childNodes.length; i++) {
      const child = el.childNodes[i];
      if (child.nodeType === Node.TEXT_NODE) {
        const rawText = child.textContent || "";
        const normalized = rawText.replace(/\s+/g, " ").trim();
        if (!normalized) continue;

        const range = document.createRange();
        range.selectNodeContents(child);
        const textRect = range.getBoundingClientRect();
        if (textRect.width < 1 || textRect.height < 1) continue;

        const color = parseCssColor(style.color) ?? {
          hex: "#ffffff",
          alpha: 1,
          rgb: { r: 1, g: 1, b: 1 },
        };
        const fontSize = parseFloat(style.fontSize || "16") || 16;
        const parsedLh = parseFloat(style.lineHeight);
        const lineHeight = Number.isFinite(parsedLh)
          ? parsedLh
          : Math.round(fontSize * 1.35);
        const parsedWeight = parseInt(style.fontWeight || "400", 10) || 400;
        const alignRaw = style.textAlign;
        const textAlign: "LEFT" | "CENTER" | "RIGHT" =
          alignRaw === "center"
            ? "CENTER"
            : alignRaw === "right" || alignRaw === "end"
              ? "RIGHT"
              : "LEFT";

        nodes.push({
          type: "TEXT",
          name: normalized.slice(0, 32),
          x: Math.round((textRect.left - rootRect.left) * 10) / 10,
          y: Math.round((textRect.top - rootRect.top) * 10) / 10,
          width: Math.max(4, Math.round(textRect.width * 10) / 10 + 4),
          height: Math.max(fontSize, Math.round(textRect.height * 10) / 10),
          text: normalized,
          fontFamily: cleanFontFamily(style.fontFamily),
          fontSize,
          fontWeight: parsedWeight,
          lineHeight,
          color,
          textAlign,
          opacity: opacity < 0.99 ? opacity : undefined,
        });
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child as Element);
      }
    }
  };

  walk(canvasRoot);

  // Convert local/relative image URLs to inline base64 data URIs so SVG + Figma Plugin work standalone
  await Promise.all(
    pendingImageFetches.map(async (item) => {
      item.node.src = await fetchAsDataUri(item.url, imageCache);
    })
  );

  return {
    name: pageName,
    slug,
    width,
    height,
    background: bg,
    nodes,
  };
}

function scenePageToSvg(scene: ScenePage): string {
  const parts: string[] = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${scene.width}" height="${scene.height}" viewBox="0 0 ${scene.width} ${scene.height}" fill="none">`
  );
  parts.push(
    `  <g id="${escapeXml(scene.name)}">`
  );
  parts.push(
    `    <rect id="Canvas Background" x="0" y="0" width="${scene.width}" height="${scene.height}" fill="${scene.background.hex}" fill-opacity="${scene.background.alpha}" />`
  );

  const defs: string[] = [];
  let clipIdx = 0;

  for (const node of scene.nodes) {
    const opacityAttr =
      node.opacity !== undefined ? ` opacity="${node.opacity.toFixed(2)}"` : "";

    if (node.type === "RECT") {
      const rxAttr = node.radius ? ` rx="${node.radius.toFixed(1)}"` : "";
      const fillAttr = node.fill
        ? ` fill="${node.fill.hex}" fill-opacity="${node.fill.alpha.toFixed(2)}"`
        : ` fill="none"`;
      const strokeAttr =
        node.stroke && node.strokeWidth
          ? ` stroke="${node.stroke.hex}" stroke-opacity="${node.stroke.alpha.toFixed(2)}" stroke-width="${node.strokeWidth}"`
          : "";
      parts.push(
        `    <rect id="${escapeXml(node.name)}" x="${node.x}" y="${node.y}" width="${node.width}" height="${node.height}"${rxAttr}${fillAttr}${strokeAttr}${opacityAttr} />`
      );
    } else if (node.type === "IMAGE") {
      if (node.radius && node.radius > 0) {
        clipIdx += 1;
        const clipId = `clip_${scene.slug}_${clipIdx}`;
        defs.push(
          `    <clipPath id="${clipId}"><rect x="${node.x}" y="${node.y}" width="${node.width}" height="${node.height}" rx="${node.radius.toFixed(1)}" /></clipPath>`
        );
        parts.push(
          `    <image id="${escapeXml(node.name)}" x="${node.x}" y="${node.y}" width="${node.width}" height="${node.height}" href="${escapeXml(node.src)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clipId})"${opacityAttr} />`
        );
      } else {
        parts.push(
          `    <image id="${escapeXml(node.name)}" x="${node.x}" y="${node.y}" width="${node.width}" height="${node.height}" href="${escapeXml(node.src)}" preserveAspectRatio="xMidYMid slice"${opacityAttr} />`
        );
      }
    } else if (node.type === "TEXT") {
      const anchor =
        node.textAlign === "CENTER"
          ? "middle"
          : node.textAlign === "RIGHT"
            ? "end"
            : "start";
      const anchorX =
        node.textAlign === "CENTER"
          ? node.x + node.width / 2
          : node.textAlign === "RIGHT"
            ? node.x + node.width
            : node.x;
      const baselineY = Math.round((node.y + node.fontSize * 0.85) * 10) / 10;
      parts.push(
        `    <text id="${escapeXml(node.name)}" x="${anchorX}" y="${baselineY}" fill="${node.color.hex}" fill-opacity="${node.color.alpha.toFixed(2)}" font-family="${escapeXml(node.fontFamily)}, Inter, sans-serif" font-size="${node.fontSize}" font-weight="${node.fontWeight}" text-anchor="${anchor}"${opacityAttr}>${escapeXml(node.text)}</text>`
      );
    } else if (node.type === "VECTOR") {
      parts.push(
        `    <g id="${escapeXml(node.name)}" transform="translate(${node.x}, ${node.y})"${opacityAttr}>\n      ${node.svgMarkup}\n    </g>`
      );
    }
  }

  if (defs.length > 0) {
    parts.splice(1, 0, `  <defs>\n${defs.join("\n")}\n  </defs>`);
  }

  parts.push(`  </g>`);
  parts.push(`</svg>`);
  return parts.join("\n");
}

function generateFigmaPluginManifest(projectName: string): string {
  return JSON.stringify(
    {
      name: `${projectName} Importer`,
      id: `shufflekit-import-${slugifyProjectName(projectName)}`,
      api: "1.0.0",
      main: "code.js",
      editorType: ["figma"],
      documentAccess: "dynamic-page",
    },
    null,
    2
  );
}

function generateFigmaPluginCode(scenes: ScenePage[]): string {
  const embeddedPagesJson = JSON.stringify(scenes);
  return `// Auto-generated Figma Importer Plugin
// In Figma Desktop: Plugins -> Development -> Import plugin from manifest...
// Select this manifest.json file and run the plugin to generate all editable frames!

const PAGES = ${embeddedPagesJson};

function mapWeightToStyle(weight) {
  if (weight >= 800) return "ExtraBold";
  if (weight >= 700) return "Bold";
  if (weight >= 600) return "SemiBold";
  if (weight >= 500) return "Medium";
  return "Regular";
}

async function loadFontSafe(family, weight) {
  const style = mapWeightToStyle(weight);
  const candidates = [
    { family, style },
    { family, style: "Regular" },
    { family: "Inter", style },
    { family: "Inter", style: "Regular" },
  ];
  for (const fontName of candidates) {
    try {
      await figma.loadFontAsync(fontName);
      return fontName;
    } catch {
      // try fallback
    }
  }
  await figma.loadFontAsync({ family: "Roboto", style: "Regular" });
  return { family: "Roboto", style: "Regular" };
}

function dataUriToUint8Array(dataUri) {
  const idx = dataUri.indexOf("base64,");
  if (idx === -1) return null;
  const b64 = dataUri.slice(idx + 7);
  return figma.base64Decode(b64);
}

async function runImport() {
  const createdFrames = [];
  let offsetX = 0;

  for (const page of PAGES) {
    const frame = figma.createFrame();
    frame.name = page.name;
    frame.resizeWithoutConstraints(page.width, page.height);
    frame.x = offsetX;
    frame.y = 0;
    frame.fills = [
      {
        type: "SOLID",
        color: page.background.rgb,
        opacity: page.background.alpha,
      },
    ];

    for (const node of page.nodes) {
      try {
        if (node.type === "RECT") {
          const rect = figma.createRectangle();
          rect.name = node.name || "Box";
          rect.x = node.x;
          rect.y = node.y;
          rect.resizeWithoutConstraints(Math.max(1, node.width), Math.max(1, node.height));
          rect.fills = node.fill
            ? [{ type: "SOLID", color: node.fill.rgb, opacity: node.fill.alpha }]
            : [];
          if (node.stroke && node.strokeWidth) {
            rect.strokes = [
              { type: "SOLID", color: node.stroke.rgb, opacity: node.stroke.alpha },
            ];
            rect.strokeWeight = node.strokeWidth;
          }
          if (node.radius) rect.cornerRadius = node.radius;
          if (typeof node.opacity === "number") rect.opacity = node.opacity;
          frame.appendChild(rect);
        } else if (node.type === "IMAGE") {
          const rect = figma.createRectangle();
          rect.name = node.name || "Image";
          rect.x = node.x;
          rect.y = node.y;
          rect.resizeWithoutConstraints(Math.max(1, node.width), Math.max(1, node.height));
          const bytes = dataUriToUint8Array(node.src || "");
          if (bytes) {
            const img = figma.createImage(bytes);
            rect.fills = [{ type: "IMAGE", imageHash: img.hash, scaleMode: "FILL" }];
          } else {
            rect.fills = [{ type: "SOLID", color: { r: 0.12, g: 0.14, b: 0.18 } }];
          }
          if (node.radius) rect.cornerRadius = node.radius;
          if (typeof node.opacity === "number") rect.opacity = node.opacity;
          frame.appendChild(rect);
        } else if (node.type === "VECTOR") {
          const vecNode = figma.createNodeFromSvg(node.svgMarkup);
          vecNode.name = node.name || "Vector";
          vecNode.x = node.x;
          vecNode.y = node.y;
          if (typeof node.opacity === "number") vecNode.opacity = node.opacity;
          frame.appendChild(vecNode);
        } else if (node.type === "TEXT") {
          const loadedFont = await loadFontSafe(node.fontFamily || "Inter", node.fontWeight || 400);
          const textNode = figma.createText();
          textNode.fontName = loadedFont;
          textNode.characters = node.text || "";
          textNode.fontSize = Math.max(8, node.fontSize || 16);
          textNode.textAlignHorizontal = node.textAlign || "LEFT";
          textNode.fills = [
            { type: "SOLID", color: node.color.rgb, opacity: node.color.alpha },
          ];
          textNode.x = node.x;
          textNode.y = node.y;
          textNode.resizeWithoutConstraints(Math.max(10, node.width + 6), Math.max(12, node.height + 4));
          if (typeof node.opacity === "number") textNode.opacity = node.opacity;
          frame.appendChild(textNode);
        }
      } catch {
        // Skip unsupported node cleanly
      }
    }

    createdFrames.push(frame);
    offsetX += page.width + 120;
  }

  figma.currentPage.selection = createdFrames;
  figma.viewport.scrollAndZoomIntoView(createdFrames);
  figma.closePlugin("Imported " + createdFrames.length + " page frame(s) into Figma.");
}

runImport();
`;
}

async function waitForMountedCanvas(
  pageMount: HTMLElement
): Promise<HTMLElement | null> {
  for (let i = 0; i < 12; i++) {
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
    );
    const el = pageMount.firstElementChild as HTMLElement | null;
    if (el) {
      el.querySelectorAll(".sk-motion").forEach((m) => {
        m.classList.add("sk-in-view");
      });
      const imgs = Array.from(el.querySelectorAll("img"));
      if (imgs.some((img) => !img.complete)) {
        await Promise.race([
          Promise.all(
            imgs
              .filter((img) => !img.complete)
              .map(
                (img) =>
                  new Promise<void>((res) => {
                    img.addEventListener("load", () => res(), { once: true });
                    img.addEventListener("error", () => res(), { once: true });
                  })
              )
          ),
          new Promise<void>((res) => setTimeout(res, 1200)),
        ]);
      }
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => resolve())
      );
      if (el.getBoundingClientRect().height > 0) {
        return el;
      }
    }
  }
  return pageMount.firstElementChild as HTMLElement | null;
}

export async function buildFigmaExportBundle(
  config: SiteConfig,
  projectName?: string
): Promise<FigmaExportBundle> {
  const { pages } = resolveConfigPages(config);
  const nonEmptyPages = pages.filter((p) => p.sections.some((s) => !s.hidden));
  if (nonEmptyPages.length === 0) {
    throw new Error("No visible sections to export to Figma. Add at least one section first.");
  }

  // Yield outside any active React commit/effect phase before creating offscreen roots
  await new Promise<void>((resolve) => setTimeout(resolve, 0));

  const effectiveName = (projectName || config.content.siteName || "Design").trim();
  const projectSlug = slugifyProjectName(effectiveName);

  const prevLang = document.documentElement.lang;
  const prevDir = document.documentElement.dir;

  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.setAttribute("data-figma-capture", "true");
  host.style.cssText =
    "position:fixed;left:-20000px;top:0;width:1440px;opacity:0;pointer-events:none;z-index:-1;";

  const styleGuard = document.createElement("style");
  styleGuard.textContent =
    "[data-figma-capture] *, [data-figma-capture] .sk-motion { transition: none !important; animation: none !important; } [data-figma-capture] .sk-motion { opacity: 1 !important; filter: none !important; transform: none !important; }";
  host.appendChild(styleGuard);
  document.body.appendChild(host);

  const rootsToUnmount: ReturnType<typeof createRoot>[] = [];
  const imageCache = new Map<string, string>();
  const scenes: ScenePage[] = [];
  const pageItems: FigmaPageExportItem[] = [];

  try {
    for (let i = 0; i < nonEmptyPages.length; i++) {
      const page = nonEmptyPages[i];
      const slug = normalizePageSlug(page.filename) || (i === 0 ? "index" : `page-${i + 1}`);
      const label =
        slug === "index"
          ? "Home (index)"
          : slug.charAt(0).toUpperCase() + slug.slice(1);

      const pageMount = document.createElement("div");
      host.appendChild(pageMount);

      const root = createRoot(pageMount);
      rootsToUnmount.push(root);
      root.render(
        <LanguageProvider initialLang="en">
          <FigmaCanvasPageView page={page} config={config} />
        </LanguageProvider>
      );

      const canvasRoot = await waitForMountedCanvas(pageMount);
      if (canvasRoot) {
        const scene = await extractSceneFromRenderedCanvas(
          canvasRoot,
          label,
          slug,
          imageCache
        );
        const svg = scenePageToSvg(scene);
        scenes.push(scene);
        pageItems.push({
          id: page.id,
          name: label,
          slug,
          svgFilename: `pages/${slug}.svg`,
          width: scene.width,
          height: scene.height,
          svg,
          sectionCount: page.sections.filter((s) => !s.hidden).length,
        });
      }
    }

    if (pageItems.length === 0) {
      throw new Error("Could not render pages for Figma export. Please refresh and try again.");
    }

    const files: Record<string, string> = {};
    for (const item of pageItems) {
      files[item.svgFilename] = item.svg;
    }

    files["figma-plugin/manifest.json"] = generateFigmaPluginManifest(effectiveName);
    files["figma-plugin/code.js"] = generateFigmaPluginCode(scenes);
    files["README.md"] = `# ${effectiveName} — Figma Export

## Option 1: Copy & Paste Directly into Figma (Fastest)
1. Click **"Copy SVG for Figma"** next to any page in ShuffleKit (or drag any \`pages/<page>.svg\` file from this folder into Figma).
2. In Figma (Web or Desktop), press **Ctrl+V** (Windows) or **Cmd+V** (Mac).
3. Your page appears immediately with editable Frames, Rectangles, Text layers, Vectors, and Images.

## Option 2: Import All ${pageItems.length} Page(s) Together via Figma Plugin (Figma Desktop)
1. Extract this ZIP archive to a folder on your computer.
2. Open **Figma Desktop** -> **Plugins** -> **Development** -> **Import plugin from manifest...**
3. Select \`figma-plugin/manifest.json\` inside the extracted folder.
4. Run the imported plugin (**${effectiveName} Importer**) to generate all **${pageItems.length}** page frame(s) side-by-side on your Figma canvas.
`;

    const totalSections = pageItems.reduce((sum, p) => sum + p.sectionCount, 0);

    return {
      filename: `${projectSlug}-figma.zip`,
      projectName: effectiveName,
      pages: pageItems,
      files,
      pageCount: pageItems.length,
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
