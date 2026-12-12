import React from "react";
import { ActivityStep } from "../algorithms/activitySelection";

interface ActivitySelectionStageProps {
  step: ActivityStep;
}

const SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
function sub(num: number): string {
  return String(num)
    .split("")
    .map((d) => SUBSCRIPTS[Number(d)] ?? d)
    .join("");
}

export const ActivitySelectionStage: React.FC<ActivitySelectionStageProps> = ({
  step,
}) => {
  const {
    isSorted,
    activities,
    statuses,
    selectedIndices,
    lastFinish,
    currentIdx,
    maxTime,
    decision,
  } = step;

  const isDone = decision === "done";
  const currentAct =
    currentIdx !== null ? activities[currentIdx - 1] ?? null : null;
  const ticks = Array.from({ length: maxTime + 1 }, (_, t) => t);
  const selectedActs = selectedIndices
    .map((idx) => activities[idx - 1])
    .filter(Boolean);

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full overflow-hidden">
      {/* TOP BAR: LEGEND + LIVE VARIABLES */}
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
            <span>Selected (S)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{
                background: "var(--paper)",
                borderColor: "var(--orange)",
              }}
            />
            <span>Checking aᵢ</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--red-soft)", borderColor: "var(--red)" }}
            />
            <span>Overlap (Skip)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>last_finish Cutoff</span>
          </span>
        </div>

        <div
          className="flex items-center gap-2 text-[10px] lg:text-xs font-mono-tabular font-bold"
          style={{ color: "var(--ink)" }}
        >
          <span>
            i ={" "}
            <span style={{ color: "var(--orange)" }}>
              {currentIdx !== null ? currentIdx : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">
            ·
          </span>
          <span>
            last_finish ={" "}
            <span style={{ color: "var(--blue)" }}>
              {lastFinish !== null ? lastFinish : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">
            ·
          </span>
          <span>
            |S| ={" "}
            <span style={{ color: "var(--green)" }}>
              {selectedIndices.length}
            </span>
          </span>
        </div>
      </div>

      {/* MAIN VISUAL STAGE */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2 lg:p-3 flex flex-col gap-2.5 lg:gap-3">
        {/* 1. STACKED s[] & f[] ARRAYS + LIVE COMPATIBILITY CHECK */}
        <div
          className="rounded-xl border-2 p-2.5 lg:p-3 flex flex-col gap-2"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <div className="w-full max-w-[540px] mx-auto font-mono-tabular overflow-x-auto">
            <table className="w-full border-collapse text-center table-fixed min-w-[320px]">
              <thead>
                <tr>
                  <th
                    className="w-[54px] sm:w-[64px] text-right pr-2 pb-1 text-[10px] font-bold"
                    style={{ color: "var(--muted)" }}
                  >
                    {isSorted ? "Sorted" : "Input"}
                  </th>
                  {activities.map((act, idx) => {
                    const pos = idx + 1;
                    const st = statuses[idx];
                    const isPicked = st === "picked";
                    const isChecking = st === "checking";
                    const isSkipped = st === "skipped";
                    return (
                      <th
                        key={`${act.tag}-${pos}`}
                        className="pb-1 text-[10.5px] sm:text-[11px] font-extrabold"
                        style={{
                          color: isPicked
                            ? "var(--green)"
                            : isChecking
                              ? "var(--orange)"
                              : isSkipped
                                ? "var(--muted)"
                                : "var(--soft)",
                        }}
                      >
                        {isSorted ? `a${sub(pos)}` : act.tag}{" "}
                        {isPicked ? "✓" : ""}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {/* Start times s[] */}
                <tr>
                  <th
                    className="text-right pr-2 text-xs font-extrabold whitespace-nowrap"
                    style={{ color: "var(--orange)" }}
                  >
                    s[ ]
                  </th>
                  {activities.map((act, idx) => {
                    const st = statuses[idx];
                    let bg = "var(--bg)";
                    let border = "var(--edge)";
                    let opacity = 1;
                    if (st === "picked") {
                      bg = "var(--mint)";
                      border = "var(--green)";
                    } else if (st === "checking") {
                      bg =
                        decision === "check-ok"
                          ? "var(--mint)"
                          : decision === "check-fail"
                            ? "var(--red-soft)"
                            : "var(--orange-soft)";
                      border =
                        decision === "check-ok"
                          ? "var(--green)"
                          : decision === "check-fail"
                            ? "var(--red)"
                            : "var(--orange)";
                    } else if (st === "skipped") {
                      bg = "var(--hover)";
                      border = "var(--line)";
                      opacity = 0.55;
                    }
                    return (
                      <td key={`s-${idx}`} className="p-[1.5px]">
                        <div
                          className="rounded-t-md border-2 py-0.5 text-xs font-black transition-colors duration-150"
                          style={{
                            background: bg,
                            borderColor: border,
                            color: "var(--ink)",
                            opacity,
                          }}
                        >
                          {act.s}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* Finish times f[] */}
                <tr>
                  <th
                    className="text-right pr-2 text-xs font-extrabold whitespace-nowrap"
                    style={{ color: "var(--blue)" }}
                  >
                    f[ ]
                  </th>
                  {activities.map((act, idx) => {
                    const st = statuses[idx];
                    let bg = "var(--bg)";
                    let border = "var(--edge)";
                    let opacity = 1;
                    if (st === "picked") {
                      bg = "var(--mint)";
                      border = "var(--green)";
                    } else if (st === "checking") {
                      bg =
                        decision === "check-ok"
                          ? "var(--mint)"
                          : decision === "check-fail"
                            ? "var(--red-soft)"
                            : "var(--orange-soft)";
                      border =
                        decision === "check-ok"
                          ? "var(--green)"
                          : decision === "check-fail"
                            ? "var(--red)"
                            : "var(--orange)";
                    } else if (st === "skipped") {
                      bg = "var(--hover)";
                      border = "var(--line)";
                      opacity = 0.55;
                    }
                    return (
                      <td key={`f-${idx}`} className="p-[1.5px]">
                        <div
                          className="rounded-b-md border-2 py-0.5 text-xs font-black transition-colors duration-150"
                          style={{
                            background: bg,
                            borderColor: border,
                            color: "var(--ink)",
                            opacity,
                          }}
                        >
                          {act.f}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Live Compatibility Check Bar */}
          {currentAct && currentIdx !== null && !isDone && (
            <div
              className="rounded-lg border-2 px-2.5 py-1.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-mono-tabular text-[11px] sm:text-xs"
              style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
            >
              {decision === "pick-first" ? (
                <span
                  className="px-2.5 py-0.5 rounded border-2 font-black"
                  style={{
                    background: "var(--mint)",
                    borderColor: "var(--green)",
                    color: "var(--ink)",
                  }}
                >
                  Greedy Start: pick a₁ [{currentAct.s}, {currentAct.f}) &rarr;
                  set last_finish = {currentAct.f}
                </span>
              ) : (
                <>
                  <span
                    className="px-2 py-0.5 rounded border font-bold"
                    style={{
                      background: "var(--paper)",
                      borderColor: "var(--orange)",
                      color: "var(--ink)",
                    }}
                  >
                    a{sub(currentIdx)} = [{currentAct.s}, {currentAct.f})
                  </span>
                  <span className="font-bold">
                    s{sub(currentIdx)} ({currentAct.s}){" "}
                    {currentAct.s >= (lastFinish ?? 0) ? "≥" : "<"} last_finish (
                    {lastFinish})
                  </span>
                  <span className="font-bold">&rarr;</span>
                  {decision === "check-ok" || decision === "pick" ? (
                    <span
                      className="px-2 py-0.5 rounded border-2 font-black"
                      style={{
                        background: "var(--mint)",
                        borderColor: "var(--green)",
                        color: "var(--ink)",
                      }}
                    >
                      Compatible! {decision === "pick" ? `Add a${sub(currentIdx)}, last_finish = ${currentAct.f}` : "Pick aᵢ ✓"}
                    </span>
                  ) : (
                    <span
                      className="px-2 py-0.5 rounded border-2 font-black"
                      style={{
                        background: "var(--red-soft)",
                        borderColor: "var(--red)",
                        color: "var(--ink)",
                      }}
                    >
                      Overlaps [{currentAct.s}, {lastFinish})! Skip ✕
                    </span>
                  )}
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
                Optimal Set S ={" "}
                <span className="font-black">
                  {"{ "}
                  {selectedActs
                    .map((a) => `a${sub(a.sortedIdx)} [${a.s}, ${a.f})`)
                    .join(", ")}
                  {" }"}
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
                Max Count = {selectedIndices.length}
              </span>
            </div>
          )}

          {(decision === "unsorted" || decision === "sorted") && (
            <div
              className="text-center text-[11px] font-mono-tabular font-semibold"
              style={{ color: "var(--soft)" }}
            >
              {decision === "unsorted"
                ? "Activities start unsorted. Step forward to sort them by earliest finish time f."
                : "Now sorted by f₁ ≤ f₂ ≤ … ≤ fₙ! Next we greedily pick a₁ and scan left to right."}
            </div>
          )}
        </div>

        {/* 2. INTERACTIVE GANTT TIMELINE */}
        <div
          className="rounded-xl border-2 p-2.5 lg:p-3 flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-auto"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular">
            <span
              className="text-xs font-bold uppercase tracking-wide"
              style={{ color: "var(--ink)" }}
            >
              Activity Timeline &amp; Greedy Compatibility Scan
            </span>
            <span className="text-[10.5px]" style={{ color: "var(--soft)" }}>
              Compatible iff sᵢ ≥ last_finish (starts at or right of blue line)
            </span>
          </div>

          <div className="relative flex flex-col gap-1.5 font-mono-tabular min-w-[340px]">
            {/* Time Axis Header */}
            <div className="flex items-center">
              <div className="w-[74px] sm:w-[90px] shrink-0 text-[10px] font-bold pr-2 text-right" style={{ color: "var(--muted)" }}>
                Activity
              </div>
              <div className="relative flex-1 h-5">
                {ticks.map((t) => (
                  <span
                    key={t}
                    className="absolute top-0 text-[10px] font-bold -translate-x-1/2"
                    style={{
                      left: `${(t / maxTime) * 100}%`,
                      color:
                        lastFinish === t ? "var(--blue)" : "var(--muted)",
                      fontWeight: lastFinish === t ? 900 : 700,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="w-[62px] sm:w-[74px] shrink-0" />
            </div>

            {/* Rows with Vertical Gridlines & Cutoff Line */}
            <div className="relative flex flex-col gap-1.5">
              {/* Background vertical time gridlines + last_finish dashed cutoff */}
              <div className="flex pointer-events-none absolute inset-0">
                <div className="w-[74px] sm:w-[90px] shrink-0" />
                <div className="relative flex-1">
                  {ticks.map((t) => (
                    <div
                      key={t}
                      className="absolute top-0 bottom-0 w-[1px]"
                      style={{
                        left: `${(t / maxTime) * 100}%`,
                        background: "var(--line)",
                        opacity: 0.7,
                      }}
                    />
                  ))}
                  {lastFinish !== null && (
                    <div
                      className="absolute top-[-4px] bottom-[-4px] w-0 border-l-[2.5px] border-dashed z-20 transition-all duration-300"
                      style={{
                        left: `${(lastFinish / maxTime) * 100}%`,
                        borderColor: "var(--blue)",
                      }}
                    >
                      <span
                        className="absolute -top-4 -translate-x-1/2 px-1.5 py-[1px] rounded text-[9px] font-black whitespace-nowrap border"
                        style={{
                          background: "var(--blue-soft)",
                          borderColor: "var(--blue)",
                          color: "var(--ink)",
                        }}
                      >
                        last={lastFinish}
                      </span>
                    </div>
                  )}
                </div>
                <div className="w-[62px] sm:w-[74px] shrink-0" />
              </div>

              {/* Individual Activity Rows */}
              {activities.map((act, idx) => {
                const pos = idx + 1;
                const st = statuses[idx];
                const leftPct = (act.s / maxTime) * 100;
                const widthPct = ((act.f - act.s) / maxTime) * 100;

                const isChecking = st === "checking";
                const isPicked = st === "picked";
                const isSkipped = st === "skipped";

                const hasOverlap =
                  (isChecking || isSkipped) &&
                  lastFinish !== null &&
                  act.s < lastFinish;
                const overlapEnd = hasOverlap ? Math.min(act.f, lastFinish!) : act.s;
                const overlapRelWidth =
                  act.f > act.s
                    ? ((overlapEnd - act.s) / (act.f - act.s)) * 100
                    : 0;

                let barBg = "var(--paper)";
                let barBorder = "var(--edge)";
                let badgeLabel = isSorted ? "wait" : "input";
                let badgeBg = "var(--hover)";
                let badgeColor = "var(--soft)";
                let rowOpacity = 1;

                if (isPicked) {
                  barBg = "var(--mint)";
                  barBorder = "var(--green)";
                  badgeLabel = "PICK ✓";
                  badgeBg = "var(--mint)";
                  badgeColor = "var(--green)";
                } else if (isChecking) {
                  barBg =
                    decision === "check-ok"
                      ? "var(--mint)"
                      : decision === "check-fail"
                        ? "var(--red-soft)"
                        : "var(--orange-soft)";
                  barBorder =
                    decision === "check-ok"
                      ? "var(--green)"
                      : decision === "check-fail"
                        ? "var(--red)"
                        : "var(--orange)";
                  badgeLabel =
                    decision === "check-ok"
                      ? "OK ≥"
                      : decision === "check-fail"
                        ? "CLASH"
                        : "CHECK";
                  badgeBg = barBg;
                  badgeColor = barBorder;
                } else if (isSkipped) {
                  barBg = "var(--hover)";
                  barBorder = "var(--muted)";
                  badgeLabel = "SKIP";
                  badgeBg = "var(--hover)";
                  badgeColor = "var(--muted)";
                  rowOpacity = isDone ? 0.45 : 0.6;
                }

                return (
                  <div
                    key={`${act.tag}-${pos}`}
                    className="relative z-10 flex items-center h-[28px] sm:h-[30px] transition-opacity duration-200"
                    style={{ opacity: rowOpacity }}
                  >
                    <div
                      className="w-[74px] sm:w-[90px] shrink-0 pr-2 text-right text-[11px] font-bold truncate"
                      style={{
                        color: isPicked
                          ? "var(--green)"
                          : isChecking
                            ? "var(--orange)"
                            : "var(--ink)",
                      }}
                    >
                      {isSorted ? `a${sub(pos)}` : act.tag}{" "}
                      <span style={{ color: "var(--soft)", fontSize: "9.5px" }}>
                        [{act.s},{act.f})
                      </span>
                    </div>

                    {/* Timeline track */}
                    <div className="relative flex-1 h-full flex items-center">
                      <div
                        className="relative h-[22px] sm:h-[24px] rounded-md border-2 flex items-center justify-center overflow-hidden transition-all duration-200"
                        style={{
                          marginLeft: `${leftPct}%`,
                          width: `${widthPct}%`,
                          background: barBg,
                          borderColor: barBorder,
                          boxShadow:
                            isPicked || isChecking
                              ? "2px 2px 0 var(--shadow)"
                              : "none",
                        }}
                      >
                        {/* Overlap segment highlight */}
                        {hasOverlap && overlapRelWidth > 0 && (
                          <div
                            className="absolute left-0 top-0 bottom-0"
                            style={{
                              width: `${overlapRelWidth}%`,
                              background: "var(--red)",
                              opacity: isChecking ? 0.35 : 0.16,
                            }}
                          />
                        )}
                        <span
                          className="relative z-10 text-[10px] sm:text-[11px] font-black whitespace-nowrap px-1"
                          style={{ color: "var(--ink)" }}
                        >
                          {isSorted ? `a${sub(pos)}` : act.tag} [{act.s}–{act.f}]
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="w-[62px] sm:w-[74px] shrink-0 pl-1.5 flex justify-end">
                      <span
                        className="px-1.5 py-0.5 rounded border text-[9.5px] font-black tracking-tight whitespace-nowrap"
                        style={{
                          background: badgeBg,
                          borderColor: barBorder,
                          color: badgeColor,
                        }}
                      >
                        {badgeLabel}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Combined Non-Overlapping Schedule Track S */}
              {selectedActs.length > 0 && (
                <div
                  className="relative z-10 flex items-center h-[32px] mt-1 pt-1.5 border-t-2"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div
                    className="w-[74px] sm:w-[90px] shrink-0 pr-2 text-right text-[11px] font-black"
                    style={{ color: "var(--green)" }}
                  >
                    Chosen S
                  </div>
                  <div className="relative flex-1 h-[24px]">
                    {selectedActs.map((act) => {
                      const leftPct = (act.s / maxTime) * 100;
                      const widthPct = ((act.f - act.s) / maxTime) * 100;
                      return (
                        <div
                          key={`chosen-${act.sortedIdx}`}
                          className="absolute top-0 bottom-0 rounded-md border-2 flex items-center justify-center text-[10px] font-black"
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                            background: "var(--mint)",
                            borderColor: "var(--green)",
                            color: "var(--ink)",
                          }}
                        >
                          a{sub(act.sortedIdx)}
                        </div>
                      );
                    })}
                  </div>
                  <div className="w-[62px] sm:w-[74px] shrink-0 pl-1.5 text-right text-[10px] font-black" style={{ color: "var(--green)" }}>
                    {selectedActs.length} picked
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono-tabular"
            style={{ color: "var(--soft)" }}
          >
            <span>
              Greedy rule: always pick the compatible activity with the{" "}
              <strong>smallest finish time fᵢ</strong>
            </span>
            <span>
              Total time: <code>O(n log n)</code> sort + <code>O(n)</code> scan
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
