"use client";

import React from "react";
import { ArrowUpRight, Globe, Menu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData, useSiteConfig } from "@/context/SiteConfigContext";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { StrongXLogo } from "./StrongXLogo";

const DEFAULT_NAV_LINKS = [
  { ar: "الرئيسية", en: "Home", href: "#hero-section" },
  { ar: "الخدمات", en: "Services", href: "#our-services" },
  { ar: "المدربون", en: "Trainers", href: "#trainers" },
  { ar: "الفروع", en: "Branches", href: "#branches" },
  { ar: "الباقات والأسعار", en: "Pricing", href: "#pricing" },
  { ar: "الأسئلة الشائعة", en: "FAQ", href: "#faq" },
];

export function StrongXHeader({ compact = false }: { compact?: boolean }) {
  const { isAr, toggleLang, t } = useLanguage();
  const { content } = useSiteConfig();
  const sec = useSectionData<{
    brandName?: string;
    logoImage?: string;
    navLinks?: { label: string; href: string }[];
    ctaLabel?: string;
    ctaHref?: string;
    showLangToggle?: boolean;
  }>();

  const effectiveBrand =
    typeof sec.brandName === "string" && sec.brandName.trim() !== ""
      ? sec.brandName
      : content.siteName;
  const customBrand =
    effectiveBrand && effectiveBrand.trim() !== "" && effectiveBrand !== "StrongX";
  const logoImage = typeof sec.logoImage === "string" && sec.logoImage ? sec.logoImage : "";
  const customLinks = Array.isArray(sec.navLinks) ? sec.navLinks : null;
  const ctaLabel =
    typeof sec.ctaLabel === "string" && sec.ctaLabel.trim() !== ""
      ? sec.ctaLabel
      : content.headerCtaLabel || t("اشترك الآن", "Join Now");
  const ctaHref =
    typeof sec.ctaHref === "string" && sec.ctaHref.trim() !== "" ? sec.ctaHref : "#pricing";
  const showLangToggle = sec.showLangToggle !== false;

  return (
    <header
      dir={isAr ? "rtl" : "ltr"}
      className="w-full"
      style={{
        backgroundColor: "var(--color-black, #000000)",
        color: "var(--color-white, #ffffff)",
        borderBottom: "1px solid var(--color-divider, rgb(38, 38, 38))",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-4 ${compact ? "py-3" : "py-4"}`}
        style={{
          maxWidth: "var(--container-max, 1200px)",
          paddingInline: "var(--sk-pad-x, 32px)",
        }}
      >
        <a
          href="#hero-section"
          data-sk-brand="true"
          data-sk-focus={logoImage ? "media" : "text"}
          className="flex shrink-0 items-center"
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={logoImage}
              alt={effectiveBrand || "Logo"}
              className="h-9 w-auto max-w-[160px] object-contain"
            />
          ) : customBrand ? (
            <span
              className="inline-flex items-center gap-2 text-[20px] font-bold uppercase tracking-[-0.02em]"
              style={{
                fontFamily: "var(--font-heading), sans-serif",
                color: "var(--color-text, #ffffff)",
              }}
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: "var(--color-accent, #efd915)" }}
              />
              <AnimatedWords text={effectiveBrand} startDelay={20} stepMs={35} />
            </span>
          ) : (
            <StrongXLogo compact={compact} />
          )}
        </a>

        {!compact && (
          <nav className="flex items-center gap-6 text-[13.5px] font-medium">
            {customLinks
              ? customLinks.map((link, idx) => (
                  <a
                    key={`${link.label}-${idx}`}
                    href={link.href || "#"}
                    className="cursor-pointer transition-colors hover:opacity-100"
                    style={{ color: "var(--color-gray-100, #dcdcdc)" }}
                  >
                    {link.label}
                  </a>
                ))
              : DEFAULT_NAV_LINKS.map((link) => (
                  <a
                    key={link.en}
                    href={link.href}
                    className="cursor-pointer transition-colors hover:opacity-100"
                    style={{ color: "var(--color-gray-100, #dcdcdc)" }}
                  >
                    {t(link.ar, link.en)}
                  </a>
                ))}
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2.5">
          {showLangToggle && (
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors"
              style={{
                backgroundColor: "var(--color-surface, #1a1a1a)",
                color: "var(--color-white, #ffffff)",
                border: "1px solid var(--color-divider, rgb(38, 38, 38))",
              }}
            >
              <Globe size={13} />
              <span>{isAr ? "EN" : "العربية"}</span>
            </button>
          )}

          {compact ? (
            <span
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
              style={{
                backgroundColor: "var(--color-surface, #1a1a1a)",
                color: "var(--color-white, #ffffff)",
                border: "1px solid var(--color-divider, rgb(38, 38, 38))",
              }}
            >
              <Menu size={18} />
            </span>
          ) : (
            <a
              href={ctaHref}
              data-sk-btn="primary"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold uppercase tracking-wide"
              style={{
                backgroundColor: "var(--color-btn-bg, var(--color-yellow, #efd915))",
                color: "var(--color-btn-text, var(--color-accent-contrast, #000000))",
                borderRadius: "var(--btn-radius, 40px)",
                fontFamily: "var(--font-display)",
              }}
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
