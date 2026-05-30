"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { SectorSummary, SortField, SortOrder, ViewMode, FilterMode } from "@/types";
import { SECTORS } from "@/lib/sectors";
import { fetchSectorStocks, computeSectorSummary } from "@/lib/api";
import Header from "@/components/Header";
import Controls from "@/components/Controls";
import Heatmap from "@/components/Heatmap";
import SectorTable from "@/components/SectorTable";
import SectorCards from "@/components/SectorCards";
import SectorModal from "@/components/SectorModal";

const BATCH_SIZE = 8;
const BATCH_DELAY_MS = 300;

function initSectors(): SectorSummary[] {
  return SECTORS.map((s) => ({
    indcode: s.indcode,
    name: s.name,
    slug: s.slug,
    avgChange: 0,
    totalMcap: 0,
    stockCount: 0,
    gainers: 0,
    losers: 0,
    topGainer: null,
    topLoser: null,
    stocks: [],
    isLoaded: false,
    isLoading: false,
    error: false,
  }));
}

export default function Home() {
  const [sectors, setSectors] = useState<SectorSummary[]>(initSectors);
  const [selectedSector, setSelectedSector] = useState<SectorSummary | null>(null);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("avgChange");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [viewMode, setViewMode] = useState<ViewMode>("heatmap");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const updateSector = useCallback((indcode: number, patch: Partial<SectorSummary>) => {
    setSectors((prev) =>
      prev.map((s) => (s.indcode === indcode ? { ...s, ...patch } : s))
    );
  }, []);

  const loadBatch = useCallback(
    async (batch: typeof SECTORS) => {
      await Promise.all(
        batch.map(async (sector) => {
          updateSector(sector.indcode, { isLoading: true });
          const stocks = await fetchSectorStocks(sector.indcode);
          const summary = computeSectorSummary(stocks);
          updateSector(sector.indcode, {
            ...summary,
            stocks,
            stockCount: stocks.length,
            isLoaded: true,
            isLoading: false,
            error: stocks.length === 0,
          });
        })
      );
    },
    [updateSector]
  );

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      setIsLoading(true);
      const batches: (typeof SECTORS)[] = [];
      for (let i = 0; i < SECTORS.length; i += BATCH_SIZE) {
        batches.push(SECTORS.slice(i, i + BATCH_SIZE));
      }
      for (const batch of batches) {
        if (cancelled) break;
        await loadBatch(batch);
        if (!cancelled) {
          await new Promise((r) => setTimeout(r, BATCH_DELAY_MS));
        }
      }
      if (!cancelled) {
        setLastUpdated(new Date());
        setIsLoading(false);
      }
    }

    loadAll();
    return () => { cancelled = true; };
  }, [loadBatch]);

  const handleSort = useCallback(
    (field: SortField) => {
      if (field === sortField) {
        setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
      } else {
        setSortField(field);
        setSortOrder("desc");
      }
    },
    [sortField]
  );

  const displaySectors = useMemo(() => {
    let result = sectors.filter((s) => s.isLoaded || s.isLoading);

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((s) => s.name.toLowerCase().includes(q));
    }

    // Filter
    if (filterMode === "gainers") result = result.filter((s) => s.avgChange > 0.5);
    else if (filterMode === "losers") result = result.filter((s) => s.avgChange < -0.5);
    else if (filterMode === "neutral") result = result.filter((s) => Math.abs(s.avgChange) <= 0.5);

    // Sort (only loaded ones, keep loading ones at the end)
    const loaded = result.filter((s) => s.isLoaded);
    const loading = result.filter((s) => !s.isLoaded);

    loaded.sort((a, b) => {
      let diff = 0;
      if (sortField === "name") diff = a.name.localeCompare(b.name);
      else if (sortField === "avgChange") diff = a.avgChange - b.avgChange;
      else if (sortField === "totalMcap") diff = a.totalMcap - b.totalMcap;
      else if (sortField === "stockCount") diff = a.stockCount - b.stockCount;
      else if (sortField === "gainers") diff = a.gainers - b.gainers;
      return sortOrder === "asc" ? diff : -diff;
    });

    return [...loaded, ...loading];
  }, [sectors, search, filterMode, sortField, sortOrder]);

  const totalLoaded = sectors.filter((s) => s.isLoaded).length;

  const handleSectorClick = useCallback((sector: SectorSummary) => {
    if (sector.isLoaded) setSelectedSector(sector);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Header sectors={sectors} lastUpdated={lastUpdated} isLoading={isLoading} />

      <Controls
        search={search}
        onSearchChange={setSearch}
        sortField={sortField}
        sortOrder={sortOrder}
        onSort={handleSort}
        viewMode={viewMode}
        onViewMode={setViewMode}
        filterMode={filterMode}
        onFilterMode={setFilterMode}
        totalLoaded={totalLoaded}
        total={SECTORS.length}
      />

      <main>
        {viewMode === "heatmap" && (
          <Heatmap sectors={displaySectors} onSectorClick={handleSectorClick} />
        )}
        {viewMode === "table" && (
          <SectorTable sectors={displaySectors} onSectorClick={handleSectorClick} />
        )}
        {viewMode === "cards" && (
          <SectorCards sectors={displaySectors} onSectorClick={handleSectorClick} />
        )}
      </main>

      <SectorModal
        sector={selectedSector}
        onClose={() => setSelectedSector(null)}
      />
    </div>
  );
}
