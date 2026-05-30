"use client";

import { SortField, SortOrder, ViewMode, FilterMode } from "@/types";

interface ControlsProps {
  search: string;
  onSearchChange: (v: string) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
  viewMode: ViewMode;
  onViewMode: (v: ViewMode) => void;
  filterMode: FilterMode;
  onFilterMode: (v: FilterMode) => void;
  totalLoaded: number;
  total: number;
}

const SORT_OPTIONS: { label: string; field: SortField }[] = [
  { label: "Name", field: "name" },
  { label: "Avg Chg", field: "avgChange" },
  { label: "Mkt Cap", field: "totalMcap" },
  { label: "Stocks", field: "stockCount" },
];

const FILTER_OPTIONS: { label: string; value: FilterMode }[] = [
  { label: "All", value: "all" },
  { label: "Gainers", value: "gainers" },
  { label: "Losers", value: "losers" },
  { label: "Neutral", value: "neutral" },
];

export default function Controls({
  search,
  onSearchChange,
  sortField,
  sortOrder,
  onSort,
  viewMode,
  onViewMode,
  filterMode,
  onFilterMode,
  totalLoaded,
  total,
}: ControlsProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-3 px-4 py-3"
      style={{ borderBottom: "1px solid var(--border)", background: "var(--panel)" }}
    >
      {/* Search */}
      <div className="relative flex-1 min-w-[180px] max-w-xs">
        <span
          className="absolute left-2.5 top-1/2 -translate-y-1/2 font-mono text-xs"
          style={{ color: "var(--dim)" }}
        >
          ⌕
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search sector..."
          className="w-full pl-7 pr-3 py-1.5 font-mono text-xs rounded"
          style={{
            background: "var(--bg)",
            border: "1px solid var(--border2)",
            color: "var(--text)",
            outline: "none",
          }}
        />
      </div>

      {/* Filter */}
      <div className="flex items-center gap-1">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onFilterMode(opt.value)}
            className="font-mono text-xs px-2.5 py-1.5 rounded transition-all"
            style={{
              background: filterMode === opt.value ? "rgba(0,212,170,0.1)" : "transparent",
              color:
                filterMode === opt.value
                  ? "var(--accent)"
                  : opt.value === "gainers"
                  ? "var(--dim)"
                  : opt.value === "losers"
                  ? "var(--dim)"
                  : "var(--dim)",
              border: `1px solid ${filterMode === opt.value ? "rgba(0,212,170,0.3)" : "var(--border)"}`,
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center gap-1">
        <span className="font-mono text-xs" style={{ color: "var(--dim)" }}>
          SORT:
        </span>
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.field}
            onClick={() => onSort(opt.field)}
            className="font-mono text-xs px-2 py-1 rounded transition-all"
            style={{
              background: sortField === opt.field ? "var(--bg)" : "transparent",
              color: sortField === opt.field ? "var(--text)" : "var(--dim)",
              border: `1px solid ${sortField === opt.field ? "var(--border2)" : "transparent"}`,
            }}
          >
            {opt.label}
            {sortField === opt.field && (
              <span style={{ marginLeft: "4px" }}>{sortOrder === "asc" ? "↑" : "↓"}</span>
            )}
          </button>
        ))}
      </div>

      {/* View mode */}
      <div
        className="flex items-center rounded overflow-hidden ml-auto"
        style={{ border: "1px solid var(--border)", background: "var(--bg)" }}
      >
        {(["heatmap", "table", "cards"] as ViewMode[]).map((mode) => (
          <button
            key={mode}
            onClick={() => onViewMode(mode)}
            className="font-mono text-xs px-3 py-1.5 transition-all"
            style={{
              background: viewMode === mode ? "var(--panel2)" : "transparent",
              color: viewMode === mode ? "var(--accent)" : "var(--dim)",
              borderRight: mode !== "cards" ? `1px solid var(--border)` : "none",
            }}
          >
            {mode === "heatmap" ? "⊞ HEAT" : mode === "table" ? "≡ TABLE" : "⊡ CARDS"}
          </button>
        ))}
      </div>

      {/* Progress */}
      <div className="font-mono text-xs" style={{ color: "var(--dim)" }}>
        {totalLoaded}/{total}
      </div>
    </div>
  );
}
