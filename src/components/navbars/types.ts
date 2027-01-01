"use client";

import { useEffect, useState } from "react";
import type React from "react";

export interface NavbarNavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  brandName?: string;
  ctaLabel?: string;
  ctaHref?: string;
  logoImage?: string;
  avatarImage?: string;
  navLinks?: NavbarNavItem[];
  announcementText?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  badgeText?: string;
  menuLabel?: string;
  unified?: boolean;
}

export function useNavbarScrolled(
  scrollContainerRef?: React.RefObject<HTMLElement | null>,
  threshold = 12
): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const target = scrollContainerRef?.current ?? null;

    const readScrollTop = (): number => {
      if (target) return target.scrollTop;
      if (typeof window !== "undefined") return window.scrollY;
      return 0;
    };

    const handleScroll = () => {
      setScrolled(readScrollTop() > threshold);
    };

    handleScroll();

    if (target) {
      target.addEventListener("scroll", handleScroll, { passive: true });
      return () => target.removeEventListener("scroll", handleScroll);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollContainerRef, threshold]);

  return scrolled;
}
