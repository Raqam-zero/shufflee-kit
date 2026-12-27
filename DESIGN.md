# DESIGN.md — Shuffle Visual Editor (`Flex` for Tailwind CSS)

Reference URL: `https://shuffle.dev/editor?project=9ce90ed9c07917accab15f12eae810f0a2a0a09c`  
Preview URL: `https://shuffle.dev/preview/9ce90ed9c07917accab15f12eae810f0a2a0a09c?page=index.html&screen=main`

---

## 1. Architecture & Layout Grid

The Shuffle Visual Editor is a full-viewport (`100vw × 100vh`, `overflow: hidden`) three-column desktop IDE with a mobile resolution guard below `768px`.

| Region | Selector | Desktop (`1440×900`) Dimensions | Light BG | Dark BG | Border / Shadow |
|---|---|---|---|---|---|
| Root Body | `body.editor` | `1440 × 900` | `#F4F5F7` | `#131313` | none |
| Left Component Sidebar | `aside.components-menu` | `260 × 900` (`x:0, y:0`) | `#FBFBFB` | `#1D1D1D` | `0 1px 2px rgba(166,175,195,0.25)` |
| Brand Logo Header | `.components-menu__logo` | `260 × 83` | transparent | transparent | `border-bottom: 1px solid #F4F5F7` / `#262626` |
| Left Scrollable Menu | `.components-menu__nav` | `260 × 653` (flex-1) | transparent | transparent | `padding: 16px` |
| Left Pinned Footer CTAs | `.components-menu__theme-customizer` | `260 × 164` | `#FBFBFB` | `#1D1D1D` | `border-top: 1px solid #F4F5F7` / `#262626` |
| Center Workspace | `main#main.main-browser` | `920 × 900` (`flex: 1`) | `#F4F5F7` | `#131313` | `padding: 0 15px` |
| Top Floating Toolbar | `.main__menu` | `890 × 83` (`padding: 20px`) | transparent | transparent | pill button groups with `#FFFFFF` / `#262626` |
| Browser Preview Frame | `.browser.browser--desktop` | `890 × 764` (`padding: 0 20px`) | `#FFFFFF` card | `#1F1F1F` chrome | `border-radius: 12px`, subtle card shadow |
| Address Bar | `.address-bar` | `849 × 50` | `#FFFFFF` | `#242424` | `border-bottom: 1px solid #EEF1F4` / `#2E2E2E` |
| Canvas Viewport | `#iframe-main` / canvas | `849 × 714` (scalable to `1536`, `1366`, `790`, `390`) | `#FFFFFF` | `#FFFFFF` (page) | `border-radius: 0 0 12px 12px` |
| Bottom Breadcrumb Bar | `#content-breadcrumbs` | `920 × 32` (`y:868`) | `#FFFFFF` | `#1D1D1D` | `border-left: 1px solid #E4EAEE`, `border-top: 1px solid #E4EAEE` |
| Right Inspector Sidebar | `#content-sidebar-menu` | `260 × 900` (`x:1180, y:0`) | `#FFFFFF` | `#1D1D1D` | `border-left: 1px solid #E4EAEE` / `#262626` |
| Component Drawer (Slide-out) | `#components-preview-wrapper` | `526 × 900` (overlay from `x:260`) | `#F4F5F7` | `#191919` | `box-shadow: 4px 0 24px rgba(15,23,42,0.12)` |

### Breakpoints & Responsive Behavior
- **Desktop (`>= 1200px`, tested at `1440×900`):** Full 3-column layout (`260px` left, flexible center, `260px` right). Full toolbar labels (`Preview in new tab`).
- **Tablet (`769px – 1199px`, tested at `768–1024px`):** Compact toolbar (`Preview` short text), collapsible right inspector toggle so canvas stays usable with `overflowX === 0`.
- **Mobile (`<= 768px`, tested at `390×844`):** Displays the exact Shuffle `.resolution` guard screen (`#0F172A` navy backdrop, centered `#FFFFFF` `rounded-xl` card with `/assets/icons/resize.svg`, heading `"Your browser resolution is too small"`, body `"Try to use Shuffle Editor on higher resolution or change your device."`, footer link `"← Return to the homepage"`, plus an optional `"Continue anyway"` preview escape hatches or clean zero-overflow layout).

---

## 2. Design Tokens

### Color Palette (Light Mode)
- **Primary Brand Blue:** `--primary: #3758F9` (`rgb(55, 88, 249)`), hover `#2847E0`, tint `#EEF2FF`
- **Accent Sparkle / Indigo:** `#9AABFF`, `#6366F1`
- **Destructive / Create Account Red:** `#DF3C4B` (light outline border `#DF3C4B`, dark solid fill `#DF3C4B`)
- **Flex Brand Green (Canvas):** `#22C55E` (`green-500`), hover `#16A34A` (`green-600`), tint `#DCFCE7`
- **Canvas Selection Green:** `#22C55E` (1px dashed border + `rgba(34, 197, 94, 0.08)` tint)
- **Drag Mode Orange:** `#F59E0B` (`DRAG MODE OFF`), `#22C55E` (`DRAG MODE ON`)
- **Surfaces:**
  - App Canvas Background: `#F4F5F7` (`rgb(244, 245, 247)`)
  - Left Sidebar Surface: `#FBFBFB` (`rgb(251, 251, 251)`)
  - Right Sidebar / Cards / Pills: `#FFFFFF`
  - Hover / Active Pill Surface: `#F4F5F7`
  - Input Background: `#F4F5F7` / `#F8FAFC`
  - Class Pill Chip: `#1E293B` (text `#FFFFFF`, radius `9999px`)
- **Borders:**
  - Hairline Divider: `#E4EAEE`
  - Subtle Light Divider: `#F4F5F7`
  - Card Border: `#E2E8F0`
- **Text:**
  - Primary Text: `#161E2E` / `#212529`
  - Secondary / Muted Text: `#536387` (`rgb(83, 99, 135)`)
  - Breadcrumb / Meta Text: `#586E99` (`rgb(88, 110, 153)`)
  - Section Eyebrow (`UI LIBRARY`, `PRIVATE`, `BASE`): `#6B7A99` / `#536387`
- **macOS Window Dots:** `#FF5F56` (red), `#FFBD2E` (yellow), `#27C93F` (green)

### Color Palette (Dark Mode — `.dark-mode`)
- **App Canvas Background:** `#131313`
- **Left / Right Sidebar & Bottom Bar:** `#1D1D1D`
- **Toolbar Pill Containers / Cards:** `#262626`
- **Active Pill / Hover Surface:** `#303030`
- **Browser Chrome Header:** `#242424`
- **Input Background:** `#262626` with `#333333` border
- **Borders:** `#262626`, `#2E2E2E`
- **Primary Text:** `#DFDFDF` / `#FFFFFF`
- **Muted Text:** `#8C8C8C` / `#A3A3A3`
- **Section Eyebrow:** `#606060`
- **Class Pill Chip:** `#303030` (text `#DFDFDF`)
- **Left Bottom CTAs (Dark):** Solid `#DF3C4B` (Create Account), Solid `#3758F9` (AI Agent & Change Styles)

### Radii & Shadows
- **Pill Groups (`.custom-toggle-btn`):** `border-radius: 12px`, `padding: 4px`, `box-shadow: 0 1px 2px rgba(166, 175, 195, 0.25)`
- **Inner Toolbar Buttons:** `border-radius: 8px`, `34×34px`
- **Standalone Square Toolbar Buttons (Tools, History):** `border-radius: 12px`, `42×42px`
- **Export Project CTA:** `border-radius: 8px`, `height: 34px`, `padding: 0 14px`
- **Export Format / Provider Pills:** `border-radius: 6px`, `28×26px`
- **Left Sidebar Bottom Buttons:** `border-radius: 10px`, `height: 40px`
- **Browser Preview Frame:** `border-radius: 12px`, `box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06)`
- **Modals:** `border-radius: 16px`, `box-shadow: 0 24px 60px rgba(15, 23, 42, 0.22)`
- **Backdrop Blur (Onboarding / Modals):** `rgba(15, 23, 42, 0.45)` + `backdrop-filter: blur(6px)`

---

## 3. Typography

| Role | Font Family | Weights | Sizes / Line Heights |
|---|---|---|---|
| Editor UI Chrome | `Basier circle` (local WOFF2 via `next/font/local`) | `400`, `500`, `600`, `700` | Base `14px`/`16px` |
| Left Sidebar Category | `Basier circle` | `400` / `500` (active) | `14px` / `20px` |
| Left Sidebar Eyebrow (`UI LIBRARY`, `PRIVATE`) | `Basier circle` | `600` | `11px` / `16px`, uppercase, `letter-spacing: 0.04em` |
| Left Sidebar Group (`LANDING`, `DASHBOARD`) | `Basier circle` | `700` | `13px` / `18px`, uppercase |
| Top Toolbar Controls | `Basier circle` | `500` / `600` | `13px` / `18px` |
| Right Inspector Heading (`Heading (H1)`) | `Basier circle` | `600` | `16px` / `22px` |
| Right Inspector Labels & Chips | `Basier circle` | `500` | `12px` / `16px` (chips `11px`) |
| Bottom Breadcrumbs | `Basier circle` | `500` | `11px` / `16px` |
| Flex UI Preview Canvas | `Poppins` (via `next/font/google`) | `400`, `500`, `600`, `700` | Hero `h1`: `36px` / `48px` (`md`) / `60px` (`lg`), `leading-tight`, `font-bold`, `tracking-tight`; Body `p`: `18px`/`20px`, `font-medium` |
| Icon Fonts | `fontello`, `sidebar` (downloaded WOFF2 into `public/fonts/`) | `400` | `14px`–`18px` |

---

## 4. Section-by-Section Inventory

1. **Initial Loader (`#shuffle-is-loading`):** Dark overlay (`#111827`) with animated vertical progress fill (`#level-filled`), percentage counter (`0% -> 100%`), and `"Loading Visual Editor"` caption (fast non-blocking reveal so first paint is snappy).
2. **Onboarding Modal (`ADDING PAGES — Build the complete site`):** Radix Dialog with two illustrated mode cards (`From the Browser view` & `From the Grid view`), step numbers `1-3`, footer view-switcher badge (`Browser` / `Grid`), and `Got it` button.
3. **Left Sidebar (`aside.components-menu`):**
   - Shuffle brand header (`shuffle-logo-bg.svg` light / `shuffle-logo-bg-and-white.svg` dark).
   - `UI LIBRARY` card: `flex-sign-green.svg`, `Flex` + `(change)` link + `for Tailwind CSS`.
   - `PRIVATE`: `Custom Components`.
   - `LANDING` (collapsible accordion, open by default) -> `BASE` (23 categories: `Navigations`, `Headers`, `Features`, `How it works`, `Pricing`, `Testimonials`, `Logo clouds`, `Sign up`, `Applications`, `Blog posts`, `Content`, `Rich text`, `FAQ`, `Team`, `Careers`, `Contacts`, `Newsletter`, `Call to action`, `Numbers`, `Http codes`, `Modals`, `Cookies`, `Footers`).
   - `DASHBOARD` (collapsible accordion) -> `Navigations` (4), `Stats` (3), `Cards` (2), `Data` (2), `Announcements` (4).
   - Pinned bottom stack: `Create Your Account` (red), `AI Agent` (blue), `Change Styles` (blue).
4. **Component Library Drawer (`#components-preview-wrapper`):**
   - Slides out next to left sidebar (`526px` wide) when any category is clicked.
   - Header with category title, device preview toggles (`Desktop`, `Tablet`, `Mobile`), 5 Color variant swatches (`White`, `Gray`, `Dark`, `Gray wave`, `Dark wave`), and `Pattern` switch.
   - Displays draggable (`@dnd-kit/core`) & click-to-insert Flex UI component cards with preview thumbnails and `"Unlock 13,400+ UI Components →"` footer CTA for locked templates.
5. **Top Floating Toolbar (`.main__menu`):**
   - Theme switcher (`Light mode` / `Dark mode`) with exact `light-on-light.svg`, `light-on-gray.svg`, `dark-on-light.svg`, `dark-on-gray.svg`.
   - View mode switcher (`Browser` / `Grid`) with exact inline SVGs.
   - `Tools` button (exact terminal+sparkle inline SVG) opening the Radix Dialog `Get more out of Shuffle` (`Coding Agents`, `Explore designs`, `Shortcuts` tabs).
   - `Preview in new tab` link with exact `icon-link-ext` glyph.
   - `Export project` primary button + Radix DropdownMenu for Format (`Next.js (TSX)`, `React (JSX)`, `HTML`, `Astro`) + Radix DropdownMenu for Destination (`ZIP archive`, `GitHub`) + `History` button (opens version history popover).
6. **Browser Preview Frame & Interactive Canvas (`.browser`):**
   - Header bar: macOS traffic lights, centered Radix DropdownMenu page selector (`index.html`, `+ Add a page`) + Radix Popover page settings (`Page settings`, `Duplicate page`, `Delete page`), right-aligned 4 responsive width buttons (`1536px`, `1366px`, `790px`, `390px`) with Radix Tooltips.
   - Canvas body: Renders the active page's ordered list of Flex UI sections using `@dnd-kit/sortable` (`SortableContext` + `useSortable`) + `@dnd-kit/core` droppable zones for dragging new sections from the Component Drawer!
   - Default initial page (`index.html`) contains the exact Flex UI Header section (`6114cd58_01_awz`):
     - Pattern background (`pattern-white.svg`), Navbar (`flex-ui-green-light.svg`, `Product`, `Features`, `Resources`, `Pricing`, `Log In`, `Sign Up`), Hero left column (`HEADER` badge, `<h1>` `"A small business is only as good as its tools."`, subtitle `"We're different. Flex is the only saas business platform that lets you run your business on one platform, seamlessly across all digital channels."`, `Request a Demo` & `Sign Up` buttons), Hero right column (`header.jpg` + `circle3-yellow.svg` + `dots3-blue.svg`).
   - Hovering a section displays the `#3758F9` border outline and floating section action bar:
     - Top-left: `Previous variant`, `Shuffle`, `Next variant`, `DRAG MODE OFF/ON` toggle pill.
     - Top-right: `Move down`, `Move up`, `</> HTML` (opens code editor dialog), `Connected/Disconnected` toggle, `Delete component`.
   - Clicking any element inside a section selects it with a `1px dashed #22C55E` outline, green tint, and top-left gear badge.
7. **Pages Grid View (`#pages-grid`):**
   - Toggled via the topbar `Grid` button. Shows thumbnail cards of all pages (`index.html`, etc.) with a `+ Add page` dashed card, click-to-select, and right-hand Active Page info panel (`Edit in Browser view`, `Duplicate`, `Delete`).
8. **Bottom Breadcrumb Bar (`#content-breadcrumbs`):**
   - Live clickable DOM breadcrumb path (`body > div > section > ... > h1`) with exact element icons.
   - Right-aligned `Undo` & `Redo` buttons (exact inline SVGs) backed by full state history stack, plus `DOM Tree` toggle button (`icon-sidebar-icon-dom`) opening a collapsible DOM hierarchy popover.
9. **Right Inspector Sidebar (`#content-sidebar-menu`):**
   - **Empty State:** Shows `body-your-class.webp` backdrop with centered overlay (`settings-ico.svg` + `"Select any element on the canvas to activate its settings menu."`).
   - **Active Element State:** Shows `<ElementLabel> (<TAG>)` + close `×`; collapsible Radix Accordions for `AI Agent` (`Customize section with AI`), `Content` (live two-way text / href / image src editor), `Classes` (`Copy` button, `Add new class...` input with Enter to add, clickable pill chips with remove `×`), `Grouped Classes` (`Edit Groups`, `+ Group element classes`), and visual style editors (`Typography`, `Layout`, `Size`, `Margin & Padding`, `Background`, `Borders`, `Effects`, `Generated CSS`) that apply live Tailwind utility classes directly onto the selected canvas element!
10. **Modals (all built with `@radix-ui/react-dialog`):**
    - `Onboarding ("ADDING PAGES")`
    - `Change Styles` (`Modify look` + `Tailwind CSS config` interactive theme primary color / font / radius live customizer!)
    - `Tools ("Get more out of Shuffle")` with Radix Tabs (`Coding Agents`, `Explore designs`, `Shortcuts`)
    - `HTML Source Editor` (live edit section HTML/Tailwind classes)
    - `Create Your Account` (demo account modal matching Shuffle styling)
    - `AI Agent` (prompt-based section customization helper that edits heading/copy/theme tokens locally)

---

## 5. Motion & Interaction Inventory

| Interaction / Element | Trigger | Animation / Transition | Duration & Easing |
|---|---|---|---|
| Loading Progress Fill | Mount | Vertical height fill `0% -> 100%` + fade out | `250ms ease-out` |
| Theme Switch (`Light` / `Dark`) | Click topbar toggle | `background-color`, `color`, `border-color` | `150ms ease-in-out` |
| Component Drawer Slide | Click left category | `transform: translateX(-100% -> 0)` + backdrop opacity | `250ms cubic-bezier(0.16, 1, 0.3, 1)` |
| Browser Width Resize | Click `1536`/`1366`/`790`/`390` | Smooth `max-width` transition on `.browser__viewport` | `300ms ease` |
| Section Hover Toolbar | Pointer enter section | `opacity: 0 -> 1`, `border-color` highlight | `150ms ease` |
| Drag-and-Drop Reorder & Insert | `@dnd-kit` pointer/keyboard drag | `CSS.Transform.toString(transform)` + `DragOverlay` scale `1.02` + drop indicator line | `200ms ease` (`@dnd-kit/sortable` default) |
| Radix Modals / Popovers / Dropdowns | Open / Close | `fadeInAnimation` (`opacity 0 -> 1`) + `translateY(4px -> 0)` | `150ms ease-out` |
| Left Sidebar Accordions (`LANDING` / `DASHBOARD`) | Click group header | Chevron `rotate(180deg)` + smooth height collapse | `200ms ease` |
| Element Selection Highlight | Click canvas node | Green dashed outline + soft green fill (`rgba(34,197,94,0.06)`) | `120ms ease` |

---

## 6. Local Assets & Exact Icons Inventory (`public/`)

All assets downloaded directly from `https://shuffle.dev` and `https://static.shuffle.dev` into `public/`:

### Fonts (`public/fonts/`)
- `basiercircle-regular-webfont.woff2` (400)
- `basiercircle-medium-webfont.woff2` (500)
- `basiercircle-semibold-webfont.woff2` (600)
- `basiercircle-bold-webfont.woff2` (700)
- `fontello.woff2` (Shuffle UI icon font)
- `sidebar.woff2` (Shuffle sidebar & DOM icon font)

### Brand & Editor Chrome Assets (`public/assets/`)
- `brand/shuffle-logo-bg.svg` (Light mode logo)
- `brand/shuffle-logo-bg-and-white.svg` (Dark mode logo)
- `brand/flex-sign-green.svg` (Flex UI library mark)
- `icons/light-on-light.svg`, `light-on-gray.svg`, `dark-on-light.svg`, `dark-on-gray.svg`
- `icons/resize.svg` (Mobile resolution guard icon)
- `icons/settings-ico.svg` (Right sidebar empty state sliders icon)
- `icons/variants/gray-wave.svg`, `dark-wave.svg`
- `images/body-your-class.webp` (Right sidebar empty state preview background)

### Floating Section Toolbar Exact SVGs (`public/assets/editor/`)
- `cog.svg`, `component.svg`, `arrow-circle-left.svg`, `shuffle.svg`, `arrow-circle-right.svg`, `hand-paper-white.svg`, `hand-active.svg`, `arrow-down.svg`, `arrow-up.svg`, `html-code.svg`, `disconnected.svg`, `connected.svg`, `trash.svg`

### Flex UI Preview Assets (`public/flex-ui-assets/`)
- `logos/flex-ui-green-light.svg`, `logos/flex-ui-green-dark.svg`
- `elements/pattern-white.svg`, `elements/circle3-yellow.svg`, `elements/dots3-blue.svg`
- `images/headers/header.jpg` (hero office photograph)
- Additional Flex component preview thumbnails (`public/previews/*.webp`) & images for unlocked Flex components (`Navigations`, `Headers`, `Features`, `How it works`, `Pricing`).

### Exact Inline SVGs (`src/components/icons/ShuffleIcons.tsx`)
All inline SVGs are copied verbatim from `editor.html` and `preview.html`:
- Browser view icon, Grid view icon, Tools AI-terminal icon, Next.js (TSX) icon, React (JSX) icon, HTML icon, ZIP file icon, GitHub icon, Large/Desktop/Tablet/Mobile viewport icons, Page Settings gear icon, Page Duplicate icon, Undo arrow icon, Redo arrow icon, Create Your Account user-plus icon, AI Agent stars icon, Change Styles brush icon, Copy icon, Edit Groups icon, Modify Look brush icon, Tailwind Config sliders icon, Mobile navbar burger icon.
- **Zero external icon libraries** (no Lucide, no Font Awesome, no Heroicons, no Radix Icons).
