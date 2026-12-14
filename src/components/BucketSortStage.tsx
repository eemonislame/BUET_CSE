import React from "react";
import { BucketSortStep } from "../algorithms/bucketSort";

interface BucketSortStageProps {
  step: BucketSortStep;
}

export const BucketSortStage: React.FC<BucketSortStageProps> = ({ step }) => {
  const n = step.n;
  const sortedBucketSet = new Set(step.sortedBuckets);
  const displayRow = step.phaseKind === "done" ? step.output : step.A;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Top Bar: Legend + Live Bucket Index Formula */}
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
              style={{ background: "var(--orange)", borderColor: "var(--edge)" }}
            />
            <span>Active A[i]</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Target Bucket</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Sorted Bucket / Output</span>
          </span>
        </div>

        {step.formulaText && (
          <div
            className="text-[10px] lg:text-xs font-mono-tabular font-extrabold px-2 py-0.5 rounded border"
            style={{
              background: step.phaseKind === "done" ? "var(--mint)" : "var(--paper)",
              borderColor: step.phaseKind === "done" ? "var(--green)" : "var(--edge)",
              color: "var(--ink)",
            }}
          >
            {step.formulaText}
          </div>
        )}
      </div>

      {/* Row 1: Input / Concatenated Array A[1..n] */}
      <div className="shrink-0 px-3 pt-2.5 pb-2 flex flex-col items-center gap-1">
        <div className="w-full max-w-[640px] flex items-center justify-between font-mono-tabular text-[11px] lg:text-xs font-extrabold">
          <span
            style={{
              color: step.phaseKind === "done" ? "var(--green)" : "var(--ink)",
            }}
          >
            {step.phaseKind === "done"
              ? `Sorted Output (${n} items)`
              : `Input Array A[1..${n}] in [0, 1)`}
          </span>
          <span style={{ color: "var(--muted)" }}>n = {n} buckets</span>
        </div>

        <div className="w-full max-w-[640px] flex items-center justify-center gap-1.5 flex-wrap">
          {displayRow.map((val, idx) => {
            const isActive = step.activeAIdx === idx;
            const isDone = step.phaseKind === "done";
            return (
              <div
                key={`bs-a-${idx}`}
                className="px-2 py-1 rounded-md border-2 font-mono-tabular text-xs font-extrabold transition-all duration-150"
                style={{
                  background: isActive
                    ? "var(--orange)"
                    : isDone
                      ? "var(--mint)"
                      : "var(--surface)",
                  borderColor: isDone ? "var(--green)" : "var(--edge)",
                  color: isActive ? "#232323" : "var(--ink)",
                  boxShadow: isActive ? "2px 2px 0 var(--shadow)" : undefined,
                  transform: isActive ? "translateY(-2px)" : undefined,
                }}
              >
                {val.toFixed(2)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 2: n Buckets B[0..n-1] */}
      <div className="flex-1 min-h-0 overflow-y-auto sm:overflow-visible px-2.5 sm:px-3 pb-2.5 sm:pb-3 pt-1 flex flex-col">
        <div
          className="grid gap-1.5 flex-1 min-h-0"
          style={{
            gridTemplateColumns: `repeat(${Math.min(n, 5)}, minmax(0, 1fr))`,
          }}
        >
          {step.buckets.map((bucket, bIdx) => {
            const isActive = step.activeBucket === bIdx;
            const isSorted = sortedBucketSet.has(bIdx);
            const lo = (bIdx / n).toFixed(2);
            const hi = ((bIdx + 1) / n).toFixed(2);

            return (
              <div
                key={`b-${bIdx}`}
                className="rounded-lg border-2 flex flex-col overflow-hidden min-h-[76px]"
                style={{
                  background: isActive
                    ? "var(--blue-soft)"
                    : isSorted && bucket.length > 0
                      ? "var(--mint)"
                      : "var(--surface)",
                  borderColor: isActive
                    ? "var(--blue)"
                    : isSorted && bucket.length > 0
                      ? "var(--green)"
                      : "var(--edge)",
                  boxShadow: isActive ? "2px 2px 0 var(--shadow)" : undefined,
                }}
              >
                <div
                  className="shrink-0 px-1.5 py-0.5 border-b-2 flex items-center justify-between font-mono-tabular text-[10px] font-black"
                  style={{
                    background: isActive
                      ? "var(--blue)"
                      : isSorted && bucket.length > 0
                        ? "var(--green)"
                        : "var(--bg)",
                    borderColor: isActive
                      ? "var(--blue)"
                      : isSorted && bucket.length > 0
                        ? "var(--green)"
                        : "var(--edge)",
                    color:
                      isActive || (isSorted && bucket.length > 0)
                        ? "#FFFFFF"
                        : "var(--ink)",
                  }}
                >
                  <span>B[{bIdx}]</span>
                  <span className="opacity-80 text-[8.5px] hidden sm:inline">
                    [{lo},{hi})
                  </span>
                </div>
                <div className="flex-1 p-1 flex flex-col items-center justify-start gap-1 overflow-y-auto">
                  {bucket.length === 0 ? (
                    <span
                      className="font-mono-tabular text-[10px] m-auto"
                      style={{ color: "var(--muted)" }}
                    >
                      ∅
                    </span>
                  ) : (
                    bucket.map((val, itemIdx) => {
                      const isNewest =
                        isActive &&
                        step.phaseKind === "scatter" &&
                        itemIdx === bucket.length - 1;
                      return (
                        <span
                          key={`bi-${bIdx}-${itemIdx}-${val}`}
                          className="w-full text-center rounded border px-1 py-0.5 font-mono-tabular text-[11px] font-extrabold"
                          style={{
                            background: isNewest
                              ? "var(--yellow)"
                              : "var(--surface)",
                            borderColor: "var(--edge)",
                            color: isNewest ? "var(--on-yellow)" : "var(--ink)",
                          }}
                        >
                          {val.toFixed(2)}
                        </span>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
