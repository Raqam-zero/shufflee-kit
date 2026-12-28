"use client";

import React, { createContext, useContext } from "react";

interface CanvasScrollContextValue {
  scrollContainerRef: React.RefObject<HTMLDivElement | null> | null;
  zoomScale: number;
}

const CanvasScrollContext = createContext<CanvasScrollContextValue>({
  scrollContainerRef: null,
  zoomScale: 1,
});

export function CanvasScrollProvider({
  scrollContainerRef,
  zoomScale,
  children,
}: {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  zoomScale: number;
  children: React.ReactNode;
}) {
  return (
    <CanvasScrollContext.Provider value={{ scrollContainerRef, zoomScale }}>
      {children}
    </CanvasScrollContext.Provider>
  );
}

export function useCanvasScroll() {
  return useContext(CanvasScrollContext);
}
