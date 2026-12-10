import React from "react";
import { InsertionSortStep } from "../algorithms/insertionSort";

interface InsertionSortStageProps {
  step: InsertionSortStep;
}

export const InsertionSortStage: React.FC<InsertionSortStageProps> = ({ step }) => {
  const n = step.arr.length;
  const maxVal = Math.max(1, ...step.arr, step.keyVal ?? 0);

  const cellW = Math.min(68, Math.floor(520 / Math.max(1, n)));
  const totalW = cellW * n;
  const startX = (640 - totalW) / 2;

  const baseLineY = 200; // bottom of bars
  const maxBarH = 112;
  const arrY = 212;
  const cellH = 38;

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
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Sorted</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>key / i</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            <span>Compare j</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Shift Right</span>
          </span>
        </div>

        {/* Live State Variables */}
        <div
          className="flex items-center gap-2 text-[10px] lg:text-xs font-mono-tabular font-bold"
          style={{ color: "var(--ink)" }}
        >
          <span>
            i ={" "}
            <span style={{ color: "var(--orange)" }}>
              {step.i ?? "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            j ={" "}
            <span style={{ color: "var(--violet)" }}>
              {step.j !== null ? step.j : "—"}
            </span>
          </span>
          <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
          <span>
            key ={" "}
            <span style={{ color: "var(--red)" }}>
              {step.keyVal !== null ? step.keyVal : "—"}
            </span>
          </span>
        </div>
      </div>

      {/* MAIN STAGE: FLOATING KEY CARD + COLORFUL BARS + SYNCHRONIZED ARRAY */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center p-1 lg:p-2">
        <svg
          viewBox="0 0 640 294"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label="Insertion Sort Array and Bar Visualization"
        >
          <defs>
            <marker
              id="is-shift-arr"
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
              id="is-drop-arr"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--green)" />
            </marker>
          </defs>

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

          {/* Floating Key Card above the vacated Gap slot */}
          {step.keyVal !== null && step.gapIdx !== null && (() => {
            const gx = startX + (step.gapIdx - 0.5) * cellW;
            const cardW = 66;
            const cardH = 34;
            return (
              <g transform={`translate(${gx}, 28)`}>
                <rect
                  x={-cardW / 2}
                  y={-cardH / 2}
                  width={cardW}
                  height={cardH}
                  rx={8}
                  fill="var(--orange-soft)"
                  stroke="var(--orange)"
                  strokeWidth={2.5}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize={13}
                  fontWeight={700}
                  fill="var(--ink)"
                >
                  key: {step.keyVal}
                </text>
                {/* Gentle downward indicator pointing to gap */}
                <line
                  x1={0}
                  y1={cardH / 2 + 2}
                  x2={0}
                  y2={cardH / 2 + 16}
                  stroke="var(--orange)"
                  strokeWidth={2}
                  strokeDasharray="3 2"
                />
              </g>
            );
          })()}

          {/* Shift Arrow A[j] -> A[j+1] */}
          {step.shiftPair && (() => {
            const [fromIdx, toIdx] = step.shiftPair;
            const x1 = startX + (fromIdx - 0.5) * cellW;
            const x2 = startX + (toIdx - 0.5) * cellW;
            const midX = (x1 + x2) / 2;
            const yArc = baseLineY - Math.max(24, (step.arr[toIdx - 1] / maxVal) * maxBarH) - 18;
            return (
              <path
                d={`M ${x1} ${yArc + 12} Q ${midX} ${yArc - 14} ${x2} ${yArc + 12}`}
                fill="none"
                stroke="var(--blue)"
                strokeWidth={2.8}
                markerEnd="url(#is-shift-arr)"
              />
            );
          })()}

          {/* Drop Arrow when inserting key into A[j+1] */}
          {step.dropIdx !== null && (() => {
            const dx = startX + (step.dropIdx - 0.5) * cellW;
            const barTop = baseLineY - Math.max(22, (step.arr[step.dropIdx - 1] / maxVal) * maxBarH);
            return (
              <g>
                <line
                  x1={dx}
                  y1={28}
                  x2={dx}
                  y2={Math.max(46, barTop - 8)}
                  stroke="var(--green)"
                  strokeWidth={2.8}
                  markerEnd="url(#is-drop-arr)"
                />
                <text
                  x={dx}
                  y={18}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={11}
                  fontWeight={700}
                  fill="var(--green)"
                >
                  inserted!
                </text>
              </g>
            );
          })()}

          {/* Bars + Synchronized 1-based Array Cells */}
          {step.arr.map((val, k) => {
            const idx = k + 1;
            const x = startX + k * cellW;
            const cx = x + cellW / 2;
            const padX = 7;
            const barW = cellW - padX * 2;
            const barH = Math.max(20, (val / maxVal) * maxBarH);
            const barY = baseLineY - barH;

            const isGap = step.gapIdx === idx;
            const isDrop = step.dropIdx === idx;
            const isShiftDst = step.shiftPair && step.shiftPair[1] === idx;
            const isCompare = step.compareIdx === idx;
            const isSorted = idx <= step.sortedEnd;
            const isI = step.i === idx;
            const isJ = step.j === idx;

            let fill = "var(--surface)";
            let stroke = "var(--edge)";
            let sw = 2;

            if (isGap) {
              fill = "var(--bg)";
              stroke = "var(--orange)";
              sw = 2.2;
            } else if (isDrop) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              sw = 3;
            } else if (isShiftDst) {
              fill = "var(--blue-soft)";
              stroke = "var(--blue)";
              sw = 2.8;
            } else if (isCompare) {
              fill = "var(--violet-soft)";
              stroke = "var(--violet)";
              sw = 2.8;
            } else if (isI && step.keyVal === null) {
              fill = "var(--orange-soft)";
              stroke = "var(--orange)";
              sw = 2.8;
            } else if (isSorted) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              sw = 2.2;
            }

            const ptrLabels: string[] = [];
            if (isI) ptrLabels.push("i");
            if (isJ) ptrLabels.push("j");

            return (
              <g key={`is-col-${idx}`}>
                {/* Bar */}
                <rect
                  x={x + padX}
                  y={isGap ? baseLineY - 26 : barY}
                  width={barW}
                  height={isGap ? 26 : barH}
                  rx={6}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={sw}
                  strokeDasharray={isGap ? "5 3" : undefined}
                  style={{ transition: "height 0.16s ease, y 0.16s ease, fill 0.16s ease" }}
                />

                {!isGap && (
                  <text
                    x={cx}
                    y={barY - 6}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={11}
                    fontWeight={700}
                    fill={
                      isDrop || isSorted
                        ? "var(--green)"
                        : isCompare
                          ? "var(--violet)"
                          : isShiftDst
                            ? "var(--blue)"
                            : "var(--soft)"
                    }
                  >
                    {val}
                  </text>
                )}

                {/* 1-based Array Cell */}
                <rect
                  x={x}
                  y={arrY}
                  width={cellW}
                  height={cellH}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={sw}
                  strokeDasharray={isGap ? "4 3" : undefined}
                />
                <text
                  x={cx}
                  y={arrY + cellH / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize={14}
                  fontWeight={700}
                  fill={isGap ? "var(--orange)" : "var(--ink)"}
                >
                  {isGap ? "?" : val}
                </text>

                {/* 1-based Index below Array */}
                <text
                  x={cx}
                  y={arrY + cellH + 15}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={10.5}
                  fontWeight={700}
                  fill={isI ? "var(--orange)" : isJ ? "var(--violet)" : "var(--soft)"}
                >
                  {idx}
                </text>

                {/* Pointer badges (i, j) */}
                {ptrLabels.length > 0 && (
                  <g transform={`translate(${cx}, ${arrY + cellH + 31})`}>
                    <rect
                      x={-Math.max(18, ptrLabels.join(",").length * 7 + 8) / 2}
                      y={-7}
                      width={Math.max(18, ptrLabels.join(",").length * 7 + 8)}
                      height={14}
                      rx={4}
                      fill={isJ && !isI ? "var(--violet)" : "var(--orange)"}
                      stroke="var(--edge)"
                      strokeWidth={1}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular"
                      fontSize={9}
                      fontWeight={700}
                      fill={isJ && !isI ? "#FFFFFF" : "#232323"}
                    >
                      {ptrLabels.join(",")}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* j = 0 Left Sentinel Pointer when j reaches 0 */}
          {step.j === 0 && (
            <g transform={`translate(${startX - 18}, ${arrY + cellH + 31})`}>
              <rect
                x={-16}
                y={-7}
                width={32}
                height={14}
                rx={4}
                fill="var(--violet)"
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
                j=0
              </text>
            </g>
          )}

          {/* Crisp Green Divider showing Sorted Subarray A[1..sortedEnd] */}
          {step.sortedEnd > 0 && step.sortedEnd < n && (
            <line
              x1={startX + step.sortedEnd * cellW}
              y1={baseLineY - maxBarH - 8}
              x2={startX + step.sortedEnd * cellW}
              y2={arrY + cellH + 18}
              stroke="var(--green)"
              strokeWidth={2.5}
              strokeDasharray="5 3"
            />
          )}
        </svg>
      </div>
    </div>
  );
};
