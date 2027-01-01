"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData } from "@/context/SiteConfigContext";
import { useCanvasScroll } from "@/components/canvas/CanvasScrollContext";
import styles from "./BodyTransformSection.module.css";

interface TransformationItem {
  id: string;
  name: string;
  nameAr: string;
  subtitle: string;
  subtitleAr: string;
  deltaNum: string;
  deltaUnit: string;
  deltaUnitAr: string;
  deltaLabel: string;
  deltaLabelAr: string;
  beforeImage: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  afterImage: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "david",
    name: "DAVID",
    nameAr: "داوود",
    subtitle: "Age 32 · 9 weeks · 84kg → 75kg",
    subtitleAr: "العمر 32 · 9\u00A0أسابيع · 84\u00A0كجم ← 75\u00A0كجم",
    deltaNum: "-9",
    deltaUnit: "kg",
    deltaUnitAr: " كجم",
    deltaLabel: "WEIGHT",
    deltaLabelAr: "الوزن",
    beforeImage: {
      src: "/images/C1L73jv5kSygRY7CLsvDz5CD8.png",
      width: 1536,
      height: 1536,
      alt: "Before training at Power Gym",
    },
    afterImage: {
      src: "/images/6SCzegXOUU039IxoWekc8Npd0A.png",
      width: 1536,
      height: 1536,
      alt: "After 9 weeks at Power Gym",
    },
  },
  {
    id: "jimmy",
    name: "JIMMY",
    nameAr: "جميل",
    subtitle: "Age 28 · 24 weeks · 25% → 12% fat",
    subtitleAr: "العمر 28 · 24\u00A0أسبوعاً · الدهون 25% ← 12%",
    deltaNum: "-13%",
    deltaUnit: "",
    deltaUnitAr: "",
    deltaLabel: "BODY FAT",
    deltaLabelAr: "نسبة الدهون",
    beforeImage: {
      src: "/images/62A7xQmdViJaqb0zdQf0alCGBgE.png",
      width: 1453,
      height: 1536,
      alt: "Before training at Power Gym",
    },
    afterImage: {
      src: "/images/DfZVAWUharKP1TLVdrdGLWV1Y.png",
      width: 1536,
      height: 1536,
      alt: "After 24 weeks at Power Gym",
    },
  },
  {
    id: "johnathan",
    name: "JOHNATHAN",
    nameAr: "يوسف",
    subtitle: "Age 25 · 36 weeks · 85kg → 74kg",
    subtitleAr: "العمر 25 · 36\u00A0أسبوعاً · 85\u00A0كجم ← 74\u00A0كجم",
    deltaNum: "-11",
    deltaUnit: "kg",
    deltaUnitAr: " كجم",
    deltaLabel: "WEIGHT",
    deltaLabelAr: "الوزن",
    beforeImage: {
      src: "/images/1Qo2J0STBFnLSCmgXzgjSyQTF4.png",
      width: 1384,
      height: 1536,
      alt: "Before training at Power Gym",
    },
    afterImage: {
      src: "/images/BmR2bK2QlcPCdG2Y7zi5uwQweIo.png",
      width: 1424,
      height: 1536,
      alt: "After 36 weeks at Power Gym",
    },
  },
];

function BeforeAfterCard({
  item,
  isAr,
  beforeBadge,
  afterBadge,
}: {
  item: TransformationItem;
  isAr: boolean;
  beforeBadge?: string;
  afterBadge?: string;
}) {
  const [splitPct, setSplitPct] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateSplit = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplit(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSplit(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const displayName = isAr ? item.nameAr : item.name;
  // In English (LTR): BEFORE on LEFT (0..splitPct), AFTER on RIGHT (splitPct..100).
  // In Arabic (RTL):  BEFORE on RIGHT (splitPct..100), AFTER on LEFT (0..splitPct).
  const beforeClip = isAr
    ? `inset(0 0 0 ${splitPct}%)`
    : `inset(0 ${100 - splitPct}% 0 0)`;

  return (
    <article className={styles.card} data-sk-focus="items">
      <div
        ref={frameRef}
        dir="ltr"
        data-sk-focus="media"
        className={styles.compareFrame}
        aria-label={
          isAr
            ? `مقارنة قبل وبعد لـ ${displayName}`
            : `${item.name} before and after comparison`
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.afterImage.src}
          alt={item.afterImage.alt}
          className={styles.compareImg}
          draggable={false}
        />

        <div
          className={styles.beforeClipLayer}
          style={{ clipPath: beforeClip }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.beforeImage.src}
            alt={item.beforeImage.alt}
            className={styles.compareImg}
            draggable={false}
          />
        </div>

        {/* Pills: in Arabic BEFORE is top-right, AFTER is top-left */}
        <span
          className={styles.pillBefore}
          style={isAr ? { left: "auto", right: 16 } : undefined}
        >
          {beforeBadge ?? (isAr ? "قبل" : "BEFORE")}
        </span>
        <span
          className={styles.pillAfter}
          style={isAr ? { right: "auto", left: 16 } : undefined}
        >
          {afterBadge ?? (isAr ? "بعد" : "AFTER")}
        </span>

        <div
          className={styles.dividerHitArea}
          style={{ left: `${splitPct}%` }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="slider"
          aria-label={
            isAr
              ? `اسحب للمقارنة قبل وبعد لـ ${displayName}`
              : `Drag to compare ${item.name} before and after`
          }
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(splitPct)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setSplitPct((p) => Math.max(8, p - 5));
            if (e.key === "ArrowRight") setSplitPct((p) => Math.min(92, p + 5));
          }}
        >
          <div className={styles.dividerLine} aria-hidden="true" />
          <div className={styles.dividerHandle} aria-hidden="true">
            <ChevronLeft size={14} strokeWidth={2.6} />
            <ChevronRight size={14} strokeWidth={2.6} />
          </div>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <div className={styles.memberInfo}>
          <h3 className={styles.memberName}>{displayName}</h3>
          <p className={styles.memberSub}>
            {isAr ? item.subtitleAr : item.subtitle}
          </p>
        </div>

        <div className={styles.metricBlock}>
          <span className={styles.metricDelta}>
            <span className="ltr-isolate">{item.deltaNum}</span>
            {isAr ? item.deltaUnitAr : item.deltaUnit}
          </span>
          <span className={styles.metricLabel}>
            {isAr ? item.deltaLabelAr : item.deltaLabel}
          </span>
        </div>
      </div>
    </article>
  );
}

interface BodyTransformData {
  wordLeft?: string;
  wordRight?: string;
  beforeBadge?: string;
  afterBadge?: string;
  items?: Array<{
    name?: string;
    subtitle?: string;
    deltaNum?: string;
    deltaUnit?: string;
    deltaLabel?: string;
    beforeSrc?: string;
    afterSrc?: string;
  }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function BodyTransformSection({ compact = false }: { compact?: boolean }) {
  const { isAr, t } = useLanguage();
  const sec = useSectionData<BodyTransformData>();
  const { scrollContainerRef } = useCanvasScroll();
  const prefersReduced = useReducedMotion();
  const runwayRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageHeightPx, setStageHeightPx] = useState(900);
  const [stageWidthPx, setStageWidthPx] = useState(1366);

  const wordLeft = str(sec.wordLeft) ?? (isAr ? "حقيقية" : "GENUINE");
  const wordRight = str(sec.wordRight) ?? (isAr ? "نتائج" : "RESULTS");
  const beforeBadge = str(sec.beforeBadge);
  const afterBadge = str(sec.afterBadge);

  const activeItems: TransformationItem[] =
    Array.isArray(sec.items) && sec.items.length > 0
      ? sec.items.map((item, idx) => {
          const name = str(item.name) ?? `MEMBER ${idx + 1}`;
          const subtitle = str(item.subtitle) ?? "Transformation result";
          const deltaNum = str(item.deltaNum) ?? "-8";
          const deltaUnit = typeof item.deltaUnit === "string" ? item.deltaUnit : "kg";
          const deltaLabel = str(item.deltaLabel) ?? "WEIGHT";
          const beforeSrc = str(item.beforeSrc) ?? "/images/C1L73jv5kSygRY7CLsvDz5CD8.png";
          const afterSrc = str(item.afterSrc) ?? "/images/6SCzegXOUU039IxoWekc8Npd0A.png";
          return {
            id: `transform-${idx}-${name}`,
            name,
            nameAr: name,
            subtitle,
            subtitleAr: subtitle,
            deltaNum,
            deltaUnit,
            deltaUnitAr: deltaUnit,
            deltaLabel,
            deltaLabelAr: deltaLabel,
            beforeImage: { src: beforeSrc, width: 1536, height: 1536, alt: `${name} before` },
            afterImage: { src: afterSrc, width: 1536, height: 1536, alt: `${name} after` },
          };
        })
      : TRANSFORMATIONS;

  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    if (compact) return;
    const containerEl = scrollContainerRef?.current ?? null;

    const updateProgress = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const runwayRect = runway.getBoundingClientRect();
      const containerRect = containerEl ? containerEl.getBoundingClientRect() : null;
      const viewportTop = containerRect ? containerRect.top : 0;
      const viewportHeight = containerRect ? containerRect.height : window.innerHeight;
      const travel = runwayRect.height - viewportHeight;
      if (travel <= 1) {
        scrollYProgress.set(0);
      } else {
        const scrolled = viewportTop - runwayRect.top;
        scrollYProgress.set(Math.max(0, Math.min(1, scrolled / travel)));
      }

      if (stageRef.current) {
        if (stageRef.current.offsetHeight > 0) {
          setStageHeightPx(stageRef.current.offsetHeight);
        }
        if (stageRef.current.offsetWidth > 0) {
          setStageWidthPx(stageRef.current.offsetWidth);
        }
      }
    };

    updateProgress();

    const scrollTarget: EventTarget = containerEl ?? window;
    scrollTarget.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    const ro = new ResizeObserver(updateProgress);
    if (runwayRef.current) ro.observe(runwayRef.current);
    if (containerEl) ro.observe(containerEl);

    return () => {
      scrollTarget.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      ro.disconnect();
    };
  }, [compact, scrollContainerRef, scrollYProgress]);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.0005,
  });

  const progress = prefersReduced ? scrollYProgress : smoothProgress;

  const wordShiftPx = Math.min(310, Math.max(190, Math.round(stageWidthPx * 0.175)));
  const leftWordX = useTransform(progress, [0, 0.18], [0, -wordShiftPx]);
  const rightWordX = useTransform(progress, [0, 0.18], [0, wordShiftPx]);
  const cardsY = useTransform(
    progress,
    [0.14, 1],
    [stageHeightPx * 1.12, -stageHeightPx * 0.92]
  );
  const cardsOpacity = useTransform(progress, [0.11, 0.22], [0, 1]);

  return (
    <section
      ref={runwayRef}
      id="results"
      className={`${styles.section} ${compact ? styles.compactSection : ""}`}
      aria-label={t("نتائج حقيقية — قبل وبعد", "Genuine Results — Before and After")}
    >
      <div ref={stageRef} className={styles.desktopStage}>
        <div className={styles.spotlightBeam} aria-hidden="true" />

        <div className={styles.splitHeadlineWrap} dir="ltr" data-sk-focus="text" aria-hidden="true">
          <motion.span className={styles.splitWord} style={{ x: leftWordX }}>
            {wordLeft}
          </motion.span>
          <motion.span className={styles.splitWord} style={{ x: rightWordX }}>
            {wordRight}
          </motion.span>
        </div>

        <h2 className={styles.srOnly}>
          {`${wordLeft} ${wordRight}`}
        </h2>

        <motion.div
          className={styles.desktopCardsColumn}
          style={{ y: cardsY, opacity: cardsOpacity }}
        >
          {activeItems.map((item) => (
            <BeforeAfterCard
              key={item.id}
              item={item}
              isAr={isAr}
              beforeBadge={beforeBadge}
              afterBadge={afterBadge}
            />
          ))}
        </motion.div>
      </div>

      <div className={styles.mobileStage}>
        <div className={styles.spotlightBeam} aria-hidden="true" />
        <h2 className={styles.mobileHeading} data-sk-focus="text">
          {`${wordLeft} ${wordRight}`}
        </h2>
        <div className={styles.mobileCardsStack}>
          {activeItems.map((item) => (
            <BeforeAfterCard
              key={item.id}
              item={item}
              isAr={isAr}
              beforeBadge={beforeBadge}
              afterBadge={afterBadge}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
