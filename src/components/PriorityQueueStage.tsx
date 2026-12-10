import React from "react";
import { ExtractMaxStep, IncreaseKeyStep } from "../algorithms/priorityQueue";

interface ExtractMaxProps {
  kind: "extract-max";
  step: ExtractMaxStep;
}

interface IncreaseKeyProps {
  kind: "increase-key";
  step: IncreaseKeyStep;
  selectedI: number;
  selectedKey: number;
  onChangeI: (i: number) => void;
  onChangeKey: (key: number) => void;
}

type PriorityQueueStageProps = ExtractMaxProps | IncreaseKeyProps;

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

export const PriorityQueueStage: React.FC<PriorityQueueStageProps> = (props) => {
  if (props.kind === "extract-max") {
    const { step } = props;
    const n = step.arr.length;
    const pos = getTreePositions(n);
    const R = n > 9 ? 19 : 21;
    const cellW = Math.min(48, Math.floor(580 / Math.max(1, n)));
    const arrTotalW = cellW * n;
    const arrStartX = (640 - arrTotalW) / 2;

    const isSwapNode = (idx: number) =>
      Boolean(step.swapPair && (step.swapPair[0] === idx || step.swapPair[1] === idx));
    const isChildNode = (idx: number) => step.childrenIndices.includes(idx);

    return (
      <div className="flex flex-col flex-1 min-h-0 w-full">
        {/* TOP LEGEND BAR */}
        <div
          className="shrink-0 w-full border-b-2 px-2 py-1.5 lg:px-3 lg:py-1.5 flex flex-wrap items-center justify-between gap-2"
          style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
        >
          <span
            className="font-mono-tabular text-[10.5px] lg:text-xs font-bold"
            style={{ color: "var(--ink)" }}
          >
            Priority Queue &middot; Extract Max
          </span>

          <div
            className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
            style={{ color: "var(--soft)" }}
          >
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <span
                className="w-2.5 h-2.5 rounded-full border-2"
                style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
              />
              <span>Root / Current</span>
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <span
                className="w-2.5 h-2.5 rounded-full border-2"
                style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
              />
              <span>Move Last&rarr;Root</span>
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
              <span>Extracted Max</span>
            </span>
          </div>
        </div>

        {/* CENTER: BINARY TREE */}
        <div className="relative flex-1 min-h-0 w-full flex items-center justify-center">
          {n === 0 ? (
            <div
              className="px-5 py-4 rounded-xl border-2 text-center font-mono-tabular flex flex-col items-center gap-1.5"
              style={{
                background: step.isError ? "var(--red-soft)" : "var(--surface)",
                borderColor: step.isError ? "var(--red)" : "var(--edge)",
                boxShadow: "3px 3px 0 var(--shadow)",
              }}
            >
              <span
                className="text-sm lg:text-base font-bold"
                style={{ color: step.isError ? "var(--red)" : "var(--ink)" }}
              >
                {step.isError ? 'error "heap underflow"' : "Empty Heap (A.heap-size = 0)"}
              </span>
              <span className="text-xs" style={{ color: "var(--soft)" }}>
                No root element exists to extract.
              </span>
            </div>
          ) : (
            <svg
              viewBox="0 0 640 270"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-full block"
              role="img"
              aria-label="Priority Queue Extract Max Binary Tree"
            >
              <defs>
                <marker
                  id="pq-em-swap"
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
                  id="pq-em-move"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--blue)" />
                </marker>
                <marker
                  id="pq-em-pop"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--green)" />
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
                    step.activeIdx === parent &&
                    (step.compareIdx === idx || isChildNode(idx));

                  const dx = pB.x - pA.x;
                  const dy = pB.y - pA.y;
                  const dist = Math.hypot(dx, dy) || 1;
                  const ux = dx / dist;
                  const uy = dy / dist;

                  return (
                    <line
                      key={`pq-em-e-${parent}-${idx}`}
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
                              : "var(--edge)"
                      }
                      strokeWidth={isSwapped ? 3.8 : isCompared ? 3 : 2}
                      strokeDasharray={isDropped || isCompared ? "5 3" : undefined}
                      opacity={isDropped ? 0.25 : isSwapped || isCompared ? 1 : 0.58}
                      markerStart={isSwapped ? "url(#pq-em-swap)" : undefined}
                      markerEnd={isSwapped ? "url(#pq-em-swap)" : undefined}
                    />
                  );
                })}
              </g>

              {/* Floating Popped Max Node (matches slide's red arrow -> extracted 16) */}
              {step.extractedVal !== null && pos[1] && (
                <g>
                  <path
                    d={`M ${pos[1].x + R + 4} ${pos[1].y - 6} Q ${(pos[1].x + 515) / 2} 14 494 34`}
                    fill="none"
                    stroke="var(--green)"
                    strokeWidth={2.6}
                    strokeDasharray="5 3"
                    markerEnd="url(#pq-em-pop)"
                  />
                  <g transform="translate(524, 34)">
                    <circle
                      r={19}
                      fill="var(--mint)"
                      stroke="var(--green)"
                      strokeWidth={2.8}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular"
                      fontSize={13}
                      fontWeight={700}
                      fill="var(--ink)"
                    >
                      {step.extractedVal}
                    </text>
                    <text
                      x={0}
                      y={27}
                      textAnchor="middle"
                      className="font-mono-tabular"
                      fontSize={9.5}
                      fontWeight={700}
                      fill="var(--green)"
                    >
                      max = {step.extractedVal}
                    </text>
                  </g>
                </g>
              )}

              {/* Curved Blue Move Arrow A[last] -> A[1] */}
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
                const midY = (pFrom.y + pTo.y) / 2 - 24;

                return (
                  <path
                    d={`M ${pFrom.x + ux * (R + 5)} ${pFrom.y + uy * (R + 5)} Q ${midX} ${midY} ${pTo.x - ux * (R + 7)} ${pTo.y - uy * (R + 7)}`}
                    fill="none"
                    stroke="var(--blue)"
                    strokeWidth={3}
                    strokeDasharray="6 3"
                    markerEnd="url(#pq-em-move)"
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
                        : isActive
                          ? idx === 1
                            ? "root"
                            : "i"
                          : isCompare
                            ? step.compareIdx === idx
                              ? "largest"
                              : "child"
                            : null;

                  return (
                    <g
                      key={`pq-em-n-${idx}`}
                      transform={`translate(${p.x}, ${p.y})`}
                      opacity={isDropped ? 0.35 : 1}
                    >
                      {(isActive || isSwapping) && !isDropped && (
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
                        strokeDasharray={isDropped ? "4 3" : undefined}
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
                      <text
                        x={0}
                        y={-R - 7}
                        textAnchor="middle"
                        className="font-mono-tabular pointer-events-none"
                        fontSize={10}
                        fontWeight={700}
                        fill={isDropped ? "var(--muted)" : isActive ? "var(--orange)" : "var(--soft)"}
                      >
                        {idx}
                      </text>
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
                            fill={isActive && !isSwapping && !isDropped ? "#232323" : "#FFFFFF"}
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
          )}
        </div>

        {/* BOTTOM ARRAY */}
        <div
          className="shrink-0 border-t-2 px-2 py-1 lg:px-3 lg:py-2 flex flex-col gap-1"
          style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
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
              Save max A[1] &rarr; Move A[last] to A[1] &rarr; MAX-HEAPIFY(A, 1)
            </span>
          </div>

          {n > 0 && (
            <svg
              viewBox="0 0 640 88"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-[58px] sm:h-[70px] lg:h-[82px] block"
              role="img"
              aria-label="Extract Max 1-based Array"
            >
              <defs>
                <marker
                  id="pq-em-arr-swap"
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
                  id="pq-em-arr-move"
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
                    markerStart="url(#pq-em-arr-swap)"
                    markerEnd="url(#pq-em-arr-swap)"
                  />
                );
              })()}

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
                    markerEnd="url(#pq-em-arr-move)"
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
                      : isActive
                        ? idx === 1
                          ? "root"
                          : "i"
                        : isCompare
                          ? step.compareIdx === idx
                            ? "largest"
                            : "child"
                          : null;

                return (
                  <g key={`pq-em-a-${idx}`} opacity={isDropped ? 0.45 : 1}>
                    <text
                      x={x + cellW / 2}
                      y={16}
                      textAnchor="middle"
                      className="font-mono-tabular"
                      fontSize={10.5}
                      fontWeight={700}
                      fill={isDropped ? "var(--muted)" : isActive ? "var(--orange)" : "var(--soft)"}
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
          )}
        </div>
      </div>
    );
  }

  // KIND === "increase-key"
  const { step, selectedI, selectedKey, onChangeI, onChangeKey } = props;
  const n = step.arr.length;
  const pos = getTreePositions(n);
  const R = n > 9 ? 19 : 21;
  const cellW = Math.min(48, Math.floor(580 / Math.max(1, n)));
  const arrTotalW = cellW * n;
  const arrStartX = (640 - arrTotalW) / 2;

  const isSwapNode = (idx: number) =>
    Boolean(step.swapPair && (step.swapPair[0] === idx || step.swapPair[1] === idx));

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* TOP TOOLBAR: INTERACTIVE i + key INPUTS + LEGEND */}
      <div
        className="shrink-0 w-full border-b-2 px-2 py-1.5 lg:px-3 lg:py-1.5 flex flex-wrap items-center justify-between gap-2"
        style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
      >
        <div className="flex flex-wrap items-center gap-1.5 lg:gap-2">
          <label
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-2 text-[10.5px] lg:text-xs font-mono-tabular font-bold"
            style={{
              background: "var(--surface)",
              borderColor: "var(--edge)",
              boxShadow: "2px 2px 0 var(--shadow)",
              color: "var(--ink)",
            }}
          >
            <span style={{ color: "var(--orange)" }}>i =</span>
            <input
              type="number"
              min={1}
              max={n}
              value={selectedI}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                if (!Number.isNaN(v)) onChangeI(Math.max(1, Math.min(n, v)));
              }}
              aria-label="Heap node index i"
              className="w-9 bg-transparent text-center font-bold focus:outline-none"
              style={{ color: "var(--ink)" }}
            />
          </label>

          <label
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-2 text-[10.5px] lg:text-xs font-mono-tabular font-bold"
            style={{
              background: "var(--surface)",
              borderColor: "var(--edge)",
              boxShadow: "2px 2px 0 var(--shadow)",
              color: "var(--ink)",
            }}
          >
            <span style={{ color: "var(--green)" }}>key =</span>
            <input
              type="number"
              min={0}
              max={99}
              value={selectedKey}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                if (!Number.isNaN(v)) onChangeKey(Math.max(0, Math.min(99, v)));
              }}
              aria-label="New key value"
              className="w-10 bg-transparent text-center font-bold focus:outline-none"
              style={{ color: "var(--ink)" }}
            />
          </label>
        </div>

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
            <span>PARENT(i)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--red-soft)", borderColor: "var(--red)" }}
            />
            <span>Swap / Error</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Updated Key</span>
          </span>
        </div>
      </div>

      {/* CENTER: BINARY TREE */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center">
        {step.isError && (
          <div
            className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-lg border-2 font-mono-tabular text-[11px] lg:text-xs font-bold pointer-events-none"
            style={{
              background: "var(--red-soft)",
              borderColor: "var(--red)",
              color: "var(--red)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            error: key ({selectedKey}) &lt; A[{selectedI}]
          </div>
        )}

        <svg
          viewBox="0 0 640 270"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label="Priority Queue Increase Key Binary Tree"
        >
          <defs>
            <marker
              id="pq-ik-swap"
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
              const isParentCheck =
                step.i === idx && step.parentIdx === parent;

              const dx = pB.x - pA.x;
              const dy = pB.y - pA.y;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;

              return (
                <line
                  key={`pq-ik-e-${parent}-${idx}`}
                  x1={pA.x + ux * (R + 1)}
                  y1={pA.y + uy * (R + 1)}
                  x2={pB.x - ux * (isSwapped ? R + 6 : R + 1)}
                  y2={pB.y - uy * (isSwapped ? R + 6 : R + 1)}
                  stroke={
                    isSwapped
                      ? "var(--red)"
                      : isParentCheck
                        ? "var(--violet)"
                        : "var(--edge)"
                  }
                  strokeWidth={isSwapped ? 3.8 : isParentCheck ? 3 : 2}
                  strokeDasharray={isParentCheck && !isSwapped ? "5 3" : undefined}
                  opacity={isSwapped || isParentCheck ? 1 : 0.58}
                  markerStart={isSwapped ? "url(#pq-ik-swap)" : undefined}
                  markerEnd={isSwapped ? "url(#pq-ik-swap)" : undefined}
                />
              );
            })}
          </g>

          {/* Tree Nodes (clickable to pick i) */}
          <g>
            {step.arr.map((val, k) => {
              const idx = k + 1;
              const p = pos[idx];
              if (!p) return null;

              const isSwapping = isSwapNode(idx);
              const isI = step.i === idx;
              const isParent = step.parentIdx === idx;
              const isUpdated = step.updatedIdx === idx;
              const isErrNode = step.isError && isI;

              let fill = "var(--surface)";
              let stroke = "var(--edge)";
              let sw = 2.2;

              if (isErrNode || isSwapping) {
                fill = "var(--red-soft)";
                stroke = "var(--red)";
                sw = 3.2;
              } else if (isUpdated) {
                fill = "var(--mint)";
                stroke = "var(--green)";
                sw = 3;
              } else if (isI) {
                fill = "var(--orange-soft)";
                stroke = "var(--orange)";
                sw = 3;
              } else if (isParent) {
                fill = "var(--violet-soft)";
                stroke = "var(--violet)";
                sw = 2.8;
              }

              const roleTag = isErrNode
                ? "error"
                : isSwapping
                  ? "swap"
                  : isUpdated
                    ? "updated"
                    : isI
                      ? "i"
                      : isParent
                        ? "parent"
                        : null;

              return (
                <g
                  key={`pq-ik-n-${idx}`}
                  transform={`translate(${p.x}, ${p.y})`}
                  onClick={() => onChangeI(idx)}
                  className="cursor-pointer"
                >
                  {(isI || isSwapping || isUpdated) && (
                    <circle
                      r={R + 5}
                      fill="none"
                      stroke={
                        isErrNode || isSwapping
                          ? "var(--red)"
                          : isUpdated
                            ? "var(--green)"
                            : "var(--orange)"
                      }
                      strokeWidth={2.2}
                      strokeDasharray={isSwapping ? "none" : "4 3"}
                    />
                  )}
                  <circle r={R} fill={fill} stroke={stroke} strokeWidth={sw} />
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
                  <text
                    x={0}
                    y={-R - 7}
                    textAnchor="middle"
                    className="font-mono-tabular pointer-events-none"
                    fontSize={10}
                    fontWeight={700}
                    fill={isI ? "var(--orange)" : "var(--soft)"}
                  >
                    {idx}
                  </text>
                  {roleTag && (
                    <g transform={`translate(0, ${R + 10})`}>
                      <rect
                        x={-Math.max(18, roleTag.length * 6 + 8) / 2}
                        y={-6.5}
                        width={Math.max(18, roleTag.length * 6 + 8)}
                        height={13}
                        rx={4}
                        fill={
                          isErrNode || isSwapping
                            ? "var(--red)"
                            : isUpdated
                              ? "var(--green)"
                              : isI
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
                          isI && !isErrNode && !isSwapping && !isUpdated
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

      {/* BOTTOM ARRAY */}
      <div
        className="shrink-0 border-t-2 px-2 py-1 lg:px-3 lg:py-2 flex flex-col gap-1"
        style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
      >
        <div className="flex items-center justify-between gap-2 text-[10px] lg:text-xs font-mono-tabular flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="font-bold" style={{ color: "var(--ink)" }}>
              Array A[1..{n}]
            </span>
            <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
            <span style={{ color: "var(--orange)" }} className="font-bold">
              Click any node/cell to set i
            </span>
          </div>
          <span className="text-[9.5px] lg:text-[11px]" style={{ color: "var(--soft)" }}>
            Set A[i] = key &rarr; Bubble up while A[&lfloor;i/2&rfloor;] &lt; A[i]
          </span>
        </div>

        <svg
          viewBox="0 0 640 88"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-[58px] sm:h-[70px] lg:h-[82px] block"
          role="img"
          aria-label="Increase Key 1-based Array"
        >
          <defs>
            <marker
              id="pq-ik-arr-swap"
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
                markerStart="url(#pq-ik-arr-swap)"
                markerEnd="url(#pq-ik-arr-swap)"
              />
            );
          })()}

          {step.arr.map((val, k) => {
            const idx = k + 1;
            const x = arrStartX + k * cellW;
            const isSwapping = isSwapNode(idx);
            const isI = step.i === idx;
            const isParent = step.parentIdx === idx;
            const isUpdated = step.updatedIdx === idx;
            const isErrNode = step.isError && isI;

            let fill = "var(--surface)";
            let stroke = "var(--edge)";
            let sw = 1.8;

            if (isErrNode || isSwapping) {
              fill = "var(--red-soft)";
              stroke = "var(--red)";
              sw = 2.6;
            } else if (isUpdated) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              sw = 2.4;
            } else if (isI) {
              fill = "var(--orange-soft)";
              stroke = "var(--orange)";
              sw = 2.4;
            } else if (isParent) {
              fill = "var(--violet-soft)";
              stroke = "var(--violet)";
              sw = 2.2;
            }

            const tag = isErrNode
              ? "err"
              : isSwapping
                ? "swap"
                : isUpdated
                  ? "new"
                  : isI
                    ? "i"
                    : isParent
                      ? "parent"
                      : null;

            return (
              <g
                key={`pq-ik-a-${idx}`}
                onClick={() => onChangeI(idx)}
                className="cursor-pointer"
              >
                <text
                  x={x + cellW / 2}
                  y={16}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={10.5}
                  fontWeight={700}
                  fill={isErrNode || isSwapping ? "var(--red)" : isI ? "var(--orange)" : "var(--soft)"}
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
                {tag && (
                  <text
                    x={x + cellW / 2}
                    y={73}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={10}
                    fontWeight={700}
                    fill={
                      isErrNode || isSwapping
                        ? "var(--red)"
                        : isUpdated
                          ? "var(--green)"
                          : isI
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
        </svg>
      </div>
    </div>
  );
};
