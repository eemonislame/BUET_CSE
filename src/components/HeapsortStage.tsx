import React from "react";
import { HeapsortStep } from "../algorithms/heapsort";

interface HeapsortStageProps {
  step: HeapsortStep;
}

interface TreePos {
  x: number;
  y: number;
}

function getTreePositions(n: number): Record<number, TreePos> {
  const pos: Record<number, TreePos> = {};
  const maxLevel = Math.floor(Math.log2(Math.max(1, n)));
  const topY = maxLevel >= 3 ? 40 : 50;
  const levelStep = maxLevel >= 3 ? 65 : 80;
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

export const HeapsortStage: React.FC<HeapsortStageProps> = ({ step }) => {
  const n = step.arr.length;
  const pos = getTreePositions(n);
  const R = n > 9 ? 19 : 21;

  const isSwapNode = (idx: number) =>
    Boolean(step.swapPair && (step.swapPair[0] === idx || step.swapPair[1] === idx));

  const isHeapifyNode = (idx: number) =>
    Boolean(step.heapifyPath && step.heapifyPath.includes(idx));

  const isHeapifyEdge = (parent: number, child: number) => {
    if (!step.heapifyPath || step.heapifyPath.length < 2) return false;
    for (let k = 0; k < step.heapifyPath.length - 1; k++) {
      if (step.heapifyPath[k] === parent && step.heapifyPath[k + 1] === child) {
        return true;
      }
    }
    return false;
  };

  // Array SVG layout
  const cellW = Math.min(48, Math.floor(580 / Math.max(1, n)));
  const arrTotalW = cellW * n;
  const arrStartX = (640 - arrTotalW) / 2;
  const sortedCount = n - step.heapSize;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* TOP: BINARY TREE VIEW */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center">
        {/* Compact Colorful Legend */}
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
            <span>Max A[1]</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Target i</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--red-soft)", borderColor: "var(--red)" }}
            />
            <span>Swap</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            <span>Heapify</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Sorted</span>
          </span>
        </div>

        <svg
          viewBox="0 0 640 272"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label="Heapsort Binary Tree"
        >
          <defs>
            <marker
              id="hs-swap-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
            </marker>
            <marker
              id="hs-sink-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--violet)" />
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

              const isDetached = idx > step.heapSize;
              const isSink = !isDetached && isHeapifyEdge(parent, idx);

              const dx = pB.x - pA.x;
              const dy = pB.y - pA.y;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;

              return (
                <line
                  key={`hs-edge-${parent}-${idx}`}
                  x1={pA.x + ux * (R + 1)}
                  y1={pA.y + uy * (R + 1)}
                  x2={pB.x - ux * (isSink ? R + 6 : R + 1)}
                  y2={pB.y - uy * (isSink ? R + 6 : R + 1)}
                  stroke={isSink ? "var(--violet)" : isDetached ? "var(--muted)" : "var(--edge)"}
                  strokeWidth={isSink ? 3.2 : 2}
                  strokeDasharray={isDetached ? "4 4" : undefined}
                  opacity={isSink ? 1 : isDetached ? 0.28 : 0.65}
                  markerEnd={isSink ? "url(#hs-sink-arrow)" : undefined}
                />
              );
            })}
          </g>

          {/* Curved Swap Arc in Tree between A[1] and A[i] */}
          {step.swapPair && (() => {
            const [aIdx, bIdx] = step.swapPair;
            const pA = pos[aIdx];
            const pB = pos[bIdx];
            if (!pA || !pB) return null;

            const dx = pB.x - pA.x;
            const dy = pB.y - pA.y;
            const dist = Math.hypot(dx, dy) || 1;
            const ux = dx / dist;
            const uy = dy / dist;
            // Offset perpendicular outward so the arc clears intermediate nodes cleanly
            const bendDir = pB.x >= pA.x ? 1 : -1;
            const midX = (pA.x + pB.x) / 2 + bendDir * 44;
            const midY = (pA.y + pB.y) / 2 - 22;

            const sx = pA.x + ux * (R + 6);
            const sy = pA.y + uy * (R + 6);
            const ex = pB.x - ux * (R + 6);
            const ey = pB.y - uy * (R + 6);

            return (
              <path
                d={`M ${sx} ${sy} Q ${midX} ${midY} ${ex} ${ey}`}
                fill="none"
                stroke="var(--red)"
                strokeWidth={3}
                strokeDasharray="6 3"
                markerStart="url(#hs-swap-arrow)"
                markerEnd="url(#hs-swap-arrow)"
              />
            );
          })()}

          {/* Tree Nodes */}
          <g>
            {step.arr.map((val, k) => {
              const idx = k + 1;
              const p = pos[idx];
              if (!p) return null;

              const isSorted = idx > step.heapSize;
              const isSwapping = isSwapNode(idx);
              const isSink = !isSorted && isHeapifyNode(idx);
              const isRoot = !isSorted && idx === 1 && step.highlightRoot;
              const isTargetI = !isSorted && step.i === idx && step.mode === "for";

              let fill = "var(--surface)";
              let stroke = "var(--edge)";
              let sw = 2.2;

              if (isSorted) {
                fill = "var(--mint)";
                stroke = "var(--green)";
                sw = 2.2;
              } else if (isSwapping) {
                fill = "var(--red-soft)";
                stroke = "var(--red)";
                sw = 3.2;
              } else if (isRoot && !isSink) {
                fill = "var(--orange-soft)";
                stroke = "var(--orange)";
                sw = 3;
              } else if (isTargetI) {
                fill = "var(--blue-soft)";
                stroke = "var(--blue)";
                sw = 3;
              } else if (isSink) {
                fill = "var(--violet-soft)";
                stroke = "var(--violet)";
                sw = 3;
              }

              const roleTag = isSorted
                ? "sorted"
                : isSwapping
                  ? "swap"
                  : isTargetI
                    ? "i"
                    : isRoot
                      ? "max"
                      : isSink
                        ? "sink"
                        : null;

              return (
                <g
                  key={`hs-node-${idx}`}
                  transform={`translate(${p.x}, ${p.y})`}
                  opacity={isSorted ? 0.82 : 1}
                >
                  {(isSwapping || isRoot || isTargetI) && !isSorted && (
                    <circle
                      r={R + 5}
                      fill="none"
                      stroke={
                        isSwapping
                          ? "var(--red)"
                          : isRoot
                            ? "var(--orange)"
                            : "var(--blue)"
                      }
                      strokeWidth={2.2}
                      strokeDasharray={isSwapping ? "none" : "4 3"}
                    />
                  )}
                  <circle
                    r={R}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={sw}
                    strokeDasharray={isSorted ? "4 2" : undefined}
                    style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono-tabular pointer-events-none"
                    fontSize={13.5}
                    fontWeight={700}
                    fill="var(--ink)"
                  >
                    {val}
                  </text>

                  {/* 1-based Index number above node (matches reference slide) */}
                  <text
                    x={0}
                    y={-R - 7}
                    textAnchor="middle"
                    className="font-mono-tabular pointer-events-none"
                    fontSize={10}
                    fontWeight={700}
                    fill={isSorted ? "var(--green)" : "var(--soft)"}
                  >
                    {idx}
                  </text>

                  {/* Role badge below node */}
                  {roleTag && (
                    <g transform={`translate(0, ${R + 10})`}>
                      <rect
                        x={-Math.max(18, roleTag.length * 6 + 8) / 2}
                        y={-6.5}
                        width={Math.max(18, roleTag.length * 6 + 8)}
                        height={13}
                        rx={4}
                        fill={
                          isSorted
                            ? "var(--green)"
                            : isSwapping
                              ? "var(--red)"
                              : isTargetI
                                ? "var(--blue)"
                                : isRoot
                                  ? "var(--orange)"
                                  : "var(--violet)"
                        }
                        stroke="var(--edge)"
                        strokeWidth={1}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="font-mono-tabular pointer-events-none"
                        fontSize={8.5}
                        fontWeight={700}
                        fill={isRoot && !isSwapping && !isSorted ? "#232323" : "#FFFFFF"}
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

      {/* BOTTOM: SYNCHRONIZED 1-BASED ARRAY (ACTIVE HEAP | SORTED TAIL) */}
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
            <span style={{ color: "var(--orange)" }} className="font-bold">
              heap_size = {step.heapSize}
            </span>
            <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
            <span style={{ color: "var(--green)" }} className="font-bold">
              Sorted = {sortedCount}/{n}
            </span>
          </div>
          <span className="text-[9.5px] lg:text-[11px]" style={{ color: "var(--soft)" }}>
            Orange/Blue = Active Heap &nbsp;·&nbsp; Green = Sorted
          </span>
        </div>

        <svg
          viewBox="0 0 640 88"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-[58px] sm:h-[70px] lg:h-[82px] block"
          role="img"
          aria-label="Synchronized Heapsort Array"
        >
          <defs>
            <marker
              id="hs-arr-swap"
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

          {/* Curved Swap Arc above Array */}
          {step.swapPair && (() => {
            const [aIdx, bIdx] = step.swapPair;
            const x1 = arrStartX + (aIdx - 0.5) * cellW;
            const x2 = arrStartX + (bIdx - 0.5) * cellW;
            const midX = (x1 + x2) / 2;
            const arch = Math.min(23, Math.max(13, Math.abs(x2 - x1) * 0.12));
            return (
              <path
                d={`M ${x1} 23 Q ${midX} ${23 - arch} ${x2} 23`}
                fill="none"
                stroke="var(--red)"
                strokeWidth={2.5}
                markerStart="url(#hs-arr-swap)"
                markerEnd="url(#hs-arr-swap)"
              />
            );
          })()}

          {step.arr.map((val, k) => {
            const idx = k + 1;
            const x = arrStartX + k * cellW;
            const isSorted = idx > step.heapSize;
            const isSwapping = isSwapNode(idx);
            const isSink = !isSorted && isHeapifyNode(idx);
            const isRoot = !isSorted && idx === 1 && step.highlightRoot;
            const isTargetI = !isSorted && step.i === idx && step.mode === "for";

            let fill = "var(--surface)";
            let stroke = "var(--edge)";
            let sw = 1.8;

            if (isSorted) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              sw = 2.2;
            } else if (isSwapping) {
              fill = "var(--red-soft)";
              stroke = "var(--red)";
              sw = 2.6;
            } else if (isRoot && !isSink) {
              fill = "var(--orange-soft)";
              stroke = "var(--orange)";
              sw = 2.4;
            } else if (isTargetI) {
              fill = "var(--blue-soft)";
              stroke = "var(--blue)";
              sw = 2.4;
            } else if (isSink) {
              fill = "var(--violet-soft)";
              stroke = "var(--violet)";
              sw = 2.2;
            }

            const tag = isSorted
              ? "✓"
              : isSwapping
                ? "swap"
                : isTargetI
                  ? "i"
                  : isRoot
                    ? "max"
                    : isSink
                      ? "sink"
                      : null;

            return (
              <g key={`hs-arr-${idx}`}>
                {/* 1-based Index number */}
                <text
                  x={x + cellW / 2}
                  y={16}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={10.5}
                  fontWeight={700}
                  fill={isSorted ? "var(--green)" : isRoot ? "var(--orange)" : "var(--soft)"}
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
                    y={73}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={10}
                    fontWeight={700}
                    fill={
                      isSorted
                        ? "var(--green)"
                        : isSwapping
                          ? "var(--red)"
                          : isTargetI
                            ? "var(--blue)"
                            : isRoot
                              ? "var(--orange)"
                              : "var(--violet)"
                    }
                  >
                    {tag}
                  </text>
                )}
              </g>
            );
          })}

          {/* Crisp Heap-Size Boundary Divider between Active Heap & Sorted Tail */}
          {step.heapSize > 0 && step.heapSize < n && (
            <line
              x1={arrStartX + step.heapSize * cellW}
              y1={19}
              x2={arrStartX + step.heapSize * cellW}
              y2={64}
              stroke="var(--green)"
              strokeWidth={3}
              strokeDasharray="4 2"
            />
          )}
        </svg>
      </div>
    </div>
  );
};
