"use client";

import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteConfig } from "@/context/SiteConfigContext";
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
  const [menuOpen, setMenuOpen] = useState(false);

  const customBrand =
    content.siteName &&
    content.siteName.trim() !== "" &&
    content.siteName !== "StrongX";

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
          className={styles.brandWrap}
        >
          {customBrand ? (
            <span className="inline-flex items-center gap-2">
              <span className={styles.brandDot} />
              <AnimatedWords text={content.siteName} startDelay={20} stepMs={35} />
            </span>
          ) : (
            <StrongXLogo compact={compact} />
          )}
        </a>

        <nav
          className={styles.quickNav}
          aria-label={t("روابط سريعة", "Quick section links")}
        >
          {QUICK_NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className={styles.quickNavLink}>
              {isAr ? item.ar : item.en}
            </a>
          ))}
        </nav>

        <div className={styles.actionsWrap}>
          <a
            href="#pricing"
            data-sk-btn="primary"
            className={styles.ctaBtn}
            style={{
              backgroundColor: "var(--btn-primary-bg, var(--color-accent, #efd915))",
              color: "var(--btn-primary-text, var(--color-accent-contrast, #070708))",
              borderRadius: "var(--btn-primary-radius, 9999px)",
            }}
          >
            <span>{content.headerCtaLabel || t("اشترك الآن", "Join Now")}</span>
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
          {QUICK_NAV_LINKS.map((item) => (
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
