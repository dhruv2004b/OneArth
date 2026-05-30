"use client";

import { SectorSummary } from "@/types";
import { formatChange, formatMcap } from "@/lib/api";

interface SectorTableProps {
  sectors: SectorSummary[];
  onSectorClick: (sector: SectorSummary) => void;
}

export default function SectorTable({ sectors, onSectorClick }: SectorTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="data-table w-full" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "var(--panel)" }}>
            <th style={{ textAlign: "left" }}>#</th>
            <th style={{ textAlign: "left" }}>Sector</th>
            <th style={{ textAlign: "right" }}>Avg Chg%</th>
            <th style={{ textAlign: "right" }}>Mkt Cap</th>
            <th style={{ textAlign: "right" }}>Stocks</th>
            <th style={{ textAlign: "right" }}>Gainers</th>
            <th style={{ textAlign: "right" }}>Losers</th>
            <th style={{ textAlign: "left" }}>Top Gainer</th>
            <th style={{ textAlign: "left" }}>Top Loser</th>
          </tr>
        </thead>
        <tbody>
          {sectors.map((sector, i) => {
            if (!sector.isLoaded) {
              return (
                <tr key={sector.indcode}>
                  <td colSpan={9}>
                    <div className="shimmer h-4 rounded" style={{ width: "100%" }} />
                  </td>
                </tr>
              );
            }
            return (
              <tr
                key={sector.indcode}
                onClick={() => onSectorClick(sector)}
                style={{ cursor: "pointer" }}
              >
                <td style={{ color: "var(--dim)" }}>{i + 1}</td>
                <td>
                  <span className="font-sans text-xs font-medium" style={{ color: "var(--text)" }}>
                    {sector.name}
                  </span>
                </td>
                <td style={{ textAlign: "right" }}>
                  <span
                    style={{
                      color:
                        sector.avgChange > 0
                          ? "var(--accent)"
                          : sector.avgChange < 0
                          ? "var(--red)"
                          : "var(--dim)",
                    }}
                  >
                    {formatChange(sector.avgChange)}
                  </span>
                </td>
                <td style={{ textAlign: "right", color: "var(--text)" }}>
                  {formatMcap(sector.totalMcap)}
                </td>
                <td style={{ textAlign: "right", color: "var(--dim)" }}>{sector.stockCount}</td>
                <td style={{ textAlign: "right", color: "var(--accent)" }}>{sector.gainers}</td>
                <td style={{ textAlign: "right", color: "var(--red)" }}>{sector.losers}</td>
                <td>
                  {sector.topGainer ? (
                    <span style={{ color: "var(--accent)", fontSize: "11px" }}>
                      {sector.topGainer.S_NAME}{" "}
                      <span style={{ color: "var(--accent)" }}>
                        +{sector.topGainer.PerChange.toFixed(2)}%
                      </span>
                    </span>
                  ) : (
                    <span style={{ color: "var(--muted)" }}>—</span>
                  )}
                </td>
                <td>
                  {sector.topLoser ? (
                    <span style={{ color: "var(--red)", fontSize: "11px" }}>
                      {sector.topLoser.S_NAME}{" "}
                      <span>{sector.topLoser.PerChange.toFixed(2)}%</span>
                    </span>
                  ) : (
                    <span style={{ color: "var(--muted)" }}>—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
