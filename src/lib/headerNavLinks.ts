import { PageSectionInstance, SitePage } from "@/types/shufflekit";

export interface HeaderNavLinkOption {
  label: string;
  slug: string;
  source?: "header" | "footer";
}

const AR_LABEL_TO_SLUG: Record<string, string> = {
  "الرئيسية": "index",
  "الخدمات": "services",
  "المدربون": "trainers",
  "الفروع": "branches",
  "الباقات والأسعار": "pricing",
  "الأسئلة الشائعة": "faq",
  "مواعيد العمل": "schedule",
  "من نحن": "about",
  "تواصل معنا": "contact",
  "الخصوصية": "privacy",
  "الشروط": "terms",
  "الاسترجاع": "refund",
};

const KNOWN_PREFIX_RE =
  /^(?:cintra|platform|aiventra|sorbet|morelle|velia|spector|finvero|kidolia|greenshift|editora|sabi|shade|agel|norda|sh|rr|hs)-/i;

export function normalizePageSlug(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/\.html?$/i, "")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!cleaned || cleaned === "index") return "index";
  return cleaned;
}

function toDisplayLabel(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "Page";
  if (trimmed === trimmed.toUpperCase() && trimmed.length > 2) {
    return trimmed
      .toLowerCase()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  return trimmed;
}

function makeNavOptions(
  labels: readonly string[],
  source: "header" | "footer" = "header"
): HeaderNavLinkOption[] {
  const seen = new Set<string>();
  const out: HeaderNavLinkOption[] = [];
  for (const raw of labels) {
    const label = toDisplayLabel(raw);
    const rawSlug = normalizePageSlug(label);
    const slug = rawSlug === "home" ? "index" : rawSlug;
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    out.push({ label, slug, source });
  }
  return out;
}

export const HEADER_NAV_LINKS: Record<string, HeaderNavLinkOption[]> = {
  "sx-header-1": makeNavOptions(["Home", "Services", "Trainers", "Branches", "Pricing", "FAQ"], "header"),
  "sx-header-2": makeNavOptions(["Services", "Schedule", "Pricing", "Trainers", "About", "Contact"], "header"),
  "hs-header-1": makeNavOptions(["Classes", "Coaches", "Membership", "Contact"], "header"),
  "rr-header-1": makeNavOptions(["About", "Programs", "Process", "Locations", "Blog"], "header"),
  "sh-header-1": makeNavOptions(["Classes", "Schedule", "Pricing", "Trainers", "About", "Contact"], "header"),
  "fm-header-01": makeNavOptions(["WORK", "STUDIO", "SERVICES", "JOURNAL", "CONTACT"], "header"),
  "fm-header-02": makeNavOptions(["Home", "Features", "Benefits", "Pricing", "Testimonials", "FAQ", "Contact"], "header"),
  "fm-header-03": makeNavOptions(["Features", "Use Cases", "Integrations", "Pricing", "Customers", "Blog"], "header"),
  "fm-header-04": makeNavOptions(["Shop", "Journal", "About", "Gift cards", "Help"], "header"),
  "fm-header-05": makeNavOptions(["MENU", "OUR STORY", "PRIVATE DINING", "VISIT"], "header"),
  "fm-header-06": makeNavOptions(["Work", "About", "Experience", "Contact"], "header"),
  "fm-header-07": makeNavOptions(["Projects", "About", "Lab", "Contact"], "header"),
  "fm-header-08": makeNavOptions(["Features", "Integrations", "Pricing", "About", "Blog", "Contact"], "header"),
  "fm-header-09": makeNavOptions(["Home", "About", "Programs", "Tuition", "Journal", "Contact"], "header"),
  "fm-header-10": makeNavOptions(["Projects", "Impact", "Methodology", "Insights", "Contact"], "header"),
  "fm-header-11": makeNavOptions(["Home", "Articles", "Categories", "About", "Contact"], "header"),
  "fm-header-12": makeNavOptions(["Classes", "Schedule", "Teachers", "Pricing", "About"], "header"),
  "fm-header-13": makeNavOptions(["HOODIES", "TEES", "ACCESSORIES"], "header"),
  "fm-header-14": makeNavOptions(["HOME", "ABOUT", "SERVICES", "PROJECTS", "REVIEWS", "BLOG", "CONTACT"], "header"),
  "fm-header-15": makeNavOptions(["Projects", "Architecture", "Practice", "Journal", "Contact"], "header"),
};

export const FOOTER_NAV_LINKS: Record<string, HeaderNavLinkOption[]> = {
  "sx-footer-1": makeNavOptions(
    ["Services", "Schedule", "Gym", "About", "Trainers", "Pricing", "Branches", "Contact", "Privacy", "Terms", "Refund"],
    "footer"
  ),
  "hs-footer-1": makeNavOptions(
    ["Classes", "Coaches", "Membership", "Free trial", "Contact", "Privacy"],
    "footer"
  ),
  "rr-footer-1": makeNavOptions(
    ["About", "Programs", "Testimonials", "Locations", "Gallery", "Privacy Policy"],
    "footer"
  ),
  "sh-footer-1": makeNavOptions(
    ["Classes", "Schedule", "Pricing", "Trainers", "About"],
    "footer"
  ),
};

export function getSiteNavLinksForCanvas(
  activeSections: PageSectionInstance[],
  allPages?: SitePage[]
): HeaderNavLinkOption[] {
  const seen = new Set<string>();
  const headerItems: HeaderNavLinkOption[] = [];
  const footerItems: HeaderNavLinkOption[] = [];

  const scanMap = (
    secs: PageSectionInstance[],
    map: Record<string, HeaderNavLinkOption[]>,
    target: HeaderNavLinkOption[]
  ) => {
    for (const s of secs) {
      if (s.hidden) continue;
      const list = map[s.sectionId];
      if (!list) continue;
      for (const item of list) {
        if (seen.has(item.slug)) continue;
        seen.add(item.slug);
        target.push(item);
      }
    }
  };

  // 1. Collect Header links first (from active page, falling back to other pages)
  scanMap(activeSections, HEADER_NAV_LINKS, headerItems);
  if (headerItems.length === 0 && allPages) {
    for (const p of allPages) {
      scanMap(p.sections, HEADER_NAV_LINKS, headerItems);
      if (headerItems.length > 0) break;
    }
  }

  // 2. Collect Footer links next, skipping any slug already in header (no duplicates)
  scanMap(activeSections, FOOTER_NAV_LINKS, footerItems);
  if (footerItems.length === 0 && allPages) {
    const prevSize = seen.size;
    for (const p of allPages) {
      scanMap(p.sections, FOOTER_NAV_LINKS, footerItems);
      if (seen.size > prevSize && footerItems.length > 0) break;
    }
  }

  return [...headerItems, ...footerItems];
}

export function getHeaderNavLinksForCanvas(
  activeSections: PageSectionInstance[],
  allPages?: SitePage[]
): HeaderNavLinkOption[] {
  return getSiteNavLinksForCanvas(activeSections, allPages);
}

function getVisibleTextWithoutAriaHidden(el: HTMLElement): string {
  const clone = el.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  return (clone.textContent || "").replace(/\s+/g, " ").trim();
}

export function extractCandidateSlugsFromNavEl(el: HTMLElement): string[] {
  const candidates: string[] = [];
  const add = (slug: string | null | undefined) => {
    if (slug && !candidates.includes(slug)) candidates.push(slug);
  };

  const rawHref = el.getAttribute("href")?.trim();
  if (
    rawHref &&
    /^(?:https?:|mailto:|tel:)/i.test(rawHref)
  ) {
    return [];
  }

  if (el.hasAttribute("data-fm-brand") || el.hasAttribute("data-sk-brand")) {
    add("index");
  }

  const label = getVisibleTextWithoutAriaHidden(el);
  if (label) {
    if (AR_LABEL_TO_SLUG[label]) {
      add(AR_LABEL_TO_SLUG[label]);
    } else {
      const slug = normalizePageSlug(label);
      add(slug);
      if (slug === "home") add("index");
    }
  }

  const href = rawHref;
  if (href) {
    if (href === "/" || href === "#top" || href === "#hero-section" || href === "#sh-hero") {
      add("index");
    } else if (href.startsWith("/")) {
      add(normalizePageSlug(href));
    } else if (href.startsWith("#")) {
      const rawHash = href.slice(1).replace(KNOWN_PREFIX_RE, "");
      if (rawHash === "top" || rawHash === "hero" || rawHash === "hero-section") {
        add("index");
      } else if (rawHash === "our-services") {
        add("services");
      } else if (rawHash === "about-us" || rawHash === "manifesto") {
        add("about");
      } else if (rawHash === "contact-us" || rawHash === "footer") {
        add("contact");
      } else if (rawHash === "timetable") {
        add("schedule");
      } else {
        add(normalizePageSlug(rawHash));
      }
    }
  }

  return candidates;
}

export function matchHeaderClickToPage(
  clickedTarget: EventTarget | null,
  pages: SitePage[]
): SitePage | null {
  if (!(clickedTarget instanceof HTMLElement)) return null;
  const navRoot = clickedTarget.closest(
    '[data-sk-section-cat="header"], [data-sk-section-cat="footer"]'
  );
  if (!navRoot) return null;

  const clickable = clickedTarget.closest("a, button") as HTMLElement | null;
  if (!clickable || !navRoot.contains(clickable)) return null;

  const aria = (clickable.getAttribute("aria-label") || "").toLowerCase();
  if (
    aria.includes("menu") ||
    aria.includes("close") ||
    aria.includes("toggle") ||
    aria.includes("language")
  ) {
    return null;
  }

  const text = getVisibleTextWithoutAriaHidden(clickable).toLowerCase();
  if (
    clickable.tagName === "BUTTON" &&
    (!text || text === "menu" || text === "close" || text === "ar" || text === "en")
  ) {
    return null;
  }

  const slugs = extractCandidateSlugsFromNavEl(clickable);
  if (slugs.length === 0) return null;

  for (const cand of slugs) {
    const match = pages.find((p) => normalizePageSlug(p.filename) === cand);
    if (match) return match;
  }
  return null;
}
