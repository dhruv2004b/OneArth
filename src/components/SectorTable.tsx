"use client";

import { SectorSummary } from "@/types";
import { formatChange, formatMcap } from "@/lib/api";

interface SectorTableProps {
  sectors: SectorSummary[];
  onSectorClick: (sector: SectorSummary) => void;
}

export default function SectorTable({ sectors, onSectorClick }: SectorTableProps) {
  return (
    <div style={{ overflowX: "auto", padding: "16px" }}>
      <div
        style={{
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.07)",
          background: "linear-gradient(180deg, var(--chrome2) 0%, var(--chrome) 100%)",
        }}
      >
        <table className="data-table" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["#", "Sector", "Avg Chg%", "Mkt Cap", "Stocks", "Gainers", "Losers", "Top Gainer", "Top Loser"].map(
                (h, i) => (
                  <th
                    key={h}
                    style={{
                      textAlign: i <= 1 || i >= 7 ? "left" : "right",
                      padding: "12px 16px",
                      fontFamily: "DM Mono",
                      fontSize: "9.5px",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      background: "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
                      borderBottom: "1px solid rgba(0,0,0,0.5)",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {sectors.map((sector, i) => {
              if (!sector.isLoaded) {
                return (
                  <tr key={sector.indcode}>
                    <td colSpan={9} style={{ padding: "10px 16px" }}>
                      <div className="shimmer" style={{ height: "12px", borderRadius: "4px", width: "100%" }} />
                    </td>
                  </tr>
                );
              }
              const isPos = sector.avgChange > 0;
              const isNeg = sector.avgChange < 0;
              return (
                <tr
                  key={sector.indcode}
                  onClick={() => onSectorClick(sector)}
                  style={{ cursor: "pointer", transition: "background 0.12s" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLTableRowElement).style.background =
                      "linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLTableRowElement).style.background = "transparent";
                  }}
                >
                  <td style={{ padding: "10px 16px", fontFamily: "DM Mono", fontSize: "11px", color: "var(--text-dim)", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    {i + 1}
                  </td>
                  <td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    <span style={{ fontFamily: "DM Sans", fontSize: "12px", fontWeight: 500, color: "var(--text-primary)" }}>
                      {sector.name}
                    </span>
                  </td>
                  <td style={{ padding: "10px 16px", textAlign: "right", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    <span
                      style={{
                        fontFamily: "DM Mono",
                        fontSize: "12px",
                        fontWeight: 500,
                        color: isPos ? "var(--emerald)" : isNeg ? "var(--ruby)" : "var(--text-muted)",
                        textShadow: isPos ? "0 0 10px rgba(0,229,176,0.25)" : isNeg ? "0 0 10px rgba(255,61,92,0.25)" : "none",
                      }}
                    >
                      {formatChange(sector.avgChange)}
                    </span>
                  </td>
                  <td style={{ padding: "10px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: "var(--text-secondary)", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    {formatMcap(sector.totalMcap)}
                  </td>
                  <td style={{ padding: "10px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: "var(--text-muted)", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    {sector.stockCount}
                  </td>
                  <td style={{ padding: "10px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: "var(--emerald)", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    {sector.gainers}
                  </td>
                  <td style={{ padding: "10px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: "var(--ruby)", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    {sector.losers}
                  </td>
                  <td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    {sector.topGainer ? (
                      <span style={{ fontFamily: "DM Mono", fontSize: "10.5px" }}>
                        <span style={{ color: "var(--text-secondary)" }}>{sector.topGainer.S_NAME}</span>
                        <span style={{ color: "var(--emerald)", marginLeft: "6px" }}>+{sector.topGainer.PerChange.toFixed(1)}%</span>
                      </span>
                    ) : <span style={{ color: "var(--text-dim)" }}>—</span>}
                  </td>
                  <td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(0,0,0,0.35)" }}>
                    {sector.topLoser ? (
                      <span style={{ fontFamily: "DM Mono", fontSize: "10.5px" }}>
                        <span style={{ color: "var(--text-secondary)" }}>{sector.topLoser.S_NAME}</span>
                        <span style={{ color: "var(--ruby)", marginLeft: "6px" }}>{sector.topLoser.PerChange.toFixed(1)}%</span>
                      </span>
                    ) : <span style={{ color: "var(--text-dim)" }}>—</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
