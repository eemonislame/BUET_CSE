import React from "react";
import { BuildHeapMode, BuildHeapStep } from "../algorithms/buildHeap";

interface BuildHeapStageProps {
  mode: BuildHeapMode;
  step: BuildHeapStep;
  onChangeMode: (mode: BuildHeapMode) => void;
}

interface TreePos {
  x: number;
  y: number;
}

function getTreePositions(n: number): Record<number, TreePos> {
  const pos: Record<number, TreePos> = {};
  const maxLevel = Math.floor(Math.log2(Math.max(1, n)));
  const topY = maxLevel >= 3 ? 42 : 52;
  const levelStep = maxLevel >= 3 ? 64 : 78;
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

export const BuildHeapStage: React.FC<BuildHeapStageProps> = ({
  mode,
  step,
  onChangeMode,
}) => {
  const n = step.arr.length;
  const firstInternal = Math.floor(n / 2);
  const pos = getTreePositions(n);
  const R = n > 9 ? 19 : 21;

  const isSwapNode = (idx: number) =>
    Boolean(step.swapPair && (step.swapPair[0] === idx || step.swapPair[1] === idx));

  const isChildNode = (idx: number) => step.childrenIndices.includes(idx);
  const isValidNode = (idx: number) => step.validIndices.includes(idx);

  // Array SVG layout
  const cellW = Math.min(48, Math.floor(580 / Math.max(1, n)));
  const arrTotalW = cellW * n;
  const arrStartX = (640 - arrTotalW) / 2;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* TOP BAR INSIDE STAGE: MODE TOGGLE + COLOR LEGEND */}
      <div
        className="shrink-0 w-full border-b-2 px-2 py-1.5 lg:px-3 lg:py-1.5 flex flex-wrap items-center justify-between gap-2"
        style={{
          background: "var(--bg)",
          borderColor: "var(--edge)",
        }}
      >
        {/* Interactive Max-Heap / Min-Heap Toggle */}
        <div
          role="group"
          aria-label="Choose Heap Type"
          className="inline-flex items-center gap-1 p-0.5 rounded-full border-2"
          style={{
            background: "var(--surface)",
            borderColor: "var(--edge)",
            boxShadow: "2px 2px 0 var(--shadow)",
          }}
        >
          <button
            type="button"
            onClick={() => onChangeMode("max")}
            className="px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full text-[10.5px] lg:text-xs font-mono-tabular font-bold transition-colors cursor-pointer whitespace-nowrap"
            style={{
              background: mode === "max" ? "var(--red)" : "transparent",
              color: mode === "max" ? "#FFFFFF" : "var(--soft)",
            }}
          >
            Max-Heap
          </button>
          <button
            type="button"
            onClick={() => onChangeMode("min")}
            className="px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full text-[10.5px] lg:text-xs font-mono-tabular font-bold transition-colors cursor-pointer whitespace-nowrap"
            style={{
              background: mode === "min" ? "var(--green)" : "transparent",
              color: mode === "min" ? "#FFFFFF" : "var(--soft)",
            }}
          >
            Min-Heap
          </button>
        </div>

        {/* Crisp Color Legend */}
        <div
          className="flex flex-wrap items-center gap-x-2.5 lg:gap-x-3 gap-y-0.5 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
          style={{ color: "var(--soft)" }}
        >
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>Current i</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            <span>Children</span>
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
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Leaf / Valid Heap</span>
          </span>
        </div>
      </div>

      {/* CENTER: BINARY TREE VIEW */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 640 270"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label={`Build ${mode === "max" ? "Max-Heap" : "Min-Heap"} Binary Tree`}
        >
          <defs>
            <marker
              id="bh-swap-arrow"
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

              const isSwappedEdge =
                step.swapPair &&
                ((step.swapPair[0] === parent && step.swapPair[1] === idx) ||
                  (step.swapPair[1] === parent && step.swapPair[0] === idx));
              const isInspectEdge =
                step.activeIdx === parent && isChildNode(idx);
              const bothValid = isValidNode(parent) && isValidNode(idx);

              const dx = pB.x - pA.x;
              const dy = pB.y - pA.y;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;

              return (
                <line
                  key={`bh-edge-${parent}-${idx}`}
                  x1={pA.x + ux * (R + 1)}
                  y1={pA.y + uy * (R + 1)}
                  x2={pB.x - ux * (isSwappedEdge ? R + 6 : R + 1)}
                  y2={pB.y - uy * (isSwappedEdge ? R + 6 : R + 1)}
                  stroke={
                    isSwappedEdge
                      ? "var(--red)"
                      : isInspectEdge
                        ? "var(--violet)"
                        : bothValid
                          ? "var(--green)"
                          : "var(--edge)"
                  }
                  strokeWidth={isSwappedEdge ? 3.8 : isInspectEdge ? 3 : 2}
                  strokeDasharray={
                    isInspectEdge && !isSwappedEdge ? "5 3" : undefined
                  }
                  opacity={
                    isSwappedEdge || isInspectEdge
                      ? 1
                      : bothValid
                        ? 0.72
                        : 0.45
                  }
                  markerStart={isSwappedEdge ? "url(#bh-swap-arrow)" : undefined}
                  markerEnd={isSwappedEdge ? "url(#bh-swap-arrow)" : undefined}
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

              const isSwapping = isSwapNode(idx);
              const isLoopI = step.i === idx;
              const isActive = step.activeIdx === idx;
              const isChild = isChildNode(idx);
              const isValid = isValidNode(idx);
              const isLeaf = idx > firstInternal;

              let fill = "var(--surface)";
              let stroke = "var(--edge)";
              let sw = 2.2;

              if (isSwapping) {
                fill = "var(--red-soft)";
                stroke = "var(--red)";
                sw = 3.2;
              } else if (isActive || isLoopI) {
                fill = "var(--orange-soft)";
                stroke = "var(--orange)";
                sw = 3;
              } else if (isChild) {
                fill = "var(--violet-soft)";
                stroke = "var(--violet)";
                sw = 2.8;
              } else if (isValid) {
                fill = "var(--mint)";
                stroke = "var(--green)";
                sw = 2.4;
              }

              const roleTag = isSwapping
                ? "swap"
                : isLoopI && isActive
                  ? "i"
                  : isLoopI
                    ? "i"
                    : isActive
                      ? "sink"
                      : isChild
                        ? idx % 2 === 0
                          ? "2i"
                          : "2i+1"
                        : isValid && isLeaf && step.line === 1
                          ? "leaf"
                          : null;

              return (
                <g key={`bh-node-${idx}`} transform={`translate(${p.x}, ${p.y})`}>
                  {(isLoopI || isSwapping) && (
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
                    fontSize={13.5}
                    fontWeight={700}
                    fill="var(--ink)"
                  >
                    {val}
                  </text>

                  {/* 1-based Index number above node (matches slide) */}
                  <text
                    x={0}
                    y={-R - 7}
                    textAnchor="middle"
                    className="font-mono-tabular pointer-events-none"
                    fontSize={10}
                    fontWeight={700}
                    fill={
                      isLoopI
                        ? "var(--orange)"
                        : isValid
                          ? "var(--green)"
                          : "var(--soft)"
                    }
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
                          isSwapping
                            ? "var(--red)"
                            : isLoopI || isActive
                              ? "var(--orange)"
                              : isChild
                                ? "var(--violet)"
                                : "var(--green)"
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
                        fill={
                          (isLoopI || isActive) && !isSwapping
                            ? "#232323"
                            : "#FFFFFF"
                        }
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
            <span style={{ color: "var(--orange)" }} className="font-bold">
              Internal: 1..{firstInternal}
            </span>
            <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
            <span style={{ color: "var(--green)" }} className="font-bold">
              Leaves: {firstInternal + 1}..{n}
            </span>
          </div>
          <span className="text-[9.5px] lg:text-[11px]" style={{ color: "var(--soft)" }}>
            Loop: <strong>i = {firstInternal} &rarr; 1</strong>
          </span>
        </div>

        <svg
          viewBox="0 0 640 88"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-[58px] sm:h-[70px] lg:h-[82px] block"
          role="img"
          aria-label="Synchronized Build-Heap 1-based Array"
        >
          <defs>
            <marker
              id="bh-arr-swap"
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
            const arch = Math.min(22, Math.max(13, Math.abs(x2 - x1) * 0.16));
            return (
              <path
                d={`M ${x1} 23 Q ${midX} ${23 - arch} ${x2} 23`}
                fill="none"
                stroke="var(--red)"
                strokeWidth={2.5}
                markerStart="url(#bh-arr-swap)"
                markerEnd="url(#bh-arr-swap)"
              />
            );
          })()}

          {step.arr.map((val, k) => {
            const idx = k + 1;
            const x = arrStartX + k * cellW;
            const isSwapping = isSwapNode(idx);
            const isLoopI = step.i === idx;
            const isActive = step.activeIdx === idx;
            const isChild = isChildNode(idx);
            const isValid = isValidNode(idx);
            const isLeaf = idx > firstInternal;

            let fill = "var(--surface)";
            let stroke = "var(--edge)";
            let sw = 1.8;

            if (isSwapping) {
              fill = "var(--red-soft)";
              stroke = "var(--red)";
              sw = 2.6;
            } else if (isActive || isLoopI) {
              fill = "var(--orange-soft)";
              stroke = "var(--orange)";
              sw = 2.4;
            } else if (isChild) {
              fill = "var(--violet-soft)";
              stroke = "var(--violet)";
              sw = 2.2;
            } else if (isValid) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              sw = 2;
            }

            const tag = isSwapping
              ? "swap"
              : isLoopI
                ? "i"
                : isActive
                  ? "sink"
                  : isChild
                    ? "child"
                    : isValid && isLeaf && step.line === 1
                      ? "leaf"
                      : isValid
                        ? "✓"
                        : null;

            return (
              <g key={`bh-arr-${idx}`}>
                {/* 1-based Index number above cell */}
                <text
                  x={x + cellW / 2}
                  y={16}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={10.5}
                  fontWeight={700}
                  fill={
                    isLoopI
                      ? "var(--orange)"
                      : isValid
                        ? "var(--green)"
                        : "var(--soft)"
                  }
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
                      isSwapping
                        ? "var(--red)"
                        : isLoopI || isActive
                          ? "var(--orange)"
                          : isChild
                            ? "var(--violet)"
                            : "var(--green)"
                    }
                  >
                    {tag}
                  </text>
                )}
              </g>
            );
          })}

          {/* Crisp Internal | Leaf boundary divider */}
          {step.showLeafBoundary && firstInternal > 0 && firstInternal < n && (
            <line
              x1={arrStartX + firstInternal * cellW}
              y1={19}
              x2={arrStartX + firstInternal * cellW}
              y2={64}
              stroke="var(--green)"
              strokeWidth={2.6}
              strokeDasharray="4 2"
            />
          )}
        </svg>
      </div>
    </div>
  );
};
