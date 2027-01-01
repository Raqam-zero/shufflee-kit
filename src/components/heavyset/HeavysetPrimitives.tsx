"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "./HeavysetIcons";
import styles from "./Heavyset.module.css";

export type HsPillVariant = "volt" | "outline-dark" | "orange" | "dark" | "bone" | "tertiary";

interface HsPillButtonProps {
  children: React.ReactNode;
  variant?: HsPillVariant;
  className?: string;
  style?: React.CSSProperties;
  fullWidth?: boolean;
  href?: string;
  onClick?: () => void;
}

export function HsPillButton({
  children,
  variant = "volt",
  className = "",
  style,
  fullWidth = false,
  href,
  onClick,
}: HsPillButtonProps) {
  let containerStyle: React.CSSProperties;
  let circleStyle: React.CSSProperties;

  if (variant === "volt") {
    containerStyle = {
      backgroundColor: "var(--color-btn-bg, var(--color-accent, #c6ff00))",
      color: "var(--color-btn-text, var(--color-accent-contrast, #0a0a0a))",
      border: "1px solid transparent",
    };
    circleStyle = {
      backgroundColor: "var(--color-btn-text, var(--color-accent-contrast, #0a0a0a))",
      color: "var(--color-btn-bg, var(--color-accent, #c6ff00))",
    };
  } else if (variant === "orange") {
    containerStyle = {
      backgroundColor: "#ff4f1a",
      color: "#0a0a0a",
      border: "1px solid transparent",
    };
    circleStyle = {
      backgroundColor: "#0a0a0a",
      color: "#ff4f1a",
    };
  } else if (variant === "dark") {
    containerStyle = {
      backgroundColor: "var(--color-bg, #0a0a0a)",
      color: "var(--color-text, #f5f5f0)",
      border: "1px solid transparent",
    };
    circleStyle = {
      backgroundColor: "var(--color-btn-bg, var(--color-accent, #c6ff00))",
      color: "var(--color-btn-text, var(--color-accent-contrast, #0a0a0a))",
    };
  } else if (variant === "bone") {
    containerStyle = {
      backgroundColor: "#f5f5f0",
      color: "#0a0a0a",
      border: "1px solid transparent",
    };
    circleStyle = {
      backgroundColor: "#0a0a0a",
      color: "#f5f5f0",
    };
  } else {
    containerStyle = {
      backgroundColor: "transparent",
      color: "var(--color-text, #f5f5f0)",
      border: "1px solid var(--color-border, rgba(245, 245, 240, 0.22))",
    };
    circleStyle = {
      backgroundColor: "var(--color-text, #f5f5f0)",
      color: "var(--color-bg, #0a0a0a)",
    };
  }

  const btnRole =
    variant === "volt" || variant === "orange"
      ? "primary"
      : variant === "tertiary"
      ? "tertiary"
      : "secondary";

  const sharedClasses = `${styles.hsPill} group inline-flex items-center justify-between gap-3 rounded-full pl-5 pr-2 py-2 text-[15px] leading-[18px] font-semibold tracking-[-0.01em] transition-all duration-200 cursor-pointer select-none ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  const innerContent = (
    <>
      <span>{children}</span>
      <span
        data-sk-btn-badge=""
        style={circleStyle}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200"
      >
        <ArrowUpRightIcon
          size={15}
          strokeWidth={1.8}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </>
  );

  if (href && !onClick) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        data-sk-btn={btnRole}
        style={{ ...containerStyle, ...style }}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      data-sk-btn={btnRole}
      style={{ ...containerStyle, ...style }}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
}

/**
 * Exact 96x96 acid-lime circular "LET'S GO" cursor follower from Heavyset.
 * Active on interactive live preview when pointer enters the section (disabled inside pointer-events: none editor canvas).
 */
export function HsLetsGoCursorZone({
  children,
  label = "LET'S GO",
}: {
  children: React.ReactNode;
  label?: string;
}) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [overInteractive, setOverInteractive] = useState(false);

  const target = useRef({ x: -200, y: -200 });
  const current = useRef({ x: -200, y: -200 });
  const hasMoved = useRef(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    let rafId = 0;

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.18;
      current.current.y += (target.current.y - current.current.y) * 0.18;
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${current.current.x - 48}px, ${current.current.y - 48}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handleMove = (e: MouseEvent) => {
      const zone = zoneRef.current;
      if (!zone) return;
      if (window.getComputedStyle(zone).pointerEvents === "none") {
        setActive(false);
        return;
      }

      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!hasMoved.current) {
        current.current.x = e.clientX;
        current.current.y = e.clientY;
        hasMoved.current = true;
      }

      const rect = zone.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      setActive(inside);

      if (inside && e.target instanceof Element) {
        const interactive = Boolean(
          e.target.closest("a, button, input, textarea, select, [role='button']")
        );
        setOverInteractive(interactive);
      } else {
        setOverInteractive(false);
      }
    };

    const handleLeave = () => {
      setActive(false);
      setOverInteractive(false);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const visible = active && !overInteractive;

  return (
    <div ref={zoneRef} className="relative">
      {children}

      <div
        ref={badgeRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] hidden md:flex h-[96px] w-[96px] items-center justify-center rounded-full shadow-[0_12px_32px_rgba(0,0,0,0.4)] will-change-transform"
        style={{
          backgroundColor: "var(--color-accent, #c6ff00)",
          opacity: visible ? 1 : 0,
          transition: "opacity 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <span
          className="text-[13px] leading-none font-extrabold tracking-[-0.02em] text-center whitespace-nowrap select-none"
          style={{
            fontFamily: "var(--font-heading, var(--font-unbounded), sans-serif)",
            color: "var(--color-accent-contrast, #0a0a0a)",
            transform: visible ? "scale(1)" : "scale(0.65)",
            transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
