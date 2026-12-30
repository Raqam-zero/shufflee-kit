"use client";

import React, { useRef, useState } from "react";
import {
  Navbar01,
  Navbar02,
  Navbar03,
  Navbar04,
  Navbar05,
  Navbar06,
  Navbar07,
  Navbar08,
  Navbar09,
  Navbar10,
  Navbar11,
  Navbar12,
  Navbar13,
  Navbar14,
  Navbar15,
} from "./index";

interface DemoSpec {
  id: number;
  slug: string;
  name: string;
  tier: string;
  signature: string;
  scrollHint: string;
  containerBg: string;
  renderNavbar: (ref: React.RefObject<HTMLDivElement | null>) => React.ReactNode;
  heroContent: React.ReactNode;
  lowerSection: React.ReactNode;
}

const DEMOS: readonly DemoSpec[] = [
  {
    id: 1,
    slug: "cintra",
    name: "CINTRA",
    tier: "Paid $49",
    signature: "Announcement strip + narrow 1010px centered column inside full-width dark bar",
    scrollHint: "Scroll inside frame: red strip scrolls away, dark bar stays sticky",
    containerBg: "bg-[#161711]",
    renderNavbar: () => <Navbar01 />,
    heroContent: (
      <div className="mx-auto flex h-[300px] max-w-[1010px] flex-col justify-center px-4 text-[#F5EFE6]">
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.14em] text-[#C92626]">
          BRAND &amp; DIGITAL STUDIO
        </span>
        <h2 className="mt-2 font-[family-name:var(--font-oswald)] text-[40px] font-bold uppercase leading-[0.95] tracking-[-0.02em] md:text-[56px]">
          DESIGNING ICONIC DIGITAL IDENTITIES
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="bg-[#EFECE4] px-4 py-16 text-[#141510]">
        <div className="mx-auto max-w-[1010px]">
          <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.14em]">
            SELECTED WORKS — 2026
          </p>
          <p className="mt-3 max-w-xl text-[15px] text-[#3B3C35]">
            Notice the top red announcement bar has scrolled out of view while the dark main header stays pinned cleanly.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    slug: "platform",
    name: "Platform",
    tier: "Paid $129",
    signature: "Transparent over dark photographic hero; hamburger-only with single orange accent",
    scrollHint: "Click top-right orange hamburger to toggle the 7 hidden links",
    containerBg: "bg-[#0B0D12]",
    renderNavbar: () => <Navbar02 />,
    heroContent: (
      <div
        className="flex h-[340px] flex-col justify-end px-6 pb-10 md:px-[40px]"
        style={{
          background:
            "radial-gradient(circle at 72% 28%, rgba(255,102,26,0.22), transparent 48%), linear-gradient(160deg, #161922 0%, #090B0F 100%)",
        }}
      >
        <p className="max-w-lg text-[28px] font-semibold leading-tight text-white md:text-[38px]">
          Modern operating layer for engineering-led teams.
        </p>
      </div>
    ),
    lowerSection: (
      <div className="bg-[#12151C] px-6 py-16 text-white/80 md:px-[40px]">
        <p className="text-[14px]">
          Transparent logo &amp; hamburger remain fixed cleanly over subsequent sections.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    slug: "aiventra",
    name: "Aiventra",
    tier: "Free",
    signature: "Conventional 64px white SaaS bar with thin bottom hairline and dual CTA",
    scrollHint: "Sticky solid white header with hairline bottom border",
    containerBg: "bg-[#FFFFFF]",
    renderNavbar: () => <Navbar03 />,
    heroContent: (
      <div className="flex h-[300px] flex-col items-center justify-center px-6 text-center">
        <span className="rounded-full bg-[#FFF0EA] px-3 py-1 text-[11px] font-semibold text-[#FF5B1F]">
          AI WORKFLOW PLATFORM
        </span>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-playfair)] text-[36px] font-semibold leading-tight text-[#111111] md:text-[46px]">
          Automate customer operations at enterprise scale.
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="border-t border-[#F1F5F9] bg-[#F8FAFC] px-8 py-16 text-[#334155]">
        <p className="mx-auto max-w-2xl text-center text-[14px]">
          Clean off-white SaaS sticky navigation bar with 1px hairline separation.
        </p>
      </div>
    ),
  },
  {
    id: 4,
    slug: "sorbet",
    name: "Sorbet",
    tier: "Paid $29",
    signature: "Transparent over solid-red hero; becomes solid red sticky bar on scroll",
    scrollHint: "Scroll down to see transparent header switch to solid red sticky bar",
    containerBg: "bg-[#DE2126]",
    renderNavbar: (ref) => <Navbar04 scrollContainerRef={ref} />,
    heroContent: (
      <div className="flex h-[340px] flex-col items-center justify-center bg-[#DE2126] px-6 pt-16 text-center text-[#FFF6EA]">
        <h2 className="font-[family-name:var(--font-playfair)] text-[44px] font-semibold italic leading-none md:text-[64px]">
          Sun-ripened craft gelato.
        </h2>
        <p className="mt-3 text-[14px] text-[#FFF6EA]/85">
          Small-batch seasonal pints shipped cold nationwide.
        </p>
      </div>
    ),
    lowerSection: (
      <div className="bg-[#FFF6EA] px-8 py-20 text-[#1F120E]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[16px] font-semibold">
            Seasonal Pints Collection
          </p>
          <p className="mt-2 text-[14px] text-[#5C4942]">
            Notice the Sorbet header smoothly transitions from transparent to solid #DE2126 red over this cream section.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    slug: "morelle",
    name: "Morelle Restaurant",
    tier: "Paid $49",
    signature: "Centered underlined serif logo, left uppercase links, non-sticky (scrolls away)",
    scrollHint: "Scroll down: header stays at top of hero and disappears naturally",
    containerBg: "bg-[#221713]",
    renderNavbar: () => <Navbar05 />,
    heroContent: (
      <div
        className="flex h-[340px] flex-col items-center justify-end px-6 pb-12 text-center text-[#F6EFE2]"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(168,94,54,0.34), rgba(24,15,12,0.92)), linear-gradient(180deg, #3A2219 0%, #170F0C 100%)",
        }}
      >
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#E6D5BF]">
          WOOD-FIRED BISTRO &amp; CELLAR
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-[38px] leading-tight">
          Autumn Tasting Menu
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="bg-[#F6EFE2] px-8 py-20 text-[#261A15]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-[family-name:var(--font-playfair)] text-[22px]">
            Scrolled past the hero
          </p>
          <p className="mt-2 text-[14px] text-[#5C473D]">
            As specified, Morelle is NOT sticky — the top bar scrolls completely away with the hero photograph.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    slug: "velia",
    name: "Velia",
    tier: "Free",
    signature: "Avatar-as-logo + availability-status pill inside 1060px centered container",
    scrollHint: "Scroll down to activate translucent off-white backdrop + blur",
    containerBg: "bg-[#F7F6F2]",
    renderNavbar: (ref) => <Navbar06 scrollContainerRef={ref} />,
    heroContent: (
      <div className="mx-auto flex h-[270px] max-w-[1060px] flex-col justify-center px-4">
        <h2 className="max-w-xl text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141413] md:text-[44px]">
          Independent Product Designer crafting calm digital interfaces.
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="border-t border-[#E6E4DD] bg-[#ECEAE2] px-4 py-20 text-[#141413]">
        <div className="mx-auto max-w-[1060px]">
          <p className="text-[15px] font-medium">Selected Case Studies</p>
          <p className="mt-2 text-[13.5px] text-[#5E5D59]">
            Header sticks with translucent off-white glassmorphism over this band.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    slug: "spector",
    name: "Spector",
    tier: "Paid $129",
    signature: "Slim 50px black bar with editorial column link distribution across right half",
    scrollHint: "Sticky slim 50px black editorial grid bar",
    containerBg: "bg-[#0D0D0F]",
    renderNavbar: () => <Navbar07 />,
    heroContent: (
      <div className="flex h-[280px] flex-col justify-end px-5 pb-10 text-white">
        <p className="text-[12px] uppercase tracking-[0.14em] text-white/55">
          ARCHITECTURE &amp; OBJECT STUDIO
        </p>
        <h2 className="mt-2 text-[36px] font-semibold tracking-[-0.03em] md:text-[48px]">
          Spatial Systems 2026
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="bg-[#F4F4F2] px-5 py-20 text-black">
        <p className="text-[14px]">
          The 50px solid black header remains sticky with Projects, About, Lab, Contact aligned like table columns.
        </p>
      </div>
    ),
  },
  {
    id: 8,
    slug: "finvero",
    name: "Finvero",
    tier: "Free",
    signature: "Detached dark floating pill (1060px) with neon-lime accents and sparkle badge",
    scrollHint: "Floating pill stays sticky at 14px top gap on scroll",
    containerBg: "bg-[#111827]",
    renderNavbar: () => <Navbar08 />,
    heroContent: (
      <div
        className="flex h-[340px] flex-col items-center justify-center px-6 pt-16 text-center text-white"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(198,250,46,0.14), transparent 55%), linear-gradient(180deg, #131A29 0%, #090D16 100%)",
        }}
      >
        <h2 className="max-w-2xl text-[36px] font-bold tracking-[-0.02em] md:text-[46px]">
          Treasury intelligence built for modern CFOs.
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="bg-[#F3F6F9] px-8 py-20 text-[#0C0F16]">
        <div className="mx-auto max-w-[1060px] text-center">
          <p className="text-[15px] font-semibold">Live Cashflow &amp; Forecasting</p>
          <p className="mt-2 text-[13.5px] text-[#475569]">
            The floating pill navbar stays detached above bright lower sections.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 9,
    slug: "kidolia",
    name: "KIDOLIA",
    tier: "Free",
    signature: "Cream bar with playful slab-serif branding, red active link, right-clustered nav",
    scrollHint: "Sticky warm cream bar (#FDF7EB)",
    containerBg: "bg-[#FDF7EB]",
    renderNavbar: () => <Navbar09 />,
    heroContent: (
      <div className="flex h-[280px] flex-col items-center justify-center px-6 text-center text-[#3D2416]">
        <h2 className="font-[family-name:var(--font-zilla-slab)] text-[38px] font-bold leading-tight md:text-[48px]">
          Where curiosity grows every morning.
        </h2>
        <p className="mt-2 text-[14px] text-[#6B4A35]">
          Play-based early learning studio for ages 2 to 6.
        </p>
      </div>
    ),
    lowerSection: (
      <div className="bg-[#F5E9D3] px-8 py-16 text-[#3D2416]">
        <p className="text-center text-[14px]">
          Sticky cream header matches playful slab-serif identity across every scroll section.
        </p>
      </div>
    ),
  },
  {
    id: 10,
    slug: "greenshift",
    name: "GreenShift",
    tier: "Paid $79",
    signature: "Brutalist bright-orange grid with hairline rules and oversized Contact/Menu blocks",
    scrollHint: "Scroll down: Menu box shifts from transparent to translucent white",
    containerBg: "bg-[#FF5917]",
    renderNavbar: (ref) => <Navbar10 scrollContainerRef={ref} />,
    heroContent: (
      <div className="relative flex min-h-[360px] flex-col justify-end bg-[#FF5917] px-6 pb-10 pt-[120px] text-black">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[40%] hidden w-px bg-black/80 md:block"
        />
        <h2 className="relative z-10 max-w-xl text-[34px] font-bold leading-[1.08] tracking-[-0.03em] md:text-[44px]">
          Industrial decarbonization hardware at grid scale.
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="relative bg-[#F5F2EB] px-6 py-20 text-black">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[40%] hidden w-px bg-black/15 md:block"
        />
        <p className="relative z-10 text-[14px] font-medium">
          Notice the Menu box background turns translucent white over this light section.
        </p>
      </div>
    ),
  },
  {
    id: 11,
    slug: "editora",
    name: "EDITORA",
    tier: "Free",
    signature: "Newspaper-masthead minimalism with underlined Home and black ■ SUBSCRIBE block",
    scrollHint: "Sticky off-white editorial bar with 1px bottom hairline",
    containerBg: "bg-[#FAF9F5]",
    renderNavbar: () => <Navbar11 />,
    heroContent: (
      <div className="flex h-[280px] flex-col items-center justify-center px-6 text-center text-[#111111]">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6E]">
          ISSUE NO. 42 — WINTER CULTURE
        </p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-playfair)] text-[38px] leading-tight md:text-[48px]">
          Essays on craft, print, and quiet architecture.
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="border-t border-[#E3E2DD] bg-white px-8 py-16 text-[#111111]">
        <p className="text-center text-[14px] text-[#555]">
          EDITORA sticky masthead remains anchored above editorial columns.
        </p>
      </div>
    ),
  },
  {
    id: 12,
    slug: "sabi",
    name: "Sabi",
    tier: "Paid $49",
    signature: "Three floating pieces with links-only capsule; sticks on solid off-white bar",
    scrollHint: "Scroll down to watch the header adopt a solid 76px off-white backdrop",
    containerBg: "bg-[#F7F4EC]",
    renderNavbar: (ref) => <Navbar12 scrollContainerRef={ref} />,
    heroContent: (
      <div className="mx-auto flex h-[280px] max-w-[1090px] flex-col justify-center px-4 text-[#252B1D]">
        <h2 className="max-w-xl font-[family-name:var(--font-playfair)] text-[38px] leading-[1.12] md:text-[46px]">
          Breath, alignment, and unhurried daily movement.
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="bg-[#EBE5DA] px-4 py-20 text-[#252B1D]">
        <div className="mx-auto max-w-[1090px]">
          <p className="text-[14px] font-medium">Morning &amp; Evening Practice</p>
          <p className="mt-1.5 text-[13.5px] text-[#4E5543]">
            Scrolling triggers the solid #F7F4EC sticky backdrop (76px high) across the full width.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 13,
    slug: "shade",
    name: "SHADE Streetwear",
    tier: "Paid $69",
    signature: "Ultra-slim 36px micro-typography header; mix-blend-mode: difference inversion",
    scrollHint: "Scroll down over the white section — text inverts cleanly to black",
    containerBg: "bg-[#111112]",
    renderNavbar: () => <Navbar13 />,
    heroContent: (
      <div
        className="flex h-[340px] flex-col items-center justify-center bg-[#111112] px-6 text-center text-white"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, #2D2E34 0%, #0C0C0E 100%)",
        }}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/60">
          FW26 DROP 04
        </p>
        <h2 className="mt-2 text-[42px] font-extrabold uppercase tracking-[-0.03em] md:text-[58px]">
          HEAVYWEIGHT FLEECE
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="bg-white px-8 py-24 text-black">
        <p className="text-center text-[14px] font-bold uppercase tracking-[0.08em]">
          Lookbook White Canvas — mix-blend-difference flips navbar to black
        </p>
      </div>
    ),
  },
  {
    id: 14,
    slug: "agel",
    name: "Agel",
    tier: "Free",
    signature: "Three floating pieces over black hero with outlined pill & filled active HOME pill",
    scrollHint: "Fixed/sticky 3-part header over dark agency background",
    containerBg: "bg-[#050506]",
    renderNavbar: () => <Navbar14 />,
    heroContent: (
      <div className="flex h-[340px] flex-col items-center justify-center bg-[#050506] px-6 pt-16 text-center text-white">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5A1F]">
          CREATIVE ENGINEERING AGENCY
        </span>
        <h2 className="mt-3 max-w-2xl text-[36px] font-bold leading-tight md:text-[48px]">
          Websites engineered to convert attention into revenue.
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="border-t border-[#1D1D22] bg-[#101014] px-8 py-20 text-white/80">
        <p className="text-center text-[14px]">
          Outlined glass pill navigation stays sticky over dark case study grids.
        </p>
      </div>
    ),
  },
  {
    id: 15,
    slug: "nord-a",
    name: "Nord-Å",
    tier: "Paid $129",
    signature: "Ultra-minimal double-wave mark + MENU text only; mix-blend-mode: difference",
    scrollHint: "Scroll down over the white section — wave mark & MENU invert to black",
    containerBg: "bg-[#1A1D21]",
    renderNavbar: () => <Navbar15 />,
    heroContent: (
      <div
        className="flex h-[360px] flex-col justify-end px-6 pb-12 text-white md:px-[48px]"
        style={{
          background:
            "linear-gradient(180deg, #272B31 0%, #15171B 100%)",
        }}
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
          COPENHAGEN • OSLO
        </p>
        <h2 className="mt-2 max-w-2xl text-[34px] font-light leading-tight tracking-[-0.02em] md:text-[46px]">
          Timber &amp; stone residential architecture.
        </h2>
      </div>
    ),
    lowerSection: (
      <div className="bg-white px-6 py-24 text-[#111111] md:px-[48px]">
        <p className="text-[14px] font-medium">
          Nordic Gallery Section — double-wave mark and MENU automatically invert to black via mix-blend-mode: difference.
        </p>
      </div>
    ),
  },
] as const;

function NavbarDemoCard({
  spec,
  onOpenFullscreen,
}: {
  spec: DemoSpec;
  onOpenFullscreen: (id: number) => void;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <section
      id={`demo-${spec.id}`}
      data-demo-id={spec.id}
      className="rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Header label metadata bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 rounded-t-2xl">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-6 min-w-[28px] items-center justify-center rounded-md bg-slate-900 px-1.5 font-mono text-[11px] font-bold text-white">
              {String(spec.id).padStart(2, "0")}
            </span>
            <h2 className="text-[16px] font-bold text-slate-900">
              {spec.name}
            </h2>
            <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              {spec.tier}
            </span>
          </div>
          <p className="mt-1 text-[12.5px] text-slate-600">
            {spec.signature}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden text-[11.5px] font-medium text-slate-500 lg:inline">
            {spec.scrollHint}
          </span>
          <button
            type="button"
            onClick={() => onOpenFullscreen(spec.id)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-800 transition-colors hover:bg-slate-100"
          >
            Fullscreen Scroll
          </button>
        </div>
      </div>

      {/* Scrollable matching context stage (each navbar sticks/scrolls independently here) */}
      <div
        ref={scrollRef}
        data-scroll-stage={spec.slug}
        className={`relative h-[380px] w-full overflow-y-auto overflow-x-hidden rounded-b-2xl ${spec.containerBg}`}
      >
        {spec.renderNavbar(scrollRef)}
        {spec.heroContent}
        <div className="flex min-h-[460px] flex-col [&>*]:flex-1">{spec.lowerSection}</div>
      </div>
    </section>
  );
}

export function NavbarShowcasePage() {
  const [fullscreenId, setFullscreenId] = useState<number | null>(null);
  const fullSpec = fullscreenId
    ? DEMOS.find((d) => d.id === fullscreenId) ?? null
    : null;
  const fullScrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F1F5F9] text-slate-900">
      {/* Top index bar */}
      <div className="border-b border-slate-200 bg-white px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              FRAMER MARKETPLACE — 15 NAVBAR RECREATIONS
            </p>
            <h1 className="mt-1 text-[26px] font-bold tracking-tight text-slate-900">
              Navbar01 – Navbar15 Interactive Showcase
            </h1>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DEMOS.map((d) => (
              <a
                key={d.id}
                href={`#demo-${d.id}`}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11.5px] font-medium text-slate-700 hover:bg-slate-900 hover:text-white"
              >
                {String(d.id).padStart(2, "0")}. {d.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Stacked 15 Navbars */}
      <main className="mx-auto max-w-[1600px] space-y-10 px-4 py-8 md:px-8">
        {DEMOS.map((spec) => (
          <NavbarDemoCard
            key={spec.id}
            spec={spec}
            onOpenFullscreen={(id) => setFullscreenId(id)}
          />
        ))}
      </main>

      {/* Optional Fullscreen Live Scroll Inspector */}
      {fullSpec && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/75">
          <div className="flex items-center justify-between border-b border-white/15 bg-slate-950 px-5 py-2.5 text-white">
            <span className="text-[13px] font-semibold">
              {String(fullSpec.id).padStart(2, "0")}. {fullSpec.name} — Full Viewport Scroll Preview
            </span>
            <button
              type="button"
              onClick={() => setFullscreenId(null)}
              className="rounded-md bg-white px-3 py-1 text-[12px] font-semibold text-slate-900"
            >
              Close Preview
            </button>
          </div>
          <div
            ref={fullScrollRef}
            className={`relative flex-1 overflow-y-auto overflow-x-hidden ${fullSpec.containerBg}`}
          >
            {fullSpec.renderNavbar(fullScrollRef)}
            <div className="min-h-[65vh]">{fullSpec.heroContent}</div>
            <div className="min-h-[75vh]">{fullSpec.lowerSection}</div>
          </div>
        </div>
      )}
    </div>
  );
}
