export type ThemeMode = "light" | "dark";
export type ViewMode = "browser" | "grid";
export type DevicePreset = "large" | "desktop" | "tablet" | "mobile";
export type ExportFormat = "tsx" | "jsx" | "html";
export type ExportProvider = "zip" | "github";
export type ColorVariant = "white" | "gray" | "dark" | "gray-wave" | "dark-wave";

export type SectionTemplateKey =
  | "flex-header-hero"
  | "flex-header-dark"
  | "flex-navigation"
  | "flex-features-grid"
  | "flex-how-it-works"
  | "flex-pricing"
  | "flex-testimonials"
  | "flex-cta"
  | "flex-footer";

export interface EditableNode {
  id: string;
  tag: string;
  label: string;
  text: string;
  classes: string[];
  href?: string;
  src?: string;
  breadcrumbPath: { tag: string; iconType: "box" | "section" | "text" | "image" | "link" }[];
}

export interface CanvasSection {
  uid: string;
  templateKey: SectionTemplateKey;
  category: string;
  componentId: string;
  title: string;
  variant: ColorVariant;
  pattern: boolean;
  connected: boolean;
  nodes: Record<string, EditableNode>;
  customHtmlOverride?: string;
}

export interface EditorPage {
  id: string;
  name: string;
  title: string;
  sections: CanvasSection[];
}

export interface SidebarCategory {
  id: string;
  label: string;
  catalogKey: string;
  hasVariants?: boolean;
  hasPatternSwitch?: boolean;
}

export interface SidebarGroup {
  id: string;
  title: string;
  subgroups: {
    label: string;
    items: SidebarCategory[];
  }[];
}

export interface CatalogTemplate {
  id: string;
  categoryKey: string;
  templateKey: SectionTemplateKey;
  title: string;
  variant: ColorVariant;
  pattern: boolean;
  previewImage: string;
  locked?: boolean;
}

export interface StyleThemeConfig {
  accentHex: string;
  accentHoverHex: string;
  accentTintHex: string;
  buttonRadius: string;
  headingScale: "normal" | "compact" | "display";
}
