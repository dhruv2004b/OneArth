export interface StockData {
  fincode: number;
  symbol: string;
  compname: string;
  S_NAME: string;
  CLOSE_PRICE: number;
  Change: number;
  PerChange: number;
  MCAP: number;
  PE: number;
  PB: number;
}

export interface SectorSummary {
  indcode: number;
  name: string;
  slug: string;
  avgChange: number;
  totalMcap: number;
  stockCount: number;
  gainers: number;
  losers: number;
  topGainer: StockData | null;
  topLoser: StockData | null;
  stocks: StockData[];
  isLoaded: boolean;
  isLoading: boolean;
  error: boolean;
}

export type SortField = "name" | "avgChange" | "totalMcap" | "stockCount" | "gainers";
export type SortOrder = "asc" | "desc";
export type ViewMode = "heatmap" | "table" | "cards";
export type FilterMode = "all" | "gainers" | "losers" | "neutral";
