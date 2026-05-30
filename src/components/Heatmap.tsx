"use client";

import { SectorSummary } from "@/types";
import { getHeatColor, formatChange, formatMcap } from "@/lib/api";

interface HeatmapProps {
  sectors: SectorSummary[];
  onSectorClick: (sector: SectorSummary) => void;
}

export default function Heatmap({ sectors, onSectorClick }: HeatmapProps) {
  return (
    <div className="p-3 grid gap-1.5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" }}>
      {sectors.map((sector) => (
        <HeatCell key={sector.indcode} sector={sector} onClick={() => onSectorClick(sector)} />
      ))}
    </div>
  );
}

function HeatCell({ sector, onClick }: { sector: SectorSummary; onClick: () => void }) {
  if (sector.isLoading || !sector.isLoaded) {
    return (
      <div
        className="shimmer heat-cell rounded p-2.5"
        style={{ height: "80px", background: "var(--panel)" }}
      />
    );
  }

  const bg = getHeatColor(sector.avgChange);
  const isPositive = sector.avgChange > 0;
  const isNeutral = Math.abs(sector.avgChange) < 0.5;

  return (
    <div
      className="heat-cell rounded p-2.5 select-none"
      style={{
        background: bg,
        height: "auto",
        minHeight: "76px",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      <div
        className="font-sans text-xs font-semibold leading-tight mb-1.5"
        style={{
          color: isNeutral ? "var(--dim)" : "#fff",
          fontSize: "10.5px",
        }}
      >
        {sector.name}
      </div>
      <div
        className="font-mono font-semibold"
        style={{
          fontSize: "14px",
          color: isNeutral ? "var(--dim)" : isPositive ? "#e0fff8" : "#ffe0e5",
        }}
      >
        {formatChange(sector.avgChange)}
      </div>
      <div className="flex items-center justify-between mt-1">
        <span className="font-mono" style={{ fontSize: "9px", color: isNeutral ? "var(--muted)" : "rgba(255,255,255,0.5)" }}>
          {sector.stockCount} stocks
        </span>
        <span className="font-mono" style={{ fontSize: "9px", color: isNeutral ? "var(--muted)" : "rgba(255,255,255,0.4)" }}>
          {sector.gainers}↑ {sector.losers}↓
        </span>
      </div>
    </div>
  );
}
