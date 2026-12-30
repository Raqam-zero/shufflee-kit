"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { StrongXAnimationId } from "@/types/shufflekit";
import { useCanvasScroll } from "@/components/canvas/CanvasScrollContext";

const ExternalMotionContext = createContext(false);

export function useIsExternalMotion() {
  return useContext(ExternalMotionContext);
}

interface MotionWrapperProps {
  textAnimation: StrongXAnimationId;
  elementsAnimation: StrongXAnimationId;
  sectionAnimation: StrongXAnimationId;
  replayKey: number;
  immediate?: boolean;
  opaqueShell?: boolean;
  overlaidRole?: "header" | "hero";
  allowSectionGap?: boolean;
  density?: "compact" | "normal" | "spacious";
  sectionCategory?: string;
  id?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function MotionWrapper({
  textAnimation,
  elementsAnimation,
  sectionAnimation,
  replayKey,
  immediate = false,
  opaqueShell = false,
  overlaidRole,
  allowSectionGap = false,
  density = "normal",
  sectionCategory,
  id,
  style,
  children,
}: MotionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollContainerRef } = useCanvasScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const el = ref.current;
    if (!el) return;

    const rootEl = scrollContainerRef?.current ?? null;
    let raf1 = 0;
    let raf2 = 0;
    let observer: IntersectionObserver | null = null;

    const triggerReveal = () => {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    };

    const isIntersectingNow = () => {
      const rect = el.getBoundingClientRect();
      if (rootEl) {
        const rootRect = rootEl.getBoundingClientRect();
        return rect.top < rootRect.bottom + 80 && rect.bottom > rootRect.top - 80;
      }
      return rect.top < window.innerHeight + 80 && rect.bottom > -80;
    };

    const startTimer = window.setTimeout(() => {
      if (immediate || isIntersectingNow()) {
        triggerReveal();
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            triggerReveal();
            observer?.disconnect();
          }
        },
        {
          root: rootEl,
          rootMargin: "80px 0px",
          threshold: 0,
        }
      );
      observer.observe(el);
    }, 24);

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      observer?.disconnect();
    };
  }, [textAnimation, elementsAnimation, sectionAnimation, replayKey, immediate, scrollContainerRef]);

  return (
    <ExternalMotionContext.Provider value={true}>
      <div
        ref={ref}
        id={id}
        key={`${replayKey}-${textAnimation}-${elementsAnimation}-${sectionAnimation}`}
        style={style}
        className="sk-motion"
        data-text-anim={textAnimation}
        data-elements-anim={elementsAnimation}
        data-section-anim={sectionAnimation}
        data-opaque-shell={opaqueShell ? "true" : undefined}
        data-sk-overlaid-header={overlaidRole === "header" ? "true" : undefined}
        data-sk-overlaid-hero={overlaidRole === "hero" ? "true" : undefined}
        data-sk-gap-eligible={allowSectionGap ? "true" : undefined}
        data-sk-density={density}
        data-sk-section-cat={sectionCategory}
        data-visible={visible ? "true" : "false"}
      >
        <React.Fragment key={replayKey}>{children}</React.Fragment>
      </div>
    </ExternalMotionContext.Provider>
  );
}
