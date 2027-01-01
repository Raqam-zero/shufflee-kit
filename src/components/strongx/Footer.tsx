"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData } from "@/context/SiteConfigContext";
import styles from "./Footer.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

const EXPLORE_LINKS = [
  { ar: "الخدمات", en: "Services", href: "/#our-services" },
  { ar: "مواعيد العمل", en: "Schedule", href: "/schedule" },
  { ar: "الجيم", en: "Gym", href: "/gym" },
  { ar: "من نحن", en: "About", href: "/about-us" },
  { ar: "المدربون", en: "Trainers", href: "/trainers" },
  { ar: "الباقات والأسعار", en: "Pricing", href: "/#pricing" },
  { ar: "الفروع", en: "Branches", href: "/#branches" },
  { ar: "تواصل معنا", en: "Contact", href: "/contact-us" },
];

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

const SOCIAL_BOXES = [
  {
    platform: "Instagram",
    platformAr: "إنستغرام",
    handle: "@powergym.sa",
    href: "https://www.instagram.com/powergym.sa/",
    icon: <InstagramIcon />,
  },
  {
    platform: "Facebook",
    platformAr: "فيسبوك",
    handle: "/PowerGym.sa",
    href: "https://www.facebook.com/PowerGym.sa/",
    icon: <FacebookIcon />,
  },
  {
    platform: "YouTube",
    platformAr: "يوتيوب",
    handle: "@PowerGym_sa",
    href: "https://www.youtube.com/@PowerGym_sa",
    icon: <YouTubeIcon />,
  },
  {
    platform: "WhatsApp",
    platformAr: "واتساب",
    handle: "+966 54 447 7777",
    href: WHATSAPP_URL,
    icon: <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />,
  },
];

function RollingLabel({ text }: { text: string }) {
  return (
    <span className={styles.rollMask}>
      <span className={styles.rollTrack}>
        <span className={styles.rollLine}>{text}</span>
        <span className={styles.rollLine} aria-hidden="true">
          {text}
        </span>
      </span>
    </span>
  );
}

interface StrongXFooterData {
  ctaHeading?: string;
  ctaButtonLabel?: string;
  ctaButtonHref?: string;
  visitTitle?: string;
  addressLine1?: string;
  addressLine2?: string;
  phone?: string;
  hoursTitle?: string;
  hoursText?: string;
  copyright?: string;
  creditBrand?: string;
  exploreLinks?: Array<{ label?: string; href?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function Footer() {
  const { isAr, t } = useLanguage();
  const sec = useSectionData<StrongXFooterData>();

  const ctaHeadingLines = str(sec.ctaHeading)?.split("\n");
  const ctaBtnLabel = str(sec.ctaButtonLabel) ?? t("اشترك الآن", "JOIN NOW");
  const ctaBtnHref = str(sec.ctaButtonHref) ?? WHATSAPP_URL;
  const visitTitleText = str(sec.visitTitle) ?? t("فروعنا والتواصل", "VISIT");
  const addr1 = str(sec.addressLine1) ?? t("المنطقة الشرقية — المملكة العربية السعودية", "Eastern Province");
  const addr2 = str(sec.addressLine2) ?? t("الدمام · الخبر · الأحساء · القطيف", "Dammam · Al Khobar · Al-Ahsa · Qatif");
  const phoneText = str(sec.phone) ?? "+966 54 447 7777";
  const hoursTitleText = str(sec.hoursTitle) ?? t("ساعات العمل", "HOURS");
  const hoursLines = str(sec.hoursText)?.split("\n");
  const copyrightText =
    str(sec.copyright) ??
    t("© 2026 صالات القوة الرياضية (POWER GYM). جميع الحقوق محفوظة.", "© 2026 POWER GYM. All rights reserved.");
  const creditBrandText = str(sec.creditBrand) ?? "Raqam Zero";

  const activeExploreLinks =
    Array.isArray(sec.exploreLinks) && sec.exploreLinks.length > 0
      ? sec.exploreLinks.map((item, idx) => ({
          ar: str(item.label) ?? `Link ${idx + 1}`,
          en: str(item.label) ?? `Link ${idx + 1}`,
          href: str(item.href) ?? "#",
        }))
      : EXPLORE_LINKS;

  return (
    <footer className={styles.footer}>
      <div className={styles.topGrid}>
        <div className={styles.ctaCell}>
          <h2 className={styles.ctaHeading} data-sk-focus="text">
            {ctaHeadingLines ? (
              ctaHeadingLines.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))
            ) : isAr ? (
              <>
                ابدأ رحلتك الرياضية
                <br />
                في صالات القوة.
              </>
            ) : (
              <>
                START YOUR JOURNEY
                <br />
                AT POWER GYM.
              </>
            )}
          </h2>
          <a
            href={ctaBtnHref}
            target={ctaBtnHref.startsWith("http") ? "_blank" : undefined}
            rel={ctaBtnHref.startsWith("http") ? "noopener noreferrer" : undefined}
            data-sk-btn="primary"
            data-sk-focus="buttons"
            className={styles.ctaBtn}
          >
            <RollingLabel text={ctaBtnLabel} />
            <ArrowRight
              size={15}
              strokeWidth={2.5}
              className="rtl-flip"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className={styles.navCell} data-sk-focus="links">
          <h3 className={styles.cellLabel}>{t("تصفح الموقع", "EXPLORE")}</h3>
          <ul className={styles.linkList}>
            {activeExploreLinks.map((item, idx) => (
              <li key={`${item.href}-${idx}`}>
                <a href={item.href} className={styles.rollingLink}>
                  <RollingLabel text={isAr ? item.ar : item.en} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.navCell} data-sk-focus="text">
          <h3 className={styles.cellLabel}>{visitTitleText}</h3>
          <ul className={styles.linkList}>
            <li>
              <span className={styles.staticLine}>{addr1}</span>
            </li>
            <li>
              <span className={styles.staticLine}>{addr2}</span>
            </li>
            <li>
              <a href={`tel:${phoneText.replace(/\s+/g, "")}`} className={`${styles.rollingLink} ltr-isolate`}>
                <RollingLabel text={phoneText} />
              </a>
            </li>
            <li>
              <a
                href={ctaBtnHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.rollingLink}
              >
                <RollingLabel text={t("دعم واتساب المباشر", "WhatsApp Support")} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.hoursCell} data-sk-focus="text">
          <h3 className={styles.cellLabel}>{hoursTitleText}</h3>
          <p className={styles.hoursText}>
            {hoursLines ? (
              hoursLines.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))
            ) : isAr ? (
              <>
                الفروع الرئيسية مفتوحة 24 ساعة.
                <br />
                مغلق الجمعة 1:00 ص – 2:00 م (للصيانة).
                <br />
                الخليج وابن خلدون: السبت–الخميس 7 ص–12 ص، الجمعة 2 م–12 ص.
              </>
            ) : (
              <>
                Flagship branches open 24 hours.
                <br />
                Closed Fri 1 AM–2 PM (maintenance).
                <br />
                Al-Khaleej &amp; Ibn Khaldun: Sat–Thu 7 AM–12 AM, Fri 2 PM–12 AM.
              </>
            )}
          </p>
        </div>

        {SOCIAL_BOXES.map((box) => (
          <a
            key={box.platform}
            href={box.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBox}
          >
            <div className={styles.socialBoxTop}>
              <span className={styles.socialIcon}>{box.icon}</span>
              <ArrowUpRight
                size={15}
                className={`${styles.socialArrow} rtl-flip`}
                aria-hidden="true"
              />
            </div>
            <div className={styles.socialBoxBottom}>
              <span className={styles.socialName}>
                <RollingLabel text={isAr ? box.platformAr : box.platform} />
              </span>
              <span className={`${styles.socialHandle} ltr-isolate`}>
                {box.handle}
              </span>
            </div>
          </a>
        ))}

        <div className={styles.metaCell} data-sk-focus="text">
          <p className={styles.copyright}>{copyrightText}</p>
          <div className={styles.legalLinks}>
            <a href="/support/privacy-policy" className={styles.legalLink}>
              {t("الخصوصية", "Privacy")}
            </a>
            <a href="/support/terms-of-service" className={styles.legalLink}>
              {t("الشروط", "Terms")}
            </a>
            <a href="/support/refund-policy" className={styles.legalLink}>
              {t("الاسترجاع", "Refund")}
            </a>
          </div>
          <a
            href="https://raqamzero.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.creditPill}
          >
            <span>{t("تطوير", "Created by")}</span>
            <strong>{creditBrandText}</strong>
          </a>
        </div>
      </div>
    </footer>
  );
}
