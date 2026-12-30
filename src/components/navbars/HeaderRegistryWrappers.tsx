"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import styles from "./HeaderWrapper.module.css";
import { Navbar01 } from "./Navbar01";
import { Navbar02 } from "./Navbar02";
import { Navbar03 } from "./Navbar03";
import { Navbar04 } from "./Navbar04";
import { Navbar05 } from "./Navbar05";
import { Navbar06 } from "./Navbar06";
import { Navbar07 } from "./Navbar07";
import { Navbar08 } from "./Navbar08";
import { Navbar09 } from "./Navbar09";
import { Navbar10 } from "./Navbar10";
import { Navbar11 } from "./Navbar11";
import { Navbar12 } from "./Navbar12";
import { Navbar13 } from "./Navbar13";
import { Navbar14 } from "./Navbar14";
import { Navbar15 } from "./Navbar15";

function useUnifiedBrandProps() {
  const { content } = useSiteConfig();
  return {
    brandName: content.siteName || "StrongX",
    ctaLabel: content.headerCtaLabel || "Join Now",
    unified: true,
  };
}

export function FmCintraHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar01 {...props} />
    </div>
  );
}

export function FmPlatformHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar02 {...props} />
    </div>
  );
}

export function FmAiventraHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar03 {...props} />
    </div>
  );
}

export function FmSorbetHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar04 {...props} />
    </div>
  );
}

export function FmMorelleHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar05 {...props} />
    </div>
  );
}

export function FmVeliaHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar06 {...props} />
    </div>
  );
}

export function FmSpectorHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar07 {...props} />
    </div>
  );
}

export function FmFinveroHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div
      className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}
      style={{ paddingBottom: "14px" }}
    >
      <Navbar08 {...props} />
    </div>
  );
}

export function FmKidoliaHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar09 {...props} />
    </div>
  );
}

export function FmGreenShiftHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar10 {...props} />
    </div>
  );
}

export function FmEditoraHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar11 {...props} />
    </div>
  );
}

export function FmSabiHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div
      className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}
      style={{ paddingBottom: "8px" }}
    >
      <Navbar12 {...props} />
    </div>
  );
}

export function FmShadeHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar13 {...props} />
    </div>
  );
}

export function FmAgelHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar14 {...props} />
    </div>
  );
}

export function FmNordAHeader() {
  const props = useUnifiedBrandProps();
  return (
    <div className={`${styles.fmHeaderStage} ${styles.skUnifiedHeader}`}>
      <Navbar15 {...props} />
    </div>
  );
}
