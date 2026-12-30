"use client";

import React from "react";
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

export function FmCintraHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#141510" }}>
      <Navbar01 />
    </div>
  );
}

export function FmPlatformHeader() {
  return (
    <div
      className={styles.fmHeaderStage}
      style={{
        background:
          "radial-gradient(circle at 75% 30%, rgba(255,102,26,0.2), transparent 45%), #0B0D12",
      }}
    >
      <Navbar02 />
    </div>
  );
}

export function FmAiventraHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#FCFCFD" }}>
      <Navbar03 />
    </div>
  );
}

export function FmSorbetHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#DE2126" }}>
      <Navbar04 />
    </div>
  );
}

export function FmMorelleHeader() {
  return (
    <div
      className={styles.fmHeaderStage}
      style={{
        background: "linear-gradient(180deg, #3A2219 0%, #1C120E 100%)",
      }}
    >
      <Navbar05 />
    </div>
  );
}

export function FmVeliaHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#F7F6F2" }}>
      <Navbar06 />
    </div>
  );
}

export function FmSpectorHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#000000" }}>
      <Navbar07 />
    </div>
  );
}

export function FmFinveroHeader() {
  return (
    <div
      className={styles.fmHeaderStage}
      style={{
        background: "linear-gradient(180deg, #131A29 0%, #090D16 100%)",
        paddingBottom: "14px",
      }}
    >
      <Navbar08 />
    </div>
  );
}

export function FmKidoliaHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#FDF7EB" }}>
      <Navbar09 />
    </div>
  );
}

export function FmGreenShiftHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#FF5917" }}>
      <Navbar10 />
    </div>
  );
}

export function FmEditoraHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#FAF9F5" }}>
      <Navbar11 />
    </div>
  );
}

export function FmSabiHeader() {
  return (
    <div
      className={styles.fmHeaderStage}
      style={{ backgroundColor: "#F7F4EC", paddingBottom: "8px" }}
    >
      <Navbar12 />
    </div>
  );
}

export function FmShadeHeader() {
  return (
    <div
      className={styles.fmHeaderStage}
      style={{
        background: "linear-gradient(180deg, #25262B 0%, #111112 100%)",
      }}
    >
      <Navbar13 />
    </div>
  );
}

export function FmAgelHeader() {
  return (
    <div className={styles.fmHeaderStage} style={{ backgroundColor: "#050506" }}>
      <Navbar14 />
    </div>
  );
}

export function FmNordAHeader() {
  return (
    <div
      className={styles.fmHeaderStage}
      style={{
        background: "linear-gradient(180deg, #272B31 0%, #15171B 100%)",
      }}
    >
      <Navbar15 />
    </div>
  );
}
