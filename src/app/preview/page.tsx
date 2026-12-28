"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DEFAULT_SITE_CONFIG, buildTokenStyle } from "@/lib/tokens";
import { getSectionById } from "@/registry/sectionRegistry";
import { DevicePreset, SiteConfig } from "@/types/shufflekit";
import { MotionWrapper } from "@/components/sections/MotionWrapper";
import {
  CloseModalIcon,
  DesktopScreenIcon,
  MobileScreenIcon,
  TabletScreenIcon,
} from "@/components/icons/ShuffleIcons";

const CONFIG_STORAGE_KEY = "shufflekit_config_v1";

export default function PreviewPage() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [device, setDevice] = useState<DevicePreset>("desktop");
  const [viewportW, setViewportW] = useState(1440);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const updateW = () => setViewportW(window.innerWidth);
    updateW();
    window.addEventListener("resize", updateW);
    return () => window.removeEventListener("resize", updateW);
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SiteConfig;
        if (parsed.version === 1 && Array.isArray(parsed.sections)) {
          setConfig(parsed);
        }
      }
    } catch {
      // keep default
    }
  }, []);

  const tokenStyle = useMemo(() => buildTokenStyle(config.settings), [config.settings]);
  const maxW = device === "mobile" ? "390px" : device === "tablet" ? "790px" : "100%";
  const isMobile = device === "mobile" || viewportW < 640;
  const compact = device === "mobile" || device === "tablet" || viewportW < 900;

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F4F5F7] text-[#161E2E]">
      <header className="sticky top-0 z-40 flex h-[54px] shrink-0 items-center justify-between gap-2 border-b border-[#E4EAEE] bg-white px-4">
        <Link href="/" className="inline-flex shrink-0 items-center gap-2 focus:outline-none">
          <Image
            src="/assets/brand/shuffle-logo-bg.svg"
            alt="ShuffleKit"
            width={88}
            height={30}
            unoptimized
            className="h-[24px] w-auto"
          />
          <span className="hidden sm:inline rounded bg-[#3758F9]/12 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#3758F9]">
            Kit Preview
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <span className="hidden md:inline text-[13px] font-semibold text-[#161E2E]">
            {config.content.siteName}
          </span>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="rounded-lg border border-[#E4EAEE] px-2.5 py-1 text-[11.5px] font-medium text-[#536387] hover:border-[#3758F9] hover:text-[#3758F9]"
          >
            Replay
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden sm:flex items-center gap-1.5">
            {(["desktop", "tablet", "mobile"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDevice(d)}
                aria-label={`${d} preview`}
                className={`rounded p-1.5 transition-colors ${
                  device === d ? "bg-[#EEF2FF] text-[#3758F9]" : "text-[#94A3B8] hover:text-[#161E2E]"
                }`}
              >
                {d === "desktop" && <DesktopScreenIcon />}
                {d === "tablet" && <TabletScreenIcon />}
                {d === "mobile" && <MobileScreenIcon />}
              </button>
            ))}
          </div>

          <Link
            href="/"
            aria-label="Back to editor"
            className="ml-2 flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F4F5F7] hover:text-[#161E2E]"
          >
            <CloseModalIcon width={14} height={14} />
          </Link>
        </div>
      </header>

      <main className="flex flex-1 justify-center overflow-x-hidden p-0 sm:p-4">
        <div
          className="sk-canvas w-full overflow-x-hidden shadow-lg transition-all duration-200"
          style={{ maxWidth: maxW, ...tokenStyle }}
        >
          {config.sections
            .filter((s) => !s.hidden)
            .map((sec) => {
              const entry = getSectionById(sec.sectionId);
              if (!entry) return null;
              const SectionComp = entry.component;
              return (
                <MotionWrapper
                  key={`${sec.uid}-${sec.sectionId}`}
                  preset={config.settings.animationPreset}
                  replayKey={replayKey}
                >
                  <SectionComp
                    content={config.content}
                    compact={compact}
                    isMobile={isMobile}
                    paddingScale={sec.paddingScale}
                  />
                </MotionWrapper>
              );
            })}
        </div>
      </main>
    </div>
  );
}
