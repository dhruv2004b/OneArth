"use client";

import { useEffect } from "react";
import { SectorSummary, StockData } from "@/types";
import { formatChange, formatMcap } from "@/lib/api";

interface SectorModalProps {
  sector: SectorSummary | null;
  onClose: () => void;
}

export default function SectorModal({ sector, onClose }: SectorModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!sector) return null;

  const sortedStocks = [...sector.stocks].sort((a, b) => b.PerChange - a.PerChange);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="panel rounded w-full max-w-3xl max-h-[90vh] flex flex-col animate-slide-up"
        style={{ background: "var(--panel)", border: "1px solid var(--border2)" }}
      >
        {/* Modal header */}
        <div
          className="flex items-center justify-between p-4"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div>
            <h2 className="font-sans font-semibold" style={{ color: "var(--text)", fontSize: "16px" }}>
              {sector.name}
            </h2>
            <div className="flex items-center gap-4 mt-1">
              <span
                className="font-mono text-sm font-bold"
                style={{
                  color: sector.avgChange >= 0 ? "var(--accent)" : "var(--red)",
                }}
              >
                {formatChange(sector.avgChange)}
              </span>
              <span className="font-mono text-xs" style={{ color: "var(--dim)" }}>
                {sector.stockCount} stocks &bull; {formatMcap(sector.totalMcap)} total mcap
              </span>
              <span className="font-mono text-xs" style={{ color: "var(--accent)" }}>
                {sector.gainers}↑
              </span>
              <span className="font-mono text-xs" style={{ color: "var(--red)" }}>
                {sector.losers}↓
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="font-mono text-lg w-8 h-8 flex items-center justify-center rounded transition-all hover:bg-opacity-20"
            style={{ color: "var(--dim)", border: "1px solid var(--border)" }}
          >
            ×
          </button>
        </div>

        {/* Stocks table */}
        <div className="overflow-y-auto flex-1">
          <table className="data-table w-full" style={{ borderCollapse: "collapse" }}>
            <thead style={{ position: "sticky", top: 0, background: "var(--panel)" }}>
              <tr>
                <th style={{ textAlign: "left" }}>Company</th>
                <th style={{ textAlign: "right" }}>Price</th>
                <th style={{ textAlign: "right" }}>Change</th>
                <th style={{ textAlign: "right" }}>Chg%</th>
                <th style={{ textAlign: "right" }}>Mkt Cap</th>
                <th style={{ textAlign: "right" }}>P/E</th>
                <th style={{ textAlign: "right" }}>P/B</th>
              </tr>
            </thead>
            <tbody>
              {sortedStocks.map((stock) => (
                <StockRow key={stock.fincode} stock={stock} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StockRow({ stock }: { stock: StockData }) {
  const isPos = stock.PerChange > 0;
  const isNeg = stock.PerChange < 0;
  const changeColor = isPos ? "var(--accent)" : isNeg ? "var(--red)" : "var(--dim)";

  return (
    <tr>
      <td>
        <div>
          <div className="font-sans text-xs font-medium" style={{ color: "var(--text)" }}>
            {stock.compname}
          </div>
          {stock.symbol && stock.symbol !== "0" && (
            <div className="font-mono" style={{ fontSize: "10px", color: "var(--dim)" }}>
              {stock.symbol}
            </div>
          )}
        </div>
      </td>
      <td style={{ textAlign: "right", color: "var(--text)" }}>
        ₹{stock.CLOSE_PRICE.toFixed(2)}
      </td>
      <td style={{ textAlign: "right", color: changeColor }}>
        {stock.Change >= 0 ? "+" : ""}
        {stock.Change.toFixed(2)}
      </td>
      <td style={{ textAlign: "right", color: changeColor }}>
        {formatChange(stock.PerChange)}
      </td>
      <td style={{ textAlign: "right", color: "var(--text)" }}>
        {formatMcap(stock.MCAP)}
      </td>
      <td style={{ textAlign: "right", color: stock.PE < 0 ? "var(--red)" : "var(--text)" }}>
        {stock.PE !== 0 ? stock.PE.toFixed(2) : "—"}
      </td>
      <td style={{ textAlign: "right", color: stock.PB < 0 ? "var(--red)" : "var(--text)" }}>
        {stock.PB !== 0 ? stock.PB.toFixed(2) : "—"}
      </td>
    </tr>
  );
}
