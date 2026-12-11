import React from "react";
import { MatrixChainStep } from "../algorithms/matrixChain";

interface MatrixChainStageProps {
  step: MatrixChainStep;
}

const SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
function sub(num: number): string {
  return String(num)
    .split("")
    .map((d) => SUBSCRIPTS[Number(d)] ?? d)
    .join("");
}

function formatCost(val: number | null | undefined): string {
  if (val === null || val === undefined) return "";
  if (val === Number.POSITIVE_INFINITY) return "∞";
  return val.toLocaleString();
}

export const MatrixChainStage: React.FC<MatrixChainStageProps> = ({ step }) => {
  const { n, p, m, s, l, i, j, k, q, decision } = step;

  const isSplitView =
    i !== null && j !== null && k !== null && decision !== "done";
  const isRangeOnly =
    i !== null && j !== null && k === null && decision !== "done";
  const isDone = decision === "done";

  const currentBest =
    i !== null && j !== null ? m[i]?.[j] ?? null : null;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full overflow-hidden">
      {/* TOP BAR: COLOR LEGEND + LIVE VARIABLES */}
      <div
        className="shrink-0 w-full border-b-2 px-2 py-1.5 lg:px-3 lg:py-1.5 flex flex-wrap items-center justify-between gap-2"
        style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
      >
        <div
          className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
          style={{ color: "var(--soft)" }}
        >
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Left (i..k)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            <span>Right (k+1..j)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>Target m[i,j]</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Best / Done</span>
          </span>
        </div>

        {/* Live State Variables */}
        <div
          className="flex items-center gap-2 text-[10px] lg:text-xs font-mono-tabular font-bold"
          style={{ color: "var(--ink)" }}
        >
          <span>
            l ={" "}
            <span style={{ color: "var(--blue)" }}>
              {l !== null ? l : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            i..j ={" "}
            <span style={{ color: "var(--orange)" }}>
              {i !== null && j !== null ? `${i}..${j}` : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            k ={" "}
            <span style={{ color: "var(--red)" }}>
              {k !== null ? k : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            q ={" "}
            <span style={{ color: "var(--green)" }}>
              {q !== null ? q : "—"}
            </span>
          </span>
        </div>
      </div>

      {/* MAIN VISUAL STAGE */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2 lg:p-3 flex flex-col gap-2.5 lg:gap-3">
        {/* 1. MATRIX CHAIN & VISUAL SPLIT GROUPING */}
        <div
          className="rounded-xl border-2 p-2.5 lg:p-3 flex flex-col gap-2"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          {/* Context Header inside Visual Panel */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] lg:text-xs font-mono-tabular">
            <span className="font-bold" style={{ color: "var(--ink)" }}>
              {isDone ? (
                <>Optimal Parenthesization Found</>
              ) : isSplitView ? (
                <>
                  Testing Split <span style={{ color: "var(--orange)" }}>k = {k}</span> on{" "}
                  <span>
                    A{sub(i!)}..A{sub(j!)}
                  </span>{" "}
                  (length {l})
                </>
              ) : isRangeOnly ? (
                <>
                  Active Subchain{" "}
                  <span style={{ color: "var(--orange)" }}>
                    A{sub(i!)}..A{sub(j!)}
                  </span>{" "}
                  (result {p[i! - 1]} &times; {p[j!]})
                </>
              ) : (
                <>
                  Matrix Dimensions <span style={{ color: "var(--soft)" }}>(Aᵣ = p[r&minus;1] &times; p[r])</span>
                </>
              )}
            </span>

            {isSplitView && (
              <div className="flex flex-wrap items-center gap-2 text-[10.5px] lg:text-[11.5px]">
                <span
                  className="px-2 py-0.5 rounded border font-bold"
                  style={{
                    background: "var(--blue-soft)",
                    borderColor: "var(--blue)",
                    color: "var(--ink)",
                  }}
                >
                  Left ({p[i! - 1]}&times;{p[k!]}) · m[{i},{k}]={step.leftCost}
                </span>
                <span
                  className="px-2 py-0.5 rounded border font-bold"
                  style={{
                    background: "var(--violet-soft)",
                    borderColor: "var(--violet)",
                    color: "var(--ink)",
                  }}
                >
                  Right ({p[k!]}&times;{p[j!]}) · m[{k! + 1},{j}]={step.rightCost}
                </span>
              </div>
            )}
          </div>

          {/* Matrix Blocks Row */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 py-1">
            {Array.from({ length: n }, (_, idx) => idx + 1).map((r) => {
              const rows = p[r - 1];
              const cols = p[r];

              const inLeft = isSplitView && r >= i! && r <= k!;
              const inRight = isSplitView && r >= k! + 1 && r <= j!;
              const inActiveOnly = isRangeOnly && r >= i! && r <= j!;
              const dimmed =
                (isSplitView || isRangeOnly) &&
                !inLeft &&
                !inRight &&
                !inActiveOnly;

              let bg = "var(--bg)";
              let border = "var(--edge)";
              let badgeColor = "var(--soft)";
              if (isDone) {
                bg = "var(--mint)";
                border = "var(--green)";
                badgeColor = "var(--green)";
              } else if (inLeft) {
                bg = "var(--blue-soft)";
                border = "var(--blue)";
                badgeColor = "var(--blue)";
              } else if (inRight) {
                bg = "var(--violet-soft)";
                border = "var(--violet)";
                badgeColor = "var(--violet)";
              } else if (inActiveOnly) {
                bg = "var(--orange-soft)";
                border = "var(--orange)";
                badgeColor = "var(--orange)";
              }

              const showSplitAfter = isSplitView && r === k!;
              const showMultAfter = !showSplitAfter && r < n;

              return (
                <React.Fragment key={r}>
                  <div
                    className={`rounded-lg border-2 px-2.5 py-1.5 sm:px-3 sm:py-2 flex flex-col items-center min-w-[60px] sm:min-w-[70px] transition-all duration-200 ${
                      dimmed ? "opacity-35" : "opacity-100"
                    }`}
                    style={{ background: bg, borderColor: border }}
                  >
                    <span
                      className="font-mono-tabular text-xs sm:text-[13px] font-bold leading-none"
                      style={{ color: "var(--ink)" }}
                    >
                      A{sub(r)}
                    </span>
                    <span
                      className="font-mono-tabular text-[10.5px] sm:text-[11px] font-bold mt-1 leading-none"
                      style={{ color: badgeColor }}
                    >
                      {rows}&times;{cols}
                    </span>
                  </div>

                  {showSplitAfter && (
                    <div
                      className="flex flex-col items-center justify-center px-1.5 py-1 rounded-lg border-2 font-mono-tabular"
                      style={{
                        background: "var(--orange)",
                        borderColor: "var(--edge)",
                        color: "#181818",
                      }}
                      title={`Split at k = ${k}`}
                    >
                      <span className="text-[10px] font-bold leading-none uppercase">
                        split k={k}
                      </span>
                      <span className="text-xs font-black leading-none mt-0.5">
                        &times;
                      </span>
                    </div>
                  )}

                  {showMultAfter && (
                    <span
                      className={`font-mono-tabular text-sm font-bold ${
                        dimmed ? "opacity-25" : "opacity-65"
                      }`}
                      style={{ color: "var(--soft)" }}
                      aria-hidden="true"
                    >
                      &times;
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Visual Cost Formula Strip OR Dimensions p[] Strip OR Final Parenthesization */}
          {isSplitView && q !== null && (
            <div
              className="rounded-lg border-2 px-2.5 py-1.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-mono-tabular text-[11px] sm:text-xs"
              style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
            >
              <span className="font-bold" style={{ color: "var(--soft)" }}>
                q =
              </span>
              <span
                className="px-1.5 py-0.5 rounded border font-bold"
                style={{
                  background: "var(--blue-soft)",
                  borderColor: "var(--blue)",
                  color: "var(--ink)",
                }}
              >
                m[{i},{k}] = {formatCost(step.leftCost)}
              </span>
              <span className="font-bold">+</span>
              <span
                className="px-1.5 py-0.5 rounded border font-bold"
                style={{
                  background: "var(--violet-soft)",
                  borderColor: "var(--violet)",
                  color: "var(--ink)",
                }}
              >
                m[{k! + 1},{j}] = {formatCost(step.rightCost)}
              </span>
              <span className="font-bold">+</span>
              <span
                className="px-1.5 py-0.5 rounded border font-bold"
                style={{
                  background: "var(--orange-soft)",
                  borderColor: "var(--orange)",
                  color: "var(--ink)",
                }}
              >
                {p[i! - 1]}&middot;{p[k!]}&middot;{p[j!]} = {formatCost(step.multCost)}
              </span>
              <span className="font-bold">=</span>
              <span
                className="px-2 py-0.5 rounded border-2 font-black"
                style={{
                  background:
                    decision === "better"
                      ? "var(--mint)"
                      : decision === "skip"
                        ? "var(--surface)"
                        : "var(--yellow)",
                  borderColor:
                    decision === "better" ? "var(--green)" : "var(--edge)",
                  color:
                    decision === "eval" ? "var(--on-yellow)" : "var(--ink)",
                }}
              >
                {formatCost(q)}
              </span>

              <span
                className="font-bold text-[10.5px] sm:text-xs ml-1"
                style={{
                  color:
                    decision === "better"
                      ? "var(--green)"
                      : decision === "skip"
                        ? "var(--muted)"
                        : "var(--soft)",
                }}
              >
                {decision === "better"
                  ? `✓ New best! (saved m[${i},${j}] = ${formatCost(q)}, s[${i},${j}] = ${k})`
                  : decision === "skip"
                    ? `≥ current best (${formatCost(currentBest)})`
                    : `vs current best m[${i},${j}] = ${formatCost(currentBest)}`}
              </span>
            </div>
          )}

          {isDone && step.optimalExpr && (
            <div
              className="rounded-lg border-2 px-3 py-2 flex flex-wrap items-center justify-center gap-3 font-mono-tabular"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            >
              <span
                className="text-xs sm:text-sm font-bold"
                style={{ color: "var(--ink)" }}
              >
                Optimal Order:{" "}
                <span className="text-sm sm:text-base font-black">
                  {step.optimalExpr}
                </span>
              </span>
              <span
                className="px-2.5 py-0.5 rounded border-2 text-xs sm:text-sm font-black"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--green)",
                  color: "var(--ink)",
                }}
              >
                Min Multiplications = {formatCost(m[1][n])}
              </span>
            </div>
          )}

          {!isSplitView && !isDone && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10.5px] sm:text-[11px] font-mono-tabular">
              <span className="font-bold" style={{ color: "var(--soft)" }}>
                Dimensions p[0..{n}]:
              </span>
              {p.map((dim, idx) => (
                <span
                  key={idx}
                  className="px-1.5 py-0.5 rounded border font-semibold"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--edge)",
                    color: "var(--ink)",
                  }}
                >
                  p{sub(idx)}={dim}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* 2. SIDE-BY-SIDE DP TABLES: m[i, j] (COST) & s[i, j] (SPLIT k) */}
        <div className="grid grid-cols-1 sm:grid-cols-[1.22fr_1fr] gap-2.5 lg:gap-3 flex-1 min-h-0">
          {/* Table m[1..n, 1..n] */}
          <div
            className="rounded-xl border-2 p-2 lg:p-2.5 flex flex-col justify-between gap-1.5 overflow-x-auto"
            style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
          >
            <div className="flex items-center justify-between gap-2 font-mono-tabular">
              <span
                className="text-xs font-bold uppercase tracking-wide"
                style={{ color: "var(--ink)" }}
              >
                m[i, j] &middot; Min Cost Table
              </span>
              <span className="text-[10px]" style={{ color: "var(--soft)" }}>
                diagonals l = 1..{n}
              </span>
            </div>

            <table className="w-full border-collapse font-mono-tabular text-center table-fixed">
              <thead>
                <tr>
                  <th
                    className="text-[10px] font-bold py-1 border-b"
                    style={{ color: "var(--muted)", borderColor: "var(--line)" }}
                  >
                    i \ j
                  </th>
                  {Array.from({ length: n }, (_, idx) => idx + 1).map((col) => (
                    <th
                      key={col}
                      className="text-[10.5px] font-bold py-1 border-b"
                      style={{
                        color: j === col ? "var(--orange)" : "var(--soft)",
                        borderColor: "var(--line)",
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: n }, (_, rIdx) => rIdx + 1).map((row) => (
                  <tr key={row}>
                    <th
                      className="text-[10.5px] font-bold py-1 pr-1 border-r"
                      style={{
                        color: i === row ? "var(--orange)" : "var(--soft)",
                        borderColor: "var(--line)",
                      }}
                    >
                      {row}
                    </th>
                    {Array.from({ length: n }, (_, cIdx) => cIdx + 1).map((col) => {
                      const valid = row <= col;
                      const val = m[row]?.[col];
                      const isTarget = i === row && j === col;
                      const isLeftDep = isSplitView && row === i && col === k;
                      const isRightDep =
                        isSplitView && row === k! + 1 && col === j;
                      const isFinalRoot = isDone && row === 1 && col === n;

                      let cellBg = valid ? "var(--bg)" : "transparent";
                      let cellBorder = valid ? "var(--line)" : "transparent";
                      let textColor = "var(--ink)";
                      let fontWeight = 600;

                      if (!valid) {
                        textColor = "var(--muted)";
                      } else if (isFinalRoot || (isTarget && decision === "better")) {
                        cellBg = "var(--mint)";
                        cellBorder = "var(--green)";
                        fontWeight = 800;
                      } else if (isTarget) {
                        cellBg = "var(--orange-soft)";
                        cellBorder = "var(--orange)";
                        fontWeight = 800;
                      } else if (isLeftDep) {
                        cellBg = "var(--blue-soft)";
                        cellBorder = "var(--blue)";
                        fontWeight = 800;
                      } else if (isRightDep) {
                        cellBg = "var(--violet-soft)";
                        cellBorder = "var(--violet)";
                        fontWeight = 800;
                      } else if (row === col && val === 0) {
                        cellBg = "var(--hover)";
                        cellBorder = "var(--line)";
                        textColor = "var(--soft)";
                      }

                      return (
                        <td
                          key={col}
                          className="p-[2px]"
                          title={
                            valid
                              ? `m[${row},${col}]: min cost for A${sub(row)}..A${sub(col)}`
                              : undefined
                          }
                        >
                          <div
                            className="rounded border-[1.5px] py-1 text-[10.5px] lg:text-xs leading-tight transition-colors duration-150"
                            style={{
                              background: cellBg,
                              borderColor: cellBorder,
                              color: textColor,
                              fontWeight,
                            }}
                          >
                            {!valid ? "·" : val === null ? "" : formatCost(val)}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-[10px] font-mono-tabular" style={{ color: "var(--soft)" }}>
              Base diagonal <code>m[i, i] = 0</code> &middot; Final answer is{" "}
              <code>m[1, {n}]</code>
            </div>
          </div>

          {/* Table s[1..n-1, 2..n] */}
          <div
            className="rounded-xl border-2 p-2 lg:p-2.5 flex flex-col justify-between gap-1.5 overflow-x-auto"
            style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
          >
            <div className="flex items-center justify-between gap-2 font-mono-tabular">
              <span
                className="text-xs font-bold uppercase tracking-wide"
                style={{ color: "var(--ink)" }}
              >
                s[i, j] &middot; Best Split k
              </span>
              <span className="text-[10px]" style={{ color: "var(--soft)" }}>
                where to cut
              </span>
            </div>

            <table className="w-full border-collapse font-mono-tabular text-center table-fixed">
              <thead>
                <tr>
                  <th
                    className="text-[10px] font-bold py-1 border-b"
                    style={{ color: "var(--muted)", borderColor: "var(--line)" }}
                  >
                    i \ j
                  </th>
                  {Array.from({ length: n - 1 }, (_, idx) => idx + 2).map((col) => (
                    <th
                      key={col}
                      className="text-[10.5px] font-bold py-1 border-b"
                      style={{
                        color: j === col ? "var(--orange)" : "var(--soft)",
                        borderColor: "var(--line)",
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: n - 1 }, (_, rIdx) => rIdx + 1).map((row) => (
                  <tr key={row}>
                    <th
                      className="text-[10.5px] font-bold py-1 pr-1 border-r"
                      style={{
                        color: i === row ? "var(--orange)" : "var(--soft)",
                        borderColor: "var(--line)",
                      }}
                    >
                      {row}
                    </th>
                    {Array.from({ length: n - 1 }, (_, cIdx) => cIdx + 2).map((col) => {
                      const valid = row < col;
                      const val = s[row]?.[col];
                      const isTarget = i === row && j === col;
                      const isFinalRoot = isDone && row === 1 && col === n;

                      let cellBg = valid ? "var(--bg)" : "transparent";
                      let cellBorder = valid ? "var(--line)" : "transparent";
                      let fontWeight = 600;
                      let textColor = "var(--ink)";

                      if (!valid) {
                        textColor = "var(--muted)";
                      } else if (isFinalRoot || (isTarget && decision === "better")) {
                        cellBg = "var(--mint)";
                        cellBorder = "var(--green)";
                        fontWeight = 800;
                      } else if (isTarget) {
                        cellBg = "var(--orange-soft)";
                        cellBorder = "var(--orange)";
                        fontWeight = 800;
                      }

                      return (
                        <td
                          key={col}
                          className="p-[2px]"
                          title={
                            valid
                              ? `s[${row},${col}]: best split k for A${sub(row)}..A${sub(col)}`
                              : undefined
                          }
                        >
                          <div
                            className="rounded border-[1.5px] py-1 text-[10.5px] lg:text-xs leading-tight transition-colors duration-150"
                            style={{
                              background: cellBg,
                              borderColor: cellBorder,
                              color: textColor,
                              fontWeight,
                            }}
                          >
                            {!valid ? "·" : val === null ? "" : `k=${val}`}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-[10px] font-mono-tabular" style={{ color: "var(--soft)" }}>
              <code>s[i, j] = k</code> splits into{" "}
              <code>(Aᵢ..Aₖ)(Aₖ₊₁..Aⱼ)</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
