"use client";

import React, { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData } from "@/context/SiteConfigContext";
import {
  buildYouTubeEmbedSrc,
  isDirectVideoSource,
  parseYouTubeVideoId,
} from "@/lib/tokens";
import { useIsExternalMotion } from "@/components/sections/MotionWrapper";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import { Header } from "./Header";
import { PrimaryButton } from "./PrimaryButton";
import styles from "./HeroSection.module.css";

const DEFAULT_WHATSAPP_URL = "https://wa.me/966544477777";
const DEFAULT_VIDEO_ID = "9J3gUemvjLg";
const DEFAULT_VIDEO_START = 8;

const HERO_INITIAL = {
  opacity: 1,
  y: 18,
};

const HERO_ANIMATE = {
  opacity: 1,
  y: 0,
};

function springDelay(delay: number) {
  return {
    type: "spring" as const,
    stiffness: 100,
    damping: 30,
    mass: 1,
    delay,
  };
}

interface StrongXHeroData {
  badge?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  headlineLine3?: string;
  subtext?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  mobileCtaLabel?: string;
  mobileCtaHref?: string;
  enableVideo?: boolean;
  videoUrl?: string;
  videoStartSec?: number;
  desktopImage?: string;
  mobileImage?: string;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function HeroSection() {
  const { t } = useLanguage();
  const sec = useSectionData<StrongXHeroData>();
  const prefersReduced = useReducedMotion();
  const externalMotion = useIsExternalMotion();
  const initialVariant = prefersReduced || externalMotion ? false : HERO_INITIAL;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const enableVideo = sec.enableVideo !== false;
  const customVideoRaw = str(sec.videoUrl);
  const videoSourceRaw = customVideoRaw ?? DEFAULT_VIDEO_ID;
  const startSec =
    typeof sec.videoStartSec === "number" && Number.isFinite(sec.videoStartSec) && sec.videoStartSec >= 0
      ? Math.floor(sec.videoStartSec)
      : DEFAULT_VIDEO_START;

  const isDirectVideo = isDirectVideoSource(videoSourceRaw);
  const youtubeId = !isDirectVideo ? parseYouTubeVideoId(videoSourceRaw) : null;
  const youtubeEmbedSrc = youtubeId ? buildYouTubeEmbedSrc(youtubeId, startSec) : "";

  const desktopImg = str(sec.desktopImage) ?? "/images/powergym/carousel/slide-1.jpg";
  const mobileImg = str(sec.mobileImage) ?? "/images/powergym/carousel/slide-3.jpg";

  const badgeText = str(sec.badge) ?? t("موثوق من أكثر من 100 ألف عضو", "Trusted by 100k+ clients");
  const line1Text = str(sec.headlineLine1) ?? t("غيّر جسمك", "Transform");
  const line2Text = str(sec.headlineLine2) ?? t("ونمط حياتك", "body and mind");
  const line3Text = str(sec.headlineLine3) ?? t("في باور جيم", "at Power Gym");
  const subtextText =
    str(sec.subtext) ??
    t(
      "بخبرة تمتد لثلاثين عاماً في عالم اللياقة والصحة، تواصل صالات القوة الرياضية تصدّرها كخيار أول في المملكة العربية السعودية.",
      "With thirty years of experience in the health and wellness industry, our fitness solution continues to be a top option throughout Saudi Arabia."
    );
  const primaryLabel = str(sec.primaryCtaLabel) ?? t("اكتشف المزيد", "See more");
  const primaryHref = str(sec.primaryCtaHref) ?? "#our-services";
  const mobileLabel = str(sec.mobileCtaLabel) ?? t("اشترك الآن", "Join Now");
  const mobileHref = str(sec.mobileCtaHref) ?? DEFAULT_WHATSAPP_URL;

  const seekAndPlayFromStart = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func: "mute", args: [] }),
      "*"
    );
    win.postMessage(
      JSON.stringify({
        event: "command",
        func: "seekTo",
        args: [startSec, true],
      }),
      "*"
    );
    win.postMessage(
      JSON.stringify({ event: "command", func: "playVideo", args: [] }),
      "*"
    );
  };

  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
  }, [videoSourceRaw, startSec, enableVideo]);

  // Defer YouTube background iframe until first user interaction unless customized
  useEffect(() => {
    if (prefersReduced || !enableVideo) return;
    if (customVideoRaw) {
      setMountVideo(true);
      return;
    }
    let triggered = false;
    const activate = () => {
      if (triggered) return;
      triggered = true;
      setMountVideo(true);
    };
    const events: (keyof WindowEventMap)[] = [
      "pointermove",
      "scroll",
      "pointerdown",
      "touchstart",
      "keydown",
    ];
    events.forEach((ev) => window.addEventListener(ev, activate, { passive: true, once: true }));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, activate));
    };
  }, [prefersReduced, enableVideo, customVideoRaw]);

  useEffect(() => {
    if (prefersReduced || !mountVideo || !enableVideo || !youtubeId) return;

    const timer = window.setTimeout(() => {
      setVideoReady((ready) => {
        if (!ready) setVideoFailed(true);
        return ready;
      });
    }, 6000);

    function handleMessage(event: MessageEvent) {
      if (!event.origin.includes("youtube")) return;
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "onError") {
          setVideoFailed(true);
          return;
        }
        if (data?.event === "onReady") {
          seekAndPlayFromStart();
          return;
        }
        const state = data?.info?.playerState ?? data?.data;
        const currentTime =
          typeof data?.info?.currentTime === "number"
            ? data.info.currentTime
            : null;
        if (state === 0) {
          seekAndPlayFromStart();
          return;
        }
        if (currentTime !== null && currentTime < startSec - 0.5) {
          seekAndPlayFromStart();
          return;
        }
        if (state === 1 && (currentTime === null || currentTime >= startSec - 0.5)) {
          setVideoReady(true);
        }
      } catch {
        // Ignore non-JSON YouTube messages
      }
    }

    window.addEventListener("message", handleMessage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("message", handleMessage);
    };
  }, [prefersReduced, mountVideo, enableVideo, youtubeId, startSec]);

  const useNextImageProps = desktopImg.startsWith("/") && mobileImg.startsWith("/");
  const common = {
    alt: "Power Gym training hall with yellow-and-black equipment",
    sizes: "100vw",
    quality: 70,
    priority: true,
  };

  const pictureElement = useNextImageProps
    ? (() => {
        const {
          props: { srcSet: desktopSrcSet },
        } = getImageProps({
          ...common,
          src: desktopImg,
          width: 2000,
          height: 1125,
        });
        const {
          props: { srcSet: tabletSrcSet },
        } = getImageProps({
          ...common,
          src: desktopImg,
          width: 2000,
          height: 1125,
        });
        const {
          props: { srcSet: mobileSrcSet, ...mobileRest },
        } = getImageProps({
          ...common,
          sizes: "(max-width: 809px) 640px, 100vw",
          quality: 60,
          src: mobileImg,
          width: 2000,
          height: 1125,
        });
        return (
          <picture className={styles.bgPicture}>
            <source media="(min-width: 1200px)" srcSet={desktopSrcSet} />
            <source media="(min-width: 810px)" srcSet={tabletSrcSet} />
            <img
              {...mobileRest}
              srcSet={mobileSrcSet}
              alt="Hero background"
              loading="eager"
              fetchPriority="high"
              className={styles.bgImage}
            />
          </picture>
        );
      })()
    : (
      <picture className={styles.bgPicture}>
        <source media="(min-width: 810px)" srcSet={desktopImg} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mobileImg}
          alt="Hero background"
          loading="eager"
          className={styles.bgImage}
        />
      </picture>
    );

  return (
    <section
      id="hero-section"
      className={styles.heroSection}
      aria-label="Hero section"
    >
      {/* In-hero 110px Desktop Header (sits above the 60px sticky compact header at y=0) */}
      <Header variant="hero" />

      {/* Spacer for fixed 56px mobile/tablet header */}
      <div className={styles.mobileHeaderSpacer} aria-hidden="true" />

      <div className={styles.heroStage} data-sk-focus="media">
        {/* Fixed Background Layer */}
        <div className={styles.bgParallaxLayer} data-sk-focus="media" aria-hidden="true">
          {pictureElement}

          {/* Direct MP4/WebM/Uploaded Video */}
          {enableVideo && isDirectVideo && (
            <div className={`${styles.bgVideoWrap} ${styles.bgVideoReady}`} aria-hidden="true">
              <video
                key={videoSourceRaw}
                className={styles.bgVideo}
                style={{ objectFit: "cover" }}
                src={videoSourceRaw}
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          )}

          {/* Muted Looping YouTube Background Video */}
          {enableVideo && !isDirectVideo && youtubeEmbedSrc && (mountVideo || Boolean(customVideoRaw)) && !prefersReduced && !videoFailed && (
            <div
              className={`${styles.bgVideoWrap} ${videoReady ? styles.bgVideoReady : ""}`}
              aria-hidden="true"
            >
              <iframe
                key={youtubeEmbedSrc}
                ref={iframeRef}
                className={styles.bgVideo}
                src={youtubeEmbedSrc}
                title="Hero Background Video"
                allow="autoplay; encrypted-media; picture-in-picture"
                tabIndex={-1}
                onLoad={() => {
                  iframeRef.current?.contentWindow?.postMessage(
                    JSON.stringify({ event: "listening", id: 1 }),
                    "*"
                  );
                  seekAndPlayFromStart();
                  window.setTimeout(() => {
                    seekAndPlayFromStart();
                    setVideoReady(true);
                  }, 450);
                }}
                onError={() => setVideoFailed(true)}
              />
            </div>
          )}
        </div>

        {/* Dark Overlay */}
        <div className={styles.overlay} data-sk-focus="media" aria-hidden="true" />

        {/* Centered Hero Content */}
        <div className={styles.content} data-sk-focus="text">
          <div className={styles.headlineStack} data-sk-focus="text">
            <div className={styles.badgeGroup}>
              <motion.div
                className={styles.badgeOuter}
                initial={initialVariant}
                animate={HERO_ANIMATE}
                transition={springDelay(0.1)}
              >
                {!prefersReduced && (
                  <div
                    aria-hidden="true"
                    className={styles.badgeShimmer}
                  />
                )}
                <div className={styles.badgeInner}>
                  <span className={styles.badgeText}>{badgeText}</span>
                </div>
              </motion.div>

              <h1 className={styles.headline}>
                <motion.span
                  className={`${styles.headlineLine} ${styles.headlineWhite}`}
                  initial={initialVariant}
                  animate={HERO_ANIMATE}
                  transition={springDelay(0.2)}
                >
                  <AnimatedWords
                    key={line1Text}
                    text={line1Text}
                    startDelay={60}
                    stepMs={55}
                  />
                </motion.span>
                <motion.span
                  className={`${styles.headlineLine} ${styles.headlineYellow}`}
                  initial={initialVariant}
                  animate={HERO_ANIMATE}
                  transition={springDelay(0.3)}
                >
                  <AnimatedWords
                    key={line2Text}
                    text={line2Text}
                    startDelay={140}
                    stepMs={55}
                  />
                </motion.span>
                <motion.span
                  className={`${styles.headlineLine} ${styles.headlineWhite}`}
                  initial={initialVariant}
                  animate={HERO_ANIMATE}
                  transition={springDelay(0.4)}
                >
                  <AnimatedWords
                    key={line3Text}
                    text={line3Text}
                    startDelay={280}
                    stepMs={55}
                  />
                </motion.span>
              </h1>
            </div>

            <motion.p
              className={styles.subtitle}
              initial={initialVariant}
              animate={HERO_ANIMATE}
              transition={springDelay(0.5)}
            >
              <AnimatedWords
                key={subtextText}
                text={subtextText}
                startDelay={340}
                stepMs={18}
              />
            </motion.p>
          </div>

          <motion.div
            className={styles.ctaWrap}
            data-sk-focus="buttons"
            initial={initialVariant}
            animate={HERO_ANIMATE}
            transition={springDelay(0.6)}
          >
            <div className={styles.ctaDesktop}>
              <PrimaryButton
                label={primaryLabel}
                href={primaryHref}
                showIcon={true}
                rollOnHover={false}
                className={styles.heroCtaBtn}
              />
            </div>

            <a
              href={mobileHref}
              target={mobileHref.startsWith("http") ? "_blank" : undefined}
              rel={mobileHref.startsWith("http") ? "noopener noreferrer" : undefined}
              className={styles.ctaMobileJoin}
            >
              <span>{mobileLabel}</span>
              <ArrowUpRight
                size={17}
                strokeWidth={2.5}
                className="rtl-flip"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
