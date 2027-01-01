"use client";

import React, { useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData } from "@/context/SiteConfigContext";
import { useIsExternalMotion } from "@/components/sections/MotionWrapper";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./OurServices.module.css";

interface ServiceItem {
  id: string;
  label: string;
  labelAr: string;
  href: string;
  src: string;
  mobileSrc?: string;
  width: number;
  height: number;
  mobileWidth?: number;
  mobileHeight?: number;
  objectPosition?: string;
  delay: number;
}

const SERVICES: ServiceItem[] = [
  {
    id: "service-gym",
    label: "GYM",
    labelAr: "الجيم",
    href: "/gym",
    src: "/images/powergym/services/service-gym.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.25,
  },
  {
    id: "service-yoga",
    label: "AEROBICS",
    labelAr: "الأيروبكس",
    href: "/yoga",
    src: "/images/powergym/services/service-aerobics.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.3,
  },
  {
    id: "service-kickfit",
    label: "CROSSFIT",
    labelAr: "كروس فت",
    href: "/kickfit",
    src: "/images/powergym/services/service-crossfit.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.35,
  },
  {
    id: "service-group-x",
    label: "GROUP X",
    labelAr: "الحصص الجماعية",
    href: "/group-x",
    src: "/images/powergym/services/service-groupx.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.4,
  },
  {
    id: "service-swimming",
    label: "SWIMMING",
    labelAr: "المسبح",
    href: "/swimming",
    src: "/images/powergym/services/service-swimming.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.45,
  },
  {
    id: "service-cardio",
    label: "CARDIO",
    labelAr: "الكارديو",
    href: "/gym",
    src: "/images/powergym/services/service-cardio.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.5,
  },
  {
    id: "service-jacuzzi",
    label: "JACUZZI",
    labelAr: "الجاكوزي",
    href: "/swimming",
    src: "/images/powergym/services/service-jacuzzi.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.55,
  },
  {
    id: "service-massage",
    label: "MASSAGE",
    labelAr: "المساج",
    href: "/contact-us",
    src: "/images/powergym/services/service-massage.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.6,
  },
  {
    id: "service-inbody",
    label: "INBODY",
    labelAr: "فحص InBody",
    href: "/gym",
    src: "/images/powergym/services/service-inbody.jpg",
    width: 1099,
    height: 2000,
    objectPosition: "50% 50%",
    delay: 0.65,
  },
];

const VISIBLE_COUNT = 5;
const MAX_OFFSET = SERVICES.length - VISIBLE_COUNT;

function springDelay(delay: number) {
  return {
    type: "spring" as const,
    stiffness: 100,
    damping: 30,
    mass: 1,
    delay,
  };
}

function ServiceColumn({
  service,
  isAr,
  prefersReduced,
  skipEntrance,
  isHovered,
  isDimmed,
  mobileCollapsed,
  forceVisible,
  onHoverChange,
  didDragRef,
}: {
  service: ServiceItem;
  isAr: boolean;
  prefersReduced: boolean | null;
  skipEntrance: boolean;
  isHovered: boolean;
  isDimmed: boolean;
  mobileCollapsed: boolean;
  forceVisible: boolean;
  onHoverChange: (id: string | null) => void;
  didDragRef: React.MutableRefObject<boolean>;
}) {

  const renderImage = () => {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={service.src}
        alt={service.label}
        draggable={false}
        className={styles.image}
        style={{
          objectPosition: service.objectPosition ?? "50% 50%",
        }}
      />
    );
  };

  return (
    <motion.div
      id={service.id}
      data-sk-focus="items"
      className={`${styles.columnOuter} ${
        isDimmed ? styles.columnDimmed : ""
      } ${isHovered ? styles.columnActive : ""} ${
        mobileCollapsed ? styles.mobileExtraCollapsed : ""
      }`}
      initial={skipEntrance || prefersReduced ? false : { opacity: 0, y: 24 }}
      animate={forceVisible ? { opacity: 1, y: 0 } : undefined}
      whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={
        skipEntrance
          ? { duration: 0 }
          : forceVisible
            ? { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
            : springDelay(service.delay)
      }
      onMouseEnter={() => onHoverChange(service.id)}
      onMouseLeave={() => onHoverChange(null)}
    >
      <a
        href={service.href}
        className={styles.columnLink}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onClick={(e) => {
          if (didDragRef.current) {
            e.preventDefault();
          }
        }}
      >
        <motion.div
          className={styles.imageWrap}
          animate={{ scale: !prefersReduced && isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderImage()}
        </motion.div>
        <div className={styles.overlay} aria-hidden="true" />
        <span className={styles.label}>{isAr ? service.labelAr : service.label}</span>
      </a>
    </motion.div>
  );
}

interface OurServicesData {
  heading?: string;
  subtext?: string;
  services?: Array<{ id?: string; label?: string; href?: string; src?: string }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function OurServices({ compact = false }: { compact?: boolean }) {
  const { isAr, isRtl, t } = useLanguage();
  const sec = useSectionData<OurServicesData>();
  const prefersReduced = useReducedMotion();
  const externalMotion = useIsExternalMotion();
  const skipEntrance = Boolean(prefersReduced || externalMotion);
  const [offset, setOffset] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [mobileProgress, setMobileProgress] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const wheelLockRef = useRef(false);

  const headingText = str(sec.heading) ?? t("خدماتنا", "Our services");
  const subtextText =
    str(sec.subtext) ??
    t(
      "تقدّم صالات القوة الرياضية خدمات التدريب والاستشفاء وتحليل الجسم المتكاملة لمساعدتك على تحقيق أهدافك الرياضية.",
      "Power Gym offers core training, recovery, and body-analysis services to help you reach your fitness goals."
    );

  const activeServices: ServiceItem[] =
    Array.isArray(sec.services) && sec.services.length > 0
      ? sec.services.map((item, idx) => {
          const lbl = str(item.label) ?? `SERVICE ${idx + 1}`;
          return {
            id: str(item.id) ?? `service-custom-${idx}`,
            label: lbl,
            labelAr: lbl,
            href: str(item.href) ?? "#our-services",
            src: str(item.src) ?? "/images/powergym/services/service-gym.jpg",
            width: 1152,
            height: 2048,
            objectPosition: "50% 50%",
            delay: Math.min(0.65, 0.25 + idx * 0.05),
          };
        })
      : SERVICES;

  const maxOffset = Math.max(0, activeServices.length - VISIBLE_COUNT);
  const clampedOffset = Math.min(offset, maxOffset);

  const isMobileViewport = () =>
    compact || (viewportRef.current ? viewportRef.current.clientWidth <= 809 : false);

  const handleMobileScroll = () => {
    const el = viewportRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setMobileProgress(0);
      return;
    }
    setMobileProgress(Math.max(0, Math.min(1, Math.abs(el.scrollLeft) / maxScroll)));
  };

  const scrollMobileByCard = (dir: -1 | 1) => {
    const el = viewportRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.82);
    const signedStep = isRtl ? -dir * step : dir * step;
    el.scrollBy({ left: signedStep, behavior: "smooth" });
  };

  const handlePrev = () => {
    setOffset((prev) => (prev <= 0 ? maxOffset : prev - 1));
  };

  const handleNext = () => {
    setOffset((prev) => (prev >= maxOffset ? 0 : prev + 1));
  };

  const finishDrag = (endClientX: number) => {
    if (dragStartX.current === null) return;
    const deltaX = endClientX - dragStartX.current;
    const viewportW = viewportRef.current?.clientWidth || 1200;
    const cardW = viewportW / 5;

    if (Math.abs(deltaX) > 12) {
      didDragRef.current = true;
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 160);
    }

    const signedDelta = isRtl ? -deltaX : deltaX;
    const cardsMoved = Math.round(-signedDelta / Math.max(cardW * 0.65, 80));
    if (cardsMoved !== 0) {
      setOffset((prev) => Math.max(0, Math.min(maxOffset, prev + cardsMoved)));
    }

    dragStartX.current = null;
    setDragOffsetPx(0);
    setIsDragging(false);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || isMobileViewport()) return;
    dragStartX.current = e.clientX;
    didDragRef.current = false;
    setIsDragging(true);

    const onWindowMove = (ev: MouseEvent) => {
      if (dragStartX.current === null) return;
      const delta = ev.clientX - dragStartX.current;
      if (Math.abs(delta) > 6) {
        didDragRef.current = true;
      }
      setDragOffsetPx(delta);
    };

    const onWindowUp = (ev: MouseEvent) => {
      window.removeEventListener("mousemove", onWindowMove);
      window.removeEventListener("mouseup", onWindowUp);
      finishDrag(ev.clientX);
    };

    window.addEventListener("mousemove", onWindowMove);
    window.addEventListener("mouseup", onWindowUp);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isMobileViewport()) return;
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) {
      return;
    }
    if (wheelLockRef.current) return;
    wheelLockRef.current = true;
    const forward = isRtl ? e.deltaX < 0 : e.deltaX > 0;
    if (forward) handleNext();
    else handlePrev();
    window.setTimeout(() => {
      wheelLockRef.current = false;
    }, 320);
  };

  const desktopX = isRtl
    ? `calc(${clampedOffset * 20}% + ${dragOffsetPx}px)`
    : `calc(-${clampedOffset * 20}% + ${dragOffsetPx}px)`;

  return (
    <section
      id="our-services"
      className={styles.section}
      aria-label={headingText}
    >
      <div className={styles.headerBlock} data-sk-focus="text">
        <motion.h2
          className={styles.heading}
          initial={skipEntrance ? false : { opacity: 0, y: 24 }}
          whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={skipEntrance ? { duration: 0 } : springDelay(0.1)}
        >
          <AnimatedWords key={headingText} text={headingText} startDelay={60} stepMs={60} />
        </motion.h2>

        <motion.p
          className={styles.subtext}
          initial={skipEntrance ? false : { opacity: 0, y: 24 }}
          whileInView={skipEntrance ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={skipEntrance ? { duration: 0 } : springDelay(0.2)}
        >
          <AnimatedWords
            key={subtextText}
            text={subtextText}
            startDelay={160}
            stepMs={18}
          />
        </motion.p>
      </div>

      <div
        ref={viewportRef}
        className={`${styles.carouselViewport} ${
          isDragging ? styles.carouselDragging : ""
        }`}
        onScroll={handleMobileScroll}
        onDragStart={(e) => e.preventDefault()}
        onMouseDown={handleMouseDown}
        onWheel={handleWheel}
        onMouseLeave={() => {
          setHoveredId(null);
        }}
      >
        <motion.div
          className={styles.columns}
          animate={{ x: desktopX }}
          transition={
            isDragging || prefersReduced
              ? { duration: 0 }
              : { type: "spring", stiffness: 260, damping: 32 }
          }
        >
          {activeServices.map((service) => (
            <ServiceColumn
              key={service.id}
              service={service}
              isAr={isAr}
              prefersReduced={prefersReduced}
              skipEntrance={skipEntrance}
              isHovered={hoveredId === service.id}
              isDimmed={hoveredId !== null && hoveredId !== service.id}
              mobileCollapsed={false}
              forceVisible={false}
              onHoverChange={setHoveredId}
              didDragRef={didDragRef}
            />
          ))}
        </motion.div>

        <div className={styles.arrowsLayer}>
          <button
            type="button"
            onClick={handlePrev}
            className={styles.arrowBtn}
            aria-label={t("الخدمات السابقة", "Previous services")}
          >
            {isRtl ? (
              <ChevronRight size={24} strokeWidth={2} />
            ) : (
              <ChevronLeft size={24} strokeWidth={2} />
            )}
          </button>
          <button
            type="button"
            onClick={handleNext}
            className={styles.arrowBtn}
            aria-label={t("الخدمات التالية", "Next services")}
          >
            {isRtl ? (
              <ChevronLeft size={24} strokeWidth={2} />
            ) : (
              <ChevronRight size={24} strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile-only horizontal slider progress bar + prev/next arrows (native RTL in Arabic) */}
      <div className={styles.mobileSliderControls}>
        <div className={styles.mobileProgressTrack} aria-hidden="true">
          <div
            className={styles.mobileProgressFill}
            style={{ width: `${Math.max(14, Math.round(mobileProgress * 100))}%` }}
          />
        </div>
        <div className={styles.mobileArrowGroup}>
          <button
            type="button"
            onClick={() => scrollMobileByCard(-1)}
            className={styles.mobileArrowBtn}
            aria-label={t("الخدمة السابقة", "Previous service")}
          >
            {isRtl ? (
              <ChevronRight size={18} strokeWidth={2} />
            ) : (
              <ChevronLeft size={18} strokeWidth={2} />
            )}
          </button>
          <button
            type="button"
            onClick={() => scrollMobileByCard(1)}
            className={styles.mobileArrowBtn}
            aria-label={t("الخدمة التالية", "Next service")}
          >
            {isRtl ? (
              <ChevronLeft size={18} strokeWidth={2} />
            ) : (
              <ChevronRight size={18} strokeWidth={2} />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
