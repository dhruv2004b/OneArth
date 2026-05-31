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
  const [date, setDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit", minute: "2-digit", second: "2-digit",
          timeZone: "Asia/Kolkata",
        })
      );
      setDate(
        now.toLocaleDateString("en-IN", {
          weekday: "short", day: "numeric", month: "short",
          timeZone: "Asia/Kolkata",
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const loaded = sectors.filter((s) => s.isLoaded);
  const gaining = loaded.filter((s) => s.avgChange > 0).length;
  const losing  = loaded.filter((s) => s.avgChange < 0).length;
  const neutral = loaded.length - gaining - losing;
  const sentiment = gaining > losing ? "BULLISH" : losing > gaining ? "BEARISH" : "NEUTRAL";
  const sentimentColor = sentiment === "BULLISH" ? "var(--emerald)" : sentiment === "BEARISH" ? "var(--ruby)" : "var(--text-muted)";
  const sentimentBg = sentiment === "BULLISH"
    ? "linear-gradient(135deg, rgba(0,229,176,0.15) 0%, rgba(0,229,176,0.06) 100%)"
    : sentiment === "BEARISH"
    ? "linear-gradient(135deg, rgba(255,61,92,0.15) 0%, rgba(255,61,92,0.06) 100%)"
    : "linear-gradient(135deg, rgba(74,85,104,0.2) 0%, rgba(74,85,104,0.08) 100%)";

  const progress = sectors.length > 0 ? (loaded.length / sectors.length) * 100 : 0;

  const tickerItems = [...loaded, ...loaded].map((s, i) => ({
    key: i, name: s.name, change: s.avgChange,
  }));

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "linear-gradient(180deg, rgba(17,19,24,0.98) 0%, rgba(13,15,20,0.96) 100%)",
        backdropFilter: "blur(20px) saturate(1.8)",
        WebkitBackdropFilter: "blur(20px) saturate(1.8)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.5), inset 0 -1px 0 rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      {/* Main bar */}
      <div className="flex items-center justify-between px-5 py-3">

        {/* Logo section */}
        <div className="flex items-center gap-4">
          {/* Logo mark */}
          <div
            className="relative flex items-center justify-center w-9 h-9 rounded-lg"
            style={{
              background: "linear-gradient(145deg, rgba(0,229,176,0.2) 0%, rgba(0,229,176,0.06) 100%)",
              border: "1px solid rgba(0,229,176,0.25)",
              boxShadow: "inset 0 1px 0 rgba(0,229,176,0.2), 0 4px 12px rgba(0,0,0,0.4), 0 0 16px rgba(0,229,176,0.08)",
            }}
          >
            <span style={{ fontFamily: "DM Serif Display", color: "var(--emerald)", fontSize: "16px", lineHeight: 1 }}>
              B
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: "DM Serif Display",
                fontSize: "15px",
                color: "var(--text-primary)",
                letterSpacing: "0.02em",
                lineHeight: 1.2,
              }}
            >
              BSE <span style={{ color: "var(--emerald)" }}>Sector</span> Intelligence
            </div>
            <div
              style={{
                fontFamily: "DM Mono",
                fontSize: "10px",
                color: "var(--text-muted)",
                letterSpacing: "0.12em",
                marginTop: "2px",
              }}
            >
              REAL-TIME · 134 SECTORS · BSE
            </div>
          </div>

          {/* Sentiment badge */}
          <div
            className="liquid-btn px-3 py-1 rounded-full"
            style={{
              background: sentimentBg,
              border: `1px solid ${sentiment === "BULLISH" ? "rgba(0,229,176,0.25)" : sentiment === "BEARISH" ? "rgba(255,61,92,0.25)" : "rgba(74,85,104,0.25)"}`,
              fontFamily: "DM Mono",
              fontSize: "10px",
              fontWeight: 500,
              color: sentimentColor,
              letterSpacing: "0.1em",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.3)",
            }}
          >
            {sentiment === "BULLISH" ? "▲" : sentiment === "BEARISH" ? "▼" : "◆"} {sentiment}
          </div>
        </div>

        {/* Stats + clock */}
        <div className="flex items-center gap-5">
          {/* Stats row */}
          <div
            className="hidden md:flex items-center gap-1 rounded-xl px-1 py-1"
            style={{
              background: "linear-gradient(180deg, var(--chrome2) 0%, var(--chrome) 100%)",
              border: "1px solid rgba(255,255,255,0.07)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07), 0 2px 8px rgba(0,0,0,0.3)",
            }}
          >
            <StatPill label="LOADED" value={loaded.length.toString()} color="var(--text-secondary)" />
            <div style={{ width: "1px", height: "24px", background: "rgba(255,255,255,0.07)" }} />
            <StatPill label="↑ GAIN" value={gaining.toString()} color="var(--emerald)" />
            <div style={{ width: "1px", height: "24px", background: "rgba(255,255,255,0.07)" }} />
            <StatPill label="↓ LOSE" value={losing.toString()} color="var(--ruby)" />
            <div style={{ width: "1px", height: "24px", background: "rgba(255,255,255,0.07)" }} />
            <StatPill label="◆ FLAT" value={neutral.toString()} color="var(--text-muted)" />
          </div>

          {/* Clock */}
          <div
            className="rounded-xl px-3 py-2 text-right"
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
              border: "1px solid rgba(255,255,255,0.07)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.3)",
            }}
          >
            <div
              style={{
                fontFamily: "DM Mono",
                fontSize: "16px",
                fontWeight: 500,
                color: "var(--text-primary)",
                letterSpacing: "0.05em",
                lineHeight: 1,
              }}
            >
              {time || "──:──:──"}
            </div>
            <div
              style={{
                fontFamily: "DM Mono",
                fontSize: "9px",
                color: "var(--text-muted)",
                letterSpacing: "0.1em",
                marginTop: "3px",
              }}
            >
              {date} · IST
            </div>
          </div>

          {/* Live indicator */}
          {isLoading && (
            <div className="flex items-center gap-2">
              <span
                className="pulse-dot inline-block w-2 h-2 rounded-full"
                style={{ background: "var(--emerald)" }}
              />
              <span style={{ fontFamily: "DM Mono", fontSize: "10px", color: "var(--emerald)", letterSpacing: "0.08em" }}>
                LIVE
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Progress bar */}
      {isLoading && (
        <div style={{ position: "relative", height: "2px", background: "var(--chrome)" }}>
          <div
            className="progress-bar"
            style={{ width: `${progress}%`, transition: "width 0.4s ease" }}
          />
        </div>
      )}

      {/* Ticker tape */}
      <div
        className="overflow-hidden"
        style={{
          height: "28px",
          background: "linear-gradient(180deg, rgba(10,11,15,0.9) 0%, rgba(13,15,20,0.95) 100%)",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          display: "flex",
          alignItems: "center",
        }}
      >
        {tickerItems.length > 4 ? (
          <div className="ticker-track gap-0" style={{ display: "flex" }}>
            {tickerItems.map((item) => (
              <span
                key={item.key}
                style={{
                  fontFamily: "DM Mono",
                  fontSize: "10.5px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "0 20px",
                  borderRight: "1px solid rgba(255,255,255,0.04)",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ color: "var(--text-muted)", letterSpacing: "0.04em" }}>
                  {item.name.toUpperCase().slice(0, 18)}
                </span>
                <span
                  style={{
                    color: item.change > 0 ? "var(--emerald)" : item.change < 0 ? "var(--ruby)" : "var(--text-muted)",
                    fontWeight: 500,
                  }}
                >
                  {formatChange(item.change)}
                </span>
              </span>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-8 px-5">
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="shimmer rounded" style={{ width: "120px", height: "10px" }} />
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

function StatPill({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex flex-col items-center px-3 py-1">
      <span style={{ fontFamily: "DM Mono", fontSize: "9px", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
        {label}
      </span>
      <span style={{ fontFamily: "DM Mono", fontSize: "14px", fontWeight: 500, color, lineHeight: 1.2 }}>
        {value}
      </span>
    </div>
  );
}
