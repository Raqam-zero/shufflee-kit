"use client";

import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData, useSiteConfig } from "@/context/SiteConfigContext";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { StrongXLogo } from "./StrongXLogo";
import styles from "./StrongXQuickPillsHeader.module.css";

const QUICK_NAV_LINKS = [
  { ar: "الخدمات", en: "Services", href: "#our-services" },
  { ar: "مواعيد العمل", en: "Schedule", href: "#schedule" },
  { ar: "الباقات والأسعار", en: "Pricing", href: "#pricing" },
  { ar: "المدربون", en: "Trainers", href: "#trainers" },
  { ar: "الفروع", en: "Branches", href: "#branches" },
  { ar: "من نحن", en: "About", href: "#about-us" },
  { ar: "تواصل معنا", en: "Contact", href: "#contact-us" },
];

export function StrongXQuickPillsHeader({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { isAr, t } = useLanguage();
  const { content } = useSiteConfig();
  const sec = useSectionData<{
    brandName?: string;
    logoImage?: string;
    navLinks?: { label: string; href: string }[];
    ctaLabel?: string;
    ctaHref?: string;
  }>();
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <header
      dir={isAr ? "rtl" : "ltr"}
      data-navbar="sx-quick-pills"
      className={styles.headerWrap}
    >
      <div className={styles.headerInner}>
        <a
          href="#hero-section"
          data-sk-brand="true"
          data-sk-focus={logoImage ? "media" : "text"}
          className={styles.brandWrap}
        >
          {logoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={logoImage}
              alt={effectiveBrand || "Logo"}
              className="h-8 w-auto max-w-[150px] object-contain"
            />
          ) : customBrand ? (
            <span className="inline-flex items-center gap-2">
              <span className={styles.brandDot} />
              <AnimatedWords text={effectiveBrand} startDelay={20} stepMs={35} />
            </span>
          ) : (
            <StrongXLogo compact={compact} />
          )}
        </a>

        <nav
          className={styles.quickNav}
          aria-label={t("روابط سريعة", "Quick section links")}
        >
          {customLinks
            ? customLinks.map((item, idx) => (
                <a key={`${item.label}-${idx}`} href={item.href || "#"} className={styles.quickNavLink}>
                  {item.label}
                </a>
              ))
            : QUICK_NAV_LINKS.map((item) => (
                <a key={item.href} href={item.href} className={styles.quickNavLink}>
                  {isAr ? item.ar : item.en}
                </a>
              ))}
        </nav>

        <div className={styles.actionsWrap}>
          <a
            href={ctaHref}
            data-sk-btn="primary"
            className={styles.ctaBtn}
            style={{
              backgroundColor: "var(--btn-primary-bg, var(--color-accent, #efd915))",
              color: "var(--btn-primary-text, var(--color-accent-contrast, #070708))",
              borderRadius: "var(--btn-primary-radius, 9999px)",
            }}
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={styles.menuBtn}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileDrawer}>
          {customLinks
            ? customLinks.map((item, idx) => (
                <a
                  key={`${item.label}-${idx}`}
                  href={item.href || "#"}
                  onClick={() => setMenuOpen(false)}
                  className={styles.quickNavLink}
                >
                  {item.label}
                </a>
              ))
            : QUICK_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={styles.quickNavLink}
                >
                  {isAr ? item.ar : item.en}
                </a>
              ))}
        </div>
      )}
    </header>
  );
}
