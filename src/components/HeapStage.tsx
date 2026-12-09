import React from "react";
import { HeapMode, HeapStep } from "../algorithms/heapify";

interface HeapStageProps {
  mode: HeapMode;
  step: HeapStep;
}

interface TreePos {
  x: number;
  y: number;
}

function getTreePositions(n: number): Record<number, TreePos> {
  const pos: Record<number, TreePos> = {};
  const maxLevel = Math.floor(Math.log2(Math.max(1, n)));
  const topY = maxLevel >= 3 ? 38 : 48;
  const levelStep = maxLevel >= 3 ? 66 : 82;
  const usableW = 580;
  const leftMargin = 30;

  for (let idx = 1; idx <= n; idx++) {
    const level = Math.floor(Math.log2(idx));
    const offsetInLevel = idx - (1 << level);
    const countInLevel = 1 << level;
    const slotW = usableW / countInLevel;
    pos[idx] = {
      x: leftMargin + slotW * (offsetInLevel + 0.5),
      y: topY + level * levelStep,
    };
  }
  return pos;
}

export const HeapStage: React.FC<HeapStageProps> = ({ mode, step }) => {
  const isMin = mode === "min";
  const winnerLabel = isMin ? "smallest" : "largest";
  const n = step.arr.length;
  const pos = getTreePositions(n);
  const R = n > 11 ? 18 : 20;

  const isSwapIndex = (idx: number) =>
    Boolean(step.swapPair && (step.swapPair[0] === idx || step.swapPair[1] === idx));

  const isComparedEdge = (p: number, c: number) =>
    Boolean(
      step.compareIndices &&
        ((step.compareIndices[0] === c && step.compareIndices[1] === p) ||
          (step.compareIndices[0] === p && step.compareIndices[1] === c))
    );

  // Array SVG coordinates for synchronized cells + curved swap arrow
  const cellW = Math.min(48, Math.floor(580 / Math.max(1, n)));
  const arrTotalW = cellW * n;
  const arrStartX = (640 - arrTotalW) / 2;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* TOP: BINARY TREE VIEW */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center">
        {/* Legend strip (mobile) / floating pill (desktop) */}
        <div
          className="shrink-0 w-full lg:w-auto lg:absolute lg:top-2.5 lg:left-2.5 lg:max-w-[calc(100%-20px)] z-10 border-b-2 lg:border-2 lg:rounded-full px-2 py-1 lg:px-3 lg:py-1 flex flex-wrap items-center gap-x-2 lg:gap-x-3 gap-y-0.5 lg:gap-y-1 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--edge)",
            color: "var(--soft)",
            boxShadow: "2px 2px 0 var(--shadow)",
          }}
        >
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>i (parent)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>l = 2i</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            <span>r = 2i+1</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>{winnerLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2" style={{ borderColor: "var(--red)" }} />
            <span>Swap / Violation</span>
          </span>
        </div>

        <svg
          viewBox="0 0 640 272"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label={`${isMin ? "Min-Heapify" : "Max-Heapify"} Binary Tree`}
        >
          <defs>
            <marker
              id="heap-swap-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
            </marker>
          </defs>

          {/* Tree Edges */}
          <g>
            {Array.from({ length: n }, (_, k) => k + 1).map((idx) => {
              if (idx === 1) return null;
              const parent = Math.floor(idx / 2);
              const pA = pos[parent];
              const pB = pos[idx];
              if (!pA || !pB) return null;

              const isSwapped =
                step.swapPair &&
                ((step.swapPair[0] === parent && step.swapPair[1] === idx) ||
                  (step.swapPair[1] === parent && step.swapPair[0] === idx));
              const isCmp = isComparedEdge(parent, idx);
              const isViol = step.violationIdx === idx && parent === step.i;

              const dx = pB.x - pA.x;
              const dy = pB.y - pA.y;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;

              return (
                <line
                  key={`edge-${parent}-${idx}`}
                  x1={pA.x + ux * (R + 1)}
                  y1={pA.y + uy * (R + 1)}
                  x2={pB.x - ux * (isSwapped ? R + 6 : R + 1)}
                  y2={pB.y - uy * (isSwapped ? R + 6 : R + 1)}
                  stroke={
                    isSwapped || isViol
                      ? "var(--red)"
                      : isCmp
                        ? "var(--orange)"
                        : "var(--edge)"
                  }
                  strokeWidth={isSwapped ? 3.8 : isCmp || isViol ? 3.2 : 2}
                  strokeDasharray={isCmp && !isSwapped ? "6 4" : undefined}
                  opacity={isSwapped || isCmp || isViol ? 1 : 0.5}
                  markerStart={isSwapped ? "url(#heap-swap-arrow)" : undefined}
                  markerEnd={isSwapped ? "url(#heap-swap-arrow)" : undefined}
                />
              );
            })}
          </g>

          {/* Tree Nodes */}
          <g>
            {step.arr.map((val, k) => {
              const idx = k + 1;
              const p = pos[idx];
              if (!p) return null;

              const isI = step.i === idx;
              const isL = step.l === idx;
              const isR = step.r === idx;
              const isWin = step.winner === idx;
              const isSwapping = isSwapIndex(idx);
              const isViol = step.violationIdx === idx;
              const isSettled = step.settledIndices.includes(idx) && !isI && !isSwapping;

              let fill = "var(--surface)";
              let stroke = "var(--edge)";
              let sw = 2.2;

              if (isSwapping) {
                fill = "var(--red-soft)";
                stroke = "var(--red)";
                sw = 3.2;
              } else if (isWin) {
                fill = "var(--mint)";
                stroke = "var(--green)";
                sw = 3.2;
              } else if (isViol) {
                fill = "var(--red-soft)";
                stroke = "var(--red)";
                sw = 3;
              } else if (isI) {
                fill = "var(--orange-soft)";
                stroke = "var(--orange)";
                sw = 3;
              } else if (isL) {
                fill = "var(--blue-soft)";
                stroke = "var(--blue)";
                sw = 2.8;
              } else if (isR) {
                fill = "var(--violet-soft)";
                stroke = "var(--violet)";
                sw = 2.8;
              } else if (isSettled) {
                fill = "var(--bg)";
                stroke = "var(--green)";
                sw = 2.2;
              }

              const roleTag = isSwapping
                ? "swap"
                : isI && isWin
                  ? `i (${winnerLabel})`
                  : isWin
                    ? winnerLabel
                    : isI
                      ? "i"
                      : isL
                        ? "l"
                        : isR
                          ? "r"
                          : null;

              return (
                <g key={`node-${idx}`} transform={`translate(${p.x}, ${p.y})`}>
                  {(isI || isSwapping) && (
                    <circle
                      r={R + 5}
                      fill="none"
                      stroke={isSwapping ? "var(--red)" : "var(--orange)"}
                      strokeWidth={2.2}
                      strokeDasharray={isSwapping ? "none" : "4 3"}
                    />
                  )}
                  <circle
                    r={R}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={sw}
                    style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono-tabular pointer-events-none"
                    fontSize={n > 11 ? 12.5 : 14}
                    fontWeight={700}
                    fill="var(--ink)"
                  >
                    {val}
                  </text>

                  {/* 1-based Index badge (top-left of node) */}
                  <g transform={`translate(${-R + 1}, ${-R + 1})`}>
                    <rect
                      x={-9}
                      y={-7}
                      width={18}
                      height={14}
                      rx={4}
                      fill="var(--paper)"
                      stroke="var(--edge)"
                      strokeWidth={1.2}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular pointer-events-none"
                      fontSize={9}
                      fontWeight={700}
                      fill="var(--ink)"
                    >
                      {idx}
                    </text>
                  </g>

                  {/* Role pill below node */}
                  {roleTag && (
                    <g transform={`translate(0, ${R + 11})`}>
                      <rect
                        x={-Math.max(18, roleTag.length * 6.2 + 8) / 2}
                        y={-7.5}
                        width={Math.max(18, roleTag.length * 6.2 + 8)}
                        height={15}
                        rx={4}
                        fill={
                          isSwapping
                            ? "var(--red)"
                            : isWin
                              ? "var(--green)"
                              : isI
                                ? "var(--orange)"
                                : isL
                                  ? "var(--blue)"
                                  : "var(--violet)"
                        }
                        stroke="var(--edge)"
                        strokeWidth={1}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="font-mono-tabular pointer-events-none"
                        fontSize={9}
                        fontWeight={700}
                        fill={isI && !isSwapping && !isWin ? "#232323" : "#FFFFFF"}
                      >
                        {roleTag}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* BOTTOM: SYNCHRONIZED 1-BASED ARRAY A[1..n] */}
      <div
        className="shrink-0 border-t-2 px-2 py-1 lg:px-3 lg:py-2 flex flex-col gap-1"
        style={{
          background: "var(--bg)",
          borderColor: "var(--edge)",
        }}
      >
        <div className="flex items-center justify-between gap-2 text-[10px] lg:text-xs font-mono-tabular flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="font-bold" style={{ color: "var(--ink)" }}>
              Array A[1..{n}]
            </span>
            <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
            <span style={{ color: "var(--soft)" }}>
              A.heap-size = {n}
            </span>
          </div>
          <span className="text-[9.5px] lg:text-[11px]" style={{ color: "var(--soft)" }}>
            Tree node <strong>i</strong> &harr; Array cell <strong>A[i]</strong>
          </span>
        </div>

        <svg
          viewBox="0 0 640 84"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-[56px] sm:h-[68px] lg:h-[78px] block"
          role="img"
          aria-label="Synchronized 1-based Heap Array"
        >
          <defs>
            <marker
              id="heap-arr-swap"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
            </marker>
          </defs>

          {/* Curved Swap Arc above Array (matches reference slide!) */}
          {step.swapPair && (() => {
            const [aIdx, bIdx] = step.swapPair;
            const x1 = arrStartX + (aIdx - 0.5) * cellW;
            const x2 = arrStartX + (bIdx - 0.5) * cellW;
            const midX = (x1 + x2) / 2;
            const arch = Math.min(22, Math.max(12, Math.abs(x2 - x1) * 0.28));
            return (
              <path
                d={`M ${x1} 23 Q ${midX} ${23 - arch} ${x2} 23`}
                fill="none"
                stroke="var(--red)"
                strokeWidth={2.5}
                markerStart="url(#heap-arr-swap)"
                markerEnd="url(#heap-arr-swap)"
              />
            );
          })()}

          {step.arr.map((val, k) => {
            const idx = k + 1;
            const x = arrStartX + k * cellW;
            const isI = step.i === idx;
            const isL = step.l === idx;
            const isR = step.r === idx;
            const isWin = step.winner === idx;
            const isSwapping = isSwapIndex(idx);
            const isViol = step.violationIdx === idx;

            let fill = "var(--surface)";
            let stroke = "var(--edge)";
            let sw = 1.8;

            if (isSwapping) {
              fill = "var(--red-soft)";
              stroke = "var(--red)";
              sw = 2.6;
            } else if (isWin) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              sw = 2.6;
            } else if (isViol) {
              fill = "var(--red-soft)";
              stroke = "var(--red)";
              sw = 2.4;
            } else if (isI) {
              fill = "var(--orange-soft)";
              stroke = "var(--orange)";
              sw = 2.4;
            } else if (isL) {
              fill = "var(--blue-soft)";
              stroke = "var(--blue)";
              sw = 2.2;
            } else if (isR) {
              fill = "var(--violet-soft)";
              stroke = "var(--violet)";
              sw = 2.2;
            }

            const tag = isSwapping
              ? "swap"
              : isWin
                ? isMin
                  ? "min"
                  : "max"
                : isI
                  ? "i"
                  : isL
                    ? "l"
                    : isR
                      ? "r"
                      : null;

            return (
              <g key={`arr-${idx}`}>
                {/* 1-based Index number above cell */}
                <text
                  x={x + cellW / 2}
                  y={16}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={10.5}
                  fontWeight={700}
                  fill={isI ? "var(--orange)" : "var(--soft)"}
                >
                  {idx}
                </text>

                {/* Cell Box */}
                <rect
                  x={x}
                  y={24}
                  width={cellW}
                  height={34}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={sw}
                />
                <text
                  x={x + cellW / 2}
                  y={41}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize={13.5}
                  fontWeight={700}
                  fill="var(--ink)"
                >
                  {val}
                </text>

                {/* Role label below cell */}
                {tag && (
                  <text
                    x={x + cellW / 2}
                    y={72}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={10.5}
                    fontWeight={700}
                    fill={
                      isSwapping
                        ? "var(--red)"
                        : isWin
                          ? "var(--green)"
                          : isI
                            ? "var(--orange)"
                            : isL
                              ? "var(--blue)"
                              : "var(--violet)"
                    }
                  >
                    {tag}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
