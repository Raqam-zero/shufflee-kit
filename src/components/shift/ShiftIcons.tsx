import React from "react";

interface IconProps {
  className?: string;
}

/**
 * Exact right-arrow SVG extracted from shift-gym.framer.website (#1175957644).
 */
export function ArrowRightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 0 0 L 14 0"
        fill="transparent"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        transform="translate(5 12)"
      />
      <path
        d="M 0 0 L 7 7 L 0 14"
        fill="transparent"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        transform="translate(12 5)"
      />
    </svg>
  );
}

/**
 * Exact select chevron-down SVG extracted from shift-gym.framer.website.
 */
export function ChevronDownIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 3.5 6 L 8 10.5 L 12.5 6"
        fill="transparent"
        strokeWidth="1.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
