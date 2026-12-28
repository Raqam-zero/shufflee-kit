"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimationPreset } from "@/types/shufflekit";

interface MotionWrapperProps {
  preset: AnimationPreset;
  replayKey: number;
  immediate?: boolean;
  children: React.ReactNode;
}

export function MotionWrapper({
  preset,
  replayKey,
  immediate = false,
  children,
}: MotionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }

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

    let rafId = 0;
    const reveal = () => {
      rafId = requestAnimationFrame(() => {
        setVisible(true);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0 }
    );

    const startTimer = setTimeout(() => {
      observer.observe(el);
      // Fallback for CSS-scaled editor viewports where element is already in view
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
        reveal();
        observer.disconnect();
      }
    }, 40);

    return () => {
      clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [preset, replayKey, immediate]);

  return (
    <div
      ref={ref}
      className="sk-motion"
      data-preset={preset}
      data-visible={visible ? "true" : "false"}
    >
      {children}
    </div>
  );
}
