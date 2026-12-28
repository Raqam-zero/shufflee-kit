"use client";

import React from "react";

interface AnimatedWordsProps {
  text: string;
  className?: string;
  wordClassName?: string;
  startDelay?: number;
  stepMs?: number;
}

/**
 * Splits text into individual words (.sk-word) with CSS custom property
 * --sk-word-delay so every Text Animation preset reveals words one-by-one.
 */
export function AnimatedWords({
  text,
  className = "",
  wordClassName = "",
  startDelay = 60,
  stepMs = 55,
}: AnimatedWordsProps) {
  const words = text.trim().split(/\s+/).filter(Boolean);

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span
            className={`sk-word ${wordClassName}`}
            style={
              {
                "--sk-word-delay": `${startDelay + idx * stepMs}ms`,
              } as React.CSSProperties
            }
          >
            {word}
          </span>
          {idx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}
