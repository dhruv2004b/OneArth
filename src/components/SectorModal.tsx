// "use client";

// import { useEffect } from "react";
// import { SectorSummary, StockData } from "@/types";
// import { formatChange, formatMcap } from "@/lib/api";

// interface SectorModalProps {
//   sector: SectorSummary | null;
//   onClose: () => void;
// }

// export default function SectorModal({ sector, onClose }: SectorModalProps) {
//   useEffect(() => {
//     const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
//     document.addEventListener("keydown", handler);
//     return () => document.removeEventListener("keydown", handler);
//   }, [onClose]);

//   if (!sector) return null;

//   const isPos = sector.avgChange >= 0;
//   const sortedStocks = [...sector.stocks].sort((a, b) => b.PerChange - a.PerChange);
//   const accentColor = isPos ? "var(--emerald)" : "var(--ruby)";
//   const topGradient = isPos
//     ? "linear-gradient(135deg, rgba(0,229,176,0.12) 0%, rgba(79,195,247,0.06) 100%)"
//     : "linear-gradient(135deg, rgba(255,61,92,0.12) 0%, rgba(180,124,255,0.06) 100%)";

//   return (
//     <div
//       style={{
//         position: "fixed",
//         inset: 0,
//         zIndex: 50,
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: "16px",
//         background: "rgba(5,6,10,0.75)",
//         backdropFilter: "blur(12px) saturate(1.4)",
//         WebkitBackdropFilter: "blur(12px) saturate(1.4)",
//       }}
//       onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
//     >
//       <div
//         className="animate-slide-up"
//         style={{
//           width: "100%",
//           maxWidth: "820px",
//           maxHeight: "88vh",
//           display: "flex",
//           flexDirection: "column",
//           borderRadius: "20px",
//           overflow: "hidden",
//           background: "linear-gradient(160deg, rgba(30,33,48,0.97) 0%, rgba(18,20,30,0.98) 60%, rgba(13,15,20,0.99) 100%)",
//           border: "1px solid rgba(255,255,255,0.1)",
//           boxShadow: "0 32px 80px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)",
//         }}
//       >
//         {/* Modal header with liquid glass treatment */}
//         <div
//           style={{
//             background: topGradient,
//             borderBottom: "1px solid rgba(255,255,255,0.07)",
//             padding: "20px 24px 16px",
//             boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
//             flexShrink: 0,
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
//             <div>
//               <h2
//                 style={{
//                   fontFamily: "DM Serif Display",
//                   fontSize: "22px",
//                   color: "var(--text-primary)",
//                   marginBottom: "8px",
//                   letterSpacing: "0.01em",
//                 }}
//               >
//                 {sector.name}
//               </h2>

//               {/* Stats pills */}
//               <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
//                 {/* Change badge */}
//                 <div
//                   style={{
//                     display: "inline-flex",
//                     alignItems: "center",
//                     gap: "4px",
//                     padding: "4px 12px",
//                     borderRadius: "20px",
//                     background: isPos ? "rgba(0,229,176,0.15)" : "rgba(255,61,92,0.15)",
//                     border: `1px solid ${isPos ? "rgba(0,229,176,0.3)" : "rgba(255,61,92,0.3)"}`,
//                     boxShadow: `inset 0 1px 0 rgba(255,255,255,0.1), 0 0 12px ${isPos ? "rgba(0,229,176,0.12)" : "rgba(255,61,92,0.12)"}`,
//                   }}
//                 >
//                   <span style={{ fontFamily: "DM Mono", fontSize: "14px", fontWeight: 500, color: accentColor }}>
//                     {formatChange(sector.avgChange)}
//                   </span>
//                 </div>

//                 {[
//                   { label: formatMcap(sector.totalMcap), sub: "Mkt Cap" },
//                   { label: sector.stockCount.toString(), sub: "Stocks" },
//                 ].map((pill) => (
//                   <div
//                     key={pill.sub}
//                     style={{
//                       padding: "4px 12px",
//                       borderRadius: "20px",
//                       background: "rgba(255,255,255,0.05)",
//                       border: "1px solid rgba(255,255,255,0.08)",
//                       boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
//                     }}
//                   >
//                     <span style={{ fontFamily: "DM Mono", fontSize: "11px", color: "var(--text-secondary)" }}>
//                       {pill.label}
//                     </span>
//                     <span style={{ fontFamily: "DM Mono", fontSize: "9px", color: "var(--text-muted)", marginLeft: "4px" }}>
//                       {pill.sub}
//                     </span>
//                   </div>
//                 ))}

//                 <div
//                   style={{
//                     padding: "4px 12px",
//                     borderRadius: "20px",
//                     background: "rgba(0,229,176,0.07)",
//                     border: "1px solid rgba(0,229,176,0.15)",
//                   }}
//                 >
//                   <span style={{ fontFamily: "DM Mono", fontSize: "11px", color: "var(--emerald)" }}>
//                     ↑{sector.gainers}
//                   </span>
//                   <span style={{ fontFamily: "DM Mono", fontSize: "11px", color: "var(--ruby)", marginLeft: "8px" }}>
//                     ↓{sector.losers}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Close button */}
//             <button
//               onClick={onClose}
//               style={{
//                 width: "36px",
//                 height: "36px",
//                 borderRadius: "50%",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 background: "linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)",
//                 border: "1px solid rgba(255,255,255,0.12)",
//                 boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 2px 8px rgba(0,0,0,0.3)",
//                 color: "var(--text-secondary)",
//                 fontSize: "18px",
//                 cursor: "pointer",
//                 transition: "all 0.15s ease",
//                 flexShrink: 0,
//                 marginTop: "2px",
//               }}
//               onMouseEnter={(e) => {
//                 (e.currentTarget as HTMLButtonElement).style.background =
//                   "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.07) 100%)";
//               }}
//               onMouseLeave={(e) => {
//                 (e.currentTarget as HTMLButtonElement).style.background =
//                   "linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)";
//               }}
//             >
//               ×
//             </button>
//           </div>
//         </div>

//         {/* Stock table */}
//         <div style={{ overflowY: "auto", flex: 1 }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead style={{ position: "sticky", top: 0, zIndex: 2 }}>
//               <tr>
//                 {["Company", "Symbol", "Price", "Change", "Chg%", "Mkt Cap", "P/E", "P/B"].map((h, i) => (
//                   <th
//                     key={h}
//                     style={{
//                       padding: "10px 16px",
//                       textAlign: i <= 1 ? "left" : "right",
//                       fontFamily: "DM Mono",
//                       fontSize: "9px",
//                       letterSpacing: "0.12em",
//                       textTransform: "uppercase",
//                       color: "var(--text-muted)",
//                       background: "linear-gradient(180deg, rgba(22,26,40,0.99) 0%, rgba(18,20,30,0.99) 100%)",
//                       borderBottom: "1px solid rgba(0,0,0,0.5)",
//                       boxShadow: "0 1px 0 rgba(255,255,255,0.04)",
//                       whiteSpace: "nowrap",
//                     }}
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {sortedStocks.map((stock, i) => (
//                 <StockRow key={stock.fincode} stock={stock} i={i} />
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StockRow({ stock, i }: { stock: StockData; i: number }) {
//   const isPos = stock.PerChange > 0;
//   const isNeg = stock.PerChange < 0;
//   const changeColor = isPos ? "var(--emerald)" : isNeg ? "var(--ruby)" : "var(--text-muted)";

//   return (
//     <tr
//       style={{ borderBottom: "1px solid rgba(0,0,0,0.3)", transition: "background 0.1s" }}
//       onMouseEnter={(e) => {
//         (e.currentTarget as HTMLTableRowElement).style.background =
//           "linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)";
//       }}
//       onMouseLeave={(e) => {
//         (e.currentTarget as HTMLTableRowElement).style.background = "transparent";
//       }}
//     >
//       <td style={{ padding: "9px 16px" }}>
//         <span style={{ fontFamily: "DM Sans", fontSize: "12px", fontWeight: 500, color: "var(--text-primary)" }}>
//           {stock.compname}
//         </span>
//       </td>
//       <td style={{ padding: "9px 16px" }}>
//         {stock.symbol && stock.symbol !== "0" ? (
//           <span
//             style={{
//               fontFamily: "DM Mono",
//               fontSize: "9.5px",
//               color: "var(--text-muted)",
//               background: "rgba(255,255,255,0.04)",
//               padding: "2px 6px",
//               borderRadius: "4px",
//               border: "1px solid rgba(255,255,255,0.06)",
//             }}
//           >
//             {stock.symbol}
//           </span>
//         ) : (
//           <span style={{ color: "var(--text-dim)", fontFamily: "DM Mono", fontSize: "10px" }}>—</span>
//         )}
//       </td>
//       <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "12px", color: "var(--text-primary)" }}>
//         ₹{stock.CLOSE_PRICE.toFixed(2)}
//       </td>
//       <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "12px", color: changeColor }}>
//         {stock.Change >= 0 ? "+" : ""}{stock.Change.toFixed(2)}
//       </td>
//       <td style={{ padding: "9px 16px", textAlign: "right" }}>
//         <span
//           style={{
//             fontFamily: "DM Mono",
//             fontSize: "12px",
//             fontWeight: 500,
//             color: changeColor,
//             textShadow: isPos ? "0 0 8px rgba(0,229,176,0.3)" : isNeg ? "0 0 8px rgba(255,61,92,0.3)" : "none",
//           }}
//         >
//           {formatChange(stock.PerChange)}
//         </span>
//       </td>
//       <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: "var(--text-secondary)" }}>
//         {formatMcap(stock.MCAP)}
//       </td>
//       <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: stock.PE < 0 ? "var(--ruby)" : "var(--text-secondary)" }}>
//         {stock.PE !== 0 ? stock.PE.toFixed(1) : "—"}
//       </td>
//       <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: stock.PB < 0 ? "var(--ruby)" : "var(--text-secondary)" }}>
//         {stock.PB !== 0 ? stock.PB.toFixed(2) : "—"}
//       </td>
//     </tr>
//   );
// }

"use client";

import { useEffect } from "react";
import { SectorSummary, StockData } from "@/types";
import { formatChange, formatMcap } from "@/lib/api";
import AdUnit from "@/components/ui/AdUnit";

interface SectorModalProps {
  sector: SectorSummary | null;
  onClose: () => void;
}

export default function SectorModal({ sector, onClose }: SectorModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!sector) return null;

  const isPos = sector.avgChange >= 0;
  const sortedStocks = [...sector.stocks].sort((a, b) => b.PerChange - a.PerChange);
  const accentColor = isPos ? "var(--emerald)" : "var(--ruby)";
  const topGradient = isPos
    ? "linear-gradient(135deg, rgba(0,229,176,0.12) 0%, rgba(79,195,247,0.06) 100%)"
    : "linear-gradient(135deg, rgba(255,61,92,0.12) 0%, rgba(180,124,255,0.06) 100%)";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        background: "rgba(5,6,10,0.75)",
        backdropFilter: "blur(12px) saturate(1.4)",
        WebkitBackdropFilter: "blur(12px) saturate(1.4)",
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="animate-slide-up"
        style={{
          width: "100%",
          maxWidth: "1100px",         /* widened from 820px to fit sidebar */
          maxHeight: "88vh",
          display: "flex",
          flexDirection: "column",
          borderRadius: "20px",
          overflow: "hidden",
          background: "linear-gradient(160deg, rgba(30,33,48,0.97) 0%, rgba(18,20,30,0.98) 60%, rgba(13,15,20,0.99) 100%)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)",
        }}
      >
        {/* ── Modal header — unchanged ── */}
        <div
          style={{
            background: topGradient,
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            padding: "20px 24px 16px",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <h2
                style={{
                  fontFamily: "DM Serif Display",
                  fontSize: "22px",
                  color: "var(--text-primary)",
                  marginBottom: "8px",
                  letterSpacing: "0.01em",
                }}
              >
                {sector.name}
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "4px 12px",
                    borderRadius: "20px",
                    background: isPos ? "rgba(0,229,176,0.15)" : "rgba(255,61,92,0.15)",
                    border: `1px solid ${isPos ? "rgba(0,229,176,0.3)" : "rgba(255,61,92,0.3)"}`,
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.1), 0 0 12px ${isPos ? "rgba(0,229,176,0.12)" : "rgba(255,61,92,0.12)"}`,
                  }}
                >
                  <span style={{ fontFamily: "DM Mono", fontSize: "14px", fontWeight: 500, color: accentColor }}>
                    {formatChange(sector.avgChange)}
                  </span>
                </div>
                {[
                  { label: formatMcap(sector.totalMcap), sub: "Mkt Cap" },
                  { label: sector.stockCount.toString(), sub: "Stocks" },
                ].map((pill) => (
                  <div
                    key={pill.sub}
                    style={{
                      padding: "4px 12px",
                      borderRadius: "20px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
                    }}
                  >
                    <span style={{ fontFamily: "DM Mono", fontSize: "11px", color: "var(--text-secondary)" }}>
                      {pill.label}
                    </span>
                    <span style={{ fontFamily: "DM Mono", fontSize: "9px", color: "var(--text-muted)", marginLeft: "4px" }}>
                      {pill.sub}
                    </span>
                  </div>
                ))}
                <div
                  style={{
                    padding: "4px 12px",
                    borderRadius: "20px",
                    background: "rgba(0,229,176,0.07)",
                    border: "1px solid rgba(0,229,176,0.15)",
                  }}
                >
                  <span style={{ fontFamily: "DM Mono", fontSize: "11px", color: "var(--emerald)" }}>↑{sector.gainers}</span>
                  <span style={{ fontFamily: "DM Mono", fontSize: "11px", color: "var(--ruby)", marginLeft: "8px" }}>↓{sector.losers}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                width: "36px", height: "36px", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 2px 8px rgba(0,0,0,0.3)",
                color: "var(--text-secondary)", fontSize: "18px", cursor: "pointer",
                transition: "all 0.15s ease", flexShrink: 0, marginTop: "2px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.07) 100%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)";
              }}
            >
              ×
            </button>
          </div>
        </div>

        {/* ── Body: table + sidebar ── */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

          {/* ── LEFT: stock table with in-table ad (Placement C) ── */}
          <div style={{ flex: 1, overflowY: "auto", minWidth: 0 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ position: "sticky", top: 0, zIndex: 2 }}>
                <tr>
                  {["Company", "Symbol", "Price", "Change", "Chg%", "Mkt Cap", "P/E", "P/B"].map((h, i) => (
                    <th
                      key={h}
                      style={{
                        padding: "10px 16px",
                        textAlign: i <= 1 ? "left" : "right",
                        fontFamily: "DM Mono", fontSize: "9px",
                        letterSpacing: "0.12em", textTransform: "uppercase",
                        color: "var(--text-muted)",
                        background: "linear-gradient(180deg, rgba(22,26,40,0.99) 0%, rgba(18,20,30,0.99) 100%)",
                        borderBottom: "1px solid rgba(0,0,0,0.5)",
                        boxShadow: "0 1px 0 rgba(255,255,255,0.04)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedStocks.map((stock, i) => (
                  <>
                    <StockRow key={stock.fincode} stock={stock} i={i} />
                    {/* Placement C — in-table ad every 8 rows */}
                    {(i + 1) % 8 === 0 && i !== sortedStocks.length - 1 && (
                      <tr key={`ad-row-${i}`}>
                        <td colSpan={8} style={{ padding: "8px 16px", background: "rgba(0,0,0,0.2)" }}>
                          <AdUnit
                            slot="YOUR_INARTICLE_SLOT_ID"
                            format="horizontal"
                            style={{ minHeight: 90, width: "100%" }}
                            className="rounded overflow-hidden"
                          />
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>

            {/* Placement D — bottom of stock list */}
            {sortedStocks.length > 0 && (
              <div style={{ padding: "16px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <AdUnit
                  slot="YOUR_BOTTOM_SLOT_ID"
                  format="auto"
                  style={{ minHeight: 100, width: "100%" }}
                  className="rounded overflow-hidden"
                />
              </div>
            )}
          </div>

          {/* Placement B — right sidebar, desktop only */}
          <aside
            style={{
              width: "300px",
              flexShrink: 0,
              borderLeft: "1px solid rgba(255,255,255,0.06)",
              overflowY: "auto",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
            className="hidden lg:flex"
          >
            <AdUnit
              slot="YOUR_SIDEBAR_SLOT_ID"
              format="rectangle"
              style={{ minHeight: 250, width: "100%" }}
              className="rounded overflow-hidden"
            />
            <AdUnit
              slot="YOUR_SIDEBAR_SLOT_ID_2"
              format="rectangle"
              style={{ minHeight: 250, width: "100%" }}
              className="rounded overflow-hidden"
            />
          </aside>

        </div>
      </div>
    </div>
  );
}

function StockRow({ stock, i }: { stock: StockData; i: number }) {
  const isPos = stock.PerChange > 0;
  const isNeg = stock.PerChange < 0;
  const changeColor = isPos ? "var(--emerald)" : isNeg ? "var(--ruby)" : "var(--text-muted)";

  return (
    <tr
      style={{ borderBottom: "1px solid rgba(0,0,0,0.3)", transition: "background 0.1s" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLTableRowElement).style.background =
          "linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLTableRowElement).style.background = "transparent";
      }}
    >
      <td style={{ padding: "9px 16px" }}>
        <span style={{ fontFamily: "DM Sans", fontSize: "12px", fontWeight: 500, color: "var(--text-primary)" }}>
          {stock.compname}
        </span>
      </td>
      <td style={{ padding: "9px 16px" }}>
        {stock.symbol && stock.symbol !== "0" ? (
          <span style={{
            fontFamily: "DM Mono", fontSize: "9.5px", color: "var(--text-muted)",
            background: "rgba(255,255,255,0.04)", padding: "2px 6px",
            borderRadius: "4px", border: "1px solid rgba(255,255,255,0.06)",
          }}>
            {stock.symbol}
          </span>
        ) : (
          <span style={{ color: "var(--text-dim)", fontFamily: "DM Mono", fontSize: "10px" }}>—</span>
        )}
      </td>
      <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "12px", color: "var(--text-primary)" }}>
        ₹{stock.CLOSE_PRICE.toFixed(2)}
      </td>
      <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "12px", color: changeColor }}>
        {stock.Change >= 0 ? "+" : ""}{stock.Change.toFixed(2)}
      </td>
      <td style={{ padding: "9px 16px", textAlign: "right" }}>
        <span style={{
          fontFamily: "DM Mono", fontSize: "12px", fontWeight: 500, color: changeColor,
          textShadow: isPos ? "0 0 8px rgba(0,229,176,0.3)" : isNeg ? "0 0 8px rgba(255,61,92,0.3)" : "none",
        }}>
          {formatChange(stock.PerChange)}
        </span>
      </td>
      <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: "var(--text-secondary)" }}>
        {formatMcap(stock.MCAP)}
      </td>
      <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: stock.PE < 0 ? "var(--ruby)" : "var(--text-secondary)" }}>
        {stock.PE !== 0 ? stock.PE.toFixed(1) : "—"}
      </td>
      <td style={{ padding: "9px 16px", textAlign: "right", fontFamily: "DM Mono", fontSize: "11px", color: stock.PB < 0 ? "var(--ruby)" : "var(--text-secondary)" }}>
        {stock.PB !== 0 ? stock.PB.toFixed(2) : "—"}
      </td>
    </tr>
  );
}