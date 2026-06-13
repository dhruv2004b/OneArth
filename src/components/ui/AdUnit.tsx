// components/ui/AdUnit.tsx
"use client";

import { useEffect, useRef } from "react";

interface AdUnitProps {
  slot: string;                          // data-ad-slot from AdSense
  format?: "auto" | "rectangle" | "vertical" | "horizontal";
  className?: string;
  style?: React.CSSProperties;
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export default function AdUnit({
  slot,
  format = "auto",
  className = "",
  style,
}: AdUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    // Only push once per mount, skip in dev if needed
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.warn("AdSense error:", e);
    }
  }, []);

  // Don't render in development to avoid console noise
  if (process.env.NODE_ENV === "development") {
    return (
      <div
        className={`flex items-center justify-center border border-dashed border-terminal-border bg-terminal-panel text-terminal-dim text-xs font-mono ${className}`}
        style={style}
      >
        AD PLACEHOLDER [{slot}]
      </div>
    );
  }

  return (
    <ins
      ref={adRef}
      className={`adsbygoogle ${className}`}
      style={{ display: "block", ...style }}
      data-ad-client="ca-pub-2327965377184683"   // ← replace with your publisher ID
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}