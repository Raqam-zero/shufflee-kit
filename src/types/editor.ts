export type ThemeMode = "light" | "dark";
export type ViewMode = "browser" | "grid";
export type DevicePreset = "large" | "desktop" | "tablet" | "mobile";
export type ExportFormat = "tsx" | "jsx" | "html" | "pug" | "laravel" | "symfony";
export type ExportProvider = "zip" | "github" | "upload" | "hosting" | "figma";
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

export interface NodeCustomStyles {
  fontSize?: string;
  fontWeight?: string;
  lineHeight?: string;
  letterSpacing?: string;
  textAlign?: "left" | "center" | "right" | "justify";
  color?: string;
  backgroundColor?: string;
  display?: string;
  width?: string;
  height?: string;
  padding?: string;
  margin?: string;
  position?: "static" | "relative" | "absolute";
  borderRadius?: string;
  borderWidth?: string;
  borderColor?: string;
  opacity?: string;
  boxShadow?: string;
  zIndex?: string;
  tx?: number;
  ty?: number;
}

export interface EditableNode {
  id: string;
  tag: string;
  label: string;
  text: string;
  classes: string[];
  href?: string;
  src?: string;
  hidden?: boolean;
  customStyles?: NodeCustomStyles;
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
  groupOrders?: Record<string, string[]>;
}

export interface EditorPage {
  id: string;
  name: string;
  title: string;
  sections: CanvasSection[];
  gridX?: number;
  gridY?: number;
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
  categoryId: string;
  catalogKey: string;
  templateKey: SectionTemplateKey;
  title: string;
  variant: ColorVariant;
  pattern: boolean;
  previewImage: string;
}

export interface StyleThemeConfig {
  backgroundHex: string;
  textHex: string;
  accentHex: string;
  accentHoverHex: string;
  accentTintHex: string;
  bodyFont: string;
  headingFont: string;
  buttonRadius: string;
  containerMaxWidth: string;
  headingScale: "normal" | "compact" | "display";
  customCss: string;
}

export interface PersistedProjectSnapshot {
  pages: EditorPage[];
  activePageId: string;
  styleTheme: StyleThemeConfig;
  updatedAt: number;
}
