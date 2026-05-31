"use client";

import { SectorSummary } from "@/types";
import { formatChange, formatMcap } from "@/lib/api";

interface SectorCardsProps {
  sectors: SectorSummary[];
  onSectorClick: (sector: SectorSummary) => void;
}

export default function SectorCards({ sectors, onSectorClick }: SectorCardsProps) {
  return (
    <div
      style={{
        padding: "16px",
        display: "grid",
        gap: "10px",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      }}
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
      <div
        className="shimmer rounded-2xl"
        style={{ height: "130px", border: "1px solid rgba(255,255,255,0.04)" }}
      />
    );
  }

  const isPos = sector.avgChange >= 0.5;
  const isNeg = sector.avgChange <= -0.5;
  const changeColor = isPos ? "var(--emerald)" : isNeg ? "var(--ruby)" : "var(--text-muted)";
  const accentBorder = isPos
    ? "rgba(0,229,176,0.2)"
    : isNeg
    ? "rgba(255,61,92,0.2)"
    : "rgba(255,255,255,0.06)";
  const topBarBg = isPos
    ? "linear-gradient(90deg, var(--emerald), var(--sapphire))"
    : isNeg
    ? "linear-gradient(90deg, var(--ruby), var(--amethyst))"
    : "linear-gradient(90deg, var(--text-dim), var(--chrome-light))";

  return (
    <div
      onClick={onClick}
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.025) 50%, rgba(255,255,255,0.04) 100%)",
        backdropFilter: "blur(20px) saturate(1.5)",
        WebkitBackdropFilter: "blur(20px) saturate(1.5)",
        border: `1px solid ${accentBorder}`,
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.18s ease, box-shadow 0.18s ease",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 20px rgba(0,0,0,0.35)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = `inset 0 1px 0 rgba(255,255,255,0.14), 0 12px 40px rgba(0,0,0,0.5), 0 0 24px ${isPos ? "rgba(0,229,176,0.08)" : isNeg ? "rgba(255,61,92,0.08)" : "transparent"}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 20px rgba(0,0,0,0.35)";
      }}
    >
      {/* Liquid color bar */}
      <div style={{ height: "3px", background: topBarBg, boxShadow: isPos ? "0 0 8px rgba(0,229,176,0.5)" : isNeg ? "0 0 8px rgba(255,61,92,0.5)" : "none" }} />

      <div style={{ padding: "14px" }}>
        {/* Header row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
          <span
            style={{
              fontFamily: "DM Sans",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--text-primary)",
              lineHeight: 1.3,
              maxWidth: "65%",
            }}
          >
            {sector.name}
          </span>
          <span
            style={{
              fontFamily: "DM Mono",
              fontSize: "15px",
              fontWeight: 500,
              color: changeColor,
              textShadow: isPos ? "0 0 12px rgba(0,229,176,0.3)" : isNeg ? "0 0 12px rgba(255,61,92,0.3)" : "none",
            }}
          >
            {formatChange(sector.avgChange)}
          </span>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "7px 10px",
            borderRadius: "8px",
            background: "rgba(0,0,0,0.25)",
            boxShadow: "inset 0 1px 2px rgba(0,0,0,0.4)",
            marginBottom: "10px",
          }}
        >
          <span style={{ fontFamily: "DM Mono", fontSize: "10px", color: "var(--text-secondary)" }}>
            {formatMcap(sector.totalMcap)}
          </span>
          <div style={{ display: "flex", gap: "10px" }}>
            <span style={{ fontFamily: "DM Mono", fontSize: "10px", color: "var(--emerald)" }}>
              ↑{sector.gainers}
            </span>
            <span style={{ fontFamily: "DM Mono", fontSize: "10px", color: "var(--ruby)" }}>
              ↓{sector.losers}
            </span>
            <span style={{ fontFamily: "DM Mono", fontSize: "10px", color: "var(--text-muted)" }}>
              {sector.stockCount}
            </span>
          </div>
        </div>

        {/* Top gainer */}
        {sector.topGainer && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "5px 8px",
              borderRadius: "6px",
              background: "rgba(0,229,176,0.05)",
              border: "1px solid rgba(0,229,176,0.1)",
            }}
          >
            <span style={{ fontFamily: "DM Mono", fontSize: "9.5px", color: "var(--emerald)", letterSpacing: "0.04em" }}>
              ▲
            </span>
            <span style={{ fontFamily: "DM Mono", fontSize: "9.5px", color: "var(--text-secondary)", flex: 1 }}>
              {sector.topGainer.S_NAME}
            </span>
            <span style={{ fontFamily: "DM Mono", fontSize: "9.5px", color: "var(--emerald)" }}>
              +{sector.topGainer.PerChange.toFixed(1)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
