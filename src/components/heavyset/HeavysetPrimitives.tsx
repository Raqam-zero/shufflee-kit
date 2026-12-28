"use client";

import React from "react";
import { ArrowUpRightIcon } from "./HeavysetIcons";
import styles from "./Heavyset.module.css";

export type HsPillVariant = "volt" | "outline-dark" | "orange" | "dark" | "bone";

interface HsPillButtonProps {
  children: React.ReactNode;
  variant?: HsPillVariant;
  className?: string;
  fullWidth?: boolean;
  onClick?: () => void;
}

export function HsPillButton({
  children,
  variant = "volt",
  className = "",
  fullWidth = false,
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

  return (
    <button
      type="button"
      onClick={onClick}
      style={containerStyle}
      className={`${styles.hsPill} group inline-flex items-center justify-between gap-3 rounded-full pl-5 pr-2 py-2 text-[15px] leading-[18px] font-semibold tracking-[-0.01em] transition-all duration-200 cursor-pointer select-none ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      <span>{children}</span>
      <span
        style={circleStyle}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200"
      >
        <ArrowUpRightIcon
          size={15}
          strokeWidth={1.8}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </button>
  );
}
