"use client";

import { SectorSummary } from "@/types";
import { formatChange } from "@/lib/api";

interface HeatmapProps {
  sectors: SectorSummary[];
  onSectorClick: (sector: SectorSummary) => void;
}

export default function Heatmap({ sectors, onSectorClick }: HeatmapProps) {
  return (
    <div
      style={{
        padding: "16px",
        display: "grid",
        gap: "8px",
        gridTemplateColumns: "repeat(auto-fill, minmax(148px, 1fr))",
      }}
    >
      {sectors.map((sector) => (
        <HeatCell key={sector.indcode} sector={sector} onClick={() => onSectorClick(sector)} />
      ))}
    </div>
  );
}

function getGlassHeatStyle(pct: number): {
  bg: string; borderColor: string; glowColor: string;
  textColor: string; subColor: string; numColor: string;
} {
  if (pct >= 4) return {
    bg: "linear-gradient(145deg, rgba(0,190,130,0.45) 0%, rgba(0,140,100,0.35) 50%, rgba(0,100,75,0.25) 100%)",
    borderColor: "rgba(0,229,176,0.4)", glowColor: "rgba(0,229,176,0.25)",
    textColor: "#e0fff8", subColor: "rgba(220,255,245,0.6)", numColor: "#fff",
  };
  if (pct >= 2) return {
    bg: "linear-gradient(145deg, rgba(0,160,110,0.38) 0%, rgba(0,120,85,0.28) 50%, rgba(0,90,65,0.2) 100%)",
    borderColor: "rgba(0,200,160,0.3)", glowColor: "rgba(0,200,160,0.15)",
    textColor: "#d0f5ec", subColor: "rgba(200,245,230,0.55)", numColor: "#a0ffe0",
  };
  if (pct >= 0.5) return {
    bg: "linear-gradient(145deg, rgba(0,120,80,0.28) 0%, rgba(0,90,60,0.2) 50%, rgba(0,60,45,0.14) 100%)",
    borderColor: "rgba(0,160,120,0.22)", glowColor: "rgba(0,160,120,0.08)",
    textColor: "#b0e8d0", subColor: "rgba(180,230,210,0.5)", numColor: "#80d4b0",
  };
  if (pct > -0.5) return {
    bg: "linear-gradient(145deg, rgba(30,35,52,0.7) 0%, rgba(22,26,40,0.6) 100%)",
    borderColor: "rgba(255,255,255,0.06)", glowColor: "transparent",
    textColor: "rgba(140,160,185,0.7)", subColor: "rgba(100,120,145,0.5)", numColor: "rgba(120,140,165,0.8)",
  };
  if (pct > -2) return {
    bg: "linear-gradient(145deg, rgba(140,30,55,0.3) 0%, rgba(100,20,40,0.22) 50%, rgba(70,15,30,0.15) 100%)",
    borderColor: "rgba(200,50,80,0.25)", glowColor: "rgba(200,50,80,0.1)",
    textColor: "#f5c0cc", subColor: "rgba(240,180,195,0.55)", numColor: "#ff9aac",
  };
  if (pct > -4) return {
    bg: "linear-gradient(145deg, rgba(200,40,70,0.38) 0%, rgba(150,25,50,0.28) 50%, rgba(100,18,38,0.2) 100%)",
    borderColor: "rgba(255,60,90,0.3)", glowColor: "rgba(255,60,90,0.15)",
    textColor: "#ffd0d8", subColor: "rgba(255,200,210,0.6)", numColor: "#ffb0bc",
  };
  return {
    bg: "linear-gradient(145deg, rgba(255,50,80,0.45) 0%, rgba(200,30,55,0.35) 50%, rgba(150,20,40,0.25) 100%)",
    borderColor: "rgba(255,61,92,0.45)", glowColor: "rgba(255,61,92,0.25)",
    textColor: "#ffe8ec", subColor: "rgba(255,220,228,0.65)", numColor: "#fff",
  };
}

function HeatCell({ sector, onClick }: { sector: SectorSummary; onClick: () => void }) {
  if (sector.isLoading || !sector.isLoaded) {
    return (
      <div
        className="shimmer rounded-xl"
        style={{ height: "88px", border: "1px solid rgba(255,255,255,0.04)" }}
      />
    );
  }

  const style = getGlassHeatStyle(sector.avgChange);
  const isNeutral = Math.abs(sector.avgChange) < 0.5;

  return (
    <div
      className="heat-cell rounded-xl select-none"
      onClick={onClick}
      style={{
        background: style.bg,
        border: `1px solid ${style.borderColor}`,
        minHeight: "88px",
        padding: "12px 11px 10px",
        boxShadow: isNeutral
          ? "inset 0 1px 0 rgba(255,255,255,0.06), 0 2px 8px rgba(0,0,0,0.3)"
          : `inset 0 1px 0 rgba(255,255,255,0.18), 0 4px 16px rgba(0,0,0,0.4), 0 0 20px ${style.glowColor}`,
        backdropFilter: "blur(12px) saturate(1.4)",
        WebkitBackdropFilter: "blur(12px) saturate(1.4)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Sector name */}
      <div
        style={{
          fontFamily: "DM Sans",
          fontSize: "10.5px",
          fontWeight: 500,
          lineHeight: 1.3,
          color: style.textColor,
          marginBottom: "6px",
        }}
      >
        {sector.name}
      </div>

      {/* Change number */}
      <div
        style={{
          fontFamily: "DM Mono",
          fontSize: "15px",
          fontWeight: 500,
          color: style.numColor,
          textShadow: isNeutral ? "none" : "0 1px 4px rgba(0,0,0,0.4)",
          lineHeight: 1,
          marginBottom: "8px",
        }}
      >
        {formatChange(sector.avgChange)}
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "DM Mono", fontSize: "9px", color: style.subColor }}>
          {sector.stockCount} stk
        </span>
        <span style={{ fontFamily: "DM Mono", fontSize: "9px", color: style.subColor }}>
          {sector.gainers}↑ {sector.losers}↓
        </span>
      </div>
    </div>
  );
}
