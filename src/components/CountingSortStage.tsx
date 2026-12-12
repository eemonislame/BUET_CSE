import React from "react";
import { CountingSortStep } from "../algorithms/countingSort";

interface CountingSortStageProps {
  step: CountingSortStep;
}

export const CountingSortStage: React.FC<CountingSortStageProps> = ({
  step,
}) => {
  const n = step.A.length;
  const k = step.k;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Top Bar: Legend + Live Formula */}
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
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>Active A[j]</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Count C[i]</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Placed B[1..n]</span>
          </span>
        </div>

        {step.formulaText && (
          <div
            className="text-[10px] lg:text-xs font-mono-tabular font-extrabold px-2 py-0.5 rounded border"
            style={{
              background: step.done ? "var(--mint)" : "var(--paper)",
              borderColor: step.done ? "var(--green)" : "var(--edge)",
              color: "var(--ink)",
            }}
          >
            {step.formulaText}
          </div>
        )}
      </div>

      {/* Main 3-Array Stage */}
      <div className="flex-1 min-h-0 flex flex-col justify-evenly gap-2.5 p-3 lg:p-5 overflow-y-auto">
        {/* 1. Input Array A[1..n] */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-full max-w-[600px] flex items-center justify-between font-mono-tabular text-[11px] lg:text-xs font-extrabold">
            <span style={{ color: "var(--orange)" }}>Input Array A[1..{n}]</span>
            <span style={{ color: "var(--muted)" }}>k = max(A) = {k}</span>
          </div>
          <div className="w-full max-w-[600px] flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
            {step.A.map((val, idx0) => {
              const idx1 = idx0 + 1;
              const isActive = step.activeAIdx === idx1;
              return (
                <div key={`A-${idx1}`} className="flex flex-col items-center gap-1">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg border-2 flex items-center justify-center font-mono-tabular text-sm sm:text-base font-extrabold transition-all duration-150"
                    style={{
                      background: isActive ? "var(--orange)" : "var(--surface)",
                      borderColor: isActive ? "var(--edge)" : "var(--edge)",
                      color: isActive ? "#232323" : "var(--ink)",
                      boxShadow: isActive ? "2px 2px 0 var(--shadow)" : undefined,
                      transform: isActive ? "translateY(-2px)" : undefined,
                    }}
                  >
                    {val}
                  </div>
                  <span
                    className="font-mono-tabular text-[10px] font-bold"
                    style={{
                      color: isActive ? "var(--orange)" : "var(--muted)",
                    }}
                  >
                    {isActive ? `j=${idx1}` : idx1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Count / Prefix Array C[0..k] */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-full max-w-[600px] flex items-center justify-between font-mono-tabular text-[11px] lg:text-xs font-extrabold">
            <span style={{ color: "var(--blue)" }}>Count / Position Array C[0..{k}]</span>
            <span style={{ color: "var(--muted)" }}>index = value 0..{k}</span>
          </div>
          <div className="w-full max-w-[600px] flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
            {(step.C ?? []).map((cnt, valIdx) => {
              const isActive = step.activeCIdx === valIdx;
              const isPrev = step.prevCIdx === valIdx;
              return (
                <div key={`C-${valIdx}`} className="flex flex-col items-center gap-1">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg border-2 flex items-center justify-center font-mono-tabular text-sm sm:text-base font-extrabold transition-all duration-150"
                    style={{
                      background: isActive
                        ? "var(--yellow)"
                        : isPrev
                          ? "var(--blue-soft)"
                          : "var(--surface)",
                      borderColor: isActive
                        ? "var(--edge)"
                        : isPrev
                          ? "var(--blue)"
                          : "var(--edge)",
                      color: isActive ? "var(--on-yellow)" : "var(--ink)",
                      boxShadow: isActive ? "2px 2px 0 var(--shadow)" : undefined,
                      transform: isActive ? "translateY(-2px)" : undefined,
                    }}
                  >
                    {cnt}
                  </div>
                  <span
                    className="font-mono-tabular text-[10px] font-bold"
                    style={{
                      color: isActive
                        ? "var(--orange)"
                        : isPrev
                          ? "var(--blue)"
                          : "var(--muted)",
                    }}
                  >
                    C[{valIdx}]
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Output Array B[1..n] */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-full max-w-[600px] flex items-center justify-between font-mono-tabular text-[11px] lg:text-xs font-extrabold">
            <span style={{ color: "var(--green)" }}>Output Array B[1..{n}]</span>
            <span style={{ color: "var(--muted)" }}>filled from j = {n} → 1</span>
          </div>
          <div className="w-full max-w-[600px] flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
            {step.B.map((val, idx0) => {
              const idx1 = idx0 + 1;
              const isJustPlaced = step.activeBIdx === idx1;
              const isFilled = val !== null;
              return (
                <div key={`B-${idx1}`} className="flex flex-col items-center gap-1">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg border-2 flex items-center justify-center font-mono-tabular text-sm sm:text-base font-extrabold transition-all duration-150"
                    style={{
                      background: isJustPlaced
                        ? "var(--orange-soft)"
                        : isFilled
                          ? "var(--mint)"
                          : "var(--bg)",
                      borderColor: isJustPlaced
                        ? "var(--orange)"
                        : isFilled
                          ? "var(--green)"
                          : "var(--line)",
                      borderStyle: isFilled ? "solid" : "dashed",
                      color: isFilled ? "var(--ink)" : "var(--muted)",
                      boxShadow: isJustPlaced ? "2px 2px 0 var(--shadow)" : undefined,
                      transform: isJustPlaced ? "translateY(-2px)" : undefined,
                    }}
                  >
                    {isFilled ? val : "·"}
                  </div>
                  <span
                    className="font-mono-tabular text-[10px] font-bold"
                    style={{
                      color: isJustPlaced
                        ? "var(--orange)"
                        : isFilled
                          ? "var(--green)"
                          : "var(--muted)",
                    }}
                  >
                    {idx1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
