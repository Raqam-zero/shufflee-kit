"use client";

import React from "react";
import Image from "next/image";
import { CanvasSection, DevicePreset, EditableNode, StyleThemeConfig } from "@/types/editor";
import { FlexBurgerIcon } from "@/components/icons/ShuffleIcons";

interface SectionRendererProps {
  section: CanvasSection;
  device: DevicePreset;
  selectedNodeId: string | null;
  styleTheme: StyleThemeConfig;
  readOnly?: boolean;
  onSelectNode?: (nodeId: string) => void;
}

function buildNodeInlineStyle(node?: EditableNode, extra?: React.CSSProperties): React.CSSProperties {
  const cs = node?.customStyles;
  return {
    ...(extra ?? {}),
    ...(cs?.fontSize ? { fontSize: cs.fontSize } : {}),
    ...(cs?.fontWeight ? { fontWeight: cs.fontWeight } : {}),
    ...(cs?.lineHeight ? { lineHeight: cs.lineHeight } : {}),
    ...(cs?.letterSpacing ? { letterSpacing: cs.letterSpacing } : {}),
    ...(cs?.textAlign ? { textAlign: cs.textAlign } : {}),
    ...(cs?.color ? { color: cs.color } : {}),
    ...(cs?.backgroundColor ? { backgroundColor: cs.backgroundColor } : {}),
    ...(cs?.display ? { display: cs.display } : {}),
    ...(cs?.width ? { width: cs.width } : {}),
    ...(cs?.height ? { height: cs.height } : {}),
    ...(cs?.padding ? { padding: cs.padding } : {}),
    ...(cs?.margin ? { margin: cs.margin } : {}),
    ...(cs?.position ? { position: cs.position } : {}),
    ...(cs?.borderRadius ? { borderRadius: cs.borderRadius } : {}),
    ...(cs?.borderWidth ? { borderWidth: cs.borderWidth, borderStyle: "solid" } : {}),
    ...(cs?.borderColor ? { borderColor: cs.borderColor } : {}),
    ...(cs?.opacity ? { opacity: Number(cs.opacity) } : {}),
    ...(cs?.boxShadow ? { boxShadow: cs.boxShadow } : {}),
    ...(cs?.zIndex ? { zIndex: Number(cs.zIndex) } : {}),
    ...(node?.hidden ? { display: "none" } : {}),
  };
}

export function SectionRenderer({
  section,
  device,
  selectedNodeId,
  styleTheme,
  readOnly = false,
  onSelectNode,
}: SectionRendererProps) {
  const isDarkVariant = section.variant === "dark" || section.variant === "dark-wave";
  const isGrayVariant = section.variant === "gray" || section.variant === "gray-wave";
  const isMobile = device === "mobile";
  const isTablet = device === "tablet";
  const compact = isMobile || isTablet;

  const sectionBgStyle: React.CSSProperties = {
    backgroundColor: isDarkVariant
      ? "#2A3342"
      : isGrayVariant
        ? "#F7F8F9"
        : styleTheme.backgroundHex || "#FFFFFF",
    color: isDarkVariant ? "#FFFFFF" : styleTheme.textHex || "#2A3342",
    fontFamily:
      styleTheme.bodyFont === "Poppins"
        ? "var(--font-poppins), sans-serif"
        : `${styleTheme.bodyFont}, sans-serif`,
    ...(section.pattern
      ? {
          backgroundImage: isDarkVariant
            ? "url('/flex-ui-assets/elements/pattern-dark2.svg')"
            : "url('/flex-ui-assets/elements/pattern-white.svg')",
          backgroundPosition: "center",
        }
      : {}),
  };

  const accentBgStyle: React.CSSProperties = {
    backgroundColor: styleTheme.accentHex,
    borderRadius: styleTheme.buttonRadius,
  };

  const renderBadgeIcon = (nodeId: string) =>
    !readOnly && selectedNodeId === nodeId ? (
      <span className="pointer-events-none absolute -top-5 left-0 z-20 inline-flex h-5 w-5 items-center justify-center rounded-sm bg-[#22C55E] shadow-sm">
        <Image src="/assets/editor/cog.svg" alt="" width={12} height={12} unoptimized />
      </span>
    ) : null;

  const selectableProps = (nodeId: string, baseClasses: string) => {
    if (readOnly) {
      return { className: baseClasses };
    }
    return {
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onSelectNode?.(nodeId);
      },
      className: `${baseClasses} canvas-selectable cursor-pointer ${
        selectedNodeId === nodeId ? "canvas-selected" : ""
      }`,
    };
  };

  const n = section.nodes;

  if (section.templateKey === "flex-header-hero" || section.templateKey === "flex-header-dark") {
    // True 1366px reference proportions: H1 is 60px (lg:text-6xl), line-height 1.25 (75px)
    const h1SizeClass =
      styleTheme.headingScale === "display"
        ? compact
          ? "text-[40px]"
          : "text-[68px]"
        : styleTheme.headingScale === "compact"
          ? compact
            ? "text-[32px]"
            : "text-[48px]"
          : compact
            ? "text-[36px]"
            : "text-[60px]";

    return (
      <section className="flex-canvas relative overflow-hidden" style={sectionBgStyle}>
        {/* Top Flex Navbar (exact 1366px padding & spacing) */}
        <nav className={`flex items-center justify-between ${compact ? "px-6 py-5" : "px-8 py-6"}`}>
          <div className="flex w-full items-center justify-between">
            <div className={compact ? "" : "w-1/3"}>
              <Image
                src="/flex-ui-assets/logos/flex-ui-green-light.svg"
                alt="Flex"
                width={95}
                height={32}
                unoptimized
                className={`h-8 w-auto ${isDarkVariant ? "brightness-200" : ""}`}
              />
            </div>

            {!compact && (
              <div className="w-1/3">
                <ul className="flex items-center justify-center gap-12 text-[16px]">
                  {(["nav1", "nav2", "nav3", "nav4"] as const).map((key) => {
                    const node = n[key];
                    if (!node) return null;
                    return (
                      <li key={key}>
                        <span
                          {...selectableProps(
                            key,
                            `inline-block font-medium transition-colors ${
                              isDarkVariant
                                ? "text-coolGray-300 hover:text-white"
                                : "text-coolGray-500 hover:text-coolGray-900"
                            }`
                          )}
                          style={buildNodeInlineStyle(node)}
                        >
                          {renderBadgeIcon(key)}
                          {node.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {!compact ? (
              <div className="flex w-1/3 items-center justify-end gap-2 text-[15px]">
                {n.login && (
                  <span
                    {...selectableProps(
                      "login",
                      `inline-block py-2 px-4 leading-5 font-medium rounded-md ${
                        isDarkVariant ? "text-coolGray-200" : "text-coolGray-500 hover:text-coolGray-900"
                      }`
                    )}
                    style={buildNodeInlineStyle(n.login)}
                  >
                    {renderBadgeIcon("login")}
                    {n.login.text}
                  </span>
                )}
                {n.signup && (
                  <span
                    {...selectableProps(
                      "signup",
                      "inline-block py-2.5 px-5 text-[14px] leading-5 text-white font-medium shadow-sm"
                    )}
                    style={buildNodeInlineStyle(n.signup, accentBgStyle)}
                  >
                    {renderBadgeIcon("signup")}
                    {n.signup.text}
                  </span>
                )}
              </div>
            ) : (
              <button type="button" aria-label="Toggle mobile navigation" className="p-0.5">
                <FlexBurgerIcon />
              </button>
            )}
          </div>
        </nav>

        {/* Hero Split Grid matching exact 1366x777 reference proportions */}
        <div className={compact ? "px-6 pb-16 pt-8" : "px-8 pb-24 pt-20"}>
          <div
            className={`mx-auto grid items-center ${
              compact ? "grid-cols-1 gap-10" : "grid-cols-12 gap-12"
            }`}
            style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}
          >
            {/* Left Copy Column */}
            <div className={compact ? "" : "col-span-6 pr-6"}>
              {n.badge && (
                <div className="mb-4">
                  <span
                    {...selectableProps(
                      "badge",
                      "inline-block py-0.5 px-3 text-[12px] leading-5 text-white font-medium uppercase rounded-full shadow-sm"
                    )}
                    style={buildNodeInlineStyle(n.badge, { backgroundColor: styleTheme.accentHex })}
                  >
                    {renderBadgeIcon("badge")}
                    {n.badge.text}
                  </span>
                </div>
              )}

              {n.heading && (
                <h1
                  {...selectableProps(
                    "heading",
                    `mb-6 font-bold leading-[1.18] tracking-[-0.025em] ${h1SizeClass}`
                  )}
                  style={buildNodeInlineStyle(n.heading, {
                    fontFamily:
                      styleTheme.headingFont === "Poppins"
                        ? "var(--font-poppins), sans-serif"
                        : `${styleTheme.headingFont}, sans-serif`,
                  })}
                >
                  {renderBadgeIcon("heading")}
                  {n.heading.text}
                </h1>
              )}

              {n.subtitle && (
                <p
                  {...selectableProps(
                    "subtitle",
                    `mb-8 text-[20px] leading-[1.6] font-medium ${
                      isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"
                    }`
                  )}
                  style={buildNodeInlineStyle(n.subtitle)}
                >
                  {renderBadgeIcon("subtitle")}
                  {n.subtitle.text}
                </p>
              )}

              <div className={`flex flex-wrap items-center gap-4 ${isMobile ? "flex-col items-stretch" : ""}`}>
                {n.ctaPrimary && (
                  <span
                    {...selectableProps(
                      "ctaPrimary",
                      "inline-flex items-center justify-center py-4 px-7 text-[18px] leading-5 text-white font-medium shadow-sm transition-colors"
                    )}
                    style={buildNodeInlineStyle(n.ctaPrimary, accentBgStyle)}
                  >
                    {renderBadgeIcon("ctaPrimary")}
                    {n.ctaPrimary.text}
                  </span>
                )}
                {n.ctaSecondary && (
                  <span
                    {...selectableProps(
                      "ctaSecondary",
                      `inline-flex items-center justify-center py-4 px-7 text-[18px] leading-5 font-medium border shadow-sm transition-colors ${
                        isDarkVariant
                          ? "border-coolGray-600 bg-coolGray-800 text-white"
                          : "border-coolGray-200 bg-white text-coolGray-800 hover:bg-coolGray-100"
                      }`
                    )}
                    style={buildNodeInlineStyle(n.ctaSecondary, { borderRadius: styleTheme.buttonRadius })}
                  >
                    {renderBadgeIcon("ctaSecondary")}
                    {n.ctaSecondary.text}
                  </span>
                )}
              </div>
            </div>

            {/* Right Media Column with exact 129x129 circle3-yellow.svg and 149x91 dots3-blue.svg */}
            <div className={compact ? "pt-4" : "col-span-6"}>
              <div className="relative mx-auto max-w-[554px]">
                <Image
                  src="/flex-ui-assets/elements/circle3-yellow.svg"
                  alt=""
                  width={129}
                  height={129}
                  unoptimized
                  className="pointer-events-none absolute -left-10 -top-10 z-10 h-[129px] w-[129px]"
                />
                <Image
                  src="/flex-ui-assets/elements/dots3-blue.svg"
                  alt=""
                  width={149}
                  height={91}
                  unoptimized
                  className="pointer-events-none absolute -bottom-10 -right-8 z-10 h-[91px] w-[149px]"
                />
                <div
                  {...selectableProps(
                    "heroImage",
                    "relative z-[5] overflow-hidden rounded-[24px] shadow-md"
                  )}
                  style={buildNodeInlineStyle(n.heroImage)}
                >
                  {renderBadgeIcon("heroImage")}
                  <Image
                    src={n.heroImage?.src || "/flex-ui-assets/images/headers/header.jpg"}
                    alt={n.heroImage?.text || "Flex workspace"}
                    width={554}
                    height={464}
                    priority
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-navigation") {
    return (
      <section className="flex-canvas border-b border-coolGray-100 px-8 py-6" style={sectionBgStyle}>
        <div
          className="mx-auto flex items-center justify-between"
          style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}
        >
          <Image
            src="/flex-ui-assets/logos/flex-ui-green-light.svg"
            alt="Flex"
            width={95}
            height={32}
            unoptimized
            className={isDarkVariant ? "brightness-200" : ""}
          />
          {!compact && (
            <div className="flex items-center gap-10 text-[16px]">
              {(["nav1", "nav2", "nav3", "nav4"] as const).map((k) =>
                n[k] ? (
                  <span
                    key={k}
                    {...selectableProps(k, "text-coolGray-500 font-medium")}
                    style={buildNodeInlineStyle(n[k])}
                  >
                    {renderBadgeIcon(k)}
                    {n[k].text}
                  </span>
                ) : null
              )}
            </div>
          )}
          {n.cta && (
            <span
              {...selectableProps("cta", "py-2.5 px-5 text-[14px] text-white font-medium")}
              style={buildNodeInlineStyle(n.cta, accentBgStyle)}
            >
              {renderBadgeIcon("cta")}
              {n.cta.text}
            </span>
          )}
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-features-grid") {
    return (
      <section className="flex-canvas px-8 py-20" style={sectionBgStyle}>
        <div className="mx-auto" style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}>
          <div className="mx-auto mb-16 max-w-[740px] text-center">
            {n.badge && (
              <span
                {...selectableProps("badge", "inline-block py-0.5 px-3 mb-4 text-[12px] font-semibold uppercase rounded-full")}
                style={buildNodeInlineStyle(n.badge, {
                  backgroundColor: styleTheme.accentTintHex,
                  color: styleTheme.accentHex,
                })}
              >
                {renderBadgeIcon("badge")}
                {n.badge.text}
              </span>
            )}
            {n.heading && (
              <h2
                {...selectableProps("heading", "mb-4 text-[42px] font-bold leading-tight tracking-tight")}
                style={buildNodeInlineStyle(n.heading)}
              >
                {renderBadgeIcon("heading")}
                {n.heading.text}
              </h2>
            )}
            {n.subtitle && (
              <p
                {...selectableProps(
                  "subtitle",
                  `text-[19px] font-medium ${isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"}`
                )}
                style={buildNodeInlineStyle(n.subtitle)}
              >
                {renderBadgeIcon("subtitle")}
                {n.subtitle.text}
              </p>
            )}
          </div>
          <div className={`grid gap-8 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              { t: "f1Title", d: "f1Desc", num: "01" },
              { t: "f2Title", d: "f2Desc", num: "02" },
              { t: "f3Title", d: "f3Desc", num: "03" },
            ].map((card) => (
              <div
                key={card.t}
                className={`rounded-2xl border p-8 ${
                  isDarkVariant
                    ? "border-coolGray-700 bg-coolGray-800/60"
                    : "border-coolGray-100 bg-white shadow-sm"
                }`}
              >
                <div
                  className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl text-[18px] font-bold text-white"
                  style={accentBgStyle}
                >
                  {card.num}
                </div>
                {n[card.t] && (
                  <h3
                    {...selectableProps(card.t, "mb-3 text-[22px] font-bold")}
                    style={buildNodeInlineStyle(n[card.t])}
                  >
                    {renderBadgeIcon(card.t)}
                    {n[card.t].text}
                  </h3>
                )}
                {n[card.d] && (
                  <p
                    {...selectableProps(
                      card.d,
                      `text-[16px] leading-relaxed ${
                        isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"
                      }`
                    )}
                    style={buildNodeInlineStyle(n[card.d])}
                  >
                    {renderBadgeIcon(card.d)}
                    {n[card.d].text}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-how-it-works") {
    return (
      <section className="flex-canvas px-8 py-20" style={sectionBgStyle}>
        <div className="mx-auto" style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}>
          <div className="mb-14 max-w-[680px]">
            {n.badge && (
              <span
                {...selectableProps("badge", "inline-block py-0.5 px-3 mb-4 text-[12px] font-semibold uppercase rounded-full")}
                style={buildNodeInlineStyle(n.badge, {
                  backgroundColor: styleTheme.accentTintHex,
                  color: styleTheme.accentHex,
                })}
              >
                {renderBadgeIcon("badge")}
                {n.badge.text}
              </span>
            )}
            {n.heading && (
              <h2
                {...selectableProps("heading", "text-[42px] font-bold leading-tight tracking-tight")}
                style={buildNodeInlineStyle(n.heading)}
              >
                {renderBadgeIcon("heading")}
                {n.heading.text}
              </h2>
            )}
          </div>
          <div className={`grid gap-8 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
            {(["s1", "s2", "s3"] as const).map((k, idx) => (
              <div key={k} className="space-y-4">
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full text-[16px] font-bold text-white"
                  style={{ backgroundColor: styleTheme.accentHex }}
                >
                  {idx + 1}
                </div>
                {n[k] && (
                  <h3
                    {...selectableProps(k, "text-[22px] font-bold")}
                    style={buildNodeInlineStyle(n[k])}
                  >
                    {renderBadgeIcon(k)}
                    {n[k].text}
                  </h3>
                )}
                <p className={`text-[16px] ${isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"}`}>
                  Configure integrations and deploy automated dashboards in minutes with zero boilerplate.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-pricing") {
    const tiers = [
      { key: "p1Price", name: "Basic Plan", desc: "For solo builders getting started", featured: false },
      { key: "p2Price", name: "Freelancer Plan", desc: "For growing teams & startups", featured: true },
      { key: "p3Price", name: "Enterprise Plan", desc: "Dedicated scale & SLA", featured: false },
    ];
    return (
      <section className="flex-canvas px-8 py-20" style={sectionBgStyle}>
        <div className="mx-auto" style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}>
          <div className="mb-14 text-center">
            {n.badge && (
              <span
                {...selectableProps("badge", "inline-block py-0.5 px-3 mb-4 text-[12px] font-semibold uppercase rounded-full")}
                style={buildNodeInlineStyle(n.badge, {
                  backgroundColor: styleTheme.accentTintHex,
                  color: styleTheme.accentHex,
                })}
              >
                {renderBadgeIcon("badge")}
                {n.badge.text}
              </span>
            )}
            {n.heading && (
              <h2
                {...selectableProps("heading", "mb-4 text-[44px] font-bold tracking-tight")}
                style={buildNodeInlineStyle(n.heading)}
              >
                {renderBadgeIcon("heading")}
                {n.heading.text}
              </h2>
            )}
            {n.subtitle && (
              <p
                {...selectableProps(
                  "subtitle",
                  `text-[19px] ${isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"}`
                )}
                style={buildNodeInlineStyle(n.subtitle)}
              >
                {renderBadgeIcon("subtitle")}
                {n.subtitle.text}
              </p>
            )}
          </div>
          <div className={`grid gap-8 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
            {tiers.map((tier) => (
              <div
                key={tier.key}
                className={`rounded-2xl border p-8 ${
                  tier.featured
                    ? "border-green-500 ring-2 ring-green-500/20"
                    : isDarkVariant
                      ? "border-coolGray-700 bg-coolGray-800/60"
                      : "border-coolGray-100 bg-white shadow-sm"
                }`}
              >
                <p className="mb-3 text-[16px] font-semibold" style={{ color: styleTheme.accentHex }}>
                  {tier.name}
                </p>
                {n[tier.key] && (
                  <div className="mb-3 flex items-baseline gap-1">
                    <span
                      {...selectableProps(tier.key, "text-[48px] font-bold tracking-tight")}
                      style={buildNodeInlineStyle(n[tier.key])}
                    >
                      {renderBadgeIcon(tier.key)}
                      {n[tier.key].text}
                    </span>
                    <span className="text-[16px] opacity-60">/mth</span>
                  </div>
                )}
                <p className={`mb-7 text-[15px] ${isDarkVariant ? "text-coolGray-300" : "text-coolGray-500"}`}>
                  {tier.desc}
                </p>
                <div
                  className="w-full py-3.5 text-center text-[15px] font-medium text-white"
                  style={accentBgStyle}
                >
                  Request a Demo
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-testimonials") {
    return (
      <section className="flex-canvas px-8 py-20 text-center" style={sectionBgStyle}>
        <div className="mx-auto max-w-[840px]">
          {n.badge && (
            <span
              {...selectableProps("badge", "inline-block py-0.5 px-3 mb-5 text-[12px] font-semibold uppercase rounded-full")}
              style={buildNodeInlineStyle(n.badge, {
                backgroundColor: styleTheme.accentTintHex,
                color: styleTheme.accentHex,
              })}
            >
              {renderBadgeIcon("badge")}
              {n.badge.text}
            </span>
          )}
          {n.quote && (
            <h2
              {...selectableProps("quote", "mb-6 text-[34px] font-semibold leading-snug")}
              style={buildNodeInlineStyle(n.quote)}
            >
              {renderBadgeIcon("quote")}
              &ldquo;{n.quote.text}&rdquo;
            </h2>
          )}
          {n.author && (
            <p
              {...selectableProps("author", "text-[17px] font-medium text-coolGray-500")}
              style={buildNodeInlineStyle(n.author)}
            >
              {renderBadgeIcon("author")}
              {n.author.text}
            </p>
          )}
        </div>
      </section>
    );
  }

  if (section.templateKey === "flex-cta") {
    return (
      <section className="flex-canvas px-8 py-20 text-center" style={sectionBgStyle}>
        <div className="mx-auto max-w-[780px]">
          {n.heading && (
            <h2
              {...selectableProps("heading", "mb-4 text-[40px] font-bold tracking-tight")}
              style={buildNodeInlineStyle(n.heading)}
            >
              {renderBadgeIcon("heading")}
              {n.heading.text}
            </h2>
          )}
          {n.subtitle && (
            <p
              {...selectableProps("subtitle", "mb-8 text-[18px] text-coolGray-400")}
              style={buildNodeInlineStyle(n.subtitle)}
            >
              {renderBadgeIcon("subtitle")}
              {n.subtitle.text}
            </p>
          )}
          {n.ctaPrimary && (
            <span
              {...selectableProps("ctaPrimary", "inline-block px-8 py-4 text-[17px] font-medium text-white")}
              style={buildNodeInlineStyle(n.ctaPrimary, accentBgStyle)}
            >
              {renderBadgeIcon("ctaPrimary")}
              {n.ctaPrimary.text}
            </span>
          )}
        </div>
      </section>
    );
  }

  return (
    <footer className="flex-canvas border-t border-coolGray-100 px-8 py-12" style={sectionBgStyle}>
      <div
        className="mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row"
        style={{ maxWidth: styleTheme.containerMaxWidth || "1280px" }}
      >
        <Image
          src="/flex-ui-assets/logos/flex-ui-green-light.svg"
          alt="Flex"
          width={95}
          height={32}
          unoptimized
          className={isDarkVariant ? "brightness-200" : ""}
        />
        {n.copyright && (
          <p
            {...selectableProps("copyright", "text-[15px] text-coolGray-400")}
            style={buildNodeInlineStyle(n.copyright)}
          >
            {renderBadgeIcon("copyright")}
            {n.copyright.text}
          </p>
        )}
      </div>
    </footer>
  );
}
