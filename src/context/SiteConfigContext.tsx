"use client";

import React, { createContext, useContext } from "react";
import { DEFAULT_SITE_CONTENT, DEFAULT_SITE_SETTINGS } from "@/lib/tokens";
import { SiteContent, SiteSettings } from "@/types/shufflekit";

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
