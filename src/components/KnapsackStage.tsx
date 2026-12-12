import React, { useMemo } from "react";
import { KnapsackStep } from "../algorithms/knapsack";

interface KnapsackStageProps {
  step: KnapsackStep;
}

const SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
function sub(num: number): string {
  return String(num)
    .split("")
    .map((d) => SUBSCRIPTS[Number(d)] ?? d)
    .join("");
}

export const KnapsackStage: React.FC<KnapsackStageProps> = ({ step }) => {
  const {
    capacity,
    items,
    M,
    pickedGrid,
    i,
    w,
    skipOpt,
    pickBase,
    pickOpt,
    decision,
    nextW,
    chosenIds,
    backtrackPath,
  } = step;

  const isFillActive =
    i !== null &&
    w !== null &&
    (decision === "too-heavy" || decision === "skip" || decision === "pick");
  const isBacktrackActive =
    i !== null &&
    w !== null &&
    (decision === "backtrack-pick" || decision === "backtrack-skip");
  const isDone = decision === "done";
  const showBacktrackVisual = isBacktrackActive || isDone;

  const currentItem = i !== null && i >= 1 ? items[i - 1] ?? null : null;
  const activeVal = i !== null && w !== null ? M[i]?.[w] ?? null : null;

  const chosenSet = useMemo(() => new Set(chosenIds), [chosenIds]);
  const pathMap = useMemo(() => {
    const map = new Map<string, boolean>();
    if (!showBacktrackVisual) return map;
    for (const node of backtrackPath) {
      map.set(`${node.i}-${node.w}`, node.picked);
    }
    return map;
  }, [showBacktrackVisual, backtrackPath]);

  const totalChosenWeight = useMemo(
    () =>
      items
        .filter((it) => chosenSet.has(it.id))
        .reduce((acc, it) => acc + it.weight, 0),
    [items, chosenSet]
  );

  const totalChosenValue = useMemo(
    () =>
      items
        .filter((it) => chosenSet.has(it.id))
        .reduce((acc, it) => acc + it.value, 0),
    [items, chosenSet]
  );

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
            <span>Pick Item (+vᵢ)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{
                background: "var(--violet-soft)",
                borderColor: "var(--violet)",
              }}
            />
            <span>Skip (↑)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Too Heavy (wᵢ &gt; w)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{
                background: "var(--paper)",
                borderColor: "var(--orange)",
              }}
            />
            <span>Backtrack Check</span>
          </span>
        </div>

        <div
          className="flex items-center gap-2 text-[10px] lg:text-xs font-mono-tabular font-bold"
          style={{ color: "var(--ink)" }}
        >
          <span>
            W = <span style={{ color: "var(--blue)" }}>{capacity}</span>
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
            w ={" "}
            <span style={{ color: "var(--orange)" }}>
              {w !== null ? w : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">
            ·
          </span>
          <span>
            M[i,w] ={" "}
            <span style={{ color: "var(--green)" }}>
              {activeVal !== null ? activeVal : "—"}
            </span>
          </span>
        </div>
      </div>

      {/* MAIN VISUAL STAGE */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2 lg:p-3 flex flex-col gap-2.5 lg:gap-3">
        {/* 1. STACKED WEIGHT & VALUE ARRAYS + LIVE FORMULA / BACKTRACK BAR */}
        <div
          className="rounded-xl border-2 p-2.5 lg:p-3 flex flex-col gap-2"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          {/* Two aligned arrays stacked directly one under another */}
          <div className="w-full max-w-[480px] mx-auto font-mono-tabular">
            <table className="w-full border-collapse text-center table-fixed">
              <thead>
                <tr>
                  <th
                    className="w-[74px] sm:w-[86px] text-right pr-2 pb-1 text-[10px] font-bold"
                    style={{ color: "var(--muted)" }}
                  >
                    Item i
                  </th>
                  {items.map((item) => {
                    const isCur = (isFillActive || isBacktrackActive) && i === item.id;
                    const isChosen = showBacktrackVisual && chosenSet.has(item.id);
                    return (
                      <th
                        key={item.id}
                        className="pb-1 text-[10.5px] sm:text-[11px] font-extrabold"
                        style={{
                          color: isChosen
                            ? "var(--green)"
                            : isCur
                              ? "var(--orange)"
                              : "var(--soft)",
                        }}
                      >
                        i={item.id} {isChosen ? "✓" : ""}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {/* Weight Array w[] */}
                <tr>
                  <th
                    className="text-right pr-2 text-xs font-extrabold whitespace-nowrap"
                    style={{ color: "var(--blue)" }}
                  >
                    w[ ]
                  </th>
                  {items.map((item) => {
                    const isCur = (isFillActive || isBacktrackActive) && i === item.id;
                    const isChosen = showBacktrackVisual && chosenSet.has(item.id);
                    const isTooHeavy = isFillActive && i === item.id && decision === "too-heavy";

                    let bg = "var(--bg)";
                    let border = "var(--edge)";
                    if (isChosen || (isCur && decision === "pick")) {
                      bg = "var(--mint)";
                      border = "var(--green)";
                    } else if (isTooHeavy) {
                      bg = "var(--blue-soft)";
                      border = "var(--blue)";
                    } else if (isCur) {
                      bg = "var(--orange-soft)";
                      border = "var(--orange)";
                    }

                    return (
                      <td key={`w-${item.id}`} className="p-[1.5px]">
                        <div
                          className="rounded-t-md border-2 py-1 text-xs sm:text-[13px] font-black transition-colors duration-150"
                          style={{
                            background: bg,
                            borderColor: border,
                            color: "var(--ink)",
                            opacity: isDone && !isChosen ? 0.5 : 1,
                          }}
                        >
                          {item.weight}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* Value Array v[] directly beneath w[] */}
                <tr>
                  <th
                    className="text-right pr-2 text-xs font-extrabold whitespace-nowrap"
                    style={{ color: "var(--green)" }}
                  >
                    v[ ]
                  </th>
                  {items.map((item) => {
                    const isCur = (isFillActive || isBacktrackActive) && i === item.id;
                    const isChosen = showBacktrackVisual && chosenSet.has(item.id);
                    const isTooHeavy = isFillActive && i === item.id && decision === "too-heavy";

                    let bg = "var(--bg)";
                    let border = "var(--edge)";
                    if (isChosen || (isCur && decision === "pick")) {
                      bg = "var(--mint)";
                      border = "var(--green)";
                    } else if (isTooHeavy) {
                      bg = "var(--blue-soft)";
                      border = "var(--blue)";
                    } else if (isCur) {
                      bg = "var(--orange-soft)";
                      border = "var(--orange)";
                    }

                    return (
                      <td key={`v-${item.id}`} className="p-[1.5px]">
                        <div
                          className="rounded-b-md border-2 py-1 text-xs sm:text-[13px] font-black transition-colors duration-150"
                          style={{
                            background: bg,
                            borderColor: border,
                            color: "var(--ink)",
                            opacity: isDone && !isChosen ? 0.5 : 1,
                          }}
                        >
                          {item.value}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Live Fill Decision Formula */}
          {isFillActive && i !== null && w !== null && currentItem && (
            <div
              className="rounded-lg border-2 px-2.5 py-1.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-mono-tabular text-[11px] sm:text-xs"
              style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
            >
              {decision === "too-heavy" ? (
                <>
                  <span
                    className="px-2 py-0.5 rounded border font-bold"
                    style={{
                      background: "var(--blue-soft)",
                      borderColor: "var(--blue)",
                      color: "var(--ink)",
                    }}
                  >
                    w[{i}] = {currentItem.weight} &gt; limit w = {w}
                  </span>
                  <span className="font-bold">&rarr; copy above</span>
                  <span
                    className="px-2 py-0.5 rounded border-2 font-black"
                    style={{
                      background: "var(--blue-soft)",
                      borderColor: "var(--blue)",
                      color: "var(--ink)",
                    }}
                  >
                    ↑ M[{i - 1},{w}] = {activeVal}
                  </span>
                </>
              ) : (
                <>
                  <span className="font-bold" style={{ color: "var(--soft)" }}>
                    max(
                  </span>
                  <span
                    className="px-2 py-0.5 rounded border-2 font-bold"
                    style={{
                      background:
                        decision === "skip"
                          ? "var(--violet-soft)"
                          : "var(--surface)",
                      borderColor:
                        decision === "skip" ? "var(--violet)" : "var(--line)",
                      color: "var(--ink)",
                      opacity: decision === "skip" ? 1 : 0.72,
                    }}
                  >
                    ↑ Skip M[{i - 1},{w}] = <strong>{skipOpt}</strong>
                  </span>
                  <span style={{ color: "var(--muted)" }}>,</span>
                  <span
                    className="px-2 py-0.5 rounded border-2 font-bold"
                    style={{
                      background:
                        decision === "pick" ? "var(--mint)" : "var(--surface)",
                      borderColor:
                        decision === "pick" ? "var(--green)" : "var(--line)",
                      color: "var(--ink)",
                      opacity: decision === "pick" ? 1 : 0.72,
                    }}
                  >
                    ↖ Pick v[{i}]({currentItem.value}) + M[{i - 1},
                    {w - currentItem.weight}]({pickBase}) ={" "}
                    <strong>{pickOpt}</strong>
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
                    {activeVal} {decision === "pick" ? "✓" : "↑"}
                  </span>
                </>
              )}
            </div>
          )}

          {/* Step-by-step Backtracking Formula Bar */}
          {isBacktrackActive && i !== null && w !== null && currentItem && (
            <div
              className="rounded-lg border-2 px-2.5 py-1.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-mono-tabular text-[11px] sm:text-xs"
              style={{
                background:
                  decision === "backtrack-pick"
                    ? "var(--mint)"
                    : "var(--paper)",
                borderColor:
                  decision === "backtrack-pick"
                    ? "var(--green)"
                    : "var(--orange)",
              }}
            >
              <span className="font-extrabold" style={{ color: "var(--ink)" }}>
                Check M[{i},{w}]={activeVal} vs above M[{i - 1},{w}]={skipOpt}
              </span>
              <span className="font-bold">&rarr;</span>
              {decision === "backtrack-pick" ? (
                <span
                  className="px-2 py-0.5 rounded border-2 font-black"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--green)",
                    color: "var(--ink)",
                  }}
                >
                  {activeVal} &ne; {skipOpt}: PICK Item {i} (w={currentItem.weight}, v={currentItem.value}) &rarr; jump to M[{i - 1}, {w}&minus;{currentItem.weight}] = M[{i - 1}, {nextW}]
                </span>
              ) : (
                <span
                  className="px-2 py-0.5 rounded border-2 font-black"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--orange)",
                    color: "var(--ink)",
                  }}
                >
                  {activeVal} == {skipOpt}: SKIP Item {i} &rarr; move up to M[{i - 1}, {nextW}]
                </span>
              )}
            </div>
          )}

          {/* Final Optimal Pack Summary */}
          {isDone && (
            <div
              className="rounded-lg border-2 px-3 py-1.5 flex flex-wrap items-center justify-center gap-3 font-mono-tabular"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            >
              <span
                className="text-xs sm:text-sm font-bold"
                style={{ color: "var(--ink)" }}
              >
                Selected Items:{" "}
                <span className="font-black">
                  {items
                    .filter((it) => chosenSet.has(it.id))
                    .map((it) => `Item ${it.id} (w=${it.weight}, v=${it.value})`)
                    .join(" + ") || "None"}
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
                Weight {totalChosenWeight}/{capacity} · Max Value ={" "}
                {totalChosenValue}
              </span>
            </div>
          )}

          {!isFillActive && !isBacktrackActive && !isDone && (
            <div
              className="text-center text-[11px] font-mono-tabular font-semibold"
              style={{ color: "var(--soft)" }}
            >
              Row <code>0</code> starts at <code>0</code> because <code>0</code>{" "}
              items yield <code>0</code> value for any weight limit <code>w</code>.
            </div>
          )}
        </div>

        {/* 2. DP TABLE M[0..n, 0..W] */}
        <div
          className="rounded-xl border-2 p-2 lg:p-3 flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-auto"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular">
            <span
              className="text-xs font-bold uppercase tracking-wide"
              style={{ color: "var(--ink)" }}
            >
              DP Table M[i, w]
            </span>
            <span className="text-[10.5px]" style={{ color: "var(--soft)" }}>
              {isBacktrackActive
                ? `Tracing backward from M[${items.length}, ${capacity}]: if M[i,w] ≠ M[i−1,w], item i was picked!`
                : `Rows i = 0..${items.length} · Weight limit w = 0..${capacity}`}
            </span>
          </div>

          <table className="w-full border-collapse font-mono-tabular text-center table-fixed">
            <thead>
              <tr>
                <th
                  className="text-[10px] font-bold py-1 border-b w-[78px] sm:w-[92px]"
                  style={{ color: "var(--muted)", borderColor: "var(--line)" }}
                >
                  i \ w
                </th>
                {Array.from({ length: capacity + 1 }, (_, col) => {
                  const activeCol = (isFillActive || isBacktrackActive) && w === col;
                  return (
                    <th
                      key={col}
                      className="py-1 border-b text-xs sm:text-[13px] font-black"
                      style={{
                        borderColor: "var(--line)",
                        color: activeCol ? "var(--orange)" : "var(--ink)",
                      }}
                    >
                      {col}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: items.length + 1 }, (_, row) => {
                const item = row >= 1 ? items[row - 1] : null;
                const activeRow = (isFillActive || isBacktrackActive) && i === row;
                return (
                  <tr key={row}>
                    <th
                      className="py-1 pr-1.5 border-r text-right"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <div className="flex items-center justify-end gap-1 leading-tight">
                        <span
                          className="text-[11px] sm:text-xs font-black whitespace-nowrap"
                          style={{
                            color: activeRow ? "var(--orange)" : "var(--ink)",
                          }}
                        >
                          {item
                            ? `i=${row} (${item.weight},${item.value})`
                            : "i=0 (∅)"}
                        </span>
                      </div>
                    </th>
                    {Array.from({ length: capacity + 1 }, (_, col) => {
                      const val = M[row]?.[col];
                      const picked = pickedGrid[row]?.[col];
                      const isTarget =
                        (isFillActive || isBacktrackActive) &&
                        row === i &&
                        col === w;
                      const isSkipDep =
                        isFillActive && row === i! - 1 && col === w;
                      const isPickDep =
                        isFillActive &&
                        decision !== "too-heavy" &&
                        currentItem !== null &&
                        row === i! - 1 &&
                        col === w! - currentItem.weight;
                      const isBacktrackCompare =
                        isBacktrackActive && row === i! - 1 && col === w;
                      const isBacktrackNext =
                        isBacktrackActive &&
                        decision === "backtrack-pick" &&
                        nextW !== null &&
                        row === i! - 1 &&
                        col === nextW;
                      const isBaseRow = decision === "init-row0" && row === 0;
                      const pathPicked = pathMap.get(`${row}-${col}`);

                      let cellBg = "var(--bg)";
                      let cellBorder = "var(--line)";
                      let textColor = "var(--ink)";
                      let badgeColor = "var(--soft)";
                      let fontWeight = 700;

                      let cellOpacity = 1;
                      if (showBacktrackVisual) {
                        const onFocus =
                          isTarget ||
                          isBacktrackCompare ||
                          isBacktrackNext ||
                          pathPicked !== undefined;
                        if (!onFocus) cellOpacity = 0.42;
                      }

                      if (isTarget && isBacktrackActive) {
                        cellBg =
                          decision === "backtrack-pick"
                            ? "var(--mint)"
                            : "var(--paper)";
                        cellBorder =
                          decision === "backtrack-pick"
                            ? "var(--green)"
                            : "var(--orange)";
                        badgeColor = cellBorder;
                        fontWeight = 900;
                      } else if (isBacktrackNext) {
                        cellBg = "var(--yellow)";
                        cellBorder = "var(--edge)";
                        badgeColor = "var(--on-yellow)";
                        textColor = "var(--on-yellow)";
                        fontWeight = 900;
                      } else if (isBacktrackCompare) {
                        cellBg = "var(--orange-soft)";
                        cellBorder = "var(--orange)";
                        fontWeight = 800;
                      } else if (pathPicked === true) {
                        cellBg = "var(--mint)";
                        cellBorder = "var(--green)";
                        badgeColor = "var(--green)";
                        fontWeight = 800;
                      } else if (pathPicked === false) {
                        cellBg = "var(--paper)";
                        cellBorder = "var(--orange)";
                        badgeColor = "var(--orange)";
                        fontWeight = 800;
                      } else if (isTarget) {
                        cellBg =
                          decision === "pick"
                            ? "var(--mint)"
                            : decision === "too-heavy"
                              ? "var(--blue-soft)"
                              : "var(--violet-soft)";
                        cellBorder =
                          decision === "pick"
                            ? "var(--green)"
                            : decision === "too-heavy"
                              ? "var(--blue)"
                              : "var(--violet)";
                        badgeColor = cellBorder;
                        fontWeight = 800;
                      } else if (isPickDep) {
                        cellBg = "var(--mint)";
                        cellBorder = "var(--green)";
                        fontWeight = 800;
                      } else if (isSkipDep) {
                        cellBg =
                          decision === "too-heavy"
                            ? "var(--blue-soft)"
                            : "var(--violet-soft)";
                        cellBorder =
                          decision === "too-heavy"
                            ? "var(--blue)"
                            : "var(--violet)";
                        fontWeight = 800;
                      } else if (isBaseRow) {
                        cellBg = "var(--paper)";
                        cellBorder = "var(--orange)";
                        fontWeight = 800;
                      } else if (row === 0) {
                        cellBg = "var(--hover)";
                        textColor = "var(--soft)";
                      } else if (picked === true) {
                        badgeColor = "var(--green)";
                      } else if (picked === false) {
                        badgeColor = "var(--muted)";
                      }

                      return (
                        <td
                          key={col}
                          className="p-[2px]"
                          title={
                            row > 0
                              ? `M[${row},${col}]: best value from items 1..${row} with weight ≤ ${col}`
                              : `Base case M[0,${col}] = 0`
                          }
                        >
                          <div
                            className="rounded border-[1.5px] px-1 py-1 sm:py-1.5 flex items-center justify-center gap-0.5 text-[11px] sm:text-xs leading-none transition-all duration-150"
                            style={{
                              background: cellBg,
                              borderColor: cellBorder,
                              color: textColor,
                              fontWeight,
                              opacity: cellOpacity,
                              minHeight: "28px",
                            }}
                          >
                            {picked !== null && (
                              <span
                                className="text-[10px] font-black"
                                style={{ color: badgeColor }}
                              >
                                {picked ? "✓" : "↑"}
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
              Row: <code>i (w{sub(1)}, v{sub(1)})</code> &middot; <code>✓</code> = picked
              &middot; <code>↑</code> = skipped
            </span>
            <span>
              Backtrack rule: <code>M[i, w] &ne; M[i&minus;1, w]</code> &rarr; pick item <code>i</code>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
