"use client";

import { SectorSummary } from "@/types";
import { formatChange, formatMcap, getHeatColor } from "@/lib/api";

interface SectorCardsProps {
  sectors: SectorSummary[];
  onSectorClick: (sector: SectorSummary) => void;
}

export default function SectorCards({ sectors, onSectorClick }: SectorCardsProps) {
  return (
    <div
      className="p-3 grid gap-3"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}
    >
      {sectors.map((sector) => (
        <SectorCard key={sector.indcode} sector={sector} onClick={() => onSectorClick(sector)} />
      ))}
    </div>
  );
}

function SectorCard({ sector, onClick }: { sector: SectorSummary; onClick: () => void }) {
  if (!sector.isLoaded) {
    return (
      <div className="shimmer rounded" style={{ height: "120px", background: "var(--panel)" }} />
    );
  }

  const isPos = sector.avgChange >= 0.5;
  const isNeg = sector.avgChange <= -0.5;
  const accentColor = isPos ? "var(--accent)" : isNeg ? "var(--red)" : "var(--dim)";
  const barBg = getHeatColor(sector.avgChange);

  return (
    <div
      onClick={onClick}
      className="panel rounded cursor-pointer transition-all hover:border-opacity-50"
      style={{
        borderColor: isPos
          ? "rgba(0,212,170,0.2)"
          : isNeg
          ? "rgba(255,77,109,0.2)"
          : "var(--border)",
      }}
    >
      {/* Color strip at top */}
      <div style={{ height: "3px", background: barBg, borderRadius: "4px 4px 0 0" }} />

      <div className="p-3">
        <div className="flex items-start justify-between mb-2">
          <span className="font-sans text-xs font-medium leading-tight" style={{ color: "var(--text)", maxWidth: "70%" }}>
            {sector.name}
          </span>
          <span
            className="font-mono text-sm font-semibold"
            style={{ color: accentColor }}
          >
            {formatChange(sector.avgChange)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-mono" style={{ fontSize: "11px", color: "var(--dim)" }}>
            {formatMcap(sector.totalMcap)}
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono" style={{ fontSize: "11px", color: "var(--accent)" }}>
              ↑{sector.gainers}
            </span>
            <span className="font-mono" style={{ fontSize: "11px", color: "var(--red)" }}>
              ↓{sector.losers}
            </span>
            <span className="font-mono" style={{ fontSize: "11px", color: "var(--dim)" }}>
              {sector.stockCount} stks
            </span>
          </div>
        </div>

        {sector.topGainer && (
          <div
            className="mt-2 pt-2 font-mono"
            style={{ borderTop: "1px solid var(--border)", fontSize: "10px", color: "var(--dim)" }}
          >
            <span style={{ color: "var(--accent)" }}>▲ {sector.topGainer.S_NAME}</span>
            <span style={{ marginLeft: "4px" }}>+{sector.topGainer.PerChange.toFixed(1)}%</span>
          </div>
        )}
      </div>
    </div>
  );
}
