"use client";

import React from "react";
import Image from "next/image";
import { CanvasSection, DevicePreset, StyleThemeConfig } from "@/types/editor";
import { FlexBurgerIcon } from "@/components/icons/ShuffleIcons";

interface SectionRendererProps {
  section: CanvasSection;
  device: DevicePreset;
  selectedNodeId: string | null;
  styleTheme: StyleThemeConfig;
  onSelectNode: (nodeId: string) => void;
}

export function SectionRenderer({
  section,
  device,
  selectedNodeId,
  styleTheme,
  onSelectNode,
}: SectionRendererProps) {
  const isDarkVariant = section.variant === "dark" || section.variant === "dark-wave";
  const isGrayVariant = section.variant === "gray" || section.variant === "gray-wave";
  const isMobile = device === "mobile";
  const isTablet = device === "tablet";
  const compact = isMobile || isTablet;

  const sectionBgClass = isDarkVariant
    ? "bg-[#2A3342] text-white"
    : isGrayVariant
      ? "bg-[#F7F8F9] text-[#2A3342]"
      : "bg-white text-[#2A3342]";

  const patternStyle: React.CSSProperties = section.pattern
    ? {
        backgroundImage: isDarkVariant
          ? "url('/flex-ui-assets/elements/pattern-dark2.svg')"
          : "url('/flex-ui-assets/elements/pattern-white.svg')",
        backgroundPosition: "center",
      }
    : {};

  const accentBgStyle: React.CSSProperties = {
    backgroundColor: styleTheme.accentHex,
    borderRadius: styleTheme.buttonRadius,
  };

  const renderBadgeIcon = (nodeId: string) =>
    selectedNodeId === nodeId ? (
      <span className="pointer-events-none absolute -top-4 left-0 z-20 inline-flex h-4 w-4 items-center justify-center rounded-sm bg-[#22C55E] shadow-sm">
        <Image src="/assets/editor/cog.svg" alt="" width={10} height={10} unoptimized />
      </span>
    ) : null;

  const selectableProps = (nodeId: string, baseClasses: string) => ({
    onClick: (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onSelectNode(nodeId);
    },
    className: `${baseClasses} canvas-selectable cursor-pointer ${
      selectedNodeId === nodeId ? "canvas-selected" : ""
    }`,
  });

  const n = section.nodes;

  if (section.templateKey === "flex-header-hero" || section.templateKey === "flex-header-dark") {
    const h1Size =
      styleTheme.headingScale === "display"
        ? compact
          ? "text-[32px]"
          : "text-[48px]"
        : styleTheme.headingScale === "compact"
          ? compact
            ? "text-[26px]"
            : "text-[34px]"
          : compact
            ? "text-[30px]"
            : "text-[42px]";

    return (
      <section
        className={`flex-canvas relative overflow-hidden ${sectionBgClass}`}
        style={patternStyle}
      >
        {/* Top Flex Navbar */}
        <nav className="flex items-center justify-between px-6 py-5">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center">
              <Image
                src="/flex-ui-assets/logos/flex-ui-green-light.svg"
                alt="Flex"
                width={76}
                height={26}
                unoptimized
                className={`h-[26px] w-auto ${isDarkVariant ? "brightness-200" : ""}`}
              />
            </div>

            {!compact && (
              <ul className="flex items-center gap-7 text-[13px]">
                {(["nav1", "nav2", "nav3", "nav4"] as const).map((key) => {
                  const node = n[key];
                  if (!node) return null;
                  return (
                    <li key={key}>
                      <span
                        {...selectableProps(
                          key,
                          `inline-block ${node.classes.join(" ")} ${
                            isDarkVariant ? "text-coolGray-300 hover:text-white" : ""
                          }`
                        )}
                      >
                        {renderBadgeIcon(key)}
                        {node.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}

            {!compact ? (
              <div className="flex items-center gap-1.5 text-[13px]">
                {n.login && (
                  <span
                    {...selectableProps(
                      "login",
                      `${n.login.classes.join(" ")} ${isDarkVariant ? "text-coolGray-200" : ""}`
                    )}
                  >
                    {renderBadgeIcon("login")}
                    {n.login.text}
                  </span>
                )}
                {n.signup && (
                  <span
                    {...selectableProps("signup", n.signup.classes.join(" "))}
                    style={accentBgStyle}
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

        {/* Hero Split Grid matching 02_desktop_light_1440.png */}
        <div className={compact ? "px-6 pb-12 pt-6" : "px-8 pb-16 pt-12"}>
          <div
            className={`mx-auto grid max-w-[1020px] items-center gap-8 ${
              compact ? "grid-cols-1" : "grid-cols-12"
            }`}
          >
            {/* Left Copy Column */}
            <div className={compact ? "" : "col-span-6 pr-3"}>
              {n.badge && (
                <div className="mb-3.5">
                  <span
                    {...selectableProps(
                      "badge",
                      "inline-block px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white rounded-full shadow-sm"
                    )}
                    style={{ backgroundColor: styleTheme.accentHex }}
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
                    `mb-5 font-bold leading-[1.15] tracking-[-0.025em] ${h1Size} ${
                      isDarkVariant ? "text-white" : "text-[#2A3342]"
                    }`
                  )}
                >
                  {renderBadgeIcon("heading")}
                  {n.heading.text}
                </h1>
              )}

              {n.subtitle && (
                <p
                  {...selectableProps(
                    "subtitle",
                    `mb-7 text-[15px] leading-[1.65] font-medium ${
                      isDarkVariant ? "text-coolGray-300" : "text-[#556987]"
                    }`
                  )}
                >
                  {renderBadgeIcon("subtitle")}
                  {n.subtitle.text}
                </p>
              )}

              <div className={`flex flex-wrap items-center gap-3 ${isMobile ? "flex-col items-stretch" : ""}`}>
                {n.ctaPrimary && (
                  <span
                    {...selectableProps(
                      "ctaPrimary",
                      "inline-flex items-center justify-center px-6 py-3 text-[13.5px] font-medium text-white shadow-sm transition-colors"
                    )}
                    style={accentBgStyle}
                  >
                    {renderBadgeIcon("ctaPrimary")}
                    {n.ctaPrimary.text}
                  </span>
                )}
                {n.ctaSecondary && (
                  <span
                    {...selectableProps(
                      "ctaSecondary",
                      `inline-flex items-center justify-center px-6 py-3 text-[13.5px] font-medium border shadow-sm transition-colors ${
                        isDarkVariant
                          ? "border-coolGray-600 bg-coolGray-800 text-white"
                          : "border-[#D5DAE1] bg-white text-[#333F51] hover:bg-[#F7F8F9]"
                      }`
                    )}
                    style={{ borderRadius: styleTheme.buttonRadius }}
                  >
                    {renderBadgeIcon("ctaSecondary")}
                    {n.ctaSecondary.text}
                  </span>
                )}
              </div>
            </div>

            {/* Right Media Column with exact circle3-yellow.svg and dots3-blue.svg accents */}
            <div className={compact ? "pt-4" : "col-span-6"}>
              <div className="relative mx-auto max-w-[440px]">
                <Image
                  src="/flex-ui-assets/elements/circle3-yellow.svg"
                  alt=""
                  width={104}
                  height={104}
                  unoptimized
                  className="pointer-events-none absolute -left-8 -top-8 z-10 h-[96px] w-[96px]"
                />
                <Image
                  src="/flex-ui-assets/elements/dots3-blue.svg"
                  alt=""
                  width={120}
                  height={73}
                  unoptimized
                  className="pointer-events-none absolute -bottom-7 -right-6 z-10 h-auto w-[112px]"
                />
                <div
                  {...selectableProps(
                    "heroImage",
                    "relative z-[5] overflow-hidden rounded-[18px] shadow-md"
                  )}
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
      <section className={`flex-canvas px-6 py-5 border-b border-coolGray-100 ${sectionBgClass}`}>
        <div className="mx-auto flex max-w-[1020px] items-center justify-between">
          <Image
            src="/flex-ui-assets/logos/flex-ui-green-light.svg"
            alt="Flex"
            width={76}
            height={26}
            unoptimized
            className={isDarkVariant ? "brightness-200" : ""}
          />
          {!compact && (
            <div className="flex items-center gap-7 text-[13px]">
              {(["nav1", "nav2", "nav3", "nav4"] as const).map((k) =>
                n[k] ? (
                  <span key={k} {...selectableProps(k, n[k].classes.join(" "))}>
                    {renderBadgeIcon(k)}
                    {n[k].text}
                  </span>
                ) : null
              )}
            </div>
          )}
          {n.cta && (
            <span
              {...selectableProps("cta", n.cta.classes.join(" "))}
              style={accentBgStyle}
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
      <section className={`flex-canvas px-8 py-14 ${sectionBgClass}`} style={patternStyle}>
        <div className="mx-auto max-w-[1020px]">
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            {n.badge && (
              <span
                {...selectableProps(
                  "badge",
                  "inline-block px-2.5 py-0.5 mb-3 text-[11px] font-semibold uppercase rounded-full"
                )}
                style={{ backgroundColor: styleTheme.accentTintHex, color: styleTheme.accentHex }}
              >
                {renderBadgeIcon("badge")}
                {n.badge.text}
              </span>
            )}
            {n.heading && (
              <h2 {...selectableProps("heading", "mb-3 text-[30px] font-bold leading-tight tracking-tight")}>
                {renderBadgeIcon("heading")}
                {n.heading.text}
              </h2>
            )}
            {n.subtitle && (
              <p
                {...selectableProps(
                  "subtitle",
                  `text-[15px] font-medium ${isDarkVariant ? "text-coolGray-300" : "text-[#556987]"}`
                )}
              >
                {renderBadgeIcon("subtitle")}
                {n.subtitle.text}
              </p>
            )}
          </div>
          <div className={`grid gap-6 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              { t: "f1Title", d: "f1Desc", num: "01" },
              { t: "f2Title", d: "f2Desc", num: "02" },
              { t: "f3Title", d: "f3Desc", num: "03" },
            ].map((card) => (
              <div
                key={card.t}
                className={`rounded-xl border p-6 ${
                  isDarkVariant
                    ? "border-coolGray-700 bg-coolGray-800/60"
                    : "border-coolGray-100 bg-white shadow-sm"
                }`}
              >
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg text-[14px] font-bold text-white"
                  style={accentBgStyle}
                >
                  {card.num}
                </div>
                {n[card.t] && (
                  <h3 {...selectableProps(card.t, "mb-2 text-[17px] font-bold")}>
                    {renderBadgeIcon(card.t)}
                    {n[card.t].text}
                  </h3>
                )}
                {n[card.d] && (
                  <p
                    {...selectableProps(
                      card.d,
                      `text-[13.5px] leading-relaxed ${
                        isDarkVariant ? "text-coolGray-300" : "text-[#556987]"
                      }`
                    )}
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
      <section className={`flex-canvas px-8 py-14 ${sectionBgClass}`} style={patternStyle}>
        <div className="mx-auto max-w-[1020px]">
          <div className="mb-10 max-w-[600px]">
            {n.badge && (
              <span
                {...selectableProps("badge", "inline-block px-2.5 py-0.5 mb-3 text-[11px] font-semibold uppercase rounded-full")}
                style={{ backgroundColor: styleTheme.accentTintHex, color: styleTheme.accentHex }}
              >
                {renderBadgeIcon("badge")}
                {n.badge.text}
              </span>
            )}
            {n.heading && (
              <h2 {...selectableProps("heading", "text-[30px] font-bold leading-tight tracking-tight")}>
                {renderBadgeIcon("heading")}
                {n.heading.text}
              </h2>
            )}
          </div>
          <div className={`grid gap-6 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
            {(["s1", "s2", "s3"] as const).map((k, idx) => (
              <div key={k} className="space-y-3">
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-bold text-white"
                  style={{ backgroundColor: styleTheme.accentHex }}
                >
                  {idx + 1}
                </div>
                {n[k] && (
                  <h3 {...selectableProps(k, "text-[18px] font-bold")}>
                    {renderBadgeIcon(k)}
                    {n[k].text}
                  </h3>
                )}
                <p className={`text-[13.5px] ${isDarkVariant ? "text-coolGray-300" : "text-[#556987]"}`}>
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
      <section className={`flex-canvas px-8 py-14 ${sectionBgClass}`} style={patternStyle}>
        <div className="mx-auto max-w-[1020px]">
          <div className="mb-10 text-center">
            {n.badge && (
              <span
                {...selectableProps("badge", "inline-block px-2.5 py-0.5 mb-3 text-[11px] font-semibold uppercase rounded-full")}
                style={{ backgroundColor: styleTheme.accentTintHex, color: styleTheme.accentHex }}
              >
                {renderBadgeIcon("badge")}
                {n.badge.text}
              </span>
            )}
            {n.heading && (
              <h2 {...selectableProps("heading", "mb-3 text-[32px] font-bold tracking-tight")}>
                {renderBadgeIcon("heading")}
                {n.heading.text}
              </h2>
            )}
            {n.subtitle && (
              <p {...selectableProps("subtitle", `text-[15px] ${isDarkVariant ? "text-coolGray-300" : "text-[#556987]"}`)}>
                {renderBadgeIcon("subtitle")}
                {n.subtitle.text}
              </p>
            )}
          </div>
          <div className={`grid gap-6 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
            {tiers.map((tier) => (
              <div
                key={tier.key}
                className={`rounded-xl border p-6 ${
                  tier.featured
                    ? "border-green-500 ring-2 ring-green-500/20"
                    : isDarkVariant
                      ? "border-coolGray-700 bg-coolGray-800/60"
                      : "border-coolGray-100 bg-white shadow-sm"
                }`}
              >
                <p className="mb-2 text-[14px] font-semibold" style={{ color: styleTheme.accentHex }}>
                  {tier.name}
                </p>
                {n[tier.key] && (
                  <div className="mb-2 flex items-baseline gap-1">
                    <span {...selectableProps(tier.key, "text-[38px] font-bold tracking-tight")}>
                      {renderBadgeIcon(tier.key)}
                      {n[tier.key].text}
                    </span>
                    <span className="text-[13px] opacity-60">/mth</span>
                  </div>
                )}
                <p className={`mb-5 text-[13px] ${isDarkVariant ? "text-coolGray-300" : "text-[#556987]"}`}>
                  {tier.desc}
                </p>
                <div
                  className="w-full py-2.5 text-center text-[13px] font-medium text-white"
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
      <section className={`flex-canvas px-8 py-14 text-center ${sectionBgClass}`} style={patternStyle}>
        <div className="mx-auto max-w-[740px]">
          {n.badge && (
            <span
              {...selectableProps("badge", "inline-block px-2.5 py-0.5 mb-4 text-[11px] font-semibold uppercase rounded-full")}
              style={{ backgroundColor: styleTheme.accentTintHex, color: styleTheme.accentHex }}
            >
              {renderBadgeIcon("badge")}
              {n.badge.text}
            </span>
          )}
          {n.quote && (
            <h2 {...selectableProps("quote", "mb-5 text-[26px] font-semibold leading-snug")}>
              {renderBadgeIcon("quote")}
              &ldquo;{n.quote.text}&rdquo;
            </h2>
          )}
          {n.author && (
            <p {...selectableProps("author", "text-[14px] font-medium text-[#556987]")}>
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
      <section className={`flex-canvas px-8 py-14 text-center ${sectionBgClass}`} style={patternStyle}>
        <div className="mx-auto max-w-[680px]">
          {n.heading && (
            <h2 {...selectableProps("heading", "mb-3 text-[30px] font-bold tracking-tight")}>
              {renderBadgeIcon("heading")}
              {n.heading.text}
            </h2>
          )}
          {n.subtitle && (
            <p {...selectableProps("subtitle", "mb-6 text-[15px] text-coolGray-400")}>
              {renderBadgeIcon("subtitle")}
              {n.subtitle.text}
            </p>
          )}
          {n.ctaPrimary && (
            <span
              {...selectableProps("ctaPrimary", "inline-block px-7 py-3 text-[14px] font-medium text-white")}
              style={accentBgStyle}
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
    <footer className={`flex-canvas border-t border-coolGray-100 px-8 py-10 ${sectionBgClass}`}>
      <div className="mx-auto flex max-w-[1020px] flex-col items-center justify-between gap-4 sm:flex-row">
        <Image
          src="/flex-ui-assets/logos/flex-ui-green-light.svg"
          alt="Flex"
          width={76}
          height={26}
          unoptimized
          className={isDarkVariant ? "brightness-200" : ""}
        />
        {n.copyright && (
          <p {...selectableProps("copyright", "text-[13px] text-coolGray-400")}>
            {renderBadgeIcon("copyright")}
            {n.copyright.text}
          </p>
        )}
      </div>
    </footer>
  );
}
