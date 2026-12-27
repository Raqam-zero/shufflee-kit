import {
  CanvasSection,
  CatalogTemplate,
  ColorVariant,
  EditableNode,
  EditorPage,
  SectionTemplateKey,
  SidebarGroup,
} from "@/types/editor";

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
  {
    id: "dashboard",
    title: "DASHBOARD",
    subgroups: [
      {
        label: "NAVIGATIONS",
        items: [
          { id: "dash-vertical", label: "Vertical", catalogKey: "dashboard-navigations" },
          { id: "dash-horizontal", label: "Horizontal", catalogKey: "dashboard-navigations-horizontal" },
          { id: "dash-page-headings", label: "Page headings", catalogKey: "dashboard-page-headings" },
          { id: "dash-section-headings", label: "Section headings", catalogKey: "dashboard-section-headings" },
        ],
      },
      {
        label: "STATS",
        items: [
          { id: "dash-graphs", label: "Graphs", catalogKey: "dashboard-graphs" },
          { id: "dash-charts", label: "Charts", catalogKey: "dashboard-charts" },
          { id: "dash-stats", label: "Stats", catalogKey: "dashboard-stats" },
        ],
      },
      {
        label: "CARDS",
        items: [
          { id: "dash-card-headings", label: "Headings", catalogKey: "dashboard-card-headings" },
          { id: "dash-cards", label: "Cards", catalogKey: "dashboard-cards" },
        ],
      },
      {
        label: "DATA",
        items: [
          { id: "dash-forms", label: "Forms", catalogKey: "dashboard-forms" },
          { id: "dash-tables", label: "Tables", catalogKey: "dashboard-tables" },
        ],
      },
      {
        label: "ANNOUNCEMENTS",
        items: [
          { id: "dash-modals", label: "Modals", catalogKey: "dashboard-modals" },
          { id: "dash-notifications", label: "Notifications", catalogKey: "dashboard-notifications" },
          { id: "dash-banners", label: "Banners", catalogKey: "dashboard-banners" },
          { id: "dash-alerts", label: "Alerts", catalogKey: "dashboard-alerts" },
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

export const CATALOG_TEMPLATES: CatalogTemplate[] = [
  // Headers
  {
    id: "6114cd58_01_awz",
    categoryKey: "headers",
    templateKey: "flex-header-hero",
    title: "Hero Split with Office Photo",
    variant: "white",
    pattern: true,
    previewImage: "/previews/headers-white-pattern_6114cd58_01_awz.webp",
  },
  {
    id: "1304612e_01_awz",
    categoryKey: "headers",
    templateKey: "flex-header-hero",
    title: "Hero Split Clean White",
    variant: "white",
    pattern: false,
    previewImage: "/previews/headers-white_1304612e_01_awz.webp",
  },
  {
    id: "320bf349_01_awz",
    categoryKey: "headers",
    templateKey: "flex-header-dark",
    title: "Hero Split Dark Slate",
    variant: "dark",
    pattern: true,
    previewImage: "/previews/headers-dark_320bf349_01_awz.webp",
  },
  {
    id: "b6668f5c_01_awz",
    categoryKey: "headers",
    templateKey: "flex-header-hero",
    title: "Hero Wave Accent Gray",
    variant: "gray-wave",
    pattern: false,
    previewImage: "/previews/headers-gray-wave_b6668f5c_01_awz.webp",
  },
  {
    id: "06d8efb8_01_awz",
    categoryKey: "headers",
    templateKey: "flex-header-dark",
    title: "Hero Wave Accent Dark",
    variant: "dark-wave",
    pattern: false,
    previewImage: "/previews/headers-dark-wave_06d8efb8_01_awz.webp",
    locked: true,
  },

  // Navigations
  {
    id: "c9214af6_01_awz",
    categoryKey: "navigations",
    templateKey: "flex-navigation",
    title: "Centered Links Navbar",
    variant: "white",
    pattern: false,
    previewImage: "/previews/navigations-white_c9214af6_01_awz.webp",
  },
  {
    id: "6c5593b4_01_awz",
    categoryKey: "navigations",
    templateKey: "flex-navigation",
    title: "Dark Centered Navbar",
    variant: "dark",
    pattern: false,
    previewImage: "/previews/navigations-dark_6c5593b4_01_awz.webp",
  },

  // Features
  {
    id: "79798086_01_awz",
    categoryKey: "features",
    templateKey: "flex-features-grid",
    title: "3-Column Feature Cards",
    variant: "white",
    pattern: true,
    previewImage: "/previews/features-white-pattern_79798086_01_awz.webp",
  },
  {
    id: "e0976aa5_01_awz",
    categoryKey: "features",
    templateKey: "flex-features-grid",
    title: "Features Gray Pattern",
    variant: "gray",
    pattern: true,
    previewImage: "/previews/features-gray-pattern_e0976aa5_01_awz.webp",
  },
  {
    id: "42a03553_01_awz",
    categoryKey: "features",
    templateKey: "flex-features-grid",
    title: "Features Dark Pattern",
    variant: "dark",
    pattern: true,
    previewImage: "/previews/features-dark-pattern_42a03553_01_awz.webp",
  },

  // How it works
  {
    id: "7609e005_01_awz",
    categoryKey: "how-it-works",
    templateKey: "flex-how-it-works",
    title: "3-Step Process Timeline",
    variant: "white",
    pattern: true,
    previewImage: "/previews/how-it-works-white-pattern_7609e005_01_awz.webp",
  },
  {
    id: "603ecbac_01_awz",
    categoryKey: "how-it-works",
    templateKey: "flex-how-it-works",
    title: "Process Timeline Gray",
    variant: "gray",
    pattern: true,
    previewImage: "/previews/how-it-works-gray-pattern_603ecbac_01_awz.webp",
  },
  {
    id: "c209945a_01_awz",
    categoryKey: "how-it-works",
    templateKey: "flex-how-it-works",
    title: "Process Timeline Dark",
    variant: "dark",
    pattern: true,
    previewImage: "/previews/how-it-works-dark-pattern_c209945a_01_awz.webp",
  },

  // Pricing
  {
    id: "e9e21a57_01_awz",
    categoryKey: "pricing",
    templateKey: "flex-pricing",
    title: "3-Tier SaaS Pricing",
    variant: "white",
    pattern: true,
    previewImage: "/previews/pricing-white-pattern_e9e21a57_01_awz.webp",
  },
  {
    id: "163f6f95_01_awz",
    categoryKey: "pricing",
    templateKey: "flex-pricing",
    title: "Pricing Table Gray",
    variant: "gray",
    pattern: true,
    previewImage: "/previews/pricing-gray-pattern_163f6f95_01_awz.webp",
  },
  {
    id: "b4083063_01_awz",
    categoryKey: "pricing",
    templateKey: "flex-pricing",
    title: "Pricing Table Dark",
    variant: "dark",
    pattern: true,
    previewImage: "/previews/pricing-dark-pattern_b4083063_01_awz.webp",
  },

  // Testimonials
  {
    id: "testimonials_01",
    categoryKey: "testimonials",
    templateKey: "flex-testimonials",
    title: "Customer Quote Cards",
    variant: "white",
    pattern: true,
    previewImage: "/previews/features-white-pattern_79798086_01_awz.webp",
  },

  // CTA
  {
    id: "cta_01",
    categoryKey: "cta",
    templateKey: "flex-cta",
    title: "Centered Conversion Banner",
    variant: "dark",
    pattern: true,
    previewImage: "/previews/pricing-dark-pattern_b4083063_01_awz.webp",
  },

  // Footers
  {
    id: "footer_01",
    categoryKey: "footers",
    templateKey: "flex-footer",
    title: "Multi-Column SaaS Footer",
    variant: "white",
    pattern: true,
    previewImage: "/previews/navigations-white_c9214af6_01_awz.webp",
  },
];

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
        nodes: {
          badge: { id: "badge", tag: "SPAN", label: "Badge", text: "HOW IT WORKS", classes: ["inline-block", "py-px", "px-2", "mb-4", "text-xs", "leading-5", "text-green-500", "bg-green-100", "font-medium", "uppercase", "rounded-full"], breadcrumbPath: makePath("span", "text") },
          heading: { id: "heading", tag: "H2", label: "Heading", text: "Gain more insight into how people use your workflow", classes: ["mb-4", "text-3xl", "md:text-4xl", "leading-tight", "font-bold", "tracking-tight"], breadcrumbPath: makePath("h2", "text") },
          s1: { id: "s1", tag: "H3", label: "Step Title", text: "Connect your tools", classes: ["mb-2", "text-xl", "font-bold"], breadcrumbPath: makePath("h3", "text") },
          s2: { id: "s2", tag: "H3", label: "Step Title", text: "Automate daily reporting", classes: ["mb-2", "text-xl", "font-bold"], breadcrumbPath: makePath("h3", "text") },
          s3: { id: "s3", tag: "H3", label: "Step Title", text: "Scale across every channel", classes: ["mb-2", "text-xl", "font-bold"], breadcrumbPath: makePath("h3", "text") },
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
        nodes: {
          badge: { id: "badge", tag: "SPAN", label: "Badge", text: "PRICING", classes: ["inline-block", "py-px", "px-2", "mb-4", "text-xs", "leading-5", "text-green-500", "bg-green-100", "font-medium", "uppercase", "rounded-full"], breadcrumbPath: makePath("span", "text") },
          heading: { id: "heading", tag: "H2", label: "Heading", text: "Flexible pricing plan for your startup", classes: ["mb-4", "text-3xl", "md:text-5xl", "leading-tight", "font-bold", "tracking-tight"], breadcrumbPath: makePath("h2", "text") },
          subtitle: { id: "subtitle", tag: "P", label: "Paragraph", text: "Pricing that scales with your business immediately.", classes: ["text-lg", "text-coolGray-500", "font-medium"], breadcrumbPath: makePath("p", "text") },
          p1Price: { id: "p1Price", tag: "SPAN", label: "Price", text: "$10", classes: ["text-5xl", "font-semibold", "tracking-tight"], breadcrumbPath: makePath("span", "text") },
          p2Price: { id: "p2Price", tag: "SPAN", label: "Price", text: "$99", classes: ["text-5xl", "font-semibold", "tracking-tight"], breadcrumbPath: makePath("span", "text") },
          p3Price: { id: "p3Price", tag: "SPAN", label: "Price", text: "$799", classes: ["text-5xl", "font-semibold", "tracking-tight"], breadcrumbPath: makePath("span", "text") },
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
