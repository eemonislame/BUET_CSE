import React from "react";
import { QuickSortStep } from "../algorithms/quickSort";

interface QuickSortStageProps {
  step: QuickSortStep;
}

export const QuickSortStage: React.FC<QuickSortStageProps> = ({ step }) => {
  const n = step.arr.length;
  const maxVal = Math.max(1, ...step.arr);
  const sortedSet = new Set(step.sortedIndices);

  const cellW = Math.min(64, Math.floor(520 / Math.max(1, n)));
  const totalW = cellW * n;
  const startX = (640 - totalW) / 2;

  const baseLineY = 198;
  const maxBarH = 104;
  const arrY = 208;
  const cellH = 36;

  const hasRange = step.p !== null && step.r !== null && step.p <= step.r;
  const hasPartition = step.pivotVal !== null;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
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
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>&le; Pivot</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            <span>&gt; Pivot</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>Pivot x</span>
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
            <span>Sorted</span>
          </span>
        </div>

        {/* Live State Variables */}
        <div
          className="flex items-center gap-2 text-[10px] lg:text-xs font-mono-tabular font-bold"
          style={{ color: "var(--ink)" }}
        >
          <span>
            p..r ={" "}
            <span style={{ color: "var(--blue)" }}>
              {hasRange ? `${step.p}..${step.r}` : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            x ={" "}
            <span style={{ color: "var(--orange)" }}>
              {step.pivotVal !== null ? step.pivotVal : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            i ={" "}
            <span style={{ color: "var(--blue)" }}>
              {step.i !== null ? step.i : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            j ={" "}
            <span style={{ color: "var(--violet)" }}>
              {step.j !== null ? step.j : "—"}
            </span>
          </span>
        </div>
      </div>

      {/* MAIN STAGE: ACTIVE RANGE BRACKET + PIVOT BADGE + COLORFUL BARS + 1-BASED ARRAY + CALL STACK */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center p-1 lg:p-2">
        <svg
          viewBox="0 0 640 318"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label="Quick Sort Partition and Recursion Visualization"
        >
          <defs>
            <marker
              id="qs-swap-arr"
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

          {/* Active Subarray Bracket A[p..r] */}
          {hasRange && step.p !== null && step.r !== null && (() => {
            const xLeft = startX + (step.p - 1) * cellW + 4;
            const xRight = startX + step.r * cellW - 4;
            const midX = (xLeft + xRight) / 2;
            const bracketY = 48;
            return (
              <g>
                <path
                  d={`M ${xLeft} ${bracketY + 8} L ${xLeft} ${bracketY} L ${xRight} ${bracketY} L ${xRight} ${bracketY + 8}`}
                  fill="none"
                  stroke="var(--edge)"
                  strokeWidth={2}
                  opacity={0.75}
                />
                <rect
                  x={midX - 58}
                  y={bracketY - 12}
                  width={116}
                  height={20}
                  rx={6}
                  fill="var(--paper)"
                  stroke="var(--edge)"
                  strokeWidth={1.6}
                />
                <text
                  x={midX}
                  y={bracketY - 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize={10.5}
                  fontWeight={700}
                  fill="var(--ink)"
                >
                  A[{step.p}..{step.r}]
                </text>
              </g>
            );
          })()}

          {/* Floating Pivot Value Badge above active pivot position */}
          {hasPartition && step.pivotIdx !== null && (() => {
            const px = startX + (step.pivotIdx - 0.5) * cellW;
            const badgeX = Math.max(54, Math.min(586, px));
            const label = `pivot x=${step.pivotVal}`;
            const bw = Math.max(76, label.length * 7.2 + 16);
            return (
              <g transform={`translate(${badgeX}, 18)`}>
                <rect
                  x={-bw / 2}
                  y={-12}
                  width={bw}
                  height={24}
                  rx={7}
                  fill="var(--orange-soft)"
                  stroke="var(--orange)"
                  strokeWidth={2.2}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize={11}
                  fontWeight={700}
                  fill="var(--ink)"
                >
                  {label}
                </text>
              </g>
            );
          })()}

          {/* Subtle Baseline */}
          <line
            x1={startX - 10}
            y1={baseLineY}
            x2={startX + totalW + 10}
            y2={baseLineY}
            stroke="var(--edge)"
            strokeWidth={1.8}
            opacity={0.45}
          />

          {/* Swap Arc between swapped indices */}
          {step.swapPair && (() => {
            const [aIdx, bIdx] = step.swapPair;
            const x1 = startX + (aIdx - 0.5) * cellW;
            const x2 = startX + (bIdx - 0.5) * cellW;
            const midX = (x1 + x2) / 2;
            const h1 = Math.max(20, (step.arr[aIdx - 1] / maxVal) * maxBarH);
            const h2 = Math.max(20, (step.arr[bIdx - 1] / maxVal) * maxBarH);
            const topY = baseLineY - Math.max(h1, h2) - 22;
            const arcPeak = Math.max(60, topY - Math.min(34, Math.abs(x2 - x1) * 0.22));
            return (
              <path
                d={`M ${x1} ${topY} Q ${midX} ${arcPeak} ${x2} ${topY}`}
                fill="none"
                stroke="var(--red)"
                strokeWidth={2.6}
                markerStart="url(#qs-swap-arr)"
                markerEnd="url(#qs-swap-arr)"
              />
            );
          })()}

          {/* Lomuto Boundary Divider between A[p..i] (<= x) and A[i+1..] (> x) */}
          {hasPartition &&
            step.p !== null &&
            step.i !== null &&
            step.q === null &&
            step.i >= step.p - 1 &&
            step.i < n && (
              <line
                x1={startX + step.i * cellW}
                y1={baseLineY - maxBarH - 8}
                x2={startX + step.i * cellW}
                y2={arrY + cellH + 14}
                stroke="var(--blue)"
                strokeWidth={2.4}
                strokeDasharray="5 3"
              />
            )}

          {/* Bars + Synchronized 1-based Array Cells */}
          {step.arr.map((val, k) => {
            const idx = k + 1;
            const x = startX + k * cellW;
            const cx = x + cellW / 2;
            const padX = 7;
            const barW = cellW - padX * 2;
            const barH = Math.max(20, (val / maxVal) * maxBarH);
            const barY = baseLineY - barH;

            const inActive =
              step.p !== null &&
              step.r !== null &&
              idx >= step.p &&
              idx <= step.r;
            const isSorted = sortedSet.has(idx);
            const isSwapped =
              step.swapPair !== null &&
              (step.swapPair[0] === idx || step.swapPair[1] === idx);
            const isPivot = step.pivotIdx === idx;
            const isCompare = step.compareIdx === idx;
            const isLeqRegion =
              hasPartition &&
              inActive &&
              step.p !== null &&
              step.i !== null &&
              idx >= step.p &&
              idx <= step.i &&
              step.q === null;
            const isGtRegion =
              hasPartition &&
              inActive &&
              step.i !== null &&
              idx > step.i &&
              (step.j !== null ? idx < step.j : step.r !== null && idx < step.r) &&
              step.q === null;

            const isMutedOutside = hasRange && !inActive && !isSorted;

            let fill = "var(--surface)";
            let stroke = "var(--edge)";
            let sw = 2;

            if (isSwapped) {
              fill = "var(--red-soft)";
              stroke = "var(--red)";
              sw = 2.8;
            } else if (isSorted) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              sw = 2.6;
            } else if (isPivot) {
              fill = "var(--orange-soft)";
              stroke = "var(--orange)";
              sw = 2.8;
            } else if (isCompare) {
              fill = "var(--yellow)";
              stroke = "var(--edge)";
              sw = 2.8;
            } else if (isLeqRegion) {
              fill = "var(--blue-soft)";
              stroke = "var(--blue)";
              sw = 2.4;
            } else if (isGtRegion) {
              fill = "var(--violet-soft)";
              stroke = "var(--violet)";
              sw = 2.4;
            } else if (isMutedOutside) {
              fill = "var(--bg)";
              stroke = "var(--muted)";
              sw = 1.6;
            }

            const isI = step.i === idx;
            const isJ = step.j === idx;
            const isQ = step.q === idx;

            const ptrs: { lbl: string; bg: string; fg: string }[] = [];
            if (isI) ptrs.push({ lbl: "i", bg: "var(--blue)", fg: "#FFFFFF" });
            if (isJ) ptrs.push({ lbl: "j", bg: "var(--violet)", fg: "#FFFFFF" });
            if (isQ) ptrs.push({ lbl: "q", bg: "var(--green)", fg: "#FFFFFF" });
            else if (isPivot && !isI && !isJ) {
              ptrs.push({ lbl: "r", bg: "var(--orange)", fg: "#232323" });
            }

            return (
              <g
                key={`qs-col-${idx}`}
                opacity={isMutedOutside ? 0.45 : 1}
              >
                {/* Bar */}
                <rect
                  x={x + padX}
                  y={barY}
                  width={barW}
                  height={barH}
                  rx={6}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={sw}
                  style={{ transition: "height 0.16s ease, y 0.16s ease, fill 0.16s ease" }}
                />

                {/* Value above Bar */}
                <text
                  x={cx}
                  y={barY - 6}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={11}
                  fontWeight={700}
                  fill={
                    isSwapped
                      ? "var(--red)"
                      : isSorted
                        ? "var(--green)"
                        : isPivot
                          ? "var(--orange)"
                          : isLeqRegion
                            ? "var(--blue)"
                            : isGtRegion
                              ? "var(--violet)"
                              : "var(--soft)"
                  }
                >
                  {val}
                </text>

                {/* 1-based Array Cell */}
                <rect
                  x={x}
                  y={arrY}
                  width={cellW}
                  height={cellH}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={sw}
                />
                <text
                  x={cx}
                  y={arrY + cellH / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize={14}
                  fontWeight={700}
                  fill={isCompare ? "#232323" : "var(--ink)"}
                >
                  {val}
                </text>

                {/* 1-based Index */}
                <text
                  x={cx}
                  y={arrY + cellH + 14}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={10.5}
                  fontWeight={700}
                  fill={
                    isSorted
                      ? "var(--green)"
                      : isPivot
                        ? "var(--orange)"
                        : isI
                          ? "var(--blue)"
                          : isJ
                            ? "var(--violet)"
                            : "var(--soft)"
                  }
                >
                  {idx}
                </text>

                {/* Pointer Badges (i, j, q, r) */}
                {ptrs.length > 0 && (
                  <g transform={`translate(${cx}, ${arrY + cellH + 29})`}>
                    {ptrs.map((pt, pIdx) => {
                      const gap = 22;
                      const offsetX = (pIdx - (ptrs.length - 1) / 2) * gap;
                      return (
                        <g key={pt.lbl} transform={`translate(${offsetX}, 0)`}>
                          <rect
                            x={-9}
                            y={-7}
                            width={18}
                            height={14}
                            rx={4}
                            fill={pt.bg}
                            stroke="var(--edge)"
                            strokeWidth={1}
                          />
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            className="font-mono-tabular"
                            fontSize={9}
                            fontWeight={700}
                            fill={pt.fg}
                          >
                            {pt.lbl}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </g>
            );
          })}

          {/* i = p - 1 Sentinel Badge when i < p */}
          {step.p !== null && step.i !== null && step.i === step.p - 1 && (
            <g
              transform={`translate(${
                startX + (step.p - 1) * cellW - 14
              }, ${arrY + cellH + 29})`}
            >
              <rect
                x={-15}
                y={-7}
                width={30}
                height={14}
                rx={4}
                fill="var(--blue)"
                stroke="var(--edge)"
                strokeWidth={1}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize={8.5}
                fontWeight={700}
                fill="#FFFFFF"
              >
                i={step.i}
              </text>
            </g>
          )}

          {/* Bottom Call-Stack Ribbon */}
          <g transform="translate(20, 290)">
            <rect
              x={0}
              y={0}
              width={600}
              height={22}
              rx={7}
              fill="var(--paper)"
              stroke="var(--edge)"
              strokeWidth={1.4}
            />
            <text
              x={12}
              y={11}
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize={9.5}
              fontWeight={700}
              fill="var(--soft)"
            >
              Call Stack:
            </text>
            {step.callStack.length === 0 ? (
              <text
                x={92}
                y={11}
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize={9.5}
                fontWeight={600}
                fill="var(--green)"
              >
                {step.phase === "DONE" ? "Empty — Array Fully Sorted!" : "Ready to call QUICKSORT(A, 1, n)"}
              </text>
            ) : (
              step.callStack.slice(-5).map((frame, fIdx, sliceArr) => {
                const pillX = 90 + fIdx * 100;
                const isTop = fIdx === sliceArr.length - 1;
                return (
                  <g key={`${frame.label}-${fIdx}`} transform={`translate(${pillX}, 3)`}>
                    <rect
                      width={92}
                      height={16}
                      rx={5}
                      fill={
                        isTop
                          ? frame.kind === "part"
                            ? "var(--orange-soft)"
                            : "var(--blue-soft)"
                          : "var(--surface)"
                      }
                      stroke={
                        isTop
                          ? frame.kind === "part"
                            ? "var(--orange)"
                            : "var(--blue)"
                          : "var(--edge)"
                      }
                      strokeWidth={isTop ? 1.5 : 1}
                    />
                    <text
                      x={46}
                      y={8}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular"
                      fontSize={8.5}
                      fontWeight={isTop ? 700 : 600}
                      fill="var(--ink)"
                    >
                      {frame.label}
                    </text>
                  </g>
                );
              })
            )}
          </g>
        </svg>
      </div>
    </div>
  );
};
