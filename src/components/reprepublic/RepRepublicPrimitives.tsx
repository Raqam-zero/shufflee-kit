"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ASSETS, type MediaAsset } from "./repRepublicData";
import {
  BoxingGloveIcon,
  BrandMarkSmallIcon,
  DumbbellDuotoneIcon,
  StarDuotoneIcon,
  ThunderIcon,
} from "./RepRepublicIcons";
import { useCanvasScroll } from "@/components/canvas/CanvasScrollContext";
import styles from "./RepRepublic.module.css";

interface RrRollingButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  role?: "primary" | "secondary" | "tertiary" | "header";
  className?: string;
  onClick?: () => void;
}

export function RrRollingButton({
  children,
  variant = "primary",
  role,
  className = "",
  onClick,
}: RrRollingButtonProps) {
  let variantStyle: React.CSSProperties;

  if (variant === "primary") {
    variantStyle = {
      backgroundColor: "var(--color-btn-bg, var(--color-accent, #ff4400))",
      color: "var(--color-btn-text, var(--color-accent-contrast, #090909))",
      borderColor: "transparent",
    };
  } else if (variant === "dark") {
    variantStyle = {
      backgroundColor: "var(--color-bg, #090909)",
      color: "var(--color-text, #fff569)",
      borderColor: "var(--color-border, rgba(255,255,255,0.22))",
    };
  } else {
    variantStyle = {
      backgroundColor: "var(--color-surface, #1e1e1e)",
      color: "var(--color-text, #fff569)",
      borderColor: "var(--color-border, rgba(255,255,255,0.18))",
    };
  }

  const btnRole = role ?? (variant === "primary" ? "primary" : "secondary");

  return (
    <button
      type="button"
      onClick={onClick}
      data-sk-btn={btnRole}
      style={{
        ...variantStyle,
        borderRadius: "var(--btn-radius, 8px)",
      }}
      className={`${styles.rrRollGroup} ${styles.rrPill} inline-flex items-center justify-center border px-6 py-3 text-[15px] font-medium tracking-[-0.01em] transition-opacity duration-200 hover:opacity-95 cursor-pointer select-none ${className}`}
    >
      <span className={`${styles.rrRoll} h-[1.25em]`}>
        <span className={styles.rrRollInner}>{children}</span>
        <span className={styles.rrRollClone} aria-hidden="true">
          {children}
        </span>
      </span>
    </button>
  );
}

export function RrRollingNavLink({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <button
      type="button"
      style={style}
      className={`${styles.rrRollGroup} inline-flex items-center justify-center text-[15px] font-medium tracking-[-0.01em] transition-opacity cursor-pointer ${className}`}
    >
      <span className={`${styles.rrRoll} h-[1.35em]`}>
        <span className={styles.rrRollInner}>{children}</span>
        <span className={styles.rrRollClone} aria-hidden="true">
          {children}
        </span>
      </span>
    </button>
  );
}

export function RrCeoCard({
  label = "Talk to CEO",
  variant = "surface",
  className = "",
}: {
  label?: "Talk to CEO" | "Ask CEO";
  variant?: "surface" | "dark" | "accent";
  className?: string;
}) {
  const containerStyle: React.CSSProperties =
    variant === "accent"
      ? {
          backgroundColor: "var(--color-accent, #fff569)",
          color: "var(--color-accent-contrast, #090909)",
          borderColor: "transparent",
        }
      : variant === "dark"
        ? {
            backgroundColor: "var(--color-bg, #090909)",
            color: "var(--color-text, #f5f5f0)",
            borderColor: "var(--color-border, rgba(255,255,255,0.16))",
          }
        : {
            backgroundColor: "var(--color-surface, #ffffff)",
            color: "var(--color-text, #090909)",
            borderColor: "var(--color-border, rgba(255,255,255,0.14))",
          };

  return (
    <div
      style={{
        ...containerStyle,
        borderRadius: "min(var(--radius, 8px), 10px)",
      }}
      className={`${styles.rrRollGroup} ${styles.rrCard} inline-flex items-center gap-3.5 border p-2 pr-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[6px]">
        <Image
          src={ASSETS.ceoAvatar.src}
          alt={ASSETS.ceoAvatar.alt}
          width={ASSETS.ceoAvatar.width}
          height={ASSETS.ceoAvatar.height}
          loading="eager"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex min-w-[132px] flex-col justify-between py-0.5">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[15px] font-medium leading-tight tracking-[-0.01em]">
            {label}
          </span>
          <span className={`${styles.rrRoll} h-[19px] w-[19px] shrink-0`}>
            <span className={styles.rrRollInner}>
              <BrandMarkSmallIcon className="h-[19px] w-[19px]" />
            </span>
            <span className={styles.rrRollClone} aria-hidden="true">
              <BrandMarkSmallIcon className="h-[19px] w-[19px]" />
            </span>
          </span>
        </div>
        <div className="mt-2.5 text-[12px] font-medium leading-[1.3] opacity-75">
          <div>Alicia J.</div>
          <div>CEO, ACE-CPT</div>
        </div>
      </div>
    </div>
  );
}

const ORANGE_PHRASES = [
  { text: "PUSH YOUR LIMITS", icon: "thunder" as const },
  { text: "SHOW UP  •  LIFT  •  REPEAT", icon: "dumbbell" as const },
  { text: "JOIN THE REPUBLIC", icon: "boxing" as const },
];

export function RrOrangeTicker({ inverted = false }: { inverted?: boolean }) {
  const repeated = [...ORANGE_PHRASES, ...ORANGE_PHRASES, ...ORANGE_PHRASES, ...ORANGE_PHRASES];

  const barStyle: React.CSSProperties = inverted
    ? {
        backgroundColor: "var(--color-surface, #1e1e1e)",
        color: "var(--color-accent, #fff569)",
        borderColor: "var(--color-border, rgba(255,255,255,0.12))",
      }
    : {
        backgroundColor: "var(--color-accent, #ff4400)",
        color: "var(--color-accent-contrast, #090909)",
        borderColor: "transparent",
      };

  return (
    <div
      style={barStyle}
      className="relative z-[7] w-full overflow-hidden border-y"
      aria-label="Rep Republic motto ticker"
    >
      <div className={`${styles.rrMarqueeTrack} flex h-16 items-center`}>
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {repeated.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span
                  className={`${styles.rrDisplay} whitespace-nowrap px-7 text-[20px] font-semibold uppercase leading-none tracking-[-0.02em]`}
                >
                  {item.text}
                </span>
                <span className="flex shrink-0 items-center justify-center">
                  {item.icon === "thunder" && <ThunderIcon className="h-[34px] w-[34px]" />}
                  {item.icon === "dumbbell" && <DumbbellDuotoneIcon className="h-[34px] w-[34px]" />}
                  {item.icon === "boxing" && <BoxingGloveIcon className="h-[34px] w-[34px]" />}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const TRIAL_PHRASES = [
  { text: "FREE 3-DAY TRIAL - NO CARD NEEDED", icon: "star" as const },
  { text: "ONLY 12 SPOTS LEFT", icon: "dumbbell" as const },
];

export function RrYellowTrialTicker() {
  const repeated = [...TRIAL_PHRASES, ...TRIAL_PHRASES, ...TRIAL_PHRASES, ...TRIAL_PHRASES];

  return (
    <div
      style={{
        backgroundColor: "var(--color-bg, #090909)",
        color: "var(--color-text, #f5f5f0)",
        borderColor: "var(--color-border, rgba(255,255,255,0.14))",
      }}
      className="relative w-full overflow-hidden border-t"
      aria-label="Free 3-day trial announcement"
    >
      <div className={`${styles.rrMarqueeTrackReverse} flex h-16 items-center`}>
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {repeated.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span
                  className={`${styles.rrDisplay} whitespace-nowrap px-7 text-[20px] font-semibold uppercase leading-none tracking-[-0.02em]`}
                >
                  {item.text}
                </span>
                <span
                  style={{ color: "var(--color-accent, #ff4400)" }}
                  className="flex shrink-0 items-center justify-center"
                >
                  {item.icon === "star" ? (
                    <StarDuotoneIcon className="h-[34px] w-[34px]" />
                  ) : (
                    <DumbbellDuotoneIcon className="h-[34px] w-[34px]" />
                  )}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RrCountUpStat({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(value);
  const elRef = useRef<HTMLSpanElement>(null);
  const { scrollContainerRef } = useCanvasScroll();

  useEffect(() => {
    if (target === null) return;
    const el = elRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const startCount = () => {
      const duration = 900;
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        setDisplay(`${Math.round(target * eased)}${suffix}`);
        if (elapsed < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startCount();
            observer.disconnect();
            break;
          }
        }
      },
      { root: scrollContainerRef?.current ?? null, threshold: 0.1 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, suffix, value, scrollContainerRef]);

  return <span ref={elRef}>{display}</span>;
}

export function useScrollElementProgress(
  ref: React.RefObject<HTMLElement | null>,
  offsetRange = 48
) {
  const { scrollContainerRef } = useCanvasScroll();
  const [state, setState] = useState({ progress: 0.5, offset: 0 });

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const containerEl = scrollContainerRef?.current ?? null;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cRect = containerEl ? containerEl.getBoundingClientRect() : null;
      const vpTop = cRect ? cRect.top : 0;
      const vpHeight = cRect ? cRect.height : window.innerHeight || 900;
      const raw = (vpTop + vpHeight - rect.top) / Math.max(1, vpHeight + rect.height);
      const progress = Math.max(0, Math.min(1, raw));
      const offset = (progress - 0.5) * offsetRange;
      setState({ progress, offset });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    const target: EventTarget = containerEl ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [ref, offsetRange, scrollContainerRef]);

  return state;
}

export function RrVisualBreakImage({
  image,
  className = "",
}: {
  image: MediaAsset;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { offset } = useScrollElementProgress(containerRef, 56);

  return (
    <div
      ref={containerRef}
      className={`relative h-[380px] w-full overflow-hidden bg-[#090909] ${className}`}
    >
      <div
        className="h-full w-full will-change-transform"
        style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.14)` }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="eager"
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(9,9,9,0.22) 0%, rgba(9,9,9,0.08) 50%, rgba(9,9,9,0.34) 100%)",
        }}
      />
    </div>
  );
}

export function RrVisualBreakVideo({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { offset } = useScrollElementProgress(containerRef, 48);

  return (
    <div
      ref={containerRef}
      aria-label={label}
      className="relative h-[360px] w-full overflow-hidden bg-[#090909]"
    >
      <div
        className="h-full w-full will-change-transform"
        style={{ transform: `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.14)` }}
      >
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  );
}
