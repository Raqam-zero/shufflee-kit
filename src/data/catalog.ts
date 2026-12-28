import {
  CanvasSection,
  CatalogTemplate,
  ColorVariant,
  EditableNode,
  EditorPage,
  SectionTemplateKey,
  SidebarGroup,
  StyleThemeConfig,
} from "@/types/editor";
import { PREVIEW_MANIFEST } from "./previewManifest";

export const DEFAULT_STYLE_THEME: StyleThemeConfig = {
  backgroundHex: "#FFFFFF",
  textHex: "#2A3342",
  accentHex: "#22C55E",
  accentHoverHex: "#16A34A",
  accentTintHex: "#DCFCE7",
  bodyFont: "Poppins",
  headingFont: "Poppins",
  buttonRadius: "6px",
  containerMaxWidth: "1280px",
  headingScale: "normal",
  customCss: "",
};

export const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    id: "landing",
    title: "LANDING",
    subgroups: [
      {
        label: "BASE",
        items: [
          { id: "navigations", label: "Navigations", catalogKey: "navigations-white", hasVariants: true },
          { id: "headers", label: "Headers", catalogKey: "headers-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "features", label: "Features", catalogKey: "features-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "how-it-works", label: "How it works", catalogKey: "how-it-works-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "pricing", label: "Pricing", catalogKey: "pricing-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "testimonials", label: "Testimonials", catalogKey: "testimonials-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "logo-clouds", label: "Logo clouds", catalogKey: "logo-clouds-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "sign-up", label: "Sign up", catalogKey: "sign-up-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "applications", label: "Applications", catalogKey: "applications-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "blog-posts", label: "Blog posts", catalogKey: "blog-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "content", label: "Content", catalogKey: "blog-content-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "rich-text", label: "Rich text", catalogKey: "rich-text-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "faq", label: "FAQ", catalogKey: "faqs-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "team", label: "Team", catalogKey: "team-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "careers", label: "Careers", catalogKey: "careers-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "contacts", label: "Contacts", catalogKey: "contacts-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "newsletter", label: "Newsletter", catalogKey: "newsletter-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "cta", label: "Call to action", catalogKey: "cta-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "numbers", label: "Numbers", catalogKey: "numbers-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "http-codes", label: "Http codes", catalogKey: "http-codes-white-pattern", hasVariants: true, hasPatternSwitch: true },
          { id: "modals", label: "Modals", catalogKey: "modals-gray", hasVariants: true },
          { id: "cookies", label: "Cookies", catalogKey: "cookies-white", hasVariants: true },
          { id: "footers", label: "Footers", catalogKey: "footers-white-pattern", hasVariants: true, hasPatternSwitch: true },
        ],
      },
    ],
  },
];

export const COLOR_VARIANTS: { id: ColorVariant; label: string; color?: string; img?: string }[] = [
  { id: "white", label: "White", color: "#ffffff" },
  { id: "gray", label: "Gray", color: "#cfd5dc" },
  { id: "dark", label: "Dark", color: "#2A3342" },
  { id: "gray-wave", label: "Gray wave", img: "/assets/icons/variants/gray-wave.svg" },
  { id: "dark-wave", label: "Dark wave", img: "/assets/icons/variants/dark-wave.svg" },
];

function findCategoryMeta(categoryId: string) {
  for (const group of SIDEBAR_GROUPS) {
    for (const sub of group.subgroups) {
      const found = sub.items.find((i) => i.id === categoryId);
      if (found) return found;
    }
  }
  return null;
}

function mapCategoryToTemplateKey(categoryId: string, variant: ColorVariant): SectionTemplateKey {
  if (categoryId === "headers") {
    return variant === "dark" || variant === "dark-wave" ? "flex-header-dark" : "flex-header-hero";
  }
  if (categoryId === "navigations" || categoryId.startsWith("dash-")) return "flex-navigation";
  if (categoryId === "how-it-works") return "flex-how-it-works";
  if (categoryId === "pricing") return "flex-pricing";
  if (categoryId === "testimonials") return "flex-testimonials";
  if (categoryId === "cta" || categoryId === "newsletter" || categoryId === "sign-up") return "flex-cta";
  if (categoryId === "footers") return "flex-footer";
  return "flex-features-grid";
}

export function getCatalogItemsForCategory(
  categoryId: string,
  variant: ColorVariant,
  pattern: boolean
): CatalogTemplate[] {
  const meta = findCategoryMeta(categoryId);
  const defaultKey = meta?.catalogKey ?? "headers-white-pattern";

  // Attempt exact variant/pattern manifest key match first
  const basePrefix = defaultKey
    .replace(/-white-pattern$/, "")
    .replace(/-gray-pattern$/, "")
    .replace(/-dark-pattern$/, "")
    .replace(/-white$/, "")
    .replace(/-gray$/, "")
    .replace(/-dark$/, "");

  const candidates = [
    `${basePrefix}-${variant}${pattern ? "-pattern" : ""}`,
    `${basePrefix}-${variant}`,
    `${basePrefix}-${variant}-pattern`,
    defaultKey,
  ];

  let chosenKey = defaultKey;
  let entries = PREVIEW_MANIFEST[defaultKey] ?? [];
  for (const c of candidates) {
    if (PREVIEW_MANIFEST[c] && PREVIEW_MANIFEST[c].length > 0) {
      chosenKey = c;
      entries = PREVIEW_MANIFEST[c];
      break;
    }
  }

  if (entries.length === 0) {
    chosenKey = "headers-white-pattern";
    entries = PREVIEW_MANIFEST["headers-white-pattern"] ?? [];
  }

  const tplKey = mapCategoryToTemplateKey(categoryId, variant);
  const catTitle = meta?.label ?? "Flex Component";

  return entries.map((entry, idx) => ({
    id: `${chosenKey}_${entry.id}`,
    categoryId,
    catalogKey: chosenKey,
    templateKey: tplKey,
    title: `${catTitle} #${idx + 1}`,
    variant,
    pattern,
    previewImage: entry.preview,
  }));
}

function makePath(
  leafTag: string,
  leafIcon: "box" | "section" | "text" | "image" | "link"
): EditableNode["breadcrumbPath"] {
  return [
    { tag: "body", iconType: "box" },
    { tag: "div", iconType: "box" },
    { tag: "section", iconType: "section" },
    { tag: "div", iconType: "box" },
    { tag: "div", iconType: "box" },
    { tag: "div", iconType: "box" },
    { tag: "div", iconType: "box" },
    { tag: leafTag, iconType: leafIcon },
  ];
}

export function createSectionInstance(
  templateKey: SectionTemplateKey,
  options?: { variant?: ColorVariant; pattern?: boolean; uid?: string; componentId?: string }
): CanvasSection {
  const uid = options?.uid ?? `sec_${Math.random().toString(36).slice(2, 9)}`;
  const variant = options?.variant ?? (templateKey === "flex-header-dark" ? "dark" : "white");
  const pattern = options?.pattern ?? true;

  switch (templateKey) {
    case "flex-header-hero":
    case "flex-header-dark":
      return {
        uid,
        templateKey,
        category: "headers",
        componentId: options?.componentId ?? "6114cd58_01_awz",
        title: "Flex Header Hero",
        variant,
        pattern,
        connected: false,
        groupOrders: {
          navLinks: ["nav1", "nav2", "nav3", "nav4"],
          heroButtons: ["ctaPrimary", "ctaSecondary"],
          heroColumns: ["leftCol", "rightCol"],
        },
        nodes: {
          nav1: {
            id: "nav1",
            tag: "A",
            label: "Link",
            text: "Product",
            classes: ["text-coolGray-500", "hover:text-coolGray-900", "font-medium"],
            href: "#product",
            breadcrumbPath: makePath("a", "link"),
          },
          nav2: {
            id: "nav2",
            tag: "A",
            label: "Link",
            text: "Features",
            classes: ["text-coolGray-500", "hover:text-coolGray-900", "font-medium"],
            href: "#features",
            breadcrumbPath: makePath("a", "link"),
          },
          nav3: {
            id: "nav3",
            tag: "A",
            label: "Link",
            text: "Resources",
            classes: ["text-coolGray-500", "hover:text-coolGray-900", "font-medium"],
            href: "#resources",
            breadcrumbPath: makePath("a", "link"),
          },
          nav4: {
            id: "nav4",
            tag: "A",
            label: "Link",
            text: "Pricing",
            classes: ["text-coolGray-500", "hover:text-coolGray-900", "font-medium"],
            href: "#pricing",
            breadcrumbPath: makePath("a", "link"),
          },
          login: {
            id: "login",
            tag: "A",
            label: "Link",
            text: "Log In",
            classes: ["inline-block", "py-2", "px-4", "mr-2", "leading-5", "text-coolGray-500", "font-medium", "rounded-md"],
            href: "#login",
            breadcrumbPath: makePath("a", "link"),
          },
          signup: {
            id: "signup",
            tag: "A",
            label: "Button",
            text: "Sign Up",
            classes: ["inline-block", "py-2", "px-4", "text-sm", "leading-5", "text-green-50", "bg-green-500", "hover:bg-green-600", "font-medium", "rounded-md"],
            href: "#signup",
            breadcrumbPath: makePath("a", "link"),
          },
          badge: {
            id: "badge",
            tag: "SPAN",
            label: "Badge",
            text: "HEADER",
            classes: ["inline-block", "py-px", "px-2", "mb-4", "text-xs", "leading-5", "text-white", "bg-green-500", "font-medium", "uppercase", "rounded-full", "shadow-sm"],
            breadcrumbPath: makePath("span", "text"),
          },
          heading: {
            id: "heading",
            tag: "H1",
            label: "Heading",
            text: "A small business is only as good as its tools.",
            classes: ["mb-6", "text-3xl", "md:text-5xl", "lg:text-6xl", "leading-tight", "font-bold", "tracking-tight"],
            breadcrumbPath: makePath("h1", "text"),
          },
          subtitle: {
            id: "subtitle",
            tag: "P",
            label: "Paragraph",
            text: "We’re different. Flex is the only saas business platform that lets you run your business on one platform, seamlessly across all digital channels.",
            classes: ["mb-8", "text-lg", "md:text-xl", "text-coolGray-500", "font-medium"],
            breadcrumbPath: makePath("p", "text"),
          },
          ctaPrimary: {
            id: "ctaPrimary",
            tag: "A",
            label: "Button",
            text: "Request a Demo",
            classes: ["inline-block", "py-4", "px-7", "w-full", "text-base", "md:text-lg", "leading-4", "text-green-50", "font-medium", "text-center", "bg-green-500", "hover:bg-green-600", "rounded-md", "shadow-sm"],
            href: "#demo",
            breadcrumbPath: makePath("a", "link"),
          },
          ctaSecondary: {
            id: "ctaSecondary",
            tag: "A",
            label: "Button",
            text: "Sign Up",
            classes: ["inline-block", "py-4", "px-7", "w-full", "text-base", "md:text-lg", "leading-4", "text-coolGray-800", "font-medium", "text-center", "bg-white", "hover:bg-coolGray-100", "border", "border-coolGray-200", "rounded-md", "shadow-sm"],
            href: "#signup",
            breadcrumbPath: makePath("a", "link"),
          },
          heroImage: {
            id: "heroImage",
            tag: "IMG",
            label: "Image",
            text: "Flex workspace team photo",
            src: "/flex-ui-assets/images/headers/header.jpg",
            classes: ["relative", "rounded-2xl", "w-full", "object-cover"],
            breadcrumbPath: makePath("img", "image"),
          },
        },
      };

    case "flex-navigation":
      return {
        uid,
        templateKey,
        category: "navigations",
        componentId: options?.componentId ?? "c9214af6_01_awz",
        title: "Flex Navigation",
        variant,
        pattern: false,
        connected: true,
        groupOrders: {
          navLinks: ["nav1", "nav2", "nav3", "nav4"],
        },
        nodes: {
          nav1: { id: "nav1", tag: "A", label: "Link", text: "Product", classes: ["text-coolGray-500", "font-medium"], href: "#", breadcrumbPath: makePath("a", "link") },
          nav2: { id: "nav2", tag: "A", label: "Link", text: "Features", classes: ["text-coolGray-500", "font-medium"], href: "#", breadcrumbPath: makePath("a", "link") },
          nav3: { id: "nav3", tag: "A", label: "Link", text: "Resources", classes: ["text-coolGray-500", "font-medium"], href: "#", breadcrumbPath: makePath("a", "link") },
          nav4: { id: "nav4", tag: "A", label: "Link", text: "Pricing", classes: ["text-coolGray-500", "font-medium"], href: "#", breadcrumbPath: makePath("a", "link") },
          cta: { id: "cta", tag: "A", label: "Button", text: "Sign Up", classes: ["py-2", "px-4", "text-sm", "text-green-50", "bg-green-500", "font-medium", "rounded-md"], href: "#", breadcrumbPath: makePath("a", "link") },
        },
      };

    case "flex-features-grid":
      return {
        uid,
        templateKey,
        category: "features",
        componentId: options?.componentId ?? "79798086_01_awz",
        title: "Flex Features Grid",
        variant,
        pattern,
        connected: false,
        groupOrders: {
          featureCards: ["card1", "card2", "card3"],
        },
        nodes: {
          badge: { id: "badge", tag: "SPAN", label: "Badge", text: "FEATURES", classes: ["inline-block", "py-px", "px-2", "mb-4", "text-xs", "leading-5", "text-green-500", "bg-green-100", "font-medium", "uppercase", "rounded-full"], breadcrumbPath: makePath("span", "text") },
          heading: { id: "heading", tag: "H2", label: "Heading", text: "Gain more insight into how people use your", classes: ["mb-4", "text-3xl", "md:text-4xl", "leading-tight", "font-bold", "tracking-tight"], breadcrumbPath: makePath("h2", "text") },
          subtitle: { id: "subtitle", tag: "P", label: "Paragraph", text: "With our integrated CRM, project management, collaboration and invoicing capabilities, you can manage every aspect of your business in one secure platform.", classes: ["text-lg", "md:text-xl", "text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
          f1Title: { id: "f1Title", tag: "H3", label: "Feature Title", text: "Measure your performance", classes: ["mb-3", "text-xl", "leading-tight", "font-bold"], breadcrumbPath: makePath("h3", "text") },
          f1Desc: { id: "f1Desc", tag: "P", label: "Paragraph", text: "Stay connected with your team and make quick decisions wherever you are.", classes: ["text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
          f2Title: { id: "f2Title", tag: "H3", label: "Feature Title", text: "Custom analytics", classes: ["mb-3", "text-xl", "leading-tight", "font-bold"], breadcrumbPath: makePath("h3", "text") },
          f2Desc: { id: "f2Desc", tag: "P", label: "Paragraph", text: "Get a complete sales dashboard in the cloud. See activity, revenue and social metrics all in one place.", classes: ["text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
          f3Title: { id: "f3Title", tag: "H3", label: "Feature Title", text: "Team Management", classes: ["mb-3", "text-xl", "leading-tight", "font-bold"], breadcrumbPath: makePath("h3", "text") },
          f3Desc: { id: "f3Desc", tag: "P", label: "Paragraph", text: "Our calendar lets you know what is happening with customer and projects so you are able to control process.", classes: ["text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
        },
      };

    case "flex-how-it-works":
      return {
        uid,
        templateKey,
        category: "how-it-works",
        componentId: options?.componentId ?? "7609e005_01_awz",
        title: "Flex How It Works",
        variant,
        pattern,
        connected: false,
        groupOrders: {
          stepCards: ["step1", "step2", "step3"],
        },
        nodes: {
          badge: { id: "badge", tag: "SPAN", label: "Badge", text: "HOW IT WORKS", classes: ["inline-block", "py-px", "px-2", "mb-4", "text-xs", "leading-5", "text-green-500", "bg-green-100", "font-medium", "uppercase", "rounded-full"], breadcrumbPath: makePath("span", "text") },
          heading: { id: "heading", tag: "H2", label: "Heading", text: "Gain more insight into how people use your workflow", classes: ["mb-4", "text-3xl", "md:text-4xl", "leading-tight", "font-bold", "tracking-tight"], breadcrumbPath: makePath("h2", "text") },
          s1: { id: "s1", tag: "H3", label: "Step Title", text: "Connect your tools", classes: ["mb-2", "text-xl", "font-bold"], breadcrumbPath: makePath("h3", "text") },
          s1Desc: { id: "s1Desc", tag: "P", label: "Step Description", text: "Configure integrations and deploy automated dashboards in minutes with zero boilerplate.", classes: ["text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
          s2: { id: "s2", tag: "H3", label: "Step Title", text: "Automate daily reporting", classes: ["mb-2", "text-xl", "font-bold"], breadcrumbPath: makePath("h3", "text") },
          s2Desc: { id: "s2Desc", tag: "P", label: "Step Description", text: "Schedule automated snapshots and share real-time metrics across every department.", classes: ["text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
          s3: { id: "s3", tag: "H3", label: "Step Title", text: "Scale across every channel", classes: ["mb-2", "text-xl", "font-bold"], breadcrumbPath: makePath("h3", "text") },
          s3Desc: { id: "s3Desc", tag: "P", label: "Step Description", text: "Monitor customer journeys and grow conversion rates with unified analytics.", classes: ["text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
        },
      };

    case "flex-pricing":
      return {
        uid,
        templateKey,
        category: "pricing",
        componentId: options?.componentId ?? "e9e21a57_01_awz",
        title: "Flex Pricing",
        variant,
        pattern,
        connected: false,
        groupOrders: {
          pricingCards: ["tier1", "tier2", "tier3"],
        },
        nodes: {
          badge: { id: "badge", tag: "SPAN", label: "Badge", text: "PRICING", classes: ["inline-block", "py-px", "px-2", "mb-4", "text-xs", "leading-5", "text-green-500", "bg-green-100", "font-medium", "uppercase", "rounded-full"], breadcrumbPath: makePath("span", "text") },
          heading: { id: "heading", tag: "H2", label: "Heading", text: "Flexible pricing plan for your startup", classes: ["mb-4", "text-3xl", "md:text-5xl", "leading-tight", "font-bold", "tracking-tight"], breadcrumbPath: makePath("h2", "text") },
          subtitle: { id: "subtitle", tag: "P", label: "Paragraph", text: "Pricing that scales with your business immediately.", classes: ["text-lg", "text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
          p1Name: { id: "p1Name", tag: "P", label: "Plan Name", text: "Basic Plan", classes: ["text-base", "font-semibold"], breadcrumbPath: makePath("p", "text") },
          p1Price: { id: "p1Price", tag: "SPAN", label: "Price", text: "$10", classes: ["text-5xl", "font-semibold", "tracking-tight"], breadcrumbPath: makePath("span", "text") },
          p1Desc: { id: "p1Desc", tag: "P", label: "Plan Description", text: "For solo builders getting started", classes: ["text-coolGray-500"], breadcrumbPath: makePath("p", "text") },
          p1Btn: { id: "p1Btn", tag: "A", label: "Button", text: "Request a Demo", classes: ["w-full", "py-3.5", "text-center", "font-medium", "text-white"], href: "#", breadcrumbPath: makePath("a", "link") },
          p2Name: { id: "p2Name", tag: "P", label: "Plan Name", text: "Freelancer Plan", classes: ["text-base", "font-semibold"], breadcrumbPath: makePath("p", "text") },
          p2Price: { id: "p2Price", tag: "SPAN", label: "Price", text: "$99", classes: ["text-5xl", "font-semibold", "tracking-tight"], breadcrumbPath: makePath("span", "text") },
          p2Desc: { id: "p2Desc", tag: "P", label: "Plan Description", text: "For growing teams & startups", classes: ["text-coolGray-500"], breadcrumbPath: makePath("p", "text") },
          p2Btn: { id: "p2Btn", tag: "A", label: "Button", text: "Request a Demo", classes: ["w-full", "py-3.5", "text-center", "font-medium", "text-white"], href: "#", breadcrumbPath: makePath("a", "link") },
          p3Name: { id: "p3Name", tag: "P", label: "Plan Name", text: "Enterprise Plan", classes: ["text-base", "font-semibold"], breadcrumbPath: makePath("p", "text") },
          p3Price: { id: "p3Price", tag: "SPAN", label: "Price", text: "$799", classes: ["text-5xl", "font-semibold", "tracking-tight"], breadcrumbPath: makePath("span", "text") },
          p3Desc: { id: "p3Desc", tag: "P", label: "Plan Description", text: "Dedicated scale & SLA", classes: ["text-coolGray-500"], breadcrumbPath: makePath("p", "text") },
          p3Btn: { id: "p3Btn", tag: "A", label: "Button", text: "Request a Demo", classes: ["w-full", "py-3.5", "text-center", "font-medium", "text-white"], href: "#", breadcrumbPath: makePath("a", "link") },
        },
      };

    case "flex-testimonials":
      return {
        uid,
        templateKey,
        category: "testimonials",
        componentId: options?.componentId ?? "testimonials_01",
        title: "Flex Testimonials",
        variant,
        pattern,
        connected: false,
        nodes: {
          badge: { id: "badge", tag: "SPAN", label: "Badge", text: "QUOTES", classes: ["inline-block", "py-px", "px-2", "mb-4", "text-xs", "text-green-500", "bg-green-100", "font-medium", "uppercase", "rounded-full"], breadcrumbPath: makePath("span", "text") },
          quote: { id: "quote", tag: "H2", label: "Quote", text: "The best solution for anyone who wants to work a flexible schedule but still earn a full-time income.", classes: ["mb-6", "text-2xl", "md:text-4xl", "font-semibold", "leading-snug"], breadcrumbPath: makePath("h2", "text") },
          author: { id: "author", tag: "P", label: "Author", text: "Macauley Herring — CEO & Founder at Flex", classes: ["text-base", "text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
        },
      };

    case "flex-cta":
      return {
        uid,
        templateKey,
        category: "cta",
        componentId: options?.componentId ?? "cta_01",
        title: "Flex Call to Action",
        variant,
        pattern,
        connected: false,
        nodes: {
          heading: { id: "heading", tag: "H2", label: "Heading", text: "The fastest way from idea to live site. Period.", classes: ["mb-4", "text-3xl", "md:text-4xl", "font-bold", "tracking-tight"], breadcrumbPath: makePath("h2", "text") },
          subtitle: { id: "subtitle", tag: "P", label: "Paragraph", text: "Flex is a small SaaS business. Flex isn’t a traditional company. We believe a diverse team, approaches to work and transparency are key to our success.", classes: ["text-lg", "text-coolGray-400", "font-medium"], breadcrumbPath: makePath("p", "text") },
          ctaPrimary: { id: "ctaPrimary", tag: "A", label: "Button", text: "Get Started", classes: ["inline-block", "py-3.5", "px-7", "text-base", "text-green-50", "bg-green-500", "hover:bg-green-600", "font-medium", "rounded-md"], href: "#", breadcrumbPath: makePath("a", "link") },
        },
      };

    case "flex-footer":
    default:
      return {
        uid,
        templateKey: "flex-footer",
        category: "footers",
        componentId: options?.componentId ?? "footer_01",
        title: "Flex Footer",
        variant,
        pattern,
        connected: true,
        nodes: {
          copyright: { id: "copyright", tag: "P", label: "Copyright", text: "© 2026 Flex. All rights reserved.", classes: ["text-sm", "text-coolGray-400", "font-medium"], breadcrumbPath: makePath("p", "text") },
        },
      };
  }
}

export const INITIAL_PAGES: EditorPage[] = [
  {
    id: "page_index",
    name: "index.html",
    title: "Home — Flex",
    gridX: 40,
    gridY: 40,
    sections: [
      createSectionInstance("flex-header-hero", {
        uid: "sec_initial_hero",
        variant: "white",
        pattern: true,
        componentId: "6114cd58_01_awz",
      }),
    ],
  },
];
