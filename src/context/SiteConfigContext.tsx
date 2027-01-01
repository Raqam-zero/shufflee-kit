"use client";

import React, { createContext, useContext } from "react";
import { DEFAULT_SITE_CONTENT, DEFAULT_SITE_SETTINGS } from "@/lib/tokens";
import { SectionCustomData, SiteContent, SiteSettings } from "@/types/shufflekit";

interface SiteConfigContextValue {
  content: SiteContent;
  settings: SiteSettings;
}

const SiteConfigContext = createContext<SiteConfigContextValue>({
  content: DEFAULT_SITE_CONTENT,
  settings: DEFAULT_SITE_SETTINGS,
});

export function SiteConfigProvider({
  content,
  settings,
  children,
}: {
  content: SiteContent;
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  return (
    <SiteConfigContext.Provider value={{ content, settings }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig(): SiteConfigContextValue {
  return useContext(SiteConfigContext);
}

const EMPTY_SECTION_DATA: SectionCustomData = {};

const SectionDataContext = createContext<SectionCustomData>(EMPTY_SECTION_DATA);

export function SectionDataProvider({
  data,
  children,
}: {
  data?: SectionCustomData;
  children: React.ReactNode;
}) {
  return (
    <SectionDataContext.Provider value={data ?? EMPTY_SECTION_DATA}>
      {children}
    </SectionDataContext.Provider>
  );
}

export function useSectionData<T = SectionCustomData>(): Partial<T> {
  return useContext(SectionDataContext) as Partial<T>;
}

