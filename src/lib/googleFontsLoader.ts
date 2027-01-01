"use client";

import {
  getGoogleFontByFamily,
  getGoogleFontByPairingId,
} from "@/lib/googleFontsCatalog";

const requestedFamilies = new Set<string>();
const pendingFamilies = new Set<string>();
let flushTimer: number | null = null;

function injectGoogleFontLink(queries: string[]) {
  if (typeof document === "undefined" || queries.length === 0) return;
  const href = `https://fonts.googleapis.com/css2?${queries
    .map((q) => `family=${q}`)
    .join("&")}&display=swap`;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.setAttribute("data-sk-gfont", "true");
  document.head.appendChild(link);
}

function flushQueue() {
  flushTimer = null;
  if (pendingFamilies.size === 0) return;

  const batchQueries: string[] = [];
  for (const family of pendingFamilies) {
    if (requestedFamilies.has(family)) continue;
    const meta = getGoogleFontByFamily(family);
    if (!meta) continue;
    requestedFamilies.add(family);
    batchQueries.push(meta.cssQuery);
  }
  pendingFamilies.clear();

  // Chunk into small URLs so Google Fonts CSS2 responds quickly & safely within URL limits
  const CHUNK_SIZE = 10;
  for (let i = 0; i < batchQueries.length; i += CHUNK_SIZE) {
    injectGoogleFontLink(batchQueries.slice(i, i + CHUNK_SIZE));
  }
}

export function loadGoogleFontFamilies(families: string[]) {
  if (typeof document === "undefined") return;
  let added = false;
  for (const family of families) {
    if (!family || requestedFamilies.has(family) || pendingFamilies.has(family)) continue;
    if (getGoogleFontByFamily(family)) {
      pendingFamilies.add(family);
      added = true;
    }
  }
  if (added && flushTimer === null) {
    flushTimer = window.setTimeout(flushQueue, 35);
  }
}

export function loadGoogleFontImmediate(family: string) {
  if (typeof document === "undefined" || !family) return;
  if (requestedFamilies.has(family)) return;
  const meta = getGoogleFontByFamily(family);
  if (!meta) return;
  pendingFamilies.delete(family);
  requestedFamilies.add(family);
  injectGoogleFontLink([meta.cssQuery]);
}

export function ensureFontPairingLoaded(fontPairingId: string | undefined) {
  if (!fontPairingId) return;
  const meta = getGoogleFontByPairingId(fontPairingId);
  if (meta) {
    loadGoogleFontImmediate(meta.family);
  }
}
