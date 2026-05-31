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
  { label: "Avg Chg%", field: "avgChange" },
  { label: "Mkt Cap", field: "totalMcap" },
  { label: "Stocks", field: "stockCount" },
];

const FILTER_OPTIONS: { label: string; value: FilterMode; color: string }[] = [
  { label: "All",     value: "all",     color: "var(--text-secondary)" },
  { label: "↑ Gainers", value: "gainers", color: "var(--emerald)" },
  { label: "↓ Losers",  value: "losers",  color: "var(--ruby)" },
  { label: "◆ Flat",   value: "neutral", color: "var(--text-muted)" },
];

export default function Controls({
  search, onSearchChange,
  sortField, sortOrder, onSort,
  viewMode, onViewMode,
  filterMode, onFilterMode,
  totalLoaded, total,
}: ControlsProps) {
  return (
    <div
      style={{
        background: "linear-gradient(180deg, var(--chrome2) 0%, var(--chrome) 100%)",
        borderBottom: "1px solid rgba(0,0,0,0.5)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)",
        padding: "10px 20px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {/* Search input */}
      <div style={{ position: "relative", flex: "1 1 180px", maxWidth: "260px" }}>
        <span
          style={{
            position: "absolute",
            left: "11px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--text-muted)",
            fontFamily: "DM Mono",
            fontSize: "13px",
            pointerEvents: "none",
          }}
        >
          ⌕
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search sector…"
          style={{
            width: "100%",
            paddingLeft: "30px",
            paddingRight: "12px",
            paddingTop: "7px",
            paddingBottom: "7px",
            fontFamily: "DM Mono",
            fontSize: "11.5px",
            color: "var(--text-primary)",
            background: "linear-gradient(180deg, rgba(5,6,10,0.9) 0%, rgba(10,11,15,0.8) 100%)",
            border: "1px solid rgba(0,0,0,0.6)",
            borderRadius: "8px",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.03)",
          }}
        />
      </div>

      {/* Divider */}
      <div style={{ width: "1px", height: "28px", background: "rgba(255,255,255,0.06)", flexShrink: 0 }} />

      {/* Filter buttons */}
      <div
        style={{
          display: "flex",
          gap: "4px",
          background: "linear-gradient(180deg, rgba(5,6,10,0.8) 0%, rgba(10,11,15,0.6) 100%)",
          border: "1px solid rgba(0,0,0,0.5)",
          borderRadius: "10px",
          padding: "3px",
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.4)",
        }}
      >
        {FILTER_OPTIONS.map((opt) => {
          const isActive = filterMode === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onFilterMode(opt.value)}
              style={{
                fontFamily: "DM Mono",
                fontSize: "10.5px",
                padding: "4px 10px",
                borderRadius: "7px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.15s ease",
                background: isActive
                  ? "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)"
                  : "transparent",
                color: isActive ? opt.color : "var(--text-muted)",
                boxShadow: isActive
                  ? "inset 0 1px 0 rgba(255,255,255,0.1), 0 1px 3px rgba(0,0,0,0.3)"
                  : "none",
                fontWeight: isActive ? 500 : 400,
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div style={{ width: "1px", height: "28px", background: "rgba(255,255,255,0.06)", flexShrink: 0 }} />

      {/* Sort */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <span
          style={{
            fontFamily: "DM Mono",
            fontSize: "9px",
            color: "var(--text-muted)",
            letterSpacing: "0.12em",
          }}
        >
          SORT
        </span>
        <div
          style={{
            display: "flex",
            gap: "3px",
            background: "linear-gradient(180deg, rgba(5,6,10,0.8) 0%, rgba(10,11,15,0.6) 100%)",
            border: "1px solid rgba(0,0,0,0.5)",
            borderRadius: "8px",
            padding: "3px",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.4)",
          }}
        >
          {SORT_OPTIONS.map((opt) => {
            const isActive = sortField === opt.field;
            return (
              <button
                key={opt.field}
                onClick={() => onSort(opt.field)}
                style={{
                  fontFamily: "DM Mono",
                  fontSize: "10px",
                  padding: "4px 9px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  background: isActive
                    ? "linear-gradient(145deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 100%)"
                    : "transparent",
                  color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                  boxShadow: isActive
                    ? "inset 0 1px 0 rgba(255,255,255,0.09), 0 1px 2px rgba(0,0,0,0.3)"
                    : "none",
                  whiteSpace: "nowrap",
                }}
              >
                {opt.label}
                {isActive && (
                  <span style={{ marginLeft: "4px", color: "var(--emerald)" }}>
                    {sortOrder === "asc" ? "↑" : "↓"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* View mode — pushed right */}
      <div
        style={{
          display: "flex",
          gap: "3px",
          marginLeft: "auto",
          background: "linear-gradient(180deg, rgba(5,6,10,0.8) 0%, rgba(10,11,15,0.6) 100%)",
          border: "1px solid rgba(0,0,0,0.5)",
          borderRadius: "10px",
          padding: "3px",
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.4)",
        }}
      >
        {(["heatmap", "table", "cards"] as ViewMode[]).map((mode) => {
          const isActive = viewMode === mode;
          const label = mode === "heatmap" ? "⊞ Heat" : mode === "table" ? "≡ Table" : "⊡ Cards";
          return (
            <button
              key={mode}
              onClick={() => onViewMode(mode)}
              style={{
                fontFamily: "DM Mono",
                fontSize: "10.5px",
                padding: "5px 14px",
                borderRadius: "7px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.15s ease",
                background: isActive
                  ? "linear-gradient(145deg, rgba(0,229,176,0.18) 0%, rgba(0,229,176,0.07) 100%)"
                  : "transparent",
                color: isActive ? "var(--emerald)" : "var(--text-muted)",
                boxShadow: isActive
                  ? "inset 0 1px 0 rgba(0,229,176,0.2), 0 0 12px rgba(0,229,176,0.1)"
                  : "none",
                fontWeight: isActive ? 500 : 400,
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Counter */}
      <div
        style={{
          fontFamily: "DM Mono",
          fontSize: "10px",
          color: "var(--text-muted)",
          background: "rgba(0,0,0,0.3)",
          padding: "4px 10px",
          borderRadius: "6px",
          border: "1px solid rgba(255,255,255,0.04)",
          letterSpacing: "0.05em",
          flexShrink: 0,
        }}
      >
        <span style={{ color: "var(--emerald)" }}>{totalLoaded}</span>/{total}
      </div>
    </div>
  );
}
