import { StockData } from "@/types";

export async function fetchSectorStocks(indcode: number): Promise<StockData[]> {
  try {
    const res = await fetch(`/api/sector?indcode=${indcode}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function computeSectorSummary(stocks: StockData[]) {
  if (!stocks.length) return { avgChange: 0, totalMcap: 0, gainers: 0, losers: 0, topGainer: null, topLoser: null };

  const valid = stocks.filter((s) => s.PerChange !== undefined);
  const avgChange = valid.length
    ? valid.reduce((sum, s) => sum + s.PerChange, 0) / valid.length
    : 0;
  const totalMcap = stocks.reduce((sum, s) => sum + (s.MCAP || 0), 0);
  const gainers = stocks.filter((s) => s.PerChange > 0).length;
  const losers = stocks.filter((s) => s.PerChange < 0).length;

  const sorted = [...stocks].sort((a, b) => b.PerChange - a.PerChange);
  const topGainer = sorted[0]?.PerChange > 0 ? sorted[0] : null;
  const topLoser = sorted[sorted.length - 1]?.PerChange < 0 ? sorted[sorted.length - 1] : null;

  return { avgChange, totalMcap, gainers, losers, topGainer, topLoser };
}

export function getHeatColor(pct: number): string {
  if (pct >= 4) return "#00d4aa";
  if (pct >= 2) return "#00b896";
  if (pct >= 0.5) return "#1a7a66";
  if (pct > -0.5) return "#1e2530";
  if (pct > -2) return "#7a1a2a";
  if (pct > -4) return "#b01030";
  return "#ff4d6d";
}

export function getTextColor(pct: number): string {
  if (Math.abs(pct) < 0.5) return "#5a6a7e";
  if (pct > 0) return "#00d4aa";
  return "#ff4d6d";
}

export function formatMcap(mcap: number): string {
  if (mcap >= 100000) return `₹${(mcap / 100000).toFixed(2)}L Cr`;
  if (mcap >= 1000) return `₹${(mcap / 1000).toFixed(2)}K Cr`;
  return `₹${mcap.toFixed(2)} Cr`;
}

export function formatChange(pct: number): string {
  const sign = pct >= 0 ? "+" : "";
  return `${sign}${pct.toFixed(2)}%`;
}
