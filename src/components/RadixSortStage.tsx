import React from "react";
import { motion } from "motion/react";
import { passPlaceName, RadixSortStep } from "../algorithms/radixSort";

interface RadixSortStageProps {
  step: RadixSortStep;
}

export const RadixSortStage: React.FC<RadixSortStageProps> = ({ step }) => {
  const passPlace = step.pass ? passPlaceName(step.pass) : null;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Top Bar: Legend + Live Pass Info */}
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
            <span>Active Digit</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Bucket 0..9</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Sorted / Collected</span>
          </span>
        </div>

        <div
          className="text-[10px] lg:text-xs font-mono-tabular font-extrabold px-2 py-0.5 rounded border"
          style={{
            background: step.phaseKind === "done" ? "var(--mint)" : "var(--paper)",
            borderColor: step.phaseKind === "done" ? "var(--green)" : "var(--edge)",
            color: "var(--ink)",
          }}
        >
          {step.pass
            ? `Pass ${step.pass}/${step.d}: ${passPlace}`
            : step.formulaText || "Radix Sort"}
        </div>
      </div>

      {/* Array A with Split Digits */}
      <div className="shrink-0 px-3 pt-3 pb-2 flex flex-col items-center gap-1.5">
        <div className="w-full max-w-[620px] flex items-center justify-between font-mono-tabular text-[11px] lg:text-xs font-extrabold">
          <span
            style={{
              color: step.phaseKind === "done" ? "var(--green)" : "var(--ink)",
            }}
          >
            Array A ({step.arr.length} items)
          </span>
          {step.formulaText && (
            <span style={{ color: "var(--blue)" }}>{step.formulaText}</span>
          )}
        </div>

        <div className="w-full max-w-[620px] flex items-center justify-center gap-2 flex-wrap">
          {step.arr.map((num, idx) => {
            const padded = String(num).padStart(step.d, "0");
            const rawStr = String(num);
            const leadingZeros = step.d - rawStr.length;
            const isActive = step.activeIdx === idx;
            const isDone =
              step.phaseKind === "done" || step.phaseKind === "collect";

            // Highlight index within padded string: pass=1 -> d-1, pass=2 -> d-2, ...
            const activeCharIdx = step.pass ? step.d - step.pass : -1;

            return (
              <motion.div
                key={`radix-item-${idx}-${num}`}
                layout
                transition={{ duration: 0.2 }}
                className="rounded-lg border-2 px-2 py-1.5 flex items-center gap-0.5 font-mono-tabular"
                style={{
                  background: isActive
                    ? "var(--orange-soft)"
                    : isDone
                      ? "var(--mint)"
                      : "var(--surface)",
                  borderColor: isActive
                    ? "var(--orange)"
                    : isDone
                      ? "var(--green)"
                      : "var(--edge)",
                  boxShadow: isActive ? "2px 2px 0 var(--shadow)" : undefined,
                  transform: isActive ? "translateY(-2px)" : undefined,
                }}
              >
                {padded.split("").map((ch, cIdx) => {
                  const isActiveDigit = cIdx === activeCharIdx;
                  const isLeadingZero = cIdx < leadingZeros;
                  return (
                    <span
                      key={cIdx}
                      className="inline-flex items-center justify-center w-5 h-6 rounded text-sm sm:text-base font-extrabold"
                      style={{
                        background: isActiveDigit ? "var(--yellow)" : "transparent",
                        color: isActiveDigit
                          ? "var(--on-yellow)"
                          : isLeadingZero
                            ? "var(--muted)"
                            : "var(--ink)",
                        border: isActiveDigit
                          ? "1.5px solid var(--edge)"
                          : "1.5px solid transparent",
                        opacity: isLeadingZero && !isActiveDigit ? 0.45 : 1,
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 10 Stable Digit Buckets (0..9) */}
      <div className="flex-1 min-h-0 overflow-y-auto sm:overflow-visible px-2.5 sm:px-3 pb-2.5 sm:pb-3 pt-1 flex flex-col">
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 flex-1 min-h-0">
          {step.buckets.map((bucket, digit) => {
            const isTarget = step.activeBucket === digit;
            return (
              <div
                key={`bucket-${digit}`}
                className="rounded-lg border-2 flex flex-col overflow-hidden min-h-[82px]"
                style={{
                  background: isTarget ? "var(--blue-soft)" : "var(--surface)",
                  borderColor: isTarget ? "var(--blue)" : "var(--edge)",
                  boxShadow: isTarget ? "2px 2px 0 var(--shadow)" : undefined,
                }}
              >
                <div
                  className="shrink-0 text-center font-mono-tabular text-[11px] font-black py-0.5 border-b-2"
                  style={{
                    background: isTarget ? "var(--blue)" : "var(--bg)",
                    borderColor: isTarget ? "var(--blue)" : "var(--edge)",
                    color: isTarget ? "#FFFFFF" : "var(--ink)",
                  }}
                >
                  {digit}
                </div>
                <div className="flex-1 p-1 flex flex-col items-center justify-start gap-1 overflow-y-auto">
                  {bucket.map((val, bIdx) => (
                    <span
                      key={`${digit}-${bIdx}-${val}`}
                      className="w-full text-center rounded border px-1 py-0.5 font-mono-tabular text-[10.5px] font-bold"
                      style={{
                        background:
                          isTarget && bIdx === bucket.length - 1
                            ? "var(--yellow)"
                            : "var(--paper)",
                        borderColor: "var(--edge)",
                        color:
                          isTarget && bIdx === bucket.length - 1
                            ? "var(--on-yellow)"
                            : "var(--ink)",
                      }}
                    >
                      {val}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
