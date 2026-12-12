import React, { useMemo } from "react";
import { SequenceAlignStep } from "../algorithms/sequenceAlignment";

interface SequenceAlignmentStageProps {
  step: SequenceAlignStep;
}

const SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
function sub(num: number): string {
  return String(num)
    .split("")
    .map((d) => SUBSCRIPTS[Number(d)] ?? d)
    .join("");
}

export const SequenceAlignmentStage: React.FC<SequenceAlignmentStageProps> = ({
  step,
}) => {
  const {
    x,
    y,
    m,
    n,
    delta,
    alpha,
    M,
    dir,
    i,
    j,
    diagOpt,
    upOpt,
    leftOpt,
    pairCost,
    decision,
    backtrackPath,
    alignment,
  } = step;

  const isCellActive =
    i !== null &&
    j !== null &&
    (decision === "diag-match" ||
      decision === "diag-mismatch" ||
      decision === "up-gap" ||
      decision === "left-gap");
  const isDone = decision === "done";

  const pathMap = useMemo(() => {
    const map = new Map<string, "match" | "mismatch" | "gap">();
    if (!isDone || backtrackPath.length < 2) return map;
    for (let k = 1; k < backtrackPath.length; k++) {
      const [pr, pc] = backtrackPath[k - 1];
      const [r, col] = backtrackPath[k];
      const pair = alignment[k - 1];
      const kind =
        r === pr + 1 && col === pc + 1
          ? pair?.kind === "match"
            ? "match"
            : "mismatch"
          : "gap";
      map.set(`${r}-${col}`, kind);
    }
    map.set("0-0", "gap");
    return map;
  }, [isDone, backtrackPath, alignment]);

  const activeVal = i !== null && j !== null ? M[i]?.[j] ?? null : null;
  const diagPrev =
    i !== null && j !== null && i > 0 && j > 0 ? M[i - 1]?.[j - 1] ?? 0 : 0;
  const upPrev = i !== null && j !== null && i > 0 ? M[i - 1]?.[j] ?? 0 : 0;
  const leftPrev = i !== null && j !== null && j > 0 ? M[i]?.[j - 1] ?? 0 : 0;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full overflow-hidden">
      {/* TOP BAR: COLOR LEGEND + LIVE PARAMETERS & VARIABLES */}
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
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Match (↖ +0)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--paper)", borderColor: "var(--orange)" }}
            />
            <span>Pair (↖ +α)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Up Gap (↑ +δ)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{
                background: "var(--violet-soft)",
                borderColor: "var(--violet)",
              }}
            />
            <span>Left Gap (← +δ)</span>
          </span>
        </div>

        <div
          className="flex items-center gap-2 text-[10px] lg:text-xs font-mono-tabular font-bold"
          style={{ color: "var(--ink)" }}
        >
          <span>
            δ = <span style={{ color: "var(--blue)" }}>{delta}</span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">
            ·
          </span>
          <span>
            α = <span style={{ color: "var(--orange)" }}>{alpha}</span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">
            ·
          </span>
          <span>
            i ={" "}
            <span style={{ color: "var(--orange)" }}>
              {i !== null ? i : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">
            ·
          </span>
          <span>
            j ={" "}
            <span style={{ color: "var(--orange)" }}>
              {j !== null ? j : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">
            ·
          </span>
          <span>
            M[i,j] ={" "}
            <span style={{ color: "var(--green)" }}>
              {activeVal !== null ? activeVal : "—"}
            </span>
          </span>
        </div>
      </div>

      {/* MAIN VISUAL STAGE */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2 lg:p-3 flex flex-col gap-2.5 lg:gap-3">
        {/* 1. SEQUENCE CHARACTER STRIP + 3-WAY MIN COMPARISON */}
        <div
          className="rounded-xl border-2 p-2.5 lg:p-3 flex flex-col gap-2"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {/* String X */}
            <div className="flex items-center gap-1.5 font-mono-tabular">
              <span
                className="text-xs font-bold mr-0.5"
                style={{ color: "var(--soft)" }}
              >
                X:
              </span>
              {x.split("").map((ch, idx) => {
                const pos = idx + 1;
                const isCur = isCellActive && i === pos;
                let bg = "var(--bg)";
                let border = "var(--edge)";
                if (isCur && decision === "diag-match") {
                  bg = "var(--mint)";
                  border = "var(--green)";
                } else if (isCur) {
                  bg = "var(--orange-soft)";
                  border = "var(--orange)";
                }
                return (
                  <div
                    key={pos}
                    className="flex flex-col items-center min-w-[26px] sm:min-w-[30px] rounded-md border-2 py-0.5 transition-colors duration-150"
                    style={{ background: bg, borderColor: border }}
                  >
                    <span
                      className="text-xs sm:text-sm font-black leading-tight"
                      style={{ color: "var(--ink)" }}
                    >
                      {ch}
                    </span>
                    <span
                      className="text-[9px] font-bold leading-none"
                      style={{ color: "var(--soft)" }}
                    >
                      x{sub(pos)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* String Y */}
            <div className="flex items-center gap-1.5 font-mono-tabular">
              <span
                className="text-xs font-bold mr-0.5"
                style={{ color: "var(--soft)" }}
              >
                Y:
              </span>
              {y.split("").map((ch, idx) => {
                const pos = idx + 1;
                const isCur = isCellActive && j === pos;
                let bg = "var(--bg)";
                let border = "var(--edge)";
                if (isCur && decision === "diag-match") {
                  bg = "var(--mint)";
                  border = "var(--green)";
                } else if (isCur) {
                  bg = "var(--orange-soft)";
                  border = "var(--orange)";
                }
                return (
                  <div
                    key={pos}
                    className="flex flex-col items-center min-w-[26px] sm:min-w-[30px] rounded-md border-2 py-0.5 transition-colors duration-150"
                    style={{ background: bg, borderColor: border }}
                  >
                    <span
                      className="text-xs sm:text-sm font-black leading-tight"
                      style={{ color: "var(--ink)" }}
                    >
                      {ch}
                    </span>
                    <span
                      className="text-[9px] font-bold leading-none"
                      style={{ color: "var(--soft)" }}
                    >
                      y{sub(pos)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3-Way Minimum Candidate Comparison Bar */}
          {isCellActive && i !== null && j !== null && (
            <div
              className="rounded-lg border-2 px-2.5 py-1.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-mono-tabular text-[11px] sm:text-xs"
              style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
            >
              <span className="font-bold" style={{ color: "var(--soft)" }}>
                min(
              </span>

              {/* Option 1: Diagonal (Pair x_i with y_j) */}
              <span
                className="px-2 py-0.5 rounded border-2 font-bold transition-all"
                style={{
                  background:
                    decision === "diag-match"
                      ? "var(--mint)"
                      : decision === "diag-mismatch"
                        ? "var(--paper)"
                        : "var(--surface)",
                  borderColor:
                    decision === "diag-match"
                      ? "var(--green)"
                      : decision === "diag-mismatch"
                        ? "var(--orange)"
                        : "var(--line)",
                  color: "var(--ink)",
                  opacity:
                    decision === "diag-match" || decision === "diag-mismatch"
                      ? 1
                      : 0.72,
                }}
              >
                ↖ {pairCost ?? 0}+{diagPrev}=<strong>{diagOpt}</strong>
              </span>

              <span style={{ color: "var(--muted)" }}>,</span>

              {/* Option 2: Up Gap (leave x_i unmatched) */}
              <span
                className="px-2 py-0.5 rounded border-2 font-bold transition-all"
                style={{
                  background:
                    decision === "up-gap" ? "var(--blue-soft)" : "var(--surface)",
                  borderColor:
                    decision === "up-gap" ? "var(--blue)" : "var(--line)",
                  color: "var(--ink)",
                  opacity: decision === "up-gap" ? 1 : 0.72,
                }}
              >
                ↑ {delta}+{upPrev}=<strong>{upOpt}</strong>
              </span>

              <span style={{ color: "var(--muted)" }}>,</span>

              {/* Option 3: Left Gap (leave y_j unmatched) */}
              <span
                className="px-2 py-0.5 rounded border-2 font-bold transition-all"
                style={{
                  background:
                    decision === "left-gap"
                      ? "var(--violet-soft)"
                      : "var(--surface)",
                  borderColor:
                    decision === "left-gap" ? "var(--violet)" : "var(--line)",
                  color: "var(--ink)",
                  opacity: decision === "left-gap" ? 1 : 0.72,
                }}
              >
                ← {delta}+{leftPrev}=<strong>{leftOpt}</strong>
              </span>

              <span className="font-bold" style={{ color: "var(--soft)" }}>
                ) =
              </span>

              <span
                className="px-2 py-0.5 rounded border-2 font-black"
                style={{
                  background: "var(--yellow)",
                  borderColor: "var(--edge)",
                  color: "var(--on-yellow)",
                }}
              >
                {activeVal}{" "}
                {decision === "diag-match" || decision === "diag-mismatch"
                  ? "↖"
                  : decision === "up-gap"
                    ? "↑"
                    : "←"}
              </span>
            </div>
          )}

          {/* Final Stacked Optimal Alignment Display */}
          {isDone && (
            <div
              className="rounded-lg border-2 px-3 py-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-mono-tabular"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="text-[11px] sm:text-xs font-bold mr-1"
                  style={{ color: "var(--ink)" }}
                >
                  Optimal Alignment:
                </span>
                {alignment.map((pair, idx) => {
                  let bg = "var(--surface)";
                  let border = "var(--green)";
                  if (pair.kind === "mismatch") {
                    bg = "var(--paper)";
                    border = "var(--orange)";
                  } else if (pair.kind === "gap-x") {
                    bg = "var(--violet-soft)";
                    border = "var(--violet)";
                  } else if (pair.kind === "gap-y") {
                    bg = "var(--blue-soft)";
                    border = "var(--blue)";
                  }
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center min-w-[24px] sm:min-w-[28px] rounded-md border-2 py-0.5 px-1 text-xs sm:text-sm font-black leading-tight"
                      style={{ background: bg, borderColor: border, color: "var(--ink)" }}
                    >
                      <span>{pair.xChar}</span>
                      <span
                        className="w-full h-[1px] my-[1px]"
                        style={{ background: border, opacity: 0.45 }}
                      />
                      <span>{pair.yChar}</span>
                    </div>
                  );
                })}
              </div>
              <span
                className="px-2.5 py-1 rounded border-2 text-xs sm:text-sm font-black"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--green)",
                  color: "var(--ink)",
                }}
              >
                Min Cost M[{m},{n}] = {M[m]?.[n] ?? 0}
              </span>
            </div>
          )}

          {/* Base Case Banner */}
          {!isCellActive && !isDone && (
            <div
              className="text-center text-[11px] font-mono-tabular font-semibold"
              style={{ color: "var(--soft)" }}
            >
              {decision === "init-col0" ? (
                <>
                  Column <code>0</code> fills with <code>M[i, 0] = i·δ</code> (gap penalty{" "}
                  <code>{delta}</code> per unmatched letter of <code>X</code>).
                </>
              ) : (
                <>
                  Row <code>0</code> fills with <code>M[0, j] = j·δ</code> (gap penalty{" "}
                  <code>{delta}</code> per unmatched letter of <code>Y</code>).
                </>
              )}
            </div>
          )}
        </div>

        {/* 2. UNIFIED DP TABLE M[0..m, 0..n] WITH OPTIMAL ARROWS */}
        <div
          className="rounded-xl border-2 p-2 lg:p-3 flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-auto"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular">
            <span
              className="text-xs font-bold uppercase tracking-wide"
              style={{ color: "var(--ink)" }}
            >
              DP Cost Table M[i, j] &amp; Backtrack Directions
            </span>
            <span className="text-[10.5px]" style={{ color: "var(--soft)" }}>
              Match = 0 · Mismatch α = {alpha} · Gap δ = {delta}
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
                {Array.from({ length: n + 1 }, (_, col) => {
                  const charLabel = col === 0 ? "ε" : y[col - 1];
                  const activeCol = isCellActive && j === col;
                  return (
                    <th
                      key={col}
                      className="py-1 border-b"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <div className="flex flex-col items-center leading-tight">
                        <span
                          className="text-[10px] font-bold"
                          style={{
                            color: activeCol ? "var(--orange)" : "var(--muted)",
                          }}
                        >
                          {col}
                        </span>
                        <span
                          className="text-xs sm:text-[13px] font-black"
                          style={{
                            color: activeCol ? "var(--orange)" : "var(--ink)",
                          }}
                        >
                          {charLabel}
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: m + 1 }, (_, row) => {
                const rowChar = row === 0 ? "ε" : x[row - 1];
                const activeRow = isCellActive && i === row;
                return (
                  <tr key={row}>
                    <th
                      className="py-1 pr-1.5 border-r"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <div className="flex items-center justify-end gap-1 leading-none">
                        <span
                          className="text-[10px] font-bold"
                          style={{
                            color: activeRow ? "var(--orange)" : "var(--muted)",
                          }}
                        >
                          {row}
                        </span>
                        <span
                          className="text-xs sm:text-[13px] font-black"
                          style={{
                            color: activeRow ? "var(--orange)" : "var(--ink)",
                          }}
                        >
                          {rowChar}
                        </span>
                      </div>
                    </th>
                    {Array.from({ length: n + 1 }, (_, col) => {
                      const val = M[row]?.[col];
                      const arrow = dir[row]?.[col];
                      const isTarget = isCellActive && row === i && col === j;
                      const isDiagDep =
                        isCellActive && row === i! - 1 && col === j! - 1;
                      const isUpDep =
                        isCellActive && row === i! - 1 && col === j;
                      const isLeftDep =
                        isCellActive && row === i && col === j! - 1;
                      const isBaseHighlight =
                        (decision === "init-col0" && col === 0) ||
                        (decision === "init-row0" && row === 0);
                      const pathKind = isDone
                        ? pathMap.get(`${row}-${col}`)
                        : undefined;

                      let cellBg = "var(--bg)";
                      let cellBorder = "var(--line)";
                      let textColor = "var(--ink)";
                      let arrowColor = "var(--soft)";
                      let fontWeight = 700;

                      if (pathKind === "match") {
                        cellBg = "var(--mint)";
                        cellBorder = "var(--green)";
                        arrowColor = "var(--green)";
                        fontWeight = 800;
                      } else if (pathKind === "mismatch") {
                        cellBg = "var(--paper)";
                        cellBorder = "var(--orange)";
                        arrowColor = "var(--orange)";
                        fontWeight = 800;
                      } else if (pathKind === "gap") {
                        cellBg = "var(--blue-soft)";
                        cellBorder = "var(--blue)";
                        arrowColor = "var(--blue)";
                        fontWeight = 800;
                      } else if (isTarget) {
                        cellBg =
                          decision === "diag-match"
                            ? "var(--mint)"
                            : decision === "diag-mismatch"
                              ? "var(--orange-soft)"
                              : decision === "up-gap"
                                ? "var(--blue-soft)"
                                : "var(--violet-soft)";
                        cellBorder =
                          decision === "diag-match"
                            ? "var(--green)"
                            : decision === "diag-mismatch"
                              ? "var(--orange)"
                              : decision === "up-gap"
                                ? "var(--blue)"
                                : "var(--violet)";
                        arrowColor = cellBorder;
                        fontWeight = 800;
                      } else if (isDiagDep) {
                        cellBg =
                          pairCost === 0 ? "var(--mint)" : "var(--paper)";
                        cellBorder =
                          pairCost === 0 ? "var(--green)" : "var(--orange)";
                        fontWeight = 800;
                      } else if (isUpDep) {
                        cellBg = "var(--blue-soft)";
                        cellBorder = "var(--blue)";
                        fontWeight = 800;
                      } else if (isLeftDep) {
                        cellBg = "var(--violet-soft)";
                        cellBorder = "var(--violet)";
                        fontWeight = 800;
                      } else if (isBaseHighlight) {
                        cellBg = "var(--paper)";
                        cellBorder = "var(--orange)";
                        fontWeight = 800;
                      } else if (row === 0 || col === 0) {
                        cellBg = "var(--hover)";
                        textColor = "var(--soft)";
                      } else if (arrow === "↖") {
                        arrowColor =
                          x[row - 1] === y[col - 1]
                            ? "var(--green)"
                            : "var(--orange)";
                      } else if (arrow === "↑") {
                        arrowColor = "var(--blue)";
                      } else if (arrow === "←") {
                        arrowColor = "var(--violet)";
                      }

                      return (
                        <td
                          key={col}
                          className="p-[2px]"
                          title={
                            row > 0 && col > 0
                              ? `M[${row},${col}]: min cost aligning "${x.slice(0, row)}" and "${y.slice(0, col)}"`
                              : `Base gap cost: ${row > 0 ? row * delta : col * delta}`
                          }
                        >
                          <div
                            className="rounded border-[1.5px] px-1 py-1 sm:py-1.5 flex items-center justify-center gap-0.5 text-[11px] sm:text-xs leading-none transition-colors duration-150"
                            style={{
                              background: cellBg,
                              borderColor: cellBorder,
                              color: textColor,
                              fontWeight,
                              minHeight: "28px",
                            }}
                          >
                            {arrow && (
                              <span
                                className="text-[11px] sm:text-xs font-black"
                                style={{ color: arrowColor }}
                              >
                                {arrow}
                              </span>
                            )}
                            <span>{val === null ? "" : val}</span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div
            className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono-tabular"
            style={{ color: "var(--soft)" }}
          >
            <span>
              <code>↖</code> = pair (xᵢ, yⱼ) &middot; <code>↑</code> = gap in Y (+δ)
              &middot; <code>←</code> = gap in X (+δ)
            </span>
            <span>
              Min total cost: <code>M[{m}, {n}]</code>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
