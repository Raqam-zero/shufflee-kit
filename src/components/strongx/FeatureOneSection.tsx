"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData } from "@/context/SiteConfigContext";
import { useIsExternalMotion } from "@/components/sections/MotionWrapper";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./FeatureOneSection.module.css";

interface StatConfig {
  target: number;
  prefix?: string;
  suffix?: string;
  suffixAr?: string;
  label: string;
  labelAr: string;
  delay: number;
  rawValue?: string;
}

const STATS: StatConfig[] = [
  { target: 100, prefix: "+", suffix: "K", suffixAr: " ألف", label: "Clients", labelAr: "عضو ومشترك", delay: 0.05 },
  { target: 80, label: "Expert trainers", labelAr: "مدرباً خبيراً", delay: 0.1 },
  { target: 10, label: "Branches", labelAr: "فروع بالشرقية", delay: 0.15 },
  { target: 30, label: "Years of experience", labelAr: "عاماً من الخبرة", delay: 0.2 },
];

const CAROUSEL_SLIDES = [
  {
    src: "/images/powergym/carousel/slide-1.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym champions in front of Power Gym 24 Hours flagship hall",
  },
  {
    src: "/images/powergym/carousel/slide-2.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym athlete training on leg press machine",
  },
  {
    src: "/images/powergym/carousel/slide-3.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym athlete and rowing machines training hall",
  },
];

const SLIDE_GAP = 32;
const CAROUSEL_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 40,
  mass: 1,
};

function springDelay(delay: number) {
  return {
    type: "spring" as const,
    stiffness: 100,
    damping: 30,
    mass: 1,
    delay,
  };
}

function parseStatValue(raw: string): { prefix: string; target: number | null; suffix: string } {
  const match = raw.match(/^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { prefix: "", target: null, suffix: raw };
  const num = Number(match[2]);
  if (!Number.isFinite(num)) return { prefix: "", target: null, suffix: raw };
  return { prefix: match[1] ?? "", target: num, suffix: match[3] ?? "" };
}

function StatItem({
  stat,
  active,
  prefersReduced,
  isAr,
}: {
  stat: StatConfig;
  active: boolean;
  prefersReduced: boolean | null;
  isAr: boolean;
}) {
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced || !active || hasAnimatedRef.current || stat.rawValue) return;
    hasAnimatedRef.current = true;

    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * stat.target));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, prefersReduced, stat.target, stat.rawValue]);

  const displayCount = prefersReduced ? stat.target : count;
  const suffix = isAr ? stat.suffixAr ?? stat.suffix ?? "" : stat.suffix ?? "";

  return (
    <motion.div
      className={styles.statItem}
      data-sk-focus="items"
      initial={prefersReduced ? false : { opacity: 0, x: isAr ? 64 : -64 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 60,
        mass: 1,
        delay: stat.delay,
      }}
    >
      <div className={styles.statNumber}>
        {stat.rawValue ? (
          <span className="ltr-isolate">{stat.rawValue}</span>
        ) : (
          <>
            <span className="ltr-isolate">
              {stat.prefix ?? ""}
              {displayCount}
            </span>
            {suffix}
          </>
        )}
      </div>
      <p className={styles.statLabel}>{isAr ? stat.labelAr : stat.label}</p>
    </motion.div>
  );
}

interface FeatureSectionData {
  headingLine1?: string;
  headingLine2?: string;
  subtext?: string;
  stats?: Array<{ value?: string; label?: string }>;
  slides?: Array<{ src?: string; alt?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function FeatureOneSection() {
  const { isAr, t } = useLanguage();
  const sec = useSectionData<FeatureSectionData>();
  const prefersReduced = useReducedMotion();
  const externalMotion = useIsExternalMotion();
  const skipEntrance = Boolean(prefersReduced || externalMotion);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.1 });

  const carouselRef = useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = useState(1080);
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const line1 = str(sec.headingLine1) ?? t("دعنا نصنع فارقاً حقيقياً", "Let's us Transform Your");
  const line2 = str(sec.headingLine2) ?? t("في رحلتك الرياضية", "Fitness Journey");
  const subtextText =
    str(sec.subtext) ??
    t(
      "منظومة لياقة بدنية رائدة في المملكة العربية السعودية، بخبرة تمتد لثلاثين عاماً وثقة أكثر من 100,000 عضو ومشترك.",
      "We are a leading fitness system in Saudi Arabia, with 30 years of experience in the fitness industry and trusted by over 100.000 customers."
    );

  const activeStats: StatConfig[] =
    Array.isArray(sec.stats) && sec.stats.length > 0
      ? sec.stats.map((item, idx) => {
          const val = str(item.value) ?? "0";
          const parsed = parseStatValue(val);
          const lbl = str(item.label) ?? "Metric";
          if (parsed.target === null) {
            return {
              target: 0,
              rawValue: val,
              label: lbl,
              labelAr: lbl,
              delay: 0.05 * (idx + 1),
            };
          }
          return {
            target: parsed.target,
            prefix: parsed.prefix,
            suffix: parsed.suffix,
            suffixAr: parsed.suffix,
            label: lbl,
            labelAr: lbl,
            delay: 0.05 * (idx + 1),
          };
        })
      : STATS;

  const activeSlides =
    Array.isArray(sec.slides) && sec.slides.length > 0
      ? sec.slides.map((s, idx) => ({
          src: str(s.src) ?? `/images/powergym/carousel/slide-${(idx % 3) + 1}.jpg`,
          width: 2000,
          height: 1125,
          alt: str(s.alt) ?? `Facility Slide ${idx + 1}`,
        }))
      : CAROUSEL_SLIDES;

  const count = activeSlides.length;
  const activeIndex = ((virtualIndex % count) + count) % count;

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.offsetWidth > 0) {
        setSlideWidth(el.offsetWidth);
      }
    };
    updateWidth();

    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const step = useCallback((delta: number) => {
    setVirtualIndex((prev) => prev + delta);
  }, []);

  const goToSlide = useCallback(
    (targetIdx: number) => {
      const diff = targetIdx - activeIndex;
      if (diff === 0) return;
      setVirtualIndex((prev) => prev + diff);
    },
    [activeIndex]
  );

  // Auto-advance every 5 seconds unless hovered or reduced motion
  useEffect(() => {
    if (prefersReduced || hovered || count <= 1) return;
    const timer = setInterval(() => {
      setVirtualIndex((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, [prefersReduced, hovered, count]);

  const slotOffsets = [-2, -1, 0, 1, 2];

  const statPairs: StatConfig[][] = [];
  for (let i = 0; i < activeStats.length; i += 2) {
    statPairs.push(activeStats.slice(i, i + 2));
  }

  return (
    <section
      id="feature-1"
      className={styles.section}
      aria-label={t("إحصائيات ومعرض الصالات", "Fitness journey stats and facility gallery")}
    >
      <div className={styles.headerBlock} data-sk-focus="text">
        <motion.h2
          className={styles.heading}
          initial={skipEntrance ? false : { opacity: 0, y: 24 }}
          whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={skipEntrance ? { duration: 0 } : springDelay(0.1)}
        >
          <AnimatedWords key={line1} text={line1} startDelay={60} stepMs={55} />
          <br />
          <AnimatedWords key={line2} text={line2} startDelay={220} stepMs={55} />
        </motion.h2>

        <motion.p
          className={styles.subtext}
          initial={skipEntrance ? false : { opacity: 0, y: 24 }}
          whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={skipEntrance ? { duration: 0 } : springDelay(0.2)}
        >
          <AnimatedWords
            key={subtextText}
            text={subtextText}
            startDelay={280}
            stepMs={18}
          />
        </motion.p>
      </div>

      {/* Counters */}
      <div className={styles.statsRow} ref={statsRef} data-sk-focus="items">
        {statPairs.map((pair, pIdx) => (
          <div key={pIdx} className={styles.statsPair}>
            {pair.map((stat, sIdx) => (
              <StatItem
                key={`${pIdx}-${sIdx}-${stat.label}-${stat.target}-${stat.rawValue ?? ""}`}
                stat={stat}
                active={statsInView}
                prefersReduced={skipEntrance}
                isAr={isAr}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Infinite Carousel with Peeking Side Slides */}
      <motion.div
        ref={carouselRef}
        dir="ltr"
        data-sk-focus="media"
        className={styles.carouselViewport}
        initial={skipEntrance ? false : { opacity: 0, y: 24 }}
        whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={skipEntrance ? { duration: 0 } : springDelay(0.2)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-roledescription="carousel"
        aria-label={t("معرض الصالات", "Facility gallery")}
      >
        <div className={styles.slidesTrack}>
          {slotOffsets.map((offset) => {
            const k = virtualIndex + offset;
            const slideIdx = ((k % count) + count) % count;
            const slide = activeSlides[slideIdx];
            const isActive = offset === 0;
            const scaleShift =
              offset < 0
                ? slideWidth * 0.1
                : offset > 0
                  ? -slideWidth * 0.1
                  : 0;
            const targetX = offset * (slideWidth + SLIDE_GAP) + scaleShift;

            return (
              <motion.div
                key={k}
                className={styles.slideItem}
                initial={false}
                animate={{
                  x: targetX,
                  scale: isActive ? 1 : 0.8,
                  opacity: isActive ? 1 : 0.5,
                }}
                transition={
                  prefersReduced ? { duration: 0 } : CAROUSEL_SPRING
                }
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50 || info.velocity.x < -250) {
                    step(1);
                  } else if (info.offset.x > 50 || info.velocity.x > 250) {
                    step(-1);
                  }
                }}
                aria-hidden={!isActive}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className={styles.slideImage}
                  loading={slideIdx === 0 ? "eager" : "lazy"}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Arrow Controls (Desktop & Tablet) */}
        <div className={styles.arrowsLayer}>
          <motion.button
            type="button"
            className={styles.arrowBtn}
            onClick={() => step(-1)}
            aria-label="Previous"
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15 }}
          >
            <Image
              src="/icons/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg"
              alt="Back Arrow"
              width={40}
              height={40}
              unoptimized
            />
          </motion.button>

          <motion.button
            type="button"
            className={styles.arrowBtn}
            onClick={() => step(1)}
            aria-label="Next"
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15 }}
          >
            <Image
              src="/icons/11KSGbIZoRSg4pjdnUoif6MKHI.svg"
              alt="Next Arrow"
              width={40}
              height={40}
              unoptimized
            />
          </motion.button>
        </div>

        {/* Pagination Dots */}
        <div className={styles.dotsContainer} role="tablist" aria-label="Slide indicators">
          {activeSlides.map((slide, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={`${slide.src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Slide ${idx + 1}`}
                className={styles.dotButton}
                onClick={() => goToSlide(idx)}
              >
                <span
                  className={`${styles.dotCircle} ${selected ? styles.dotActive : ""}`}
                />
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
