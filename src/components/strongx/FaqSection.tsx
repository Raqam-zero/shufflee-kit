"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData } from "@/context/SiteConfigContext";
import { useIsExternalMotion } from "@/components/sections/MotionWrapper";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./FaqSection.module.css";

export interface FaqItem {
  id: string;
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-membership-pricing",
    question: "How much is a membership?",
    questionAr: "كم أسعار الاشتراك في باور جيم؟",
    answer:
      "Category A: 1 year 2,000 SAR / 6 months 1,500 SAR / 3 months 1,100 SAR / 1 month 700 SAR. Category B+: 1,500 / 1,000 / 700 / 400 SAR. Category B: 1,300 / 800 / 600 / 300 SAR.",
    answerAr:
      "الفئة A: سنة 2,000 ر.س / 6 أشهر 1,500 ر.س / 3 أشهر 1,100 ر.س / شهر 700 ر.س. الفئة B+: سنة 1,500 / 6 أشهر 1,000 / 3 أشهر 700 / شهر 400 ر.س. الفئة B: سنة 1,300 / 6 أشهر 800 / 3 أشهر 600 / شهر 300 ر.س.",
  },
  {
    id: "faq-one-day-pass",
    question: "Can I try the gym for one day?",
    questionAr: "هل يمكنني تجربة النادي ليوم واحد؟",
    answer: "Yes, a one-day pass at Category B+ branches is 130 SAR.",
    answerAr: "نعم، تتوفر تذكرة دخول ليوم واحد في فروع الفئة B+ بسعر 130 ر.س.",
  },
  {
    id: "faq-membership-included",
    question: "What is included in my membership?",
    questionAr: "ماذا يشمل الاشتراك؟",
    answer:
      "A free monthly nutrition plan, a free monthly training plan, free coach guidance and a free monthly InBody scan, plus the pool, jacuzzi, steam room, CrossFit and Swedish classes.",
    answerAr:
      "نظام غذائي شهري مجاناً، جدول تدريبي شهري مجاناً، إشراف المدربين مجاناً، وفحص InBody شهري مجاناً، بالإضافة إلى المسبح والجاكوزي وغرفة البخار وحصص الكروس فت والسويدي.",
  },
  {
    id: "faq-24-hours",
    question: "Which branches are open 24 hours?",
    questionAr: "ما هي الفروع المفتوحة 24 ساعة؟",
    answer:
      "Al-Shati Corniche and Al-Noor in Dammam, Al-Thuqba in Al Khobar, Qatif, and Al-Shahabiyah, Al-Bandariyah and Al-Hyper in Al-Ahsa are open 24 hours, except Friday from 1:00 AM to 2:00 PM for maintenance.",
    answerAr:
      "كورنيش الشاطئ وحي النور في الدمام، والثقبة في الخبر، والقطيف، والشهابية والبندرية والهايبر في الأحساء مفتوحة 24 ساعة، باستثناء يوم الجمعة من 1:00 صباحاً حتى 2:00 ظهراً لأعمال الصيانة.",
  },
  {
    id: "faq-other-hours",
    question: "What are the opening hours of the other branches?",
    questionAr: "ما هي مواعيد العمل لبقية الفروع؟",
    answer:
      "Ibn Khaldun and Al-Khaleej in Dammam: Saturday to Thursday 7:00 AM to 12:00 AM, Friday 2:00 PM to 12:00 AM.",
    answerAr:
      "فرعا ابن خلدون وحي الخليج في الدمام: من السبت إلى الخميس 7:00 صباحاً حتى 12:00 منتصف الليل، والجمعة من 2:00 ظهراً حتى 12:00 منتصف الليل.",
  },
  {
    id: "faq-massage-session",
    question: "How much is a massage session?",
    questionAr: "كم سعر جلسة المساج؟",
    answer:
      "For members: 1 session 115 SAR, 5 sessions 500 SAR, 10 sessions 900 SAR.",
    answerAr:
      "لأعضاء النادي: جلسة واحدة 115 ر.س، 5 جلسات 500 ر.س، 10 جلسات 900 ر.س.",
  },
  {
    id: "faq-branches-location",
    question: "Where are your branches?",
    questionAr: "أين تقع فروع صالات القوة الرياضية؟",
    answer:
      "Across the Eastern Province: Dammam, Al Khobar, Al-Ahsa and Qatif. Call or WhatsApp us on +966 54 447 7777 for your nearest branch.",
    answerAr:
      "في أنحاء المنطقة الشرقية: الدمام، الخبر، الأحساء والقطيف. تواصل معنا عبر الاتصال أو واتساب على الرقم 7777 447 54 966+ لمعرفة أقرب فرع إليك.",
  },
];

function StrongXWatermark({ className, src }: { className: string; src: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={className}
    />
  );
}

interface FaqSectionData {
  headingLine1?: string;
  headingLine2?: string;
  watermarkImage?: string;
  faqs?: Array<{ question?: string; answer?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function FaqSection() {
  const { isAr } = useLanguage();
  const sec = useSectionData<FaqSectionData>();
  const prefersReducedMotion = useReducedMotion();
  const externalMotion = useIsExternalMotion();
  const skipEntrance = Boolean(prefersReducedMotion || externalMotion);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const heading1 = str(sec.headingLine1) ?? (isAr ? "الأسئلة" : "FREQUENTLY");
  const heading2 = str(sec.headingLine2) ?? (isAr ? "الشائعة" : "ASKED QUESTIONS");
  const watermarkSrc = str(sec.watermarkImage) ?? "/images/powergym/logo-black.png";

  const activeFaqs: FaqItem[] =
    Array.isArray(sec.faqs) && sec.faqs.length > 0
      ? sec.faqs.map((item, idx) => {
          const q = str(item.question) ?? `Question ${idx + 1}`;
          const a = str(item.answer) ?? "";
          return {
            id: `faq-custom-${idx}`,
            question: q,
            questionAr: q,
            answer: a,
            answerAr: a,
          };
        })
      : FAQ_ITEMS;

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      <StrongXWatermark className={styles.watermarkBottomLeft} src={watermarkSrc} />

      <div className={styles.container}>
        <motion.h2
          id="faq-heading"
          data-sk-focus="text"
          className={styles.heading}
          initial={skipEntrance ? false : { opacity: 0, y: 24 }}
          whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={skipEntrance ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.headingLine}>
            <AnimatedWords key={heading1} text={heading1} startDelay={60} stepMs={55} />
          </span>
          <span className={styles.headingLine}>
            <AnimatedWords key={heading2} text={heading2} startDelay={140} stepMs={55} />
          </span>
        </motion.h2>

        <motion.div
          className={styles.accordion}
          data-sk-focus="items"
          initial={skipEntrance ? false : { opacity: 0, y: 24 }}
          whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={skipEntrance ? { duration: 0 } : { duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
              >
                <button
                  id={buttonId}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                >
                  <span
                    className={`${styles.iconWrap} ${
                      isOpen ? styles.iconWrapOpen : ""
                    }`}
                    aria-hidden="true"
                  >
                    <Plus size={18} strokeWidth={2.25} />
                  </span>
                  <span className={styles.question}>
                    {isAr ? item.questionAr : item.question}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={styles.answerWrap}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0, height: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      <p className={styles.answer}>
                        {isAr ? item.answerAr : item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
