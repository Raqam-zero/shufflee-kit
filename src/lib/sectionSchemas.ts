import type { InspectorFocusGroup } from "@/types/shufflekit";

export type FieldType =
  | "text"
  | "textarea"
  | "image"
  | "video"
  | "toggle"
  | "number"
  | "stringList"
  | "list";

export interface SchemaItemField {
  key: string;
  label: string;
  type: Exclude<FieldType, "list">;
  placeholder?: string;
}

export interface SchemaField {
  key: string;
  label: string;
  type: FieldType;
  group: Exclude<InspectorFocusGroup, "all">;
  placeholder?: string;
  hint?: string;
  defaultValue?: unknown;
  itemLabelKey?: string;
  addItemLabel?: string;
  itemTemplate?: Record<string, unknown>;
  itemFields?: SchemaItemField[];
}

export interface SectionEditorSchema {
  title: string;
  subtitle: string;
  fields: SchemaField[];
}

export const GROUP_LABELS: Record<Exclude<InspectorFocusGroup, "all">, string> = {
  text: "Text & Headlines",
  media: "Images & Video",
  buttons: "Buttons & CTAs",
  links: "Navigation & Links",
  items: "Cards, Items & Lists",
};

const NAV_LINK_FIELDS: SchemaItemField[] = [
  { key: "label", label: "Label", type: "text", placeholder: "Link text" },
  { key: "href", label: "Link URL / Anchor", type: "text", placeholder: "#section or /page" },
];

const STAT_FIELDS: SchemaItemField[] = [
  { key: "value", label: "Value / Number", type: "text", placeholder: "100+" },
  { key: "label", label: "Label", type: "text", placeholder: "Clients" },
];

const FAQ_FIELDS: SchemaItemField[] = [
  { key: "question", label: "Question", type: "text", placeholder: "Ask a question..." },
  { key: "answer", label: "Answer", type: "textarea", placeholder: "Answer..." },
];

function makeFmHeaderSchema(
  title: string,
  defaults: {
    brandName: string;
    ctaLabel?: string;
    ctaHref?: string;
    navLinks: { label: string; href: string }[];
    announcementText?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
    badgeText?: string;
    menuLabel?: string;
    hasCta?: boolean;
    hasAvatar?: boolean;
  }
): SectionEditorSchema {
  const fields: SchemaField[] = [
    {
      key: "brandName",
      label: "Brand / Logo Name",
      type: "text",
      group: "text",
      defaultValue: defaults.brandName,
    },
    {
      key: "logoImage",
      label: "Custom Logo Image (Optional)",
      type: "image",
      group: "media",
      hint: "Upload a logo image to replace the default mark/text.",
      defaultValue: "",
    },
  ];

  if (defaults.hasAvatar) {
    fields.push({
      key: "avatarImage",
      label: "Profile Avatar Image",
      type: "image",
      group: "media",
      defaultValue: "",
    });
  }

  if (defaults.announcementText !== undefined) {
    fields.push({
      key: "announcementText",
      label: "Top Announcement Strip",
      type: "text",
      group: "text",
      defaultValue: defaults.announcementText,
    });
  }

  if (defaults.badgeText !== undefined) {
    fields.push({
      key: "badgeText",
      label: "Status / Count Badge",
      type: "text",
      group: "text",
      defaultValue: defaults.badgeText,
    });
  }

  if (defaults.menuLabel !== undefined) {
    fields.push({
      key: "menuLabel",
      label: "Menu Button Label",
      type: "text",
      group: "buttons",
      defaultValue: defaults.menuLabel,
    });
  }

  if (defaults.hasCta !== false) {
    fields.push(
      {
        key: "ctaLabel",
        label: "CTA Button Text",
        type: "text",
        group: "buttons",
        defaultValue: defaults.ctaLabel ?? "Get Started",
      },
      {
        key: "ctaHref",
        label: "CTA Button Link",
        type: "text",
        group: "buttons",
        defaultValue: defaults.ctaHref ?? "#pricing",
      }
    );
  }

  if (defaults.secondaryLabel !== undefined) {
    fields.push(
      {
        key: "secondaryLabel",
        label: "Secondary Link Text",
        type: "text",
        group: "buttons",
        defaultValue: defaults.secondaryLabel,
      },
      {
        key: "secondaryHref",
        label: "Secondary Link URL",
        type: "text",
        group: "buttons",
        defaultValue: defaults.secondaryHref ?? "#signin",
      }
    );
  }

  fields.push({
    key: "navLinks",
    label: "Navigation Links",
    type: "list",
    group: "links",
    itemLabelKey: "label",
    addItemLabel: "Add Link",
    defaultValue: defaults.navLinks,
    itemTemplate: { label: "New Link", href: "#section" },
    itemFields: NAV_LINK_FIELDS,
  });

  return {
    title,
    subtitle: "Header brand, logo, nav links & CTA",
    fields,
  };
}

export const SECTION_SCHEMAS: Record<string, SectionEditorSchema> = {
  // ===========================================================================
  // HEADERS (20)
  // ===========================================================================
  "sx-header-1": {
    title: "StrongX Navbar",
    subtitle: "Brand logo, navigation links, language toggle & CTA",
    fields: [
      { key: "brandName", label: "Brand Name", type: "text", group: "text", defaultValue: "StrongX" },
      { key: "logoImage", label: "Custom Logo Image", type: "image", group: "media", defaultValue: "" },
      { key: "ctaLabel", label: "CTA Button Text", type: "text", group: "buttons", defaultValue: "Join Now" },
      { key: "ctaHref", label: "CTA Button Link", type: "text", group: "buttons", defaultValue: "#pricing" },
      { key: "showLangToggle", label: "Show Language Switcher", type: "toggle", group: "buttons", defaultValue: true },
      {
        key: "navLinks",
        label: "Navigation Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Nav Link",
        defaultValue: [
          { label: "Home", href: "#hero-section" },
          { label: "Services", href: "#our-services" },
          { label: "Trainers", href: "#trainers" },
          { label: "Branches", href: "#branches" },
          { label: "Pricing", href: "#pricing" },
          { label: "FAQ", href: "#faq" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },
  "sx-header-2": {
    title: "StrongX Quick Pills",
    subtitle: "Compact quick-pill navigation header",
    fields: [
      { key: "brandName", label: "Brand Name", type: "text", group: "text", defaultValue: "StrongX" },
      { key: "logoImage", label: "Custom Logo Image", type: "image", group: "media", defaultValue: "" },
      { key: "ctaLabel", label: "CTA Button Text", type: "text", group: "buttons", defaultValue: "Join Now" },
      { key: "ctaHref", label: "CTA Button Link", type: "text", group: "buttons", defaultValue: "#pricing" },
      {
        key: "navLinks",
        label: "Quick Pill Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Pill Link",
        defaultValue: [
          { label: "Services", href: "#our-services" },
          { label: "Schedule", href: "#schedule" },
          { label: "Pricing", href: "#pricing" },
          { label: "Trainers", href: "#trainers" },
          { label: "Branches", href: "#branches" },
          { label: "About", href: "#about-us" },
          { label: "Contact", href: "#contact-us" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },
  "hs-header-1": {
    title: "Heavyset Navbar",
    subtitle: "Brand mark, status strip, links & CTA",
    fields: [
      { key: "brandName", label: "Brand Name", type: "text", group: "text", defaultValue: "HEAVYSET" },
      { key: "topBadge", label: "Right Info Label", type: "text", group: "text", defaultValue: "OPEN 24/7 · 3 LOCATIONS" },
      { key: "logoImage", label: "Custom Logo Image", type: "image", group: "media", defaultValue: "" },
      { key: "ctaLabel", label: "CTA Button Text", type: "text", group: "buttons", defaultValue: "Start free trial" },
      { key: "ctaHref", label: "CTA Button Link", type: "text", group: "buttons", defaultValue: "#hs-cta" },
      {
        key: "navLinks",
        label: "Navigation Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Nav Link",
        defaultValue: [
          { label: "Classes", href: "#hs-programs" },
          { label: "Coaches", href: "#hs-coaches" },
          { label: "Membership", href: "#hs-membership" },
          { label: "Contact", href: "#hs-footer" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },
  "rr-header-1": {
    title: "Rep Republic Navbar",
    subtitle: "Brand mark, rolling links & CTA",
    fields: [
      { key: "brandName", label: "Brand Name", type: "text", group: "text", defaultValue: "REP REPUBLIC" },
      { key: "logoImage", label: "Custom Logo Image", type: "image", group: "media", defaultValue: "" },
      { key: "ctaLabel", label: "CTA Button Text", type: "text", group: "buttons", defaultValue: "Join Today" },
      { key: "ctaHref", label: "CTA Button Link", type: "text", group: "buttons", defaultValue: "#rr-cta" },
      {
        key: "navLinks",
        label: "Navigation Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Nav Link",
        defaultValue: [
          { label: "About", href: "#rr-experience" },
          { label: "Programs", href: "#rr-programs" },
          { label: "Process", href: "#rr-process" },
          { label: "Locations", href: "#rr-clubs" },
          { label: "Blog", href: "#rr-blogs" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },
  "sh-header-1": {
    title: "SHIFT Navbar",
    subtitle: "Minimal header, navigation links & drawer info",
    fields: [
      { key: "brandName", label: "Brand Name", type: "text", group: "text", defaultValue: "SHIFT" },
      { key: "logoImage", label: "Custom Logo Image", type: "image", group: "media", defaultValue: "" },
      { key: "ctaLabel", label: "CTA Button Text", type: "text", group: "buttons", defaultValue: "Try a free class" },
      { key: "ctaHref", label: "CTA Button Link", type: "text", group: "buttons", defaultValue: "#sh-join" },
      { key: "mobileAddress", label: "Drawer Address", type: "text", group: "text", defaultValue: "Drukkerijweg 12, 1014 AB Amsterdam" },
      { key: "mobileHours", label: "Drawer Hours", type: "text", group: "text", defaultValue: "Open daily · 06:00 – 23:00" },
      {
        key: "navLinks",
        label: "Navigation Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Nav Link",
        defaultValue: [
          { label: "Classes", href: "#sh-classes" },
          { label: "Schedule", href: "#sh-timetable" },
          { label: "Pricing", href: "#sh-pricing" },
          { label: "Trainers", href: "#sh-trainers" },
          { label: "About", href: "#sh-manifesto" },
          { label: "Contact", href: "#sh-footer" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },
  "fm-header-01": makeFmHeaderSchema("CINTRA Navbar", {
    brandName: "CINTRA",
    announcementText: "NOW BOOKING Q1 DESIGN & BRAND PARTNERSHIPS — LIMITED AVAILABILITY",
    ctaLabel: "START A PROJECT",
    ctaHref: "#cintra-start",
    navLinks: [
      { label: "WORK", href: "#cintra-work" },
      { label: "STUDIO", href: "#cintra-studio" },
      { label: "SERVICES", href: "#cintra-services" },
      { label: "JOURNAL", href: "#cintra-journal" },
      { label: "CONTACT", href: "#cintra-contact" },
    ],
  }),
  "fm-header-02": makeFmHeaderSchema("Platform Navbar", {
    brandName: "plat—form",
    hasCta: false,
    navLinks: [
      { label: "Home", href: "#platform-home" },
      { label: "Features", href: "#platform-features" },
      { label: "Benefits", href: "#platform-benefits" },
      { label: "Pricing", href: "#platform-pricing" },
      { label: "Testimonials", href: "#platform-testimonials" },
      { label: "FAQ", href: "#platform-faq" },
      { label: "Contact", href: "#platform-contact" },
    ],
  }),
  "fm-header-03": makeFmHeaderSchema("Aiventra Navbar", {
    brandName: "Aiventra",
    ctaLabel: "Start free",
    ctaHref: "#aiventra-start",
    secondaryLabel: "Sign in",
    secondaryHref: "#aiventra-signin",
    navLinks: [
      { label: "Features", href: "#aiventra-features" },
      { label: "Use Cases", href: "#aiventra-use-cases" },
      { label: "Integrations", href: "#aiventra-integrations" },
      { label: "Pricing", href: "#aiventra-pricing" },
      { label: "Customers", href: "#aiventra-customers" },
      { label: "Blog", href: "#aiventra-blog" },
    ],
  }),
  "fm-header-04": makeFmHeaderSchema("Sorbet Navbar", {
    brandName: "Sorbet",
    ctaLabel: "Bag",
    ctaHref: "#sorbet-bag",
    badgeText: "0",
    navLinks: [
      { label: "Shop", href: "#sorbet-shop" },
      { label: "Journal", href: "#sorbet-journal" },
      { label: "About", href: "#sorbet-about" },
      { label: "Gift cards", href: "#sorbet-gift-cards" },
      { label: "Help", href: "#sorbet-help" },
    ],
  }),
  "fm-header-05": makeFmHeaderSchema("Morelle Navbar", {
    brandName: "morelle",
    ctaLabel: "RESERVE A TABLE",
    ctaHref: "#morelle-reserve",
    navLinks: [
      { label: "MENU", href: "#morelle-menu" },
      { label: "OUR STORY", href: "#morelle-our-story" },
      { label: "PRIVATE DINING", href: "#morelle-private-dining" },
      { label: "VISIT", href: "#morelle-visit" },
    ],
  }),
  "fm-header-06": makeFmHeaderSchema("Velia Navbar", {
    brandName: "Velia Moretti",
    hasCta: false,
    hasAvatar: true,
    badgeText: "Available for work",
    navLinks: [
      { label: "Work", href: "#velia-work" },
      { label: "About", href: "#velia-about" },
      { label: "Experience", href: "#velia-experience" },
      { label: "Contact", href: "#velia-contact" },
    ],
  }),
  "fm-header-07": makeFmHeaderSchema("Spector Navbar", {
    brandName: "SPECTOR*",
    hasCta: false,
    navLinks: [
      { label: "Projects", href: "#spector-projects" },
      { label: "About", href: "#spector-about" },
      { label: "Lab", href: "#spector-lab" },
      { label: "Contact", href: "#spector-contact" },
    ],
  }),
  "fm-header-08": makeFmHeaderSchema("Finvero Navbar", {
    brandName: "finvero",
    ctaLabel: "Get Started",
    ctaHref: "#finvero-start",
    navLinks: [
      { label: "Features", href: "#finvero-features" },
      { label: "Integrations", href: "#finvero-integrations" },
      { label: "Pricing", href: "#finvero-pricing" },
      { label: "About", href: "#finvero-about" },
      { label: "Blog", href: "#finvero-blog" },
      { label: "Contact", href: "#finvero-contact" },
    ],
  }),
  "fm-header-09": makeFmHeaderSchema("KIDOLIA Navbar", {
    brandName: "KIDOLIA",
    ctaLabel: "BOOK A VISIT",
    ctaHref: "#kidolia-visit",
    navLinks: [
      { label: "Home", href: "#kidolia-home" },
      { label: "About", href: "#kidolia-about" },
      { label: "Programs", href: "#kidolia-programs" },
      { label: "Tuition", href: "#kidolia-tuition" },
      { label: "Journal", href: "#kidolia-journal" },
      { label: "Contact", href: "#kidolia-contact" },
    ],
  }),
  "fm-header-10": makeFmHeaderSchema("GreenShift Navbar", {
    brandName: "GreenShift",
    ctaLabel: "Contact",
    ctaHref: "#greenshift-contact",
    menuLabel: "Menu",
    navLinks: [
      { label: "Projects", href: "#greenshift-projects" },
      { label: "Impact", href: "#greenshift-impact" },
      { label: "Methodology", href: "#greenshift-methodology" },
      { label: "Insights", href: "#greenshift-insights" },
      { label: "Contact", href: "#greenshift-contact" },
    ],
  }),
  "fm-header-11": makeFmHeaderSchema("EDITORA Navbar", {
    brandName: "EDITORA",
    ctaLabel: "SUBSCRIBE",
    ctaHref: "#editora-subscribe",
    navLinks: [
      { label: "Home", href: "#editora-home" },
      { label: "Articles", href: "#editora-articles" },
      { label: "Categories", href: "#editora-categories" },
      { label: "About", href: "#editora-about" },
      { label: "Contact", href: "#editora-contact" },
    ],
  }),
  "fm-header-12": makeFmHeaderSchema("Sabi Navbar", {
    brandName: "sabi",
    ctaLabel: "Book a class",
    ctaHref: "#sabi-book",
    navLinks: [
      { label: "Classes", href: "#sabi-classes" },
      { label: "Schedule", href: "#sabi-schedule" },
      { label: "Teachers", href: "#sabi-teachers" },
      { label: "Pricing", href: "#sabi-pricing" },
      { label: "About", href: "#sabi-about" },
    ],
  }),
  "fm-header-13": makeFmHeaderSchema("SHADE Navbar", {
    brandName: "SHADE",
    hasCta: false,
    secondaryLabel: "CART (0)",
    secondaryHref: "#shade-cart",
    navLinks: [
      { label: "HOODIES", href: "#shade-hoodies" },
      { label: "TEES", href: "#shade-tees" },
      { label: "ACCESSORIES", href: "#shade-accessories" },
    ],
  }),
  "fm-header-14": makeFmHeaderSchema("Agel Navbar", {
    brandName: "AGEL",
    ctaLabel: "TEMPLATE",
    ctaHref: "#agel-template",
    navLinks: [
      { label: "HOME", href: "#agel-home" },
      { label: "ABOUT", href: "#agel-about" },
      { label: "SERVICES", href: "#agel-services" },
      { label: "PROJECTS", href: "#agel-projects" },
      { label: "REVIEWS", href: "#agel-reviews" },
      { label: "BLOG", href: "#agel-blog" },
      { label: "CONTACT", href: "#agel-contact" },
    ],
  }),
  "fm-header-15": makeFmHeaderSchema("Nord-Å Navbar", {
    brandName: "Nord-Å",
    hasCta: false,
    menuLabel: "MENU",
    navLinks: [
      { label: "Projects", href: "#norda-projects" },
      { label: "Architecture", href: "#norda-architecture" },
      { label: "Practice", href: "#norda-practice" },
      { label: "Journal", href: "#norda-journal" },
      { label: "Contact", href: "#norda-contact" },
    ],
  }),

  // ===========================================================================
  // STRONGX (11 non-header sections)
  // ===========================================================================
  "sx-hero-1": {
    title: "StrongX Video Hero",
    subtitle: "Headlines, badge, background video & images",
    fields: [
      { key: "badge", label: "Top Badge", type: "text", group: "text", defaultValue: "Trusted by 100k+ clients" },
      { key: "headlineLine1", label: "Headline Line 1", type: "text", group: "text", defaultValue: "Transform" },
      { key: "headlineLine2", label: "Headline Line 2 (Accent)", type: "text", group: "text", defaultValue: "body and mind" },
      { key: "headlineLine3", label: "Headline Line 3", type: "text", group: "text", defaultValue: "at Power Gym" },
      {
        key: "subtext",
        label: "Subtitle Description",
        type: "textarea",
        group: "text",
        defaultValue:
          "With thirty years of experience in the health and wellness industry, our fitness solution continues to be a top option throughout Saudi Arabia.",
      },
      { key: "primaryCtaLabel", label: "Primary Button Label", type: "text", group: "buttons", defaultValue: "See more" },
      { key: "primaryCtaHref", label: "Primary Button Link", type: "text", group: "buttons", defaultValue: "#our-services" },
      { key: "mobileCtaLabel", label: "Mobile Button Label", type: "text", group: "buttons", defaultValue: "Join Now" },
      { key: "mobileCtaHref", label: "Mobile Button Link", type: "text", group: "buttons", defaultValue: "https://wa.me/966544477777" },
      { key: "enableVideo", label: "Play Background Video", type: "toggle", group: "media", defaultValue: true },
      {
        key: "videoUrl",
        label: "Background Video (YouTube URL/ID or MP4/WebM)",
        type: "video",
        group: "media",
        hint: "Paste a YouTube link/ID, direct MP4/WebM URL, or upload a video.",
        defaultValue: "https://www.youtube.com/watch?v=9J3gUemvjLg",
      },
      { key: "videoStartSec", label: "YouTube Start Time (sec)", type: "number", group: "media", defaultValue: 8 },
      { key: "desktopImage", label: "Desktop Fallback / Poster Image", type: "image", group: "media", defaultValue: "/images/powergym/carousel/slide-1.jpg" },
      { key: "mobileImage", label: "Mobile Background Image", type: "image", group: "media", defaultValue: "/images/powergym/carousel/slide-3.jpg" },
    ],
  },
  "sx-services-1": {
    title: "Our Services (5 Columns)",
    subtitle: "Heading, description & service columns",
    fields: [
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Our services" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "Power Gym offers core training, recovery, and body-analysis services to help you reach your fitness goals.",
      },
      {
        key: "services",
        label: "Service Columns",
        type: "list",
        group: "items",
        itemLabelKey: "label",
        addItemLabel: "Add Service",
        defaultValue: [
          { id: "service-gym", label: "GYM", href: "/gym", src: "/images/powergym/services/service-gym.jpg" },
          { id: "service-yoga", label: "AEROBICS", href: "/yoga", src: "/images/powergym/services/service-aerobics.jpg" },
          { id: "service-kickfit", label: "CROSSFIT", href: "/kickfit", src: "/images/powergym/services/service-crossfit.jpg" },
          { id: "service-group-x", label: "GROUP X", href: "/group-x", src: "/images/powergym/services/service-groupx.jpg" },
          { id: "service-swimming", label: "SWIMMING", href: "/swimming", src: "/images/powergym/services/service-swimming.jpg" },
          { id: "service-cardio", label: "CARDIO", href: "/gym", src: "/images/powergym/services/service-cardio.jpg" },
          { id: "service-jacuzzi", label: "JACUZZI", href: "/swimming", src: "/images/powergym/services/service-jacuzzi.jpg" },
          { id: "service-massage", label: "MASSAGE", href: "/contact-us", src: "/images/powergym/services/service-massage.jpg" },
          { id: "service-inbody", label: "INBODY", href: "/gym", src: "/images/powergym/services/service-inbody.jpg" },
        ],
        itemTemplate: { label: "NEW SERVICE", href: "#our-services", src: "/images/powergym/services/service-gym.jpg" },
        itemFields: [
          { key: "label", label: "Title", type: "text" },
          { key: "href", label: "Link URL", type: "text" },
          { key: "src", label: "Column Image", type: "image" },
        ],
      },
    ],
  },
  "sx-features-1": {
    title: "Stats & Facility Carousel",
    subtitle: "Headline, 4 animated counters & image gallery",
    fields: [
      { key: "headingLine1", label: "Heading Line 1", type: "text", group: "text", defaultValue: "Let's us Transform Your" },
      { key: "headingLine2", label: "Heading Line 2", type: "text", group: "text", defaultValue: "Fitness Journey" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "We are a leading fitness system in Saudi Arabia, with 30 years of experience in the fitness industry and trusted by over 100.000 customers.",
      },
      {
        key: "stats",
        label: "Counter Stats",
        type: "list",
        group: "items",
        itemLabelKey: "label",
        addItemLabel: "Add Stat",
        defaultValue: [
          { value: "+100K", label: "Clients" },
          { value: "80", label: "Expert trainers" },
          { value: "10", label: "Branches" },
          { value: "30", label: "Years of experience" },
        ],
        itemTemplate: { value: "50+", label: "New Metric" },
        itemFields: STAT_FIELDS,
      },
      {
        key: "slides",
        label: "Carousel Slides",
        type: "list",
        group: "media",
        itemLabelKey: "alt",
        addItemLabel: "Add Slide",
        defaultValue: [
          { src: "/images/powergym/carousel/slide-1.jpg", alt: "Power Gym flagship hall" },
          { src: "/images/powergym/carousel/slide-2.jpg", alt: "Power Gym leg press area" },
          { src: "/images/powergym/carousel/slide-3.jpg", alt: "Power Gym rowing area" },
        ],
        itemTemplate: { src: "/images/powergym/carousel/slide-1.jpg", alt: "Facility Slide" },
        itemFields: [
          { key: "src", label: "Slide Image", type: "image" },
          { key: "alt", label: "Caption / Alt", type: "text" },
        ],
      },
    ],
  },
  "sx-transformations-1": {
    title: "Body Transformation Slider",
    subtitle: "Split wordmark & before/after member cards",
    fields: [
      { key: "wordLeft", label: "Left Display Word", type: "text", group: "text", defaultValue: "GENUINE" },
      { key: "wordRight", label: "Right Display Word", type: "text", group: "text", defaultValue: "RESULTS" },
      { key: "beforeBadge", label: "Before Badge Text", type: "text", group: "text", defaultValue: "BEFORE" },
      { key: "afterBadge", label: "After Badge Text", type: "text", group: "text", defaultValue: "AFTER" },
      {
        key: "items",
        label: "Transformation Cards",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Transformation",
        defaultValue: [
          {
            name: "DAVID",
            subtitle: "Age 32 · 9 weeks · 84kg → 75kg",
            deltaNum: "-9",
            deltaUnit: "kg",
            deltaLabel: "WEIGHT",
            beforeSrc: "/images/C1L73jv5kSygRY7CLsvDz5CD8.png",
            afterSrc: "/images/6SCzegXOUU039IxoWekc8Npd0A.png",
          },
          {
            name: "JIMMY",
            subtitle: "Age 28 · 24 weeks · 25% → 12% fat",
            deltaNum: "-13%",
            deltaUnit: "",
            deltaLabel: "BODY FAT",
            beforeSrc: "/images/62A7xQmdViJaqb0zdQf0alCGBgE.png",
            afterSrc: "/images/DfZVAWUharKP1TLVdrdGLWV1Y.png",
          },
          {
            name: "JOHNATHAN",
            subtitle: "Age 25 · 36 weeks · 85kg → 74kg",
            deltaNum: "-11",
            deltaUnit: "kg",
            deltaLabel: "WEIGHT",
            beforeSrc: "/images/1Qo2J0STBFnLSCmgXzgjSyQTF4.png",
            afterSrc: "/images/BmR2bK2QlcPCdG2Y7zi5uwQweIo.png",
          },
        ],
        itemTemplate: {
          name: "MEMBER",
          subtitle: "12 weeks transformation",
          deltaNum: "-8",
          deltaUnit: "kg",
          deltaLabel: "WEIGHT",
          beforeSrc: "/images/C1L73jv5kSygRY7CLsvDz5CD8.png",
          afterSrc: "/images/6SCzegXOUU039IxoWekc8Npd0A.png",
        },
        itemFields: [
          { key: "name", label: "Member Name", type: "text" },
          { key: "subtitle", label: "Details Line", type: "text" },
          { key: "deltaNum", label: "Result Value", type: "text" },
          { key: "deltaUnit", label: "Unit", type: "text" },
          { key: "deltaLabel", label: "Metric Label", type: "text" },
          { key: "beforeSrc", label: "Before Image", type: "image" },
          { key: "afterSrc", label: "After Image", type: "image" },
        ],
      },
    ],
  },
  "sx-trainers-1": {
    title: "Expert Trainers Showcase",
    subtitle: "Heading, background image & coach cards",
    fields: [
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "EXPERT TRAINERS" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "At Power Gym, our trainers are dedicated to guiding you every step of the way. With proven expertise and tailored coaching, they help you train safely, efficiently, and hit your fitness goals faster.",
      },
      { key: "viewAllLabel", label: "View All Button Text", type: "text", group: "buttons", defaultValue: "View All 9 Trainers" },
      { key: "viewAllHref", label: "View All Button Link", type: "text", group: "buttons", defaultValue: "/trainers" },
      { key: "bgImage", label: "Section Background Image", type: "image", group: "media", defaultValue: "/images/A1Yi2CbcmDfGLrAKZpFKVI8A4.jpg" },
      {
        key: "trainers",
        label: "Trainers",
        type: "list",
        group: "items",
        itemLabelKey: "verticalName",
        addItemLabel: "Add Trainer",
        defaultValue: [
          {
            verticalName: "HASSAN AL-QAISOOM",
            verticalRole: "IFBB Pro",
            hoverBio: "Hassan is an IFBB Pro champion with Power Gym, celebrated by the gym for winning a medal.",
            imageSrc: "/images/powergym/trainers/01-hassan-alqaisoom-cover.jpg",
            instagramUrl: "https://www.instagram.com/ifbbpro_hassanq/",
          },
          {
            verticalName: "ABDULLAH BUHALEEM",
            verticalRole: "IFBB Pro",
            hoverBio: "Abdullah is a professional champion who placed 3rd at the Hong Kong Pro Show.",
            imageSrc: "/images/powergym/trainers/02-abdullah-buhaleem-cover.jpg",
            instagramUrl: "https://www.instagram.com/abdullah_ifbb_pro/",
          },
          {
            verticalName: "ALI ABU AL-MAKAREM",
            verticalRole: "IFBB Pro",
            hoverBio: "Ali is an IFBB Pro and Champion of Champions of the Kingdom.",
            imageSrc: "/images/powergym/trainers/03-ali-abu-almakarem-cover.jpg",
            instagramUrl: "https://www.instagram.com/abualmakarem.92/",
          },
          {
            verticalName: "MESHAAL AL-HASSAN",
            verticalRole: "IFBB Pro",
            hoverBio: "Meshaal is a professional champion of Power Gym who competed at Saudi Classic 2026.",
            imageSrc: "/images/powergym/trainers/04-meshaal-alhassan-cover.jpg",
            instagramUrl: "https://www.instagram.com/mishal.fit/",
          },
        ],
        itemTemplate: {
          verticalName: "NEW COACH",
          verticalRole: "Personal Coach",
          hoverBio: "Certified coach specializing in strength and athletic conditioning.",
          imageSrc: "/images/powergym/trainers/01-hassan-alqaisoom-cover.jpg",
          instagramUrl: "https://instagram.com",
        },
        itemFields: [
          { key: "verticalName", label: "Name", type: "text" },
          { key: "verticalRole", label: "Role / Title", type: "text" },
          { key: "hoverBio", label: "Bio", type: "textarea" },
          { key: "imageSrc", label: "Portrait Image", type: "image" },
          { key: "instagramUrl", label: "Instagram URL", type: "text" },
        ],
      },
    ],
  },
  "sx-branches-1": {
    title: "All Branches & Map",
    subtitle: "Branch directory, hours, covers & map",
    fields: [
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "ALL BRANCHES" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "Ten dedicated clubs across Dammam, Al Khobar, Al-Ahsa, and Qatif — pick your nearest branch to view hours, location, and live map.",
      },
      { key: "directionsLabel", label: "Directions Button Text", type: "text", group: "buttons", defaultValue: "Get Directions" },
      { key: "whatsappLabel", label: "WhatsApp Button Text", type: "text", group: "buttons", defaultValue: "WhatsApp" },
      { key: "whatsappUrl", label: "WhatsApp URL", type: "text", group: "buttons", defaultValue: "https://wa.me/966544477777" },
      {
        key: "branches",
        label: "Branches List",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Branch",
        defaultValue: [
          {
            name: "Dammam Corniche – Al-Shati",
            city: "Dammam",
            address: "Al-Shati Al-Gharbi, Corniche Rd, Dammam",
            hours: "Open 24h (Closed Fri 1 AM–2 PM)",
            phone: "+966 54 447 7777",
            coverImage: "/images/powergym/branches/01-alshati-cover.jpg",
            directionsUrl: "https://maps.google.com/?q=26.4628,50.1072",
          },
          {
            name: "Hay Al-Noor – Dammam",
            city: "Dammam",
            address: "King Fahd Rd, Al-Noor District, Dammam",
            hours: "Open 24h (Closed Fri 1 AM–2 PM)",
            phone: "+966 54 447 7777",
            coverImage: "/images/powergym/branches/02-alnoor-cover.jpg",
            directionsUrl: "https://maps.google.com/?q=26.4046,50.0365",
          },
          {
            name: "Al-Thuqba – Al Khobar",
            city: "Al Khobar",
            address: "Makkah Al Mukarramah St, Al-Thuqba, Al Khobar",
            hours: "Open 24h (Closed Fri 1 AM–2 PM)",
            phone: "+966 54 447 7777",
            coverImage: "/images/powergym/branches/05-althuqba-cover.jpg",
            directionsUrl: "https://maps.google.com/?q=26.2775,50.1931",
          },
        ],
        itemTemplate: {
          name: "New Branch",
          city: "City",
          address: "Street Address",
          hours: "Open 24 Hours",
          phone: "+966 50 000 0000",
          coverImage: "/images/powergym/branches/01-alshati-cover.jpg",
          directionsUrl: "https://maps.google.com",
        },
        itemFields: [
          { key: "name", label: "Branch Name", type: "text" },
          { key: "city", label: "City", type: "text" },
          { key: "address", label: "Address", type: "text" },
          { key: "hours", label: "Opening Hours", type: "text" },
          { key: "phone", label: "Phone", type: "text" },
          { key: "coverImage", label: "Cover Image", type: "image" },
          { key: "directionsUrl", label: "Google Maps URL", type: "text" },
        ],
      },
    ],
  },
  "sx-testimonials-1": {
    title: "Testimonials Marquee",
    subtitle: "Heading, backdrop image & member reviews",
    fields: [
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "WHAT PEOPLE SAY" },
      { key: "bgImage", label: "Background Image", type: "image", group: "media", defaultValue: "/images/powergym/carousel/slide-3.jpg" },
      {
        key: "testimonials",
        label: "Reviews",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Review",
        defaultValue: [
          {
            name: "Mohammed Al-Dosari",
            role: "Google Review · Al-Shati Branch",
            quote: "Top-class equipment and plenty of space even during peak hours. The free weights and squat racks are always clean and well maintained.",
            avatar: "/images/powergym/members/01-shemagh.jpg",
          },
          {
            name: "Abdullah Al-Qahtani",
            role: "Google Review · Al-Noor Branch",
            quote: "Best gym in Dammam by far. Trainers actually pay attention to your form, and the CrossFit zone has everything you need.",
            avatar: "/images/powergym/members/02-gym-tee.jpg",
          },
          {
            name: "Faisal Al-Harbi",
            role: "Google Review · Al-Thuqba Branch",
            quote: "Clean pool, great sauna and jacuzzi after leg day. Being open 24 hours makes it super easy to fit workouts around work.",
            avatar: "/images/powergym/members/03-ghutra.jpg",
          },
        ],
        itemTemplate: {
          name: "Member Name",
          role: "Verified Member",
          quote: "Great coaching, clean facilities, and motivating community.",
          avatar: "/images/powergym/members/01-shemagh.jpg",
        },
        itemFields: [
          { key: "name", label: "Author Name", type: "text" },
          { key: "role", label: "Role / Branch", type: "text" },
          { key: "quote", label: "Quote", type: "textarea" },
          { key: "avatar", label: "Member Photo", type: "image" },
        ],
      },
    ],
  },
  "sx-pricing-1": {
    title: "StrongX Membership Plans",
    subtitle: "Heading, membership tiers & shared perks",
    fields: [
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "PRICING" },
      { key: "ctaLabel", label: "Card Button Text", type: "text", group: "buttons", defaultValue: "Choose this plan" },
      { key: "ctaHref", label: "Card Button Link", type: "text", group: "buttons", defaultValue: "https://wa.me/966544477777" },
      {
        key: "bannerText",
        label: "Bottom 24h Banner Text",
        type: "textarea",
        group: "text",
        defaultValue: "Open 24 Hours (Al-Shati, Al-Noor, Al-Thuqba, Qatif, Al-Shahabiyah, Al-Bandariyah, Al-Hyper) · Closed Friday 1:00 AM – 2:00 PM for maintenance",
      },
      {
        key: "sharedFeatures",
        label: "Shared Plan Features (1 per line)",
        type: "stringList",
        group: "items",
        defaultValue: [
          "Gym, cardio and free weights",
          "Swimming pool, hot & cold jacuzzi, steam room",
          "CrossFit and Swedish group classes",
          "Free monthly nutrition plan",
          "Free monthly training plan",
          "Free coach guidance",
          "Free monthly InBody scan",
        ],
      },
      {
        key: "plans",
        label: "Membership Tiers",
        type: "list",
        group: "items",
        itemLabelKey: "title",
        addItemLabel: "Add Plan",
        defaultValue: [
          {
            title: "CATEGORY B",
            badge: "",
            branches: "Branches: Al-Khaleej, Al-Shahabiyah, Al-Bandariyah",
            price1m: 300,
            price3m: 600,
            price6m: 800,
            price12m: 1300,
            featured: false,
          },
          {
            title: "CATEGORY B+",
            badge: "Most Popular",
            branches: "Branches: Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities & Villages",
            price1m: 400,
            price3m: 700,
            price6m: 1000,
            price12m: 1500,
            featured: true,
          },
          {
            title: "CATEGORY A",
            badge: "",
            branches: "Branch: Al-Shati Corniche, Dammam",
            price1m: 700,
            price3m: 1100,
            price6m: 1500,
            price12m: 2000,
            featured: false,
          },
        ],
        itemTemplate: {
          title: "NEW TIER",
          badge: "",
          branches: "All branches",
          price1m: 350,
          price3m: 700,
          price6m: 1000,
          price12m: 1600,
          featured: false,
        },
        itemFields: [
          { key: "title", label: "Plan Title", type: "text" },
          { key: "badge", label: "Badge (Optional)", type: "text" },
          { key: "branches", label: "Branches Line", type: "text" },
          { key: "price1m", label: "1 Month Price", type: "number" },
          { key: "price3m", label: "3 Months Price", type: "number" },
          { key: "price6m", label: "6 Months Price", type: "number" },
          { key: "price12m", label: "12 Months Price", type: "number" },
          { key: "featured", label: "Highlight Card", type: "toggle" },
        ],
      },
    ],
  },
  "sx-faq-1": {
    title: "Frequently Asked Questions",
    subtitle: "Heading, watermark image & accordion items",
    fields: [
      { key: "headingLine1", label: "Heading Line 1", type: "text", group: "text", defaultValue: "FREQUENTLY" },
      { key: "headingLine2", label: "Heading Line 2", type: "text", group: "text", defaultValue: "ASKED QUESTIONS" },
      { key: "watermarkImage", label: "Watermark Logo Image", type: "image", group: "media", defaultValue: "/images/powergym/logo-black.png" },
      {
        key: "faqs",
        label: "Questions",
        type: "list",
        group: "items",
        itemLabelKey: "question",
        addItemLabel: "Add FAQ",
        defaultValue: [
          {
            question: "How much is a membership?",
            answer: "Category A: 1 year 2,000 SAR / 6 months 1,500 SAR / 3 months 1,100 SAR / 1 month 700 SAR. Category B+: 1,500 / 1,000 / 700 / 400 SAR.",
          },
          {
            question: "Can I try the gym for one day?",
            answer: "Yes, a one-day pass at Category B+ branches is 130 SAR.",
          },
          {
            question: "What is included in my membership?",
            answer: "A free monthly nutrition plan, training plan, coach guidance and InBody scan, plus the pool, jacuzzi, steam room, CrossFit and classes.",
          },
          {
            question: "Which branches are open 24 hours?",
            answer: "Al-Shati Corniche, Al-Noor, Al-Thuqba, Qatif, Al-Shahabiyah, Al-Bandariyah and Al-Hyper are open 24 hours.",
          },
        ],
        itemTemplate: { question: "New question?", answer: "Detailed answer here." },
        itemFields: FAQ_FIELDS,
      },
    ],
  },
  "sx-cta-1": {
    title: "Free 7-Day Trial Signup",
    subtitle: "Headline, background image & signup form",
    fields: [
      { key: "headingLine1", label: "Heading Line 1", type: "text", group: "text", defaultValue: "FREE 7-DAY TRIAL" },
      { key: "headingLine2", label: "Heading Line 2", type: "text", group: "text", defaultValue: "SIGNUP" },
      {
        key: "description",
        label: "Description",
        type: "textarea",
        group: "text",
        defaultValue: "Sign up for free 7-day trial with us and experience all of our services for free at Power Gym.",
      },
      { key: "submitLabel", label: "Submit Button Label", type: "text", group: "buttons", defaultValue: "Submit" },
      { key: "successTitle", label: "Success Title", type: "text", group: "text", defaultValue: "Thank you for submit!" },
      { key: "successSubtitle", label: "Success Message", type: "text", group: "text", defaultValue: "We'll reach out soon." },
      { key: "bgImage", label: "Background Image", type: "image", group: "media", defaultValue: "/images/powergym/carousel/slide-1.jpg" },
      { key: "logoImage", label: "Custom Logo Image (Optional)", type: "image", group: "media", defaultValue: "" },
    ],
  },
  "sx-footer-1": {
    title: "StrongX Footer",
    subtitle: "CTA banner, explore links, contact info & socials",
    fields: [
      { key: "ctaHeading", label: "Footer CTA Heading", type: "textarea", group: "text", defaultValue: "START YOUR JOURNEY\nAT POWER GYM." },
      { key: "ctaButtonLabel", label: "CTA Button Text", type: "text", group: "buttons", defaultValue: "JOIN NOW" },
      { key: "ctaButtonHref", label: "CTA Button Link", type: "text", group: "buttons", defaultValue: "https://wa.me/966544477777" },
      { key: "visitTitle", label: "Visit Column Title", type: "text", group: "text", defaultValue: "VISIT" },
      { key: "addressLine1", label: "Address Line 1", type: "text", group: "text", defaultValue: "Eastern Province" },
      { key: "addressLine2", label: "Address Line 2", type: "text", group: "text", defaultValue: "Dammam · Al Khobar · Al-Ahsa · Qatif" },
      { key: "phone", label: "Phone Number", type: "text", group: "text", defaultValue: "+966 54 447 7777" },
      { key: "hoursTitle", label: "Hours Column Title", type: "text", group: "text", defaultValue: "HOURS" },
      {
        key: "hoursText",
        label: "Opening Hours",
        type: "textarea",
        group: "text",
        defaultValue: "Flagship branches open 24 hours.\nClosed Fri 1 AM–2 PM (maintenance).\nAl-Khaleej & Ibn Khaldun: Sat–Thu 7 AM–12 AM, Fri 2 PM–12 AM.",
      },
      { key: "copyright", label: "Copyright Text", type: "text", group: "text", defaultValue: "© 2026 POWER GYM. All rights reserved." },
      { key: "creditBrand", label: "Credit Brand", type: "text", group: "text", defaultValue: "Raqam Zero" },
      {
        key: "exploreLinks",
        label: "Explore Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Link",
        defaultValue: [
          { label: "Services", href: "#our-services" },
          { label: "Schedule", href: "/schedule" },
          { label: "Gym", href: "/gym" },
          { label: "About", href: "/about-us" },
          { label: "Trainers", href: "#trainers" },
          { label: "Pricing", href: "#pricing" },
          { label: "Branches", href: "#branches" },
          { label: "Contact", href: "/contact-us" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },

  // ===========================================================================
  // HEAVYSET (10 non-header sections)
  // ===========================================================================
  "hs-hero-1": {
    title: "Heavyset Battle Ropes Hero",
    subtitle: "Headlines, badges, buttons & hero background image",
    fields: [
      { key: "badge1", label: "Badge 1", type: "text", group: "text", defaultValue: "OPEN 24/7" },
      { key: "badge2", label: "Badge 2", type: "text", group: "text", defaultValue: "FIRST CLASS FREE" },
      { key: "headlineLine1", label: "Headline Line 1", type: "text", group: "text", defaultValue: "TRAIN HEAVY." },
      { key: "headlineLine2", label: "Headline Line 2", type: "text", group: "text", defaultValue: "LIVE LOUD." },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "Strength, boxing and conditioning under one roof. Open 24/7 across three neighborhoods with coaches who know your name.",
      },
      { key: "primaryCtaLabel", label: "Primary Button", type: "text", group: "buttons", defaultValue: "Book free trial" },
      { key: "primaryCtaHref", label: "Primary Link", type: "text", group: "buttons", defaultValue: "#hs-cta" },
      { key: "secondaryCtaLabel", label: "Secondary Button", type: "text", group: "buttons", defaultValue: "See classes" },
      { key: "secondaryCtaHref", label: "Secondary Link", type: "text", group: "buttons", defaultValue: "#hs-programs" },
      { key: "cursorLabel", label: "Hover Badge Text", type: "text", group: "text", defaultValue: "LET'S GO" },
      { key: "image", label: "Hero Background Image", type: "image", group: "media", defaultValue: "/images/heavyset/hero-ropes.jpg" },
    ],
  },
  "hs-services-1": {
    title: "Heavyset Programs Deck",
    subtitle: "Heading, CTA & 4 sticky program cards",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "[ 01 ] PROGRAMS" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "PICK YOUR POISON" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "Four focused ways to train. Show up for one, or mix all four across your week.",
      },
      { key: "ctaLabel", label: "Header Button", type: "text", group: "buttons", defaultValue: "All classes" },
      { key: "ctaHref", label: "Header Button Link", type: "text", group: "buttons", defaultValue: "#hs-programs" },
      {
        key: "programs",
        label: "Program Cards",
        type: "list",
        group: "items",
        itemLabelKey: "title",
        addItemLabel: "Add Program",
        defaultValue: [
          {
            number: "PROGRAM 01",
            title: "STRENGTH",
            description: "Barbell basics to powerlifting meets. Progressive programs that add kilos every block.",
            ctaLabel: "Try a class",
            image: "/images/heavyset/program-strength.jpg",
          },
          {
            number: "PROGRAM 02",
            title: "BOXING",
            description: "Pads, bags and partner drills. Real technique, real conditioning, zero ego.",
            ctaLabel: "Try a class",
            image: "/images/heavyset/program-boxing.jpg",
          },
          {
            number: "PROGRAM 03",
            title: "HIIT",
            description: "Forty-five minutes, heart rate through the roof. Rowers, sleds, ropes and kettlebells.",
            ctaLabel: "Try a class",
            image: "/images/heavyset/program-hiit.jpg",
          },
          {
            number: "PROGRAM 04",
            title: "OPEN GYM",
            description: "Racks, platforms and cardio 24/7. Your plan, our equipment, no waiting for a bench.",
            ctaLabel: "Try a class",
            image: "/images/heavyset/program-opengym.jpg",
          },
        ],
        itemTemplate: {
          number: "PROGRAM 05",
          title: "NEW PROGRAM",
          description: "Describe this training program.",
          ctaLabel: "Try a class",
          image: "/images/heavyset/program-strength.jpg",
        },
        itemFields: [
          { key: "number", label: "Tag / Number", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "ctaLabel", label: "Button Label", type: "text" },
          { key: "image", label: "Program Image", type: "image" },
        ],
      },
    ],
  },
  "hs-features-1": {
    title: "Heavyset Disciplines & Numbers",
    subtitle: "Marquee ticker disciplines & 4 stat cells",
    fields: [
      {
        key: "disciplines",
        label: "Marquee Disciplines (1 per line)",
        type: "stringList",
        group: "text",
        defaultValue: [
          "STRENGTH",
          "BOXING",
          "HIIT",
          "POWERLIFTING",
          "KICKBOXING",
          "MOBILITY",
          "CONDITIONING",
          "OPEN GYM",
        ],
      },
      {
        key: "stats",
        label: "Stats Grid",
        type: "list",
        group: "items",
        itemLabelKey: "label",
        addItemLabel: "Add Stat",
        defaultValue: [
          { value: "24/7", label: "OPEN GYM, EVERY DAY" },
          { value: "60+", label: "COACHED CLASSES A WEEK" },
          { value: "3", label: "LOCATIONS, ONE MEMBERSHIP" },
          { value: "4.9", label: "AVERAGE MEMBER RATING" },
        ],
        itemTemplate: { value: "100%", label: "NEW STAT" },
        itemFields: STAT_FIELDS,
      },
    ],
  },
  "hs-features-2": {
    title: "Heavyset BMI Calculator",
    subtitle: "Heading, labels & default slider values",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "[ 03 ] KNOW YOUR NUMBERS" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "START WHERE YOU ARE" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "BMI is just one number — but knowing where you start helps our coaches dial in the right mix of lifting, cardio and recovery.",
      },
      { key: "heightLabel", label: "Height Label", type: "text", group: "text", defaultValue: "HEIGHT" },
      { key: "weightLabel", label: "Weight Label", type: "text", group: "text", defaultValue: "WEIGHT" },
      { key: "resultLabel", label: "Result Label", type: "text", group: "text", defaultValue: "YOUR BMI" },
    ],
  },
  "hs-trainers-1": {
    title: "Heavyset Crew Coaches Grid",
    subtitle: "Heading, CTA & coach cards",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "[ 02 ] THE CREW" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "COACHES WHO LIFT WITH YOU" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "No clipboards from the sidelines. Every coach on our floor trains, competes and stays after class to fix your setup.",
      },
      { key: "ctaLabel", label: "Header Button", type: "text", group: "buttons", defaultValue: "Meet the team" },
      { key: "ctaHref", label: "Header Button Link", type: "text", group: "buttons", defaultValue: "#hs-coaches" },
      {
        key: "coaches",
        label: "Coaches",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Coach",
        defaultValue: [
          { name: "MARCUS REID", role: "Head Coach", specialty: "STRENGTH & POWERLIFTING", years: 12, image: "/images/heavyset/coach-marcus.jpg" },
          { name: "NIA OKAFOR", role: "Boxing Coach", specialty: "BOXING & CONDITIONING", years: 9, image: "/images/heavyset/coach-nia.jpg" },
          { name: "LEO BRANDT", role: "Performance Coach", specialty: "SPEED & ATHLETIC TRAINING", years: 8, image: "/images/heavyset/coach-leo.jpg" },
          { name: "SARA VU", role: "Combat Coach", specialty: "KICKBOXING & HIIT", years: 7, image: "/images/heavyset/coach-sara.jpg" },
          { name: "THEO MARSH", role: "Hypertrophy Coach", specialty: "BODYBUILDING & NUTRITION", years: 10, image: "/images/heavyset/coach-theo.jpg" },
          { name: "AVA LINDQVIST", role: "Mobility Coach", specialty: "MOBILITY & RECOVERY", years: 6, image: "/images/heavyset/coach-ava.jpg" },
        ],
        itemTemplate: { name: "COACH NAME", role: "Strength Coach", specialty: "STRENGTH", years: 5, image: "/images/heavyset/coach-marcus.jpg" },
        itemFields: [
          { key: "name", label: "Name", type: "text" },
          { key: "role", label: "Role", type: "text" },
          { key: "specialty", label: "Specialty Badge", type: "text" },
          { key: "years", label: "Years Experience", type: "number" },
          { key: "image", label: "Portrait Image", type: "image" },
        ],
      },
    ],
  },
  "hs-testimonials-1": {
    title: "Heavyset Reviews Marquee",
    subtitle: "Eyebrow & scrolling review cards",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "[ 05 ] MEMBERS SAY" },
      {
        key: "reviews",
        label: "Member Reviews",
        type: "list",
        group: "items",
        itemLabelKey: "author",
        addItemLabel: "Add Review",
        defaultValue: [
          { quote: "Lost 14 kilos and found a deadlift I did not know I had.", author: "Jordan, member since 2023" },
          { quote: "The coaches actually remember your name and your PRs.", author: "Priya, Pro member" },
          { quote: "Best boxing classes in the city. Not close.", author: "Sam, Elite member" },
          { quote: "I came for the 24/7 access and stayed for the people.", author: "Mia, member since 2022" },
          { quote: "Programming that works. Six months, three PRs.", author: "Luis, Pro member" },
        ],
        itemTemplate: { quote: "Amazing gym community!", author: "New Member" },
        itemFields: [
          { key: "quote", label: "Quote", type: "textarea" },
          { key: "author", label: "Author", type: "text" },
        ],
      },
    ],
  },
  "hs-pricing-1": {
    title: "Heavyset Membership Plans",
    subtitle: "Heading, copy & 3 membership plan cards",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "[ 04 ] MEMBERSHIP" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "NO CONTRACTS. NO EXCUSES." },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "Month to month. Freeze or cancel any time with one click.",
      },
      {
        key: "plans",
        label: "Membership Plans",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Plan",
        defaultValue: [
          {
            name: "BASIC",
            price: "$39",
            period: "per month",
            description: "Open gym access at one location, any hour of the day.",
            ctaLabel: "Join Basic",
            featured: false,
            features: ["24/7 open gym access", "1 location", "Locker room & showers", "App workout library"],
          },
          {
            name: "PRO",
            price: "$79",
            period: "per month",
            description: "Unlimited classes, every location and a coach in your corner.",
            ctaLabel: "Join Pro",
            featured: true,
            features: ["Everything in Basic", "Unlimited group classes", "All 3 locations", "Monthly coach check-in", "Body composition scan"],
          },
          {
            name: "ELITE",
            price: "$149",
            period: "per month",
            description: "One-to-one coaching with a plan built around you.",
            ctaLabel: "Join Elite",
            featured: false,
            features: ["Everything in Pro", "8 personal sessions / month", "Custom nutrition plan", "Recovery room access", "Free guest passes"],
          },
        ],
        itemTemplate: {
          name: "NEW PLAN",
          price: "$59",
          period: "per month",
          description: "Plan description",
          ctaLabel: "Join Now",
          featured: false,
          features: ["Full gym access", "Coach onboarding"],
        },
        itemFields: [
          { key: "name", label: "Plan Name", type: "text" },
          { key: "price", label: "Price", type: "text" },
          { key: "period", label: "Period", type: "text" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "ctaLabel", label: "Button Text", type: "text" },
          { key: "featured", label: "Highlight Featured", type: "toggle" },
          { key: "features", label: "Features (1 per line)", type: "stringList" },
        ],
      },
    ],
  },
  "hs-faq-1": {
    title: "Heavyset FAQ Accordion",
    subtitle: "Heading, contact copy & FAQ questions",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "[ 06 ] GOOD TO KNOW" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "QUESTIONS, ANSWERED" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "Everything else? Email hello@heavyset.fit or drop by the desk.",
      },
      {
        key: "faqs",
        label: "Questions",
        type: "list",
        group: "items",
        itemLabelKey: "question",
        addItemLabel: "Add FAQ",
        defaultValue: [
          { question: "Do I need to sign a long contract?", answer: "No. Every membership is month to month. Cancel any time from your account, no questions asked." },
          { question: "Can I try a class before I join?", answer: "Yes. Your first class is free. Book a trial on the contact page and a coach will meet you at the door." },
          { question: "I am a complete beginner. Is that okay?", answer: "Absolutely. Every class has scaled options and coaches walk you through the movements before you start." },
          { question: "What are your opening hours?", answer: "Open gym runs 24/7 for members. Staffed hours and classes run from 6am to 10pm every day." },
          { question: "Is there parking and are there showers?", answer: "All three locations have free parking, lockers, towels and full shower rooms." },
        ],
        itemTemplate: { question: "New question?", answer: "Answer here." },
        itemFields: FAQ_FIELDS,
      },
    ],
  },
  "hs-cta-1": {
    title: "Heavyset Free Trial CTA",
    subtitle: "Eyebrow, big headline, description & CTA button",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "FIRST CLASS IS ON US" },
      { key: "headingLine1", label: "Headline Line 1", type: "text", group: "text", defaultValue: "NO EXCUSES." },
      { key: "headingLine2", label: "Headline Line 2", type: "text", group: "text", defaultValue: "JUST REPS." },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "Walk in for a free first session. No credit card, no pressure, just a bar waiting.",
      },
      { key: "ctaLabel", label: "Button Label", type: "text", group: "buttons", defaultValue: "Book free trial" },
      { key: "ctaHref", label: "Button Link", type: "text", group: "buttons", defaultValue: "#hs-footer" },
    ],
  },
  "hs-footer-1": {
    title: "Heavyset Editorial Footer",
    subtitle: "Newsletter, footer columns & giant wordmark",
    fields: [
      { key: "newsletterTitle", label: "Newsletter Title", type: "text", group: "text", defaultValue: "STAY IN THE LOOP" },
      { key: "newsletterText", label: "Newsletter Copy", type: "textarea", group: "text", defaultValue: "New class drops, events and training notes. Zero spam." },
      { key: "newsletterBtn", label: "Newsletter Button", type: "text", group: "buttons", defaultValue: "Join the list" },
      { key: "wordmark", label: "Large Wordmark", type: "text", group: "text", defaultValue: "HEAVYSET" },
      { key: "copyright", label: "Copyright", type: "text", group: "text", defaultValue: "© 2026 Heavyset Training Co. All rights reserved." },
      { key: "locationLine", label: "Location Line", type: "text", group: "text", defaultValue: "OPEN 24/7 · BROOKLYN · AUSTIN · LA" },
      {
        key: "trainLinks",
        label: "Train Column Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Link",
        defaultValue: [
          { label: "Programs", href: "#hs-programs" },
          { label: "Coaches", href: "#hs-coaches" },
          { label: "Membership", href: "#hs-membership" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
      {
        key: "infoLinks",
        label: "Info Column Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Link",
        defaultValue: [
          { label: "BMI Calculator", href: "#hs-bmi" },
          { label: "FAQ", href: "#hs-faq" },
          { label: "Contact", href: "#hs-cta" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },

  // ===========================================================================
  // REP REPUBLIC (10 non-header sections)
  // ===========================================================================
  "rr-hero-1": {
    title: "Rep Republic Wordmark Hero",
    subtitle: "Wordmark, rating, CEO card, lead copy, CTAs & image",
    fields: [
      { key: "wordmarkLeft", label: "Wordmark Part 1", type: "text", group: "text", defaultValue: "REP" },
      { key: "wordmarkRight", label: "Wordmark Part 2", type: "text", group: "text", defaultValue: "REPUBLIC" },
      { key: "ratingScore", label: "Rating Score", type: "text", group: "text", defaultValue: "5 / 5" },
      { key: "ratingLabel", label: "Rating Label", type: "text", group: "text", defaultValue: "Best Rated Gym Club" },
      { key: "metaLine1", label: "Right Meta Line 1", type: "text", group: "text", defaultValue: "35 Certified Coaches" },
      { key: "metaLine2", label: "Right Meta Line 2", type: "text", group: "text", defaultValue: "New York, NY | Miami, FL" },
      { key: "ceoLabel", label: "CEO Card Label", type: "text", group: "text", defaultValue: "Talk to CEO" },
      { key: "ceoName", label: "CEO Name & Role", type: "text", group: "text", defaultValue: "Alicia J., CEO, ACE-CPT" },
      { key: "ceoAvatar", label: "CEO Avatar Image", type: "image", group: "media", defaultValue: "/images/reprepublic/img-01.jpg" },
      {
        key: "leadText",
        label: "Lead Paragraph",
        type: "textarea",
        group: "text",
        defaultValue: "Built for people who want more than a gym membership. Expert coaching and a plan that works.",
      },
      { key: "primaryCtaLabel", label: "Primary Button", type: "text", group: "buttons", defaultValue: "Get Started" },
      { key: "primaryCtaHref", label: "Primary Link", type: "text", group: "buttons", defaultValue: "#rr-programs" },
      { key: "secondaryCtaLabel", label: "Secondary Button", type: "text", group: "buttons", defaultValue: "Explore Blog" },
      { key: "secondaryCtaHref", label: "Secondary Link", type: "text", group: "buttons", defaultValue: "#rr-blogs" },
      { key: "bgImage", label: "Hero Background Image", type: "image", group: "media", defaultValue: "/images/reprepublic/img-02.png" },
      { key: "tickerItems", label: "Ticker Phrases (1 per line)", type: "stringList", group: "items", defaultValue: ["PUSH YOUR LIMITS", "SHOW UP • LIFT • REPEAT", "JOIN THE REPUBLIC"] },
    ],
  },
  "rr-services-1": {
    title: "Rep Republic Programs Deck",
    subtitle: "Heading, program cards & visual break image",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "Programs" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Find Your Program" },
      {
        key: "subtext",
        label: "Subtext",
        type: "textarea",
        group: "text",
        defaultValue: "Whether you're just getting started or pushing for peak performance, there's a structured coaching track waiting for you.",
      },
      { key: "ceoLabel", label: "CEO Card Label", type: "text", group: "text", defaultValue: "Ask CEO" },
      { key: "enrollLabel", label: "Card Button Text", type: "text", group: "buttons", defaultValue: "Enroll Now" },
      { key: "breakImage", label: "Bottom Visual Break Image", type: "image", group: "media", defaultValue: "/images/reprepublic/img-04.webp" },
      {
        key: "programs",
        label: "Programs",
        type: "list",
        group: "items",
        itemLabelKey: "title",
        addItemLabel: "Add Program",
        defaultValue: [
          { number: "01", title: "Beginner Fitness Bootcamp", description: "Learn proper form, master basics, and build a strong foundation to confidently begin your fitness journey.", meta: "4 Weeks · Equipment Provided", trusted: "Trusted by 310+ members" },
          { number: "02", title: "Strength & Conditioning", description: "Refine technique, increase strength, and unlock greater power with progressive training built to level you up.", meta: "6 Weeks · Equipment Provided", trusted: "Trusted by 245+ members" },
          { number: "03", title: "Advanced Training", description: "Train like an athlete with focused programming designed to boost speed, strength, and peak performance.", meta: "1-on-1 Coaching · Custom Plan", trusted: "Trusted by 180+ members" },
          { number: "04", title: "Weight Loss Program", description: "Burn fat effectively with structured workouts and practical nutrition guidance built for lasting results.", meta: "8 Weeks · Nutrition Plan Included", trusted: "Trusted by 120+ members" },
          { number: "05", title: "Group Classes", description: "Join high-energy, coach-led sessions that build strength, endurance, and consistency in a motivating setting.", meta: "Daily Classes · All Levels Welcome", trusted: "Trusted by 430+ members" },
        ],
        itemTemplate: { number: "06", title: "New Program", description: "Program description", meta: "4 Weeks", trusted: "Trusted by 100+ members" },
        itemFields: [
          { key: "number", label: "Number", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "meta", label: "Meta Info", type: "text" },
          { key: "trusted", label: "Social Proof Line", type: "text" },
        ],
      },
    ],
  },
  "rr-features-1": {
    title: "Rep Republic Experience",
    subtitle: "Story blocks & full-bleed background video",
    fields: [
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Experience Rep® Republic" },
      { key: "block1Title", label: "Card 1 Title", type: "text", group: "text", defaultValue: "Who We Are" },
      {
        key: "block1Desc",
        label: "Card 1 Description",
        type: "textarea",
        group: "text",
        defaultValue: "At Rep Republic, we're more than a gym. We're a performance community built for every fitness level.",
      },
      { key: "block2Title", label: "Card 2 Title", type: "text", group: "text", defaultValue: "What Drives Us" },
      {
        key: "block2Desc",
        label: "Card 2 Description",
        type: "textarea",
        group: "text",
        defaultValue: "We challenge limits, guide progress, and build discipline that lasts inside and outside the club.",
      },
      { key: "ctaLabel", label: "Button Label", type: "text", group: "buttons", defaultValue: "Learn More" },
      { key: "ctaHref", label: "Button Link", type: "text", group: "buttons", defaultValue: "#rr-process" },
      { key: "videoUrl", label: "Experience Video", type: "video", group: "media", defaultValue: "/videos/reprepublic/video-01.webm" },
    ],
  },
  "rr-features-2": {
    title: "Rep Republic Stats Marquee",
    subtitle: "Interleaved stats, marquee photos & break image",
    fields: [
      { key: "breakImage", label: "Visual Break Image", type: "image", group: "media", defaultValue: "/images/reprepublic/img-06.webp" },
      {
        key: "items",
        label: "Marquee Stats & Photos",
        type: "list",
        group: "items",
        itemLabelKey: "label",
        addItemLabel: "Add Stat/Photo",
        defaultValue: [
          { value: "45+", label: "Certified Coaches", imageSrc: "/images/reprepublic/img-03.png" },
          { value: "645+", label: "Members Trained", imageSrc: "/images/reprepublic/img-04.webp" },
          { value: "7+", label: "Registered Gyms", imageSrc: "/images/reprepublic/img-05.webp" },
        ],
        itemTemplate: { value: "100%", label: "Satisfaction", imageSrc: "/images/reprepublic/img-03.png" },
        itemFields: [
          { key: "value", label: "Stat Value", type: "text" },
          { key: "label", label: "Stat Label", type: "text" },
          { key: "imageSrc", label: "Paired Photo", type: "image" },
        ],
      },
    ],
  },
  "rr-transformations-1": {
    title: "Rep Republic Floor to Form",
    subtitle: "6-step coaching process cards & photos",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "Process" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Floor to Form" },
      { key: "subtext", label: "Subtext", type: "textarea", group: "text", defaultValue: "From day-one assessment to measurable PRs — how every Rep Republic program unfolds." },
      {
        key: "steps",
        label: "Process Steps",
        type: "list",
        group: "items",
        itemLabelKey: "title",
        addItemLabel: "Add Step",
        defaultValue: [
          { number: "01", title: "Assessment", description: "We assess fitness, goals, and movement patterns to set your baseline.", imageSrc: "/images/reprepublic/img-07.jpg" },
          { number: "02", title: "Goal Setting", description: "We define clear 30, 60, and 90-day goals with a focused plan.", imageSrc: "/images/reprepublic/img-08.jpg" },
          { number: "03", title: "Foundation", description: "We teach form, breathing, and core movements for safe training.", imageSrc: "/images/reprepublic/img-09.jpg" },
          { number: "04", title: "Programming", description: "We build structured programs with progressive overload for growth.", imageSrc: "/images/reprepublic/img-10.webp" },
          { number: "05", title: "Coaching", description: "We adapt every session in real time to drive better results.", imageSrc: "/images/reprepublic/img-11.jpg" },
          { number: "06", title: "Results", description: "We track progress, celebrate wins, and raise the next target.", imageSrc: "/images/reprepublic/img-12.jpg" },
        ],
        itemTemplate: { number: "07", title: "Next Step", description: "Step description", imageSrc: "/images/reprepublic/img-07.jpg" },
        itemFields: [
          { key: "number", label: "Step Number", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "imageSrc", label: "Step Photo", type: "image" },
        ],
      },
    ],
  },
  "rr-branches-1": {
    title: "Rep Republic Gym Clubs",
    subtitle: "Flagship clubs deck & break image",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "Gym Locations" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Our Gym Clubs" },
      { key: "subtext", label: "Subtext", type: "textarea", group: "text", defaultValue: "Four uniquely built clubs — each engineered for focused lifting, conditioning, and recovery." },
      { key: "ceoLabel", label: "CEO Card Label", type: "text", group: "text", defaultValue: "Find Your Club" },
      { key: "breakImage", label: "Bottom Visual Break Image", type: "image", group: "media", defaultValue: "/images/reprepublic/img-17.webp" },
      {
        key: "clubs",
        label: "Club Cards",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Club",
        defaultValue: [
          { name: "Downtown Hub", badge: "Flagship", spotsLeft: "12 Spots Left", description: "State-of-the-art equipment, a full training court, sauna, and a dedicated recovery zone.", address: "110 Rep Republic Blvd, Downtown", hours: "Mon – Sun · 5:30am – 10pm", ctaLabel: "Train Here", imageSrc: "/images/reprepublic/img-13.webp" },
          { name: "Westside Arena", badge: "Powerlifting", spotsLeft: "4 Spots Left", description: "Competition-grade platforms, specialty bars, and heavy iron for serious strength athletes.", address: "42 Westside Drive", hours: "Mon – Sun · 6:00am – 9:00pm", ctaLabel: "Lift Here", imageSrc: "/images/reprepublic/img-14.webp" },
          { name: "Eastside Studio", badge: "Wellness", spotsLeft: "5 Spots Left", description: "Functional training rigs, yoga studios, and daily group fitness classes.", address: "18 Eastside Lane", hours: "Mon – Sun · 6:00am – 9:00pm", ctaLabel: "Join a Class", imageSrc: "/images/reprepublic/img-15.webp" },
          { name: "Northgate Sport Center", badge: "Cardio", spotsLeft: "5 Spots Left", description: "A full indoor track, a wide cardio floor, and dedicated conditioning space.", address: "77 Northgate Avenue", hours: "Mon – Sun · 5:30am – 10:00pm", ctaLabel: "Start Here", imageSrc: "/images/reprepublic/img-16.webp" },
        ],
        itemTemplate: { name: "New Club", badge: "Studio", spotsLeft: "8 Spots Left", description: "Club description", address: "City Address", hours: "Daily 6am – 10pm", ctaLabel: "Join Club", imageSrc: "/images/reprepublic/img-13.webp" },
        itemFields: [
          { key: "name", label: "Club Name", type: "text" },
          { key: "badge", label: "Badge", type: "text" },
          { key: "spotsLeft", label: "Spots Label", type: "text" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "address", label: "Address", type: "text" },
          { key: "hours", label: "Hours", type: "text" },
          { key: "ctaLabel", label: "Button Text", type: "text" },
          { key: "imageSrc", label: "Club Photo", type: "image" },
        ],
      },
    ],
  },
  "rr-testimonials-1": {
    title: "Rep Republic Member Stories",
    subtitle: "Staggered member quote cards & break image",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "Testimonials" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Members' Words" },
      { key: "subtext", label: "Subtext", type: "textarea", group: "text", defaultValue: "Real results and everyday breakthroughs from the people who train on our floor." },
      { key: "breakImage", label: "Bottom Break Image", type: "image", group: "media", defaultValue: "/images/reprepublic/img-22.webp" },
      {
        key: "testimonials",
        label: "Member Stories",
        type: "list",
        group: "items",
        itemLabelKey: "author",
        addItemLabel: "Add Story",
        defaultValue: [
          { quote: "\"From my first session to my first pull-up, every milestone felt like a massive celebration.\"", author: "Brittany H.", city: "Austin, TX", tag: "Beginner Bootcamp • 4 weeks", imageSrc: "/images/reprepublic/img-18.webp" },
          { quote: "\"The coaches push you just right. I never knew fitness could be this enjoyable.\"", author: "Marcus", city: "Chicago, IL", tag: "Strength & Conditioning", imageSrc: "/images/reprepublic/img-06.webp" },
          { quote: "\"This gym changed my life, I lost 30 lbs and gained confidence I didn't know I had.\"", author: "Steve J.", city: "Houston, TX", tag: "Weight Loss Program • 8 weeks", imageSrc: "/images/reprepublic/img-19.jpg" },
          { quote: "\"The coaches' energy turned my fear of the gym into a full-on obsession with lifting.\"", author: "Travis R.", city: "Los Angeles, CA", tag: "Advanced Training • 1-on-1 Coaching", imageSrc: "/images/reprepublic/img-20.jpg" },
        ],
        itemTemplate: { quote: "\"Great training atmosphere!\"", author: "Alex M.", city: "New York, NY", tag: "Strength", imageSrc: "/images/reprepublic/img-18.webp" },
        itemFields: [
          { key: "quote", label: "Quote", type: "textarea" },
          { key: "author", label: "Author", type: "text" },
          { key: "city", label: "City", type: "text" },
          { key: "tag", label: "Program Tag", type: "text" },
          { key: "imageSrc", label: "Card Image", type: "image" },
        ],
      },
    ],
  },
  "rr-faq-1": {
    title: "Rep Republic FAQ & Video",
    subtitle: "FAQ accordion & side video showcase",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "FAQs" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Got Questions?" },
      { key: "videoUrl", label: "Side Loop Video", type: "video", group: "media", defaultValue: "/videos/reprepublic/video-02.mp4" },
      {
        key: "faqs",
        label: "Questions",
        type: "list",
        group: "items",
        itemLabelKey: "question",
        addItemLabel: "Add FAQ",
        defaultValue: [
          { question: "Do I need any fitness experience to join?", answer: "Not at all! We welcome complete beginners. Your coach guides you through everything from day one." },
          { question: "What should I bring to my first session?", answer: "Just comfortable workout clothes, athletic shoes, a water bottle, and a towel." },
          { question: "Can I book personal training sessions?", answer: "Yes! We offer 1-on-1 personal training as part of our Advanced Performance program or standalone sessions." },
          { question: "Do you offer month-to-month or annual contracts?", answer: "We offer both. Month-to-month gives full flexibility, while annual saves up to 20%." },
        ],
        itemTemplate: { question: "New question?", answer: "Answer text here." },
        itemFields: FAQ_FIELDS,
      },
    ],
  },
  "rr-cta-1": {
    title: "Rep Republic Journal & Trial CTA",
    subtitle: "Blog cards & full-bleed video CTA banner",
    fields: [
      { key: "blogsEyebrow", label: "Blogs Eyebrow", type: "text", group: "text", defaultValue: "Our Blogs" },
      { key: "blogsHeading", label: "Blogs Heading", type: "text", group: "text", defaultValue: "Read. Train. Repeat." },
      { key: "ctaBadge", label: "CTA Banner Badge", type: "text", group: "text", defaultValue: "Free 3-Day Trial · Zero Commitment" },
      { key: "ctaHeadline", label: "CTA Headline", type: "text", group: "text", defaultValue: "Start Training With Rep Republic" },
      { key: "ctaButtonLabel", label: "CTA Button Text", type: "text", group: "buttons", defaultValue: "Claim Free Trial" },
      { key: "ctaButtonHref", label: "CTA Button Link", type: "text", group: "buttons", defaultValue: "#rr-footer" },
      { key: "videoUrl", label: "Banner Background Video", type: "video", group: "media", defaultValue: "/videos/reprepublic/video-03.webm" },
      {
        key: "blogs",
        label: "Journal Articles",
        type: "list",
        group: "items",
        itemLabelKey: "title",
        addItemLabel: "Add Article",
        defaultValue: [
          { number: "005", title: "Group vs Personal Training", category: "Training", year: "© 2026", excerpt: "How to decide between coach-led group classes and 1-on-1 personal training.", imageSrc: "/images/reprepublic/img-23.webp" },
          { number: "006", title: "Protein for muscle Growth", category: "Nutrition", year: "© 2026", excerpt: "Practical daily protein targets and recovery habits that build lasting lean muscle.", imageSrc: "/images/reprepublic/img-24.jpg" },
          { number: "007", title: "Strength vs Cardio", category: "Training", year: "© 2026", excerpt: "Why strong athletes pair progressive lifting blocks with structured conditioning.", imageSrc: "/images/reprepublic/img-25.jpg" },
          { number: "008", title: "How to start Gymming?", category: "Training", year: "© 2026", excerpt: "A clear roadmap for your first 30 days: assessment, core patterns, and habits.", imageSrc: "/images/reprepublic/img-26.webp" },
        ],
        itemTemplate: { number: "009", title: "New Article", category: "Training", year: "© 2026", excerpt: "Article summary.", imageSrc: "/images/reprepublic/img-23.webp" },
        itemFields: [
          { key: "number", label: "Number", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "category", label: "Category", type: "text" },
          { key: "year", label: "Year", type: "text" },
          { key: "excerpt", label: "Excerpt", type: "textarea" },
          { key: "imageSrc", label: "Cover Image", type: "image" },
        ],
      },
    ],
  },
  "rr-footer-1": {
    title: "Rep Republic Ticker Footer",
    subtitle: "Tickers, wordmark, links & bottom bar",
    fields: [
      { key: "wordmarkLeft", label: "Wordmark Part 1", type: "text", group: "text", defaultValue: "REP" },
      { key: "wordmarkRight", label: "Wordmark Part 2", type: "text", group: "text", defaultValue: "REPUBLIC" },
      { key: "tickerText", label: "Trial Ticker Banner", type: "text", group: "text", defaultValue: "FREE 3-DAY TRIAL - NO CARD NEEDED · ONLY 12 SPOTS LEFT" },
      { key: "clubName", label: "Club Name", type: "text", group: "text", defaultValue: "Rep Republic Club" },
      { key: "privacyLabel", label: "Privacy Label", type: "text", group: "text", defaultValue: "Privacy Policy" },
      { key: "copyright", label: "Copyright", type: "text", group: "text", defaultValue: "© 2026 All rights reserved" },
      { key: "locationText", label: "Location Label", type: "text", group: "text", defaultValue: "Based in NYC" },
      {
        key: "links",
        label: "Footer Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Link",
        defaultValue: [
          { label: "About", href: "#rr-experience" },
          { label: "Programs", href: "#rr-programs" },
          { label: "Testimonials", href: "#rr-testimonials" },
          { label: "Locations", href: "#rr-clubs" },
          { label: "Gallery", href: "#rr-stats" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },

  // ===========================================================================
  // SHIFT (13 non-header sections)
  // ===========================================================================
  "sh-hero-1": {
    title: "SHIFT Tektur Display Hero",
    subtitle: "3-line headline, CTAs, social strip & background image",
    fields: [
      { key: "headlineLine1", label: "Headline Line 1", type: "text", group: "text", defaultValue: "Train hard." },
      { key: "headlineLine2", label: "Headline Line 2", type: "text", group: "text", defaultValue: "Recover well." },
      { key: "headlineBadge", label: "Headline Accent Word", type: "text", group: "text", defaultValue: "Repeat." },
      { key: "primaryCtaLabel", label: "Primary Button", type: "text", group: "buttons", defaultValue: "Try a free class" },
      { key: "primaryCtaHref", label: "Primary Link", type: "text", group: "buttons", defaultValue: "#sh-pricing" },
      { key: "secondaryCtaLabel", label: "Secondary Link Text", type: "text", group: "buttons", defaultValue: "See the schedule" },
      { key: "secondaryCtaHref", label: "Secondary Link URL", type: "text", group: "buttons", defaultValue: "#sh-timetable" },
      { key: "socialTitle", label: "Social Proof Line 1", type: "text", group: "text", defaultValue: "640 members · 6 trainers" },
      { key: "socialSubtitle", label: "Social Proof Line 2", type: "text", group: "text", defaultValue: "Rated 4.9 from 312 reviews" },
      { key: "bgImage", label: "Background Image", type: "image", group: "media", defaultValue: "/images/shift/XqowYh16yQDfwk81OtNJkH7kbBI.jpg" },
    ],
  },
  "sh-features-1": {
    title: "SHIFT Manifesto Pills",
    subtitle: "Manifesto copy, inline pill images & story CTA",
    fields: [
      { key: "eyebrowLeft", label: "Left Eyebrow", type: "text", group: "text", defaultValue: "(01) The gym" },
      { key: "eyebrowRight", label: "Right Eyebrow", type: "text", group: "text", defaultValue: "Est. 2019 · Amsterdam Noord" },
      { key: "textPart1", label: "Headline Part 1", type: "text", group: "text", defaultValue: "We train where the presses" },
      { key: "pill1Image", label: "Inline Image 1", type: "image", group: "media", defaultValue: "/images/shift/QsDt4HX0GrsIH8TZazlDfRTqJF4.jpg" },
      { key: "textPart2", label: "Headline Part 2", type: "text", group: "text", defaultValue: "used to run. 30 classes" },
      { key: "pill2Image", label: "Inline Image 2", type: "image", group: "media", defaultValue: "/images/shift/Q1h52nrwfCYJSM7bBmAH3TaPo.jpg" },
      { key: "textPart3", label: "Headline Part 3", type: "text", group: "text", defaultValue: "a week, and the bar" },
      { key: "pill3Image", label: "Inline Image 3", type: "image", group: "media", defaultValue: "/images/shift/jdEzJ3ZhvIjkcJZOiJoWJUkWs9Y.jpg" },
      { key: "textPart4", label: "Headline Part 4", type: "text", group: "text", defaultValue: "is always loaded." },
      {
        key: "bodyText",
        label: "Body Paragraph",
        type: "textarea",
        group: "text",
        defaultValue: "No mirrors on the lifting floor, no TV screens on the cardio deck, and coaches who know what you lifted last Tuesday.",
      },
      { key: "ctaLabel", label: "Link Button Text", type: "text", group: "buttons", defaultValue: "Our story" },
      { key: "ctaHref", label: "Link Button URL", type: "text", group: "buttons", defaultValue: "#sh-zones" },
    ],
  },
  "sh-features-2": {
    title: "SHIFT Opening Hours Banner",
    subtitle: "Banner copy, hours & backdrop photo",
    fields: [
      { key: "badge", label: "Top Badge", type: "text", group: "text", defaultValue: "Open 7 days a week" },
      { key: "eyebrow", label: "Right Eyebrow", type: "text", group: "text", defaultValue: "Inside the gym" },
      { key: "headline", label: "Headline", type: "text", group: "text", defaultValue: "Open early. Open late." },
      { key: "hours", label: "Hours Display", type: "text", group: "text", defaultValue: "06:00 – 23:00" },
      { key: "subtext", label: "Footnote", type: "text", group: "text", defaultValue: "Every day, holidays included" },
      { key: "bgImage", label: "Background Photo", type: "image", group: "media", defaultValue: "/images/shift/QsDt4HX0GrsIH8TZazlDfRTqJF4.jpg" },
    ],
  },
  "sh-features-3": {
    title: "SHIFT Together Wordmark & Stats",
    subtitle: "Wordmark, wide photo, lead copy & stats",
    fields: [
      { key: "wordmark", label: "Display Wordmark", type: "text", group: "text", defaultValue: "Together" },
      { key: "image", label: "Wide Photo", type: "image", group: "media", defaultValue: "/images/shift/30IS0bIKtgSitUD2oC7Gowi9OOY.jpg" },
      {
        key: "leadText",
        label: "Lead Paragraph",
        type: "textarea",
        group: "text",
        defaultValue: "SHIFT is built around small-group training, open gym hours, and coaches who stay with you every block.",
      },
      {
        key: "stats",
        label: "Stats Row",
        type: "list",
        group: "items",
        itemLabelKey: "label",
        addItemLabel: "Add Stat",
        defaultValue: [
          { value: "640", label: "Members" },
          { value: "11", label: "Coaches" },
          { value: "30+", label: "Classes a week" },
        ],
        itemTemplate: { value: "50+", label: "Metric" },
        itemFields: STAT_FIELDS,
      },
    ],
  },
  "sh-services-1": {
    title: "SHIFT Group Classes (4 Cards)",
    subtitle: "Heading, CTA & group class cards",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "(02) Group classes" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Find your class" },
      { key: "subtext", label: "Subtext", type: "textarea", group: "text", defaultValue: "Thirty coached classes every week across strength, conditioning, boxing and turf circuits." },
      { key: "ctaLabel", label: "Header Button", type: "text", group: "buttons", defaultValue: "All classes" },
      { key: "ctaHref", label: "Header Link", type: "text", group: "buttons", defaultValue: "#sh-timetable" },
      {
        key: "classes",
        label: "Class Cards",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Class",
        defaultValue: [
          { name: "Strength", duration: "60 MIN", level: "ALL LEVELS", shortDesc: "Barbell basics, coached in a small group.", cardImage: "/images/shift/jdEzJ3ZhvIjkcJZOiJoWJUkWs9Y.jpg" },
          { name: "HIIT", duration: "45 MIN", level: "ALL LEVELS", shortDesc: "Short intervals, big effort, done in 45.", cardImage: "/images/shift/Q1h52nrwfCYJSM7bBmAH3TaPo.jpg" },
          { name: "Boxing", duration: "50 MIN", level: "BEGINNER FRIENDLY", shortDesc: "Pads, bags and footwork. No sparring.", cardImage: "/images/shift/n6JMGGLJ1gTvs6DABWYNinrLUWk.jpg" },
          { name: "Bootcamp", duration: "40 MIN", level: "INTERMEDIATE", shortDesc: "Team circuits on the turf lane.", cardImage: "/images/shift/PEVdhvqbFdIK0LexMuNYKseik.jpg" },
        ],
        itemTemplate: { name: "Mobility", duration: "45 MIN", level: "ALL LEVELS", shortDesc: "Full-range joint control and recovery.", cardImage: "/images/shift/jdEzJ3ZhvIjkcJZOiJoWJUkWs9Y.jpg" },
        itemFields: [
          { key: "name", label: "Class Name", type: "text" },
          { key: "duration", label: "Duration", type: "text" },
          { key: "level", label: "Level Badge", type: "text" },
          { key: "shortDesc", label: "Short Description", type: "textarea" },
          { key: "cardImage", label: "Card Image", type: "image" },
        ],
      },
    ],
  },
  "sh-transformations-1": {
    title: "SHIFT Weekly Timetable",
    subtitle: "Header copy & weekly class sessions",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "(03) Timetable" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "This week" },
      { key: "subtext", label: "Subtext", type: "textarea", group: "text", defaultValue: "Click any session to reserve a spot or join the waitlist." },
      { key: "ctaLabel", label: "Header Link Text", type: "text", group: "buttons", defaultValue: "Full timetable" },
      { key: "ctaHref", label: "Header Link URL", type: "text", group: "buttons", defaultValue: "#sh-pricing" },
      {
        key: "sessions",
        label: "Schedule Sessions",
        type: "list",
        group: "items",
        itemLabelKey: "className",
        addItemLabel: "Add Session",
        defaultValue: [
          { dayShort: "MON", time: "06:00", className: "Strength", duration: "60 min", coach: "Joris Bakker", zone: "Free weights", spotsLeft: 4 },
          { dayShort: "MON", time: "18:00", className: "Boxing", duration: "50 min", coach: "Noor El Amrani", zone: "The ring", spotsLeft: 2 },
          { dayShort: "TUE", time: "07:00", className: "Bootcamp", duration: "40 min", coach: "Daan de Wit", zone: "Turf lane", spotsLeft: 5 },
          { dayShort: "WED", time: "06:00", className: "HIIT", duration: "45 min", coach: "Mila Verhoef", zone: "The rig", spotsLeft: 5 },
          { dayShort: "THU", time: "06:00", className: "Strength", duration: "60 min", coach: "Joris Bakker", zone: "Free weights", spotsLeft: 3 },
          { dayShort: "FRI", time: "12:15", className: "Strength", duration: "60 min", coach: "Joris Bakker", zone: "Free weights", spotsLeft: 4 },
          { dayShort: "SAT", time: "09:00", className: "Bootcamp", duration: "40 min", coach: "Daan de Wit", zone: "Turf lane", spotsLeft: 3 },
          { dayShort: "SUN", time: "09:30", className: "Mobility", duration: "45 min", coach: "Lena Kok", zone: "Studio", spotsLeft: 10 },
        ],
        itemTemplate: { dayShort: "MON", time: "17:00", className: "Strength", duration: "60 min", coach: "Coach", zone: "Studio", spotsLeft: 5 },
        itemFields: [
          { key: "dayShort", label: "Day (MON..SUN)", type: "text" },
          { key: "time", label: "Time", type: "text" },
          { key: "className", label: "Class Name", type: "text" },
          { key: "duration", label: "Duration", type: "text" },
          { key: "coach", label: "Coach", type: "text" },
          { key: "zone", label: "Zone", type: "text" },
          { key: "spotsLeft", label: "Spots Left", type: "number" },
        ],
      },
    ],
  },
  "sh-trainers-1": {
    title: "SHIFT Interactive Coaches",
    subtitle: "Header copy & interactive trainer list",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "(04) Trainers" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Coached, not counted" },
      { key: "subtext", label: "Subtext", type: "textarea", group: "text", defaultValue: "Hover or click a trainer to see their coaching background and specialty." },
      { key: "ctaLabel", label: "Header Link Text", type: "text", group: "buttons", defaultValue: "Meet the team" },
      { key: "ctaHref", label: "Header Link URL", type: "text", group: "buttons", defaultValue: "#sh-pricing" },
      {
        key: "trainers",
        label: "Trainers",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Trainer",
        defaultValue: [
          { name: "Joris Bakker", role: "Head trainer", specialty: "Strength", years: 12, bio: "Former competitive powerlifter who built our strength programme.", image: "/images/shift/Wp14mpSGTIxUf0y8pxsp1seLHZ4.jpg" },
          { name: "Mila Verhoef", role: "Trainer", specialty: "HIIT", years: 8, bio: "Runs conditioning classes with sharp pacing and team accountability.", image: "/images/shift/dOMBUOJ9DzoR2R3rAtxO4cMozcQ.jpg" },
          { name: "Noor El Amrani", role: "Trainer", specialty: "Boxing", years: 9, bio: "Amateur boxer focused on footwork, pad mechanics, and rhythm.", image: "/images/shift/xdLbXUZSijtXEz2AELXAI63bPg.jpg" },
          { name: "Daan de Wit", role: "Trainer", specialty: "Bootcamp", years: 6, bio: "Leads team sled pushes, carries, and turf lane intervals.", image: "/images/shift/B6sidRccCqoMtBw8oqgOEjn4kME.jpg" },
        ],
        itemTemplate: { name: "New Trainer", role: "Trainer", specialty: "Strength", years: 5, bio: "Trainer bio.", image: "/images/shift/Wp14mpSGTIxUf0y8pxsp1seLHZ4.jpg" },
        itemFields: [
          { key: "name", label: "Name", type: "text" },
          { key: "role", label: "Role", type: "text" },
          { key: "specialty", label: "Specialty", type: "text" },
          { key: "years", label: "Years", type: "number" },
          { key: "bio", label: "Bio", type: "textarea" },
          { key: "image", label: "Portrait Image", type: "image" },
        ],
      },
    ],
  },
  "sh-branches-1": {
    title: "SHIFT Five Floor Zones",
    subtitle: "Header copy & facility zones",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "(02) Facilities" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Five zones, one floor" },
      { key: "subtext", label: "Subtext", type: "textarea", group: "text", defaultValue: "1,180 m² of warehouse space split into dedicated training and recovery areas." },
      {
        key: "zones",
        label: "Floor Zones",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Zone",
        defaultValue: [
          { name: "Free weights", area: "420 m²", desc: "Twelve racks, platforms, calibrated plates and dumbbells up to 50 kg.", image: "/images/shift/B8JJHoncxWaON5OWmLBhlSJ8IA.jpg" },
          { name: "The rig", area: "280 m²", desc: "A 20-metre rig with rowers, bikes and ropes for HIIT and circuit classes.", image: "/images/shift/W4Tb1yQi3erHTjE5BnEVcd7qy4.jpg" },
          { name: "Turf lane", area: "180 m²", desc: "Thirty metres of turf for sleds, sprints and carries.", image: "/images/shift/QsDt4HX0GrsIH8TZazlDfRTqJF4.jpg" },
          { name: "The ring", area: "160 m²", desc: "A full-size boxing ring and eight heavy bags.", image: "/images/shift/HXB5qT1Z9bqsCKDBpJB10r7xc.jpg" },
          { name: "Recovery", area: "140 m²", desc: "Mobility studio, sauna and showers with towels on the house.", image: "/images/shift/gjTpleYjMq2mY3B1eiCVjzP5uo.jpg" },
        ],
        itemTemplate: { name: "New Zone", area: "150 m²", desc: "Zone description.", image: "/images/shift/B8JJHoncxWaON5OWmLBhlSJ8IA.jpg" },
        itemFields: [
          { key: "name", label: "Zone Name", type: "text" },
          { key: "area", label: "Area Size", type: "text" },
          { key: "desc", label: "Description", type: "textarea" },
          { key: "image", label: "Zone Photo", type: "image" },
        ],
      },
    ],
  },
  "sh-testimonials-1": {
    title: "SHIFT Member Quote Banner",
    subtitle: "Quote text, author & background photo",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "(05) From the floor" },
      {
        key: "quote",
        label: "Quote",
        type: "textarea",
        group: "text",
        defaultValue: "\"I walked in two years ago having never touched a barbell. Now 06:00 Strength with Joris is the best part of my week.\"",
      },
      { key: "author", label: "Author", type: "text", group: "text", defaultValue: "Femke, 34 · Member since 2023" },
      { key: "bgImage", label: "Background Photo", type: "image", group: "media", defaultValue: "/images/shift/V5qjJf2fK5r7C0JopQ8HdlGyKo.jpg" },
    ],
  },
  "sh-pricing-1": {
    title: "SHIFT Simple Pricing",
    subtitle: "Heading, footnote & membership plans",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "(06) Membership" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Simple pricing" },
      { key: "subtext", label: "Subtext", type: "textarea", group: "text", defaultValue: "No joining fee. Cancel any month before your renewal." },
      { key: "ctaLabel", label: "Header Link Text", type: "text", group: "buttons", defaultValue: "Compare plans" },
      { key: "ctaHref", label: "Header Link URL", type: "text", group: "buttons", defaultValue: "#sh-faq" },
      { key: "footnote", label: "Bottom Footnote", type: "text", group: "text", defaultValue: "All prices include VAT. Student discount available at the front desk." },
      {
        key: "plans",
        label: "Pricing Plans",
        type: "list",
        group: "items",
        itemLabelKey: "name",
        addItemLabel: "Add Plan",
        defaultValue: [
          { name: "Single entry", price: "€15", period: "per visit", badge: "", highlighted: false, description: "Drop in when it suits you. No sign-up, no commitment.", ctaLabel: "Buy a visit", features: ["Gym floor access for the day", "One group class", "Towel and locker included"] },
          { name: "Monthly", price: "€49", period: "per month", badge: "Most popular", highlighted: true, description: "Our most popular membership. Cancel any month, no joining fee.", ctaLabel: "Join monthly", features: ["Unlimited gym floor", "Unlimited group classes", "Intro session with a trainer", "Bring a friend twice a month"] },
          { name: "Yearly", price: "€490", period: "per year", badge: "Two months free", highlighted: false, description: "Pay once and train all year. Works out at €40.83 a month.", ctaLabel: "Join yearly", features: ["Everything in Monthly", "Two months free", "Four personal training sessions", "Sauna access"] },
        ],
        itemTemplate: { name: "New Plan", price: "€59", period: "per month", badge: "", highlighted: false, description: "Plan description", ctaLabel: "Join now", features: ["Full floor access"] },
        itemFields: [
          { key: "name", label: "Plan Name", type: "text" },
          { key: "price", label: "Price", type: "text" },
          { key: "period", label: "Period", type: "text" },
          { key: "badge", label: "Badge", type: "text" },
          { key: "highlighted", label: "Highlighted", type: "toggle" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "ctaLabel", label: "Button Label", type: "text" },
          { key: "features", label: "Features (1 per line)", type: "stringList" },
        ],
      },
    ],
  },
  "sh-faq-1": {
    title: "SHIFT Good to Know FAQ",
    subtitle: "Heading & FAQ accordion items",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "(07) Common questions" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Good to know" },
      {
        key: "faqs",
        label: "Questions",
        type: "list",
        group: "items",
        itemLabelKey: "question",
        addItemLabel: "Add Question",
        defaultValue: [
          { question: "Do I need to be fit to start?", answer: "Not at all. Every class is scaled to your level, and your coach will show you the movements before the timer starts." },
          { question: "Is there a joining fee?", answer: "No. €0 joining fee, €0 admin fee, €0 card fee. You only pay the membership price." },
          { question: "How do I cancel?", answer: "Send us an email or tell the desk at least seven days before your next billing date." },
          { question: "Can I freeze my membership?", answer: "Yes. Monthly and Yearly members can freeze for up to two months per year." },
        ],
        itemTemplate: { question: "New question?", answer: "Answer here." },
        itemFields: FAQ_FIELDS,
      },
    ],
  },
  "sh-cta-1": {
    title: "SHIFT Join Flow CTA",
    subtitle: "Steps, form labels & confirmation message",
    fields: [
      { key: "eyebrow", label: "Eyebrow", type: "text", group: "text", defaultValue: "Join online" },
      { key: "heading", label: "Heading", type: "text", group: "text", defaultValue: "Join SHIFT" },
      { key: "step1Label", label: "Step 1 Pill", type: "text", group: "text", defaultValue: "1 Plan" },
      { key: "step2Label", label: "Step 2 Pill", type: "text", group: "text", defaultValue: "2 Your details" },
      { key: "step3Label", label: "Step 3 Pill", type: "text", group: "text", defaultValue: "3 Ready" },
      { key: "submitLabel", label: "Submit Button", type: "text", group: "buttons", defaultValue: "Claim free first class" },
      { key: "successMessage", label: "Success Message", type: "text", group: "text", defaultValue: "Your spot is reserved! Check your email for confirmation." },
    ],
  },
  "sh-footer-1": {
    title: "SHIFT Atmospheric Footer",
    subtitle: "Backdrop image, CTA, visit info & footer links",
    fields: [
      { key: "bgImage", label: "Backdrop Photo", type: "image", group: "media", defaultValue: "/images/shift/HXB5qT1Z9bqsCKDBpJB10r7xc.jpg" },
      { key: "ctaHeading", label: "CTA Heading", type: "text", group: "text", defaultValue: "See you at the gym." },
      { key: "primaryCtaLabel", label: "Primary Button", type: "text", group: "buttons", defaultValue: "Try a free class" },
      { key: "primaryCtaHref", label: "Primary Link", type: "text", group: "buttons", defaultValue: "#sh-join" },
      { key: "secondaryCtaLabel", label: "Secondary Button", type: "text", group: "buttons", defaultValue: "View pricing" },
      { key: "secondaryCtaHref", label: "Secondary Link", type: "text", group: "buttons", defaultValue: "#sh-pricing" },
      { key: "address", label: "Street Address", type: "text", group: "text", defaultValue: "Drukkerijweg 12, 1014 AB Amsterdam" },
      { key: "hoursText", label: "Opening Hours", type: "textarea", group: "text", defaultValue: "Monday – Sunday\n06:00 – 23:00\nOpen holidays" },
      { key: "email", label: "Contact Email", type: "text", group: "text", defaultValue: "desk@shifthall.nl" },
      { key: "phone", label: "Phone", type: "text", group: "text", defaultValue: "+31 20 123 45 67" },
      { key: "copyright", label: "Copyright", type: "text", group: "text", defaultValue: "© 2026 SHIFT Gym, Amsterdam" },
      { key: "hoursBadge", label: "Bottom Right Text", type: "text", group: "text", defaultValue: "Open daily · 06:00 – 23:00" },
      {
        key: "exploreLinks",
        label: "Explore Links",
        type: "list",
        group: "links",
        itemLabelKey: "label",
        addItemLabel: "Add Link",
        defaultValue: [
          { label: "Classes", href: "#sh-classes" },
          { label: "Schedule", href: "#sh-timetable" },
          { label: "Pricing", href: "#sh-pricing" },
          { label: "Trainers", href: "#sh-trainers" },
          { label: "FAQ", href: "#sh-faq" },
        ],
        itemTemplate: { label: "Link", href: "#" },
        itemFields: NAV_LINK_FIELDS,
      },
    ],
  },
};

export function getSectionSchema(sectionId: string): SectionEditorSchema | null {
  return SECTION_SCHEMAS[sectionId] ?? null;
}

export function getFieldDefaultValue(field: SchemaField): unknown {
  return field.defaultValue;
}
