"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData } from "@/context/SiteConfigContext";
import { useIsExternalMotion } from "@/components/sections/MotionWrapper";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { StrongXLogo } from "./StrongXLogo";
import styles from "./TrialSignupSection.module.css";

const SERVICES = [
  { value: "Gym", ar: "الجيم", en: "Gym" },
  { value: "Aerobics", ar: "الأيروبكس والسويدي", en: "Aerobics" },
  { value: "CrossFit", ar: "كروس فت", en: "CrossFit" },
  { value: "Group X", ar: "الحصص الجماعية", en: "Group X" },
  { value: "Swimming", ar: "المسبح", en: "Swimming" },
  { value: "Cardio", ar: "الكارديو", en: "Cardio" },
  { value: "Jacuzzi", ar: "الجاكوزي", en: "Jacuzzi" },
  { value: "Massage", ar: "المساج", en: "Massage" },
  { value: "InBody", ar: "فحص InBody", en: "InBody" },
] as const;

const BRANCHES = [
  { value: "Dammam Corniche – Al-Shati", ar: "كورنيش الدمام – الشاطئ", en: "Dammam Corniche – Al-Shati" },
  { value: "Hay Al-Noor – Dammam", ar: "حي النور – الدمام", en: "Hay Al-Noor – Dammam" },
  { value: "Al-Khaleej – Dammam", ar: "حي الخليج – الدمام", en: "Al-Khaleej – Dammam" },
  { value: "Ibn Khaldun – Dammam", ar: "ابن خلدون – الدمام", en: "Ibn Khaldun – Dammam" },
  { value: "Al-Thuqba – Al Khobar", ar: "الثقبة – الخبر", en: "Al-Thuqba – Al Khobar" },
  { value: "Al-Shuwaykah – Qatif", ar: "الشويكة – القطيف", en: "Al-Shuwaykah – Qatif" },
  { value: "Al-Shahabiyah – Al-Ahsa", ar: "الشهابية – الأحساء", en: "Al-Shahabiyah – Al-Ahsa" },
  { value: "Al-Bandariyah – Al-Ahsa", ar: "البندرية – الأحساء", en: "Al-Bandariyah – Al-Ahsa" },
  { value: "Al-Rashidiyah (Hyper) – Al-Ahsa", ar: "الهايبر (الراشدية) – الأحساء", en: "Al-Rashidiyah (Hyper) – Al-Ahsa" },
  { value: "Eastern Towns & Villages – Al-Ahsa", ar: "المدن والقرى الشرقية – الأحساء", en: "Eastern Towns & Villages – Al-Ahsa" },
] as const;

interface TrialSignupSectionProps {
  bgImage?: string;
  defaultService?: string;
}

interface TrialSectionData {
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
  submitLabel?: string;
  successTitle?: string;
  successSubtitle?: string;
  bgImage?: string;
  logoImage?: string;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function TrialSignupSection({
  bgImage = "/images/powergym/carousel/slide-1.jpg",
  defaultService = "Gym",
}: TrialSignupSectionProps = {}) {
  const { isAr, t } = useLanguage();
  const sec = useSectionData<TrialSectionData>();
  const prefersReducedMotion = useReducedMotion();
  const externalMotion = useIsExternalMotion();
  const skipEntrance = Boolean(prefersReducedMotion || externalMotion);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(defaultService);
  const [branch, setBranch] = useState<string>(BRANCHES[0].value);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const activeBgImage = str(sec.bgImage) ?? bgImage;
  const logoImage = str(sec.logoImage);
  const heading1 = str(sec.headingLine1) ?? (isAr ? "تجربة مجانية" : "FREE 7-DAY TRIAL");
  const heading2 = str(sec.headingLine2) ?? (isAr ? "لمدة 7 أيام" : "SIGNUP");
  const descText =
    str(sec.description) ??
    t(
      "سجّل الآن للحصول على تجربة مجانية لمدة 7 أيام واستمتع بجميع مرافق وخدمات صالات القوة الرياضية.",
      "Sign up for free 7-day trial with us and experience all of our services for free at Power Gym."
    );
  const submitText = str(sec.submitLabel) ?? t("إرسال الطلب", "Submit");
  const successTitleText = str(sec.successTitle) ?? t("تم استلام طلبك بنجاح!", "Thank you for submit!");
  const successSubText = str(sec.successSubtitle) ?? t("سيتواصل معك فريقنا قريباً.", "We'll reach out soon.");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <section
      id="sign-up"
      className={styles.section}
      aria-labelledby="trial-signup-heading"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={activeBgImage}
        alt={t("صالة باور جيم الرياضية", "Power Gym gym training floor")}
        data-sk-focus="media"
        className={styles.bgImage}
      />
      <div className={styles.bgOverlay} data-sk-focus="media" aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.panel}
          initial={skipEntrance ? false : { opacity: 0, y: 28 }}
          whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={skipEntrance ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.leftColumn}>
            <div className={styles.leftTop} data-sk-focus="text">
              <h2 id="trial-signup-heading" className={styles.heading}>
                <span className={styles.headingLine}>
                  <AnimatedWords key={heading1} text={heading1} startDelay={60} stepMs={55} />
                </span>
                <span className={styles.headingLine}>
                  <AnimatedWords key={heading2} text={heading2} startDelay={180} stepMs={55} />
                </span>
              </h2>
              <p className={styles.description}>
                <AnimatedWords
                  key={descText}
                  text={descText}
                  startDelay={260}
                  stepMs={18}
                />
              </p>
            </div>

            <div className={styles.leftBottom}>
              <div className={styles.divider} aria-hidden="true" />
              <div className={styles.logoWrap} data-sk-focus="media">
                {logoImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={logoImage} alt="Brand logo" className="h-9 w-auto max-w-[160px] object-contain" />
                ) : (
                  <StrongXLogo />
                )}
              </div>
            </div>
          </div>

          <div className={styles.rightColumn}>
            {isSubmitted ? (
              <div className={styles.successState} role="status" aria-live="polite">
                <div className={styles.successCircle} aria-hidden="true">
                  <Check size={28} strokeWidth={2.5} />
                </div>
                <p className={styles.successTitle}>{successTitleText}</p>
                <p className={styles.successSubtitle}>{successSubText}</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.rowTwo}>
                  <label className={styles.field}>
                    <span className={styles.label}>{t("الاسم", "Name")}</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("فهد الدوسري", "Fahad Al-Dosari")}
                      className={styles.input}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.label}>
                      {t("رقم الجوال", "Phone number")}
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="055 123 4567"
                      className={styles.input}
                    />
                  </label>
                </div>

                <label className={styles.field}>
                  <span className={styles.label}>
                    {t("البريد الإلكتروني", "Email")}
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="fahad@gmail.com"
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span className={styles.label}>{t("الخدمة", "Services")}</span>
                  <div className={styles.selectWrap}>
                    <select
                      name="services"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={styles.select}
                    >
                      {SERVICES.map((item) => (
                        <option key={item.value} value={item.value}>
                          {isAr ? item.ar : item.en}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={styles.selectChevron}
                      size={16}
                      aria-hidden="true"
                    />
                  </div>
                </label>

                <label className={styles.field}>
                  <span className={styles.label}>{t("الفرع", "Branch")}</span>
                  <div className={styles.selectWrap}>
                    <select
                      name="branch"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className={styles.select}
                    >
                      {BRANCHES.map((item) => (
                        <option key={item.value} value={item.value}>
                          {isAr ? item.ar : item.en}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={styles.selectChevron}
                      size={16}
                      aria-hidden="true"
                    />
                  </div>
                </label>

                <button
                  type="submit"
                  data-sk-btn="primary"
                  data-sk-focus="buttons"
                  className={styles.submitBtn}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span
                      className={styles.spinner}
                      aria-label={t("جاري الإرسال", "Submitting")}
                    />
                  ) : (
                    <span>{submitText}</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
