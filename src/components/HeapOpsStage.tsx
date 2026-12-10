import React from "react";
import {
  HeapOpsAction,
  HeapOpsMode,
  HeapOpsStep,
} from "../algorithms/heapOps";

interface HeapOpsStageProps {
  mode: HeapOpsMode;
  action: HeapOpsAction;
  insertKey: number;
  step: HeapOpsStep;
  onChangeMode: (mode: HeapOpsMode) => void;
  onChangeAction: (action: HeapOpsAction) => void;
  onChangeInsertKey: (val: number) => void;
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

export const HeapOpsStage: React.FC<HeapOpsStageProps> = ({
  mode,
  action,
  insertKey,
  step,
  onChangeMode,
  onChangeAction,
  onChangeInsertKey,
}) => {
  const n = step.arr.length;
  const pos = getTreePositions(n);
  const R = n > 9 ? 19 : 21;

  const isSwapNode = (idx: number) =>
    Boolean(step.swapPair && (step.swapPair[0] === idx || step.swapPair[1] === idx));
  const isChildNode = (idx: number) => step.childrenIndices.includes(idx);

  // Array SVG layout
  const cellW = Math.min(48, Math.floor(580 / Math.max(1, n)));
  const arrTotalW = cellW * n;
  const arrStartX = (640 - arrTotalW) / 2;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* TOP BAR INSIDE STAGE: ADD/REMOVE + MAX/MIN + KEY INPUT + LEGEND */}
      <div
        className="shrink-0 w-full border-b-2 px-2 py-1.5 lg:px-3 lg:py-1.5 flex flex-wrap items-center justify-between gap-2"
        style={{
          background: "var(--bg)",
          borderColor: "var(--edge)",
        }}
      >
        <div className="flex flex-wrap items-center gap-1.5 lg:gap-2">
          {/* Action Toggle: + Add Node vs - Remove Root */}
          <div
            role="group"
            aria-label="Heap Operation"
            className="inline-flex items-center gap-0.5 p-0.5 rounded-full border-2"
            style={{
              background: "var(--surface)",
              borderColor: "var(--edge)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            <button
              type="button"
              onClick={() => onChangeAction("insert")}
              className="px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full text-[10.5px] lg:text-xs font-mono-tabular font-bold transition-colors cursor-pointer whitespace-nowrap"
              style={{
                background: action === "insert" ? "var(--green)" : "transparent",
                color: action === "insert" ? "#FFFFFF" : "var(--soft)",
              }}
            >
              + Add Node
            </button>
            <button
              type="button"
              onClick={() => onChangeAction("remove")}
              className="px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full text-[10.5px] lg:text-xs font-mono-tabular font-bold transition-colors cursor-pointer whitespace-nowrap"
              style={{
                background: action === "remove" ? "var(--blue)" : "transparent",
                color: action === "remove" ? "#FFFFFF" : "var(--soft)",
              }}
            >
              &minus; Remove Root
            </button>
          </div>

          {/* Heap Type Toggle: Max-Heap vs Min-Heap */}
          <div
            role="group"
            aria-label="Heap Type"
            className="inline-flex items-center gap-0.5 p-0.5 rounded-full border-2"
            style={{
              background: "var(--surface)",
              borderColor: "var(--edge)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            <button
              type="button"
              onClick={() => onChangeMode("max")}
              className="px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-full text-[10.5px] lg:text-xs font-mono-tabular font-bold transition-colors cursor-pointer whitespace-nowrap"
              style={{
                background: mode === "max" ? "var(--red)" : "transparent",
                color: mode === "max" ? "#FFFFFF" : "var(--soft)",
              }}
            >
              Max
            </button>
            <button
              type="button"
              onClick={() => onChangeMode("min")}
              className="px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-full text-[10.5px] lg:text-xs font-mono-tabular font-bold transition-colors cursor-pointer whitespace-nowrap"
              style={{
                background: mode === "min" ? "var(--orange)" : "transparent",
                color: mode === "min" ? "#232323" : "var(--soft)",
              }}
            >
              Min
            </button>
          </div>

          {/* Custom Key Input when Inserting */}
          {action === "insert" && (
            <label
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-2 text-[10.5px] lg:text-xs font-mono-tabular font-bold"
              style={{
                background: "var(--surface)",
                borderColor: "var(--edge)",
                boxShadow: "2px 2px 0 var(--shadow)",
                color: "var(--ink)",
              }}
            >
              <span style={{ color: "var(--soft)" }}>Key:</span>
              <input
                type="number"
                min={0}
                max={99}
                value={insertKey}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  if (!Number.isNaN(v)) {
                    onChangeInsertKey(Math.max(0, Math.min(99, v)));
                  }
                }}
                aria-label="Key to add to heap"
                className="w-10 bg-transparent text-center font-bold focus:outline-none"
                style={{ color: "var(--ink)" }}
              />
            </label>
          )}
        </div>

        {/* Crisp Color Legend */}
        <div
          className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
          style={{ color: "var(--soft)" }}
        >
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>Pointer i</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            <span>Compare</span>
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
            <span>New / Saved</span>
          </span>
        </div>
      </div>

      {/* CENTER: BINARY TREE VIEW */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center">
        {/* Saved / Extracted Root Callout when Removing */}
        {step.extractedVal !== null && (
          <div
            className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-lg border-2 font-mono-tabular text-[11px] lg:text-xs font-bold pointer-events-none"
            style={{
              background: "var(--mint)",
              borderColor: "var(--green)",
              color: "var(--ink)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            {mode === "max" ? "max" : "min"} = {step.extractedVal}
          </div>
        )}

        <svg
          viewBox="0 0 640 270"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label={`Heap ${action === "insert" ? "Insert" : "Remove"} Binary Tree`}
        >
          <defs>
            <marker
              id="ho-swap-arrow"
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
              id="ho-move-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--blue)" />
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

              const isDropped = idx > step.heapSize;
              const isSwapped =
                step.swapPair &&
                ((step.swapPair[0] === parent && step.swapPair[1] === idx) ||
                  (step.swapPair[1] === parent && step.swapPair[0] === idx));
              const isCompared =
                !isDropped &&
                ((step.activeIdx === idx && step.compareIdx === parent) ||
                  (step.activeIdx === parent &&
                    (step.compareIdx === idx || isChildNode(idx))));
              const isNewEdge = !isDropped && step.newNodeIdx === idx;

              const dx = pB.x - pA.x;
              const dy = pB.y - pA.y;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;

              return (
                <line
                  key={`ho-edge-${parent}-${idx}`}
                  x1={pA.x + ux * (R + 1)}
                  y1={pA.y + uy * (R + 1)}
                  x2={pB.x - ux * (isSwapped ? R + 6 : R + 1)}
                  y2={pB.y - uy * (isSwapped ? R + 6 : R + 1)}
                  stroke={
                    isDropped
                      ? "var(--muted)"
                      : isSwapped
                        ? "var(--red)"
                        : isCompared
                          ? "var(--violet)"
                          : isNewEdge
                            ? "var(--green)"
                            : "var(--edge)"
                  }
                  strokeWidth={isSwapped ? 3.8 : isCompared || isNewEdge ? 3 : 2}
                  strokeDasharray={
                    isDropped || isCompared || isNewEdge ? "5 3" : undefined
                  }
                  opacity={
                    isDropped
                      ? 0.25
                      : isSwapped || isCompared || isNewEdge
                        ? 1
                        : 0.58
                  }
                  markerStart={isSwapped ? "url(#ho-swap-arrow)" : undefined}
                  markerEnd={isSwapped ? "url(#ho-swap-arrow)" : undefined}
                />
              );
            })}
          </g>

          {/* Curved Move Arrow from Last Leaf to Root on Extract */}
          {step.movePair && (() => {
            const [fromIdx, toIdx] = step.movePair;
            const pFrom = pos[fromIdx];
            const pTo = pos[toIdx];
            if (!pFrom || !pTo) return null;

            const dx = pTo.x - pFrom.x;
            const dy = pTo.y - pFrom.y;
            const dist = Math.hypot(dx, dy) || 1;
            const ux = dx / dist;
            const uy = dy / dist;
            const bendDir = pFrom.x >= pTo.x ? 1 : -1;
            const midX = (pFrom.x + pTo.x) / 2 + bendDir * 48;
            const midY = (pFrom.y + pTo.y) / 2 - 26;

            return (
              <path
                d={`M ${pFrom.x + ux * (R + 5)} ${pFrom.y + uy * (R + 5)} Q ${midX} ${midY} ${pTo.x - ux * (R + 7)} ${pTo.y - uy * (R + 7)}`}
                fill="none"
                stroke="var(--blue)"
                strokeWidth={3}
                strokeDasharray="6 3"
                markerEnd="url(#ho-move-arrow)"
              />
            );
          })()}

          {/* Tree Nodes */}
          <g>
            {step.arr.map((val, k) => {
              const idx = k + 1;
              const p = pos[idx];
              if (!p) return null;

              const isDropped = idx > step.heapSize;
              const isSwapping = isSwapNode(idx);
              const isActive = !isDropped && step.activeIdx === idx;
              const isCompare =
                !isDropped && (step.compareIdx === idx || isChildNode(idx));
              const isNew = !isDropped && step.newNodeIdx === idx;
              const isMoveSrc = step.movePair && step.movePair[0] === idx;

              let fill = "var(--surface)";
              let stroke = "var(--edge)";
              let sw = 2.2;

              if (isDropped) {
                fill = "var(--bg)";
                stroke = "var(--muted)";
                sw = 1.6;
              } else if (isSwapping) {
                fill = "var(--red-soft)";
                stroke = "var(--red)";
                sw = 3.2;
              } else if (isMoveSrc) {
                fill = "var(--blue-soft)";
                stroke = "var(--blue)";
                sw = 3;
              } else if (isNew) {
                fill = "var(--mint)";
                stroke = "var(--green)";
                sw = 3;
              } else if (isActive) {
                fill = "var(--orange-soft)";
                stroke = "var(--orange)";
                sw = 3;
              } else if (isCompare) {
                fill = "var(--violet-soft)";
                stroke = "var(--violet)";
                sw = 2.8;
              }

              const roleTag = isDropped
                ? "removed"
                : isSwapping
                  ? "swap"
                  : isMoveSrc
                    ? "last"
                    : isNew && !isActive
                      ? "new"
                      : isActive && isNew
                        ? "i (new)"
                        : isActive
                          ? "i"
                          : isCompare
                            ? step.compareIdx === idx && action === "insert"
                              ? "parent"
                              : "child"
                            : null;

              return (
                <g
                  key={`ho-node-${idx}`}
                  transform={`translate(${p.x}, ${p.y})`}
                  opacity={isDropped ? 0.36 : 1}
                >
                  {(isActive || isSwapping || isNew) && !isDropped && (
                    <circle
                      r={R + 5}
                      fill="none"
                      stroke={
                        isSwapping
                          ? "var(--red)"
                          : isNew
                            ? "var(--green)"
                            : "var(--orange)"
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
                    strokeDasharray={isDropped ? "4 3" : undefined}
                    style={{ transition: "fill 0.16s ease, stroke 0.16s ease" }}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono-tabular pointer-events-none"
                    fontSize={13.5}
                    fontWeight={700}
                    fill={isDropped ? "var(--muted)" : "var(--ink)"}
                  >
                    {val}
                  </text>

                  {/* 1-based Index number above node */}
                  <text
                    x={0}
                    y={-R - 7}
                    textAnchor="middle"
                    className="font-mono-tabular pointer-events-none"
                    fontSize={10}
                    fontWeight={700}
                    fill={
                      isDropped
                        ? "var(--muted)"
                        : isNew
                          ? "var(--green)"
                          : isActive
                            ? "var(--orange)"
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
                          isDropped
                            ? "var(--muted)"
                            : isSwapping
                              ? "var(--red)"
                              : isMoveSrc
                                ? "var(--blue)"
                                : isNew
                                  ? "var(--green)"
                                  : isActive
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
                        fill={
                          isActive && !isSwapping && !isNew && !isDropped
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
              Array A[1..{step.heapSize}]
            </span>
            <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
            <span style={{ color: "var(--orange)" }} className="font-bold">
              A.heap-size = {step.heapSize}
            </span>
          </div>
          <span className="text-[9.5px] lg:text-[11px]" style={{ color: "var(--soft)" }}>
            {action === "insert"
              ? "Append at end → Bubble up to PARENT(i)"
              : "Move last leaf to A[1] → Sift down"}
          </span>
        </div>

        <svg
          viewBox="0 0 640 88"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-[58px] sm:h-[70px] lg:h-[82px] block"
          role="img"
          aria-label="Synchronized 1-based Heap Array"
        >
          <defs>
            <marker
              id="ho-arr-swap"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
            </marker>
            <marker
              id="ho-arr-move"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--blue)" />
            </marker>
          </defs>

          {/* Curved Swap Arc above Array */}
          {step.swapPair && (() => {
            const [aIdx, bIdx] = step.swapPair;
            const x1 = arrStartX + (aIdx - 0.5) * cellW;
            const x2 = arrStartX + (bIdx - 0.5) * cellW;
            const midX = (x1 + x2) / 2;
            const arch = Math.min(22, Math.max(13, Math.abs(x2 - x1) * 0.18));
            return (
              <path
                d={`M ${x1} 23 Q ${midX} ${23 - arch} ${x2} 23`}
                fill="none"
                stroke="var(--red)"
                strokeWidth={2.5}
                markerStart="url(#ho-arr-swap)"
                markerEnd="url(#ho-arr-swap)"
              />
            );
          })()}

          {/* Curved Blue Move Arc above Array (A[last] -> A[1]) */}
          {step.movePair && (() => {
            const [fromIdx, toIdx] = step.movePair;
            const x1 = arrStartX + (fromIdx - 0.5) * cellW;
            const x2 = arrStartX + (toIdx - 0.5) * cellW;
            const midX = (x1 + x2) / 2;
            const arch = Math.min(22, Math.max(13, Math.abs(x2 - x1) * 0.12));
            return (
              <path
                d={`M ${x1} 23 Q ${midX} ${23 - arch} ${x2} 23`}
                fill="none"
                stroke="var(--blue)"
                strokeWidth={2.4}
                strokeDasharray="5 2"
                markerEnd="url(#ho-arr-move)"
              />
            );
          })()}

          {step.arr.map((val, k) => {
            const idx = k + 1;
            const x = arrStartX + k * cellW;
            const isDropped = idx > step.heapSize;
            const isSwapping = isSwapNode(idx);
            const isActive = !isDropped && step.activeIdx === idx;
            const isCompare =
              !isDropped && (step.compareIdx === idx || isChildNode(idx));
            const isNew = !isDropped && step.newNodeIdx === idx;
            const isMoveSrc = step.movePair && step.movePair[0] === idx;

            let fill = "var(--surface)";
            let stroke = "var(--edge)";
            let sw = 1.8;

            if (isDropped) {
              fill = "var(--bg)";
              stroke = "var(--muted)";
              sw = 1.4;
            } else if (isSwapping) {
              fill = "var(--red-soft)";
              stroke = "var(--red)";
              sw = 2.6;
            } else if (isMoveSrc) {
              fill = "var(--blue-soft)";
              stroke = "var(--blue)";
              sw = 2.4;
            } else if (isNew) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              sw = 2.4;
            } else if (isActive) {
              fill = "var(--orange-soft)";
              stroke = "var(--orange)";
              sw = 2.4;
            } else if (isCompare) {
              fill = "var(--violet-soft)";
              stroke = "var(--violet)";
              sw = 2.2;
            }

            const tag = isDropped
              ? "off"
              : isSwapping
                ? "swap"
                : isMoveSrc
                  ? "last"
                  : isNew
                    ? "new"
                    : isActive
                      ? "i"
                      : isCompare
                        ? step.compareIdx === idx && action === "insert"
                          ? "parent"
                          : "child"
                        : null;

            return (
              <g key={`ho-arr-${idx}`} opacity={isDropped ? 0.45 : 1}>
                <text
                  x={x + cellW / 2}
                  y={16}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={10.5}
                  fontWeight={700}
                  fill={
                    isDropped
                      ? "var(--muted)"
                      : isNew
                        ? "var(--green)"
                        : isActive
                          ? "var(--orange)"
                          : "var(--soft)"
                  }
                >
                  {idx}
                </text>

                <rect
                  x={x}
                  y={24}
                  width={cellW}
                  height={34}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={sw}
                  strokeDasharray={isDropped ? "4 2" : undefined}
                />
                <text
                  x={x + cellW / 2}
                  y={41}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize={13.5}
                  fontWeight={700}
                  fill={isDropped ? "var(--muted)" : "var(--ink)"}
                >
                  {val}
                </text>

                {tag && (
                  <text
                    x={x + cellW / 2}
                    y={73}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={10}
                    fontWeight={700}
                    fill={
                      isDropped
                        ? "var(--muted)"
                        : isSwapping
                          ? "var(--red)"
                          : isMoveSrc
                            ? "var(--blue)"
                            : isNew
                              ? "var(--green)"
                              : isActive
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

          {/* Crisp Heap-Size Boundary Divider when last node removed */}
          {step.removedLastIdx !== null && step.heapSize > 0 && (
            <line
              x1={arrStartX + step.heapSize * cellW}
              y1={19}
              x2={arrStartX + step.heapSize * cellW}
              y2={64}
              stroke="var(--red)"
              strokeWidth={2.5}
              strokeDasharray="4 2"
            />
          )}
        </svg>
      </div>
    </div>
  );
};
