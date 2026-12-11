import React, { useMemo } from "react";
import { LcsStep } from "../algorithms/lcs";

interface LcsStageProps {
  step: LcsStep;
}

const SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
function sub(num: number): string {
  return String(num)
    .split("")
    .map((d) => SUBSCRIPTS[Number(d)] ?? d)
    .join("");
}

export const LcsStage: React.FC<LcsStageProps> = ({ step }) => {
  const { x, y, m, n, c, b, i, j, decision, lcsResult, backtrackPath, matchedCells } =
    step;

  const isCellActive =
    i !== null &&
    j !== null &&
    (decision === "match" || decision === "take-up" || decision === "take-left");
  const isDone = decision === "done";

  const pathSet = useMemo(() => {
    const set = new Set<string>();
    for (const [r, col] of backtrackPath) {
      set.add(`${r}-${col}`);
    }
    return set;
  }, [backtrackPath]);

  const matchedCellSet = useMemo(() => {
    const set = new Set<string>();
    for (const [r, col] of matchedCells) {
      set.add(`${r}-${col}`);
    }
    return set;
  }, [matchedCells]);

  const matchedXIndices = useMemo(() => {
    const set = new Set<number>();
    for (const [r] of matchedCells) set.add(r);
    return set;
  }, [matchedCells]);

  const matchedYIndices = useMemo(() => {
    const set = new Set<number>();
    for (const [, col] of matchedCells) set.add(col);
    return set;
  }, [matchedCells]);

  const activeVal =
    i !== null && j !== null ? c[i]?.[j] ?? null : null;
  const diagVal =
    i !== null && j !== null && i > 0 && j > 0 ? c[i - 1]?.[j - 1] ?? 0 : 0;
  const upVal =
    i !== null && j !== null && i > 0 ? c[i - 1]?.[j] ?? 0 : 0;
  const leftVal =
    i !== null && j !== null && j > 0 ? c[i]?.[j - 1] ?? 0 : 0;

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
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Match (↖ +1)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Up c[i&minus;1,j] (↑)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            <span>Left c[i,j&minus;1] (←)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>Active (i, j)</span>
          </span>
        </div>

        {/* Live State Variables */}
        <div
          className="flex items-center gap-2 text-[10px] lg:text-xs font-mono-tabular font-bold"
          style={{ color: "var(--ink)" }}
        >
          <span>
            i ={" "}
            <span style={{ color: "var(--orange)" }}>
              {i !== null ? i : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            j ={" "}
            <span style={{ color: "var(--orange)" }}>
              {j !== null ? j : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            c[i,j] ={" "}
            <span style={{ color: "var(--green)" }}>
              {activeVal !== null ? activeVal : "—"}
            </span>
          </span>
        </div>
      </div>

      {/* MAIN VISUAL STAGE */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2 lg:p-3 flex flex-col gap-2.5 lg:gap-3">
        {/* 1. SEQUENCE CHARACTER STRIP + DECISION FORMULA */}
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
                const isMatchDone = isDone && matchedXIndices.has(pos);
                let bg = "var(--bg)";
                let border = "var(--edge)";
                if (isMatchDone || (isCur && decision === "match")) {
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
                const isMatchDone = isDone && matchedYIndices.has(pos);
                let bg = "var(--bg)";
                let border = "var(--edge)";
                if (isMatchDone || (isCur && decision === "match")) {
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

          {/* Live Step Decision Rule Pill */}
          {isCellActive && i !== null && j !== null && (
            <div
              className="rounded-lg border-2 px-2.5 py-1.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-mono-tabular text-[11px] sm:text-xs"
              style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
            >
              {decision === "match" ? (
                <>
                  <span
                    className="px-2 py-0.5 rounded border font-bold"
                    style={{
                      background: "var(--mint)",
                      borderColor: "var(--green)",
                      color: "var(--ink)",
                    }}
                  >
                    x{sub(i)} = &apos;{x[i - 1]}&apos; == y{sub(j)} = &apos;{y[j - 1]}&apos;
                  </span>
                  <span className="font-bold">&rarr;</span>
                  <span
                    className="px-1.5 py-0.5 rounded border font-bold"
                    style={{
                      background: "var(--mint)",
                      borderColor: "var(--green)",
                      color: "var(--ink)",
                    }}
                  >
                    ↖ c[{i - 1},{j - 1}] = {diagVal}
                  </span>
                  <span className="font-bold">+ 1 =</span>
                  <span
                    className="px-2 py-0.5 rounded border-2 font-black"
                    style={{
                      background: "var(--yellow)",
                      borderColor: "var(--edge)",
                      color: "var(--on-yellow)",
                    }}
                  >
                    {activeVal} (↖)
                  </span>
                </>
              ) : (
                <>
                  <span
                    className="px-2 py-0.5 rounded border font-bold"
                    style={{
                      background: "var(--orange-soft)",
                      borderColor: "var(--orange)",
                      color: "var(--ink)",
                    }}
                  >
                    x{sub(i)}=&apos;{x[i - 1]}&apos; &ne; y{sub(j)}=&apos;{y[j - 1]}&apos;
                  </span>
                  <span className="font-bold">&rarr; max(</span>
                  <span
                    className="px-1.5 py-0.5 rounded border font-bold"
                    style={{
                      background: "var(--blue-soft)",
                      borderColor: "var(--blue)",
                      color: "var(--ink)",
                    }}
                  >
                    ↑ Up = {upVal}
                  </span>
                  <span className="font-bold">,</span>
                  <span
                    className="px-1.5 py-0.5 rounded border font-bold"
                    style={{
                      background: "var(--violet-soft)",
                      borderColor: "var(--violet)",
                      color: "var(--ink)",
                    }}
                  >
                    ← Left = {leftVal}
                  </span>
                  <span className="font-bold">) =</span>
                  <span
                    className="px-2 py-0.5 rounded border-2 font-black"
                    style={{
                      background:
                        decision === "take-up"
                          ? "var(--blue-soft)"
                          : "var(--violet-soft)",
                      borderColor:
                        decision === "take-up" ? "var(--blue)" : "var(--violet)",
                      color: "var(--ink)",
                    }}
                  >
                    {activeVal} ({decision === "take-up" ? "↑" : "←"})
                  </span>
                </>
              )}
            </div>
          )}

          {isDone && (
            <div
              className="rounded-lg border-2 px-3 py-1.5 flex flex-wrap items-center justify-center gap-3 font-mono-tabular"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            >
              <span
                className="text-xs sm:text-sm font-bold"
                style={{ color: "var(--ink)" }}
              >
                Reconstructed LCS:{" "}
                <span className="text-sm sm:text-base font-black">
                  &ldquo;{lcsResult}&rdquo;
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
                Length c[{m},{n}] = {c[m]?.[n] ?? 0}
              </span>
            </div>
          )}

          {!isCellActive && !isDone && (
            <div
              className="text-center text-[11px] font-mono-tabular font-semibold"
              style={{ color: "var(--soft)" }}
            >
              Row 0 &amp; Column 0 initialize to <code>0</code> because an empty prefix shares 0 common letters.
            </div>
          )}
        </div>

        {/* 2. UNIFIED DP TABLE: c[0..m, 0..n] + b[1..m, 1..n] ARROWS */}
        <div
          className="rounded-xl border-2 p-2 lg:p-3 flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-auto"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular">
            <span
              className="text-xs font-bold uppercase tracking-wide"
              style={{ color: "var(--ink)" }}
            >
              DP Table c[i, j] &amp; Backtrack Arrows b[i, j]
            </span>
            <span className="text-[10.5px]" style={{ color: "var(--soft)" }}>
              Row-major fill: i = 1..{m}, j = 1..{n}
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
                      const val = c[row]?.[col];
                      const arrow = b[row]?.[col];
                      const isTarget = isCellActive && row === i && col === j;
                      const isDiagDep =
                        isCellActive &&
                        decision === "match" &&
                        row === i! - 1 &&
                        col === j! - 1;
                      const isUpDep =
                        isCellActive &&
                        decision !== "match" &&
                        row === i! - 1 &&
                        col === j;
                      const isLeftDep =
                        isCellActive &&
                        decision !== "match" &&
                        row === i &&
                        col === j! - 1;
                      const isBaseHighlight =
                        (decision === "init-col0" && col === 0 && row >= 1) ||
                        (decision === "init-row0" && row === 0);
                      const isPathMatch = isDone && matchedCellSet.has(`${row}-${col}`);
                      const isPathStep =
                        isDone && !isPathMatch && pathSet.has(`${row}-${col}`);

                      let cellBg = "var(--bg)";
                      let cellBorder = "var(--line)";
                      let textColor = "var(--ink)";
                      let arrowColor = "var(--soft)";
                      let fontWeight = 700;

                      if (isPathMatch || (isTarget && decision === "match") || isDiagDep) {
                        cellBg = "var(--mint)";
                        cellBorder = "var(--green)";
                        arrowColor = "var(--green)";
                        fontWeight = 800;
                      } else if (isPathStep) {
                        cellBg = "var(--paper)";
                        cellBorder = "var(--orange)";
                        arrowColor = "var(--orange)";
                        fontWeight = 800;
                      } else if (isTarget) {
                        cellBg = "var(--orange-soft)";
                        cellBorder = "var(--orange)";
                        arrowColor =
                          decision === "take-up" ? "var(--blue)" : "var(--violet)";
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
                        arrowColor = "var(--green)";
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
                              ? `c[${row},${col}]: LCS of "${x.slice(0, row)}" and "${y.slice(0, col)}"`
                              : `Base prefix length = 0`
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
              <code>↖</code> = matched letter (+1) &middot; <code>↑</code> = skip{" "}
              <code>xᵢ</code> &middot; <code>←</code> = skip <code>yⱼ</code>
            </span>
            <span>
              Answer in bottom-right: <code>c[{m}, {n}]</code>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
