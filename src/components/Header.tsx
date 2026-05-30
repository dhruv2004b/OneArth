"use client";

import { useEffect, useState } from "react";
import { SectorSummary } from "@/types";
import { formatChange } from "@/lib/api";

interface HeaderProps {
  sectors: SectorSummary[];
  lastUpdated: Date | null;
  isLoading: boolean;
}

export default function Header({ sectors, lastUpdated, isLoading }: HeaderProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Kolkata",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadedSectors = sectors.filter((s) => s.isLoaded);
  const gainingSectors = loadedSectors.filter((s) => s.avgChange > 0).length;
  const losingSectors = loadedSectors.filter((s) => s.avgChange < 0).length;
  const overallSentiment =
    gainingSectors > losingSectors ? "BULLISH" : losingSectors > gainingSectors ? "BEARISH" : "NEUTRAL";

  // Build ticker items from loaded sectors
  const tickerItems = loadedSectors
    .slice(0, 40)
    .map((s) => ({
      name: s.name,
      change: s.avgChange,
    }));

  return (
    <header className="sticky top-0 z-50" style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span
              className="font-mono text-xs font-600 tracking-widest"
              style={{ color: "var(--accent)", letterSpacing: "0.15em" }}
            >
              ▶ BSE
            </span>
            <span className="font-mono text-xs" style={{ color: "var(--dim)" }}>
              SECTOR INTELLIGENCE
            </span>
          </div>
          <div
            className="px-2 py-0.5 font-mono text-xs"
            style={{
              background: overallSentiment === "BULLISH" ? "rgba(0,212,170,0.1)" : overallSentiment === "BEARISH" ? "rgba(255,77,109,0.1)" : "rgba(90,106,126,0.1)",
              color: overallSentiment === "BULLISH" ? "var(--accent)" : overallSentiment === "BEARISH" ? "var(--red)" : "var(--dim)",
              border: `1px solid ${overallSentiment === "BULLISH" ? "rgba(0,212,170,0.3)" : overallSentiment === "BEARISH" ? "rgba(255,77,109,0.3)" : "rgba(90,106,126,0.2)"}`,
              borderRadius: "2px",
            }}
          >
            {overallSentiment}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-4">
            <StatBadge label="SECTORS" value={loadedSectors.length.toString()} color="var(--text)" />
            <StatBadge label="↑ GAINING" value={gainingSectors.toString()} color="var(--accent)" />
            <StatBadge label="↓ LOSING" value={losingSectors.toString()} color="var(--red)" />
          </div>

          <div className="flex items-center gap-2">
            {isLoading && (
              <span className="pulse-dot inline-block w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
            )}
            <span className="font-mono text-xs" style={{ color: "var(--dim)" }}>
              IST {time}
            </span>
          </div>
        </div>
      </div>

      {/* Ticker tape */}
      <div
        className="overflow-hidden py-1.5"
        style={{ background: "var(--panel)", borderBottom: "1px solid var(--border)" }}
      >
        <div style={{ display: "flex" }}>
          <div className="ticker-item flex gap-8 items-center">
            {tickerItems.length > 0
              ? tickerItems.map((item, i) => (
                  <span key={i} className="font-mono text-xs flex items-center gap-1.5">
                    <span style={{ color: "var(--dim)" }}>{item.name.toUpperCase()}</span>
                    <span style={{ color: item.change >= 0 ? "var(--accent)" : "var(--red)" }}>
                      {formatChange(item.change)}
                    </span>
                    <span style={{ color: "var(--border2)", margin: "0 4px" }}>|</span>
                  </span>
                ))
              : Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                    ─── LOADING SECTOR DATA ───
                  </span>
                ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function StatBadge({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="font-mono text-xs" style={{ color: "var(--dim)", letterSpacing: "0.08em" }}>
        {label}
      </span>
      <span className="font-mono text-xs font-semibold" style={{ color }}>
        {value}
      </span>
    </div>
  );
}
