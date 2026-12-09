import React from "react";
import { LL_STEPS, LL_VALS, LL_X } from "../algorithms/reverseLinkedList";

interface LinkedListStageProps {
  stepIdx: number;
}

const W = 76;
const T = 54;
const H = 44;

export const LinkedListStage: React.FC<LinkedListStageProps> = ({ stepIdx }) => {
  const LAST = LL_STEPS.length - 1;
  const st = LL_STEPS[stepIdx];
  const isCut = st.hl.includes(4);

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center">
        {/* Legend: slim strip on mobile, floating pill on desktop */}
        <div
          className="shrink-0 w-full lg:w-auto lg:absolute lg:top-2.5 lg:left-2.5 lg:max-w-[calc(100%-20px)] z-10 border-b lg:border lg:rounded-lg px-2 py-1 lg:px-2.5 lg:py-1.5 flex flex-wrap items-center gap-x-2 lg:gap-x-3 gap-y-0.5 lg:gap-y-1 text-[9.5px] lg:text-[11px] font-semibold pointer-events-none"
          style={{
            background: "rgba(11, 16, 22, 0.92)",
            borderColor: "var(--border-strong)",
            color: "var(--text-secondary)",
          }}
        >
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm"
              style={{ background: "rgba(251,146,60,0.2)", border: "1.5px solid #fb923c" }}
            />
            active head
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm"
              style={{ background: "rgba(34,197,94,0.2)", border: "1.5px solid #22c55e" }}
            />
            reversed node
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2 border-[#94a3b8]" />
            original next
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2 border-[#22c55e]" />
            reversed ptr
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2 border-dashed border-[#f43f5e]" />
            cut link
          </span>
        </div>

        <svg
          viewBox="0 0 680 190"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label="Linked list pointer diagram"
        >
          <defs>
            <marker
              id="ll-arrow-gray"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="#94a3b8"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
            <marker
              id="ll-arrow-green"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="#22c55e"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
            <marker
              id="ll-arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M2 1L8 5L2 9"
                fill="none"
                stroke="#fb923c"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* Nodes */}
          {LL_VALS.map((val, i) => {
            const x = LL_X[i];
            const isHead = i === st.h && stepIdx < LAST;
            const done = st.d.includes(i);
            const fill = isHead
              ? "rgba(251, 146, 60, 0.16)"
              : done
                ? "rgba(34, 197, 94, 0.16)"
                : "#17212f";
            const stroke = isHead ? "#fb923c" : done ? "#22c55e" : "#364a66";
            const sw = isHead ? 2.2 : done ? 2 : 1.8;
            const textFill = isHead ? "#fdba74" : done ? "#86efac" : "#f1f5f9";

            return (
              <g key={`node-${i}`}>
                <rect
                  x={x}
                  y={T}
                  width={W}
                  height={H}
                  rx={8}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={sw}
                />
                <text
                  x={x + W / 2}
                  y={T + H / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize={15}
                  fontWeight={700}
                  fill={textFill}
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Pointers */}
          {LL_VALS.map((_, i) => {
            const x = LL_X[i];
            const nx = st.n[i];
            const changed = i === st.ch;

            if (nx === i + 1) {
              return (
                <line
                  key={`ptr-${i}`}
                  x1={x + W + 2}
                  y1={T + 14}
                  x2={LL_X[nx] - 3}
                  y2={T + 14}
                  stroke="#94a3b8"
                  strokeWidth={2}
                  markerEnd="url(#ll-arrow-gray)"
                />
              );
            }
            if (nx === i - 1) {
              const sx = x + 14;
              const ex = LL_X[nx] + W - 14;
              const y0 = T + H + 2;
              return (
                <g key={`ptr-${i}`}>
                  <path
                    d={`M${sx} ${y0} C${sx} ${y0 + 44} ${ex} ${y0 + 44} ${ex} ${y0 + 2}`}
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth={changed ? 3 : 2}
                    markerEnd="url(#ll-arrow-green)"
                  />
                  {changed && !isCut && (
                    <text
                      x={(sx + ex) / 2}
                      y={T + H + 66}
                      textAnchor="middle"
                      className="font-mono-tabular"
                      fontSize={12}
                      fill="#22c55e"
                    >
                      head-&gt;next-&gt;next = head
                    </text>
                  )}
                </g>
              );
            }
            if (nx === -1) {
              return (
                <g key={`ptr-${i}`}>
                  <line
                    x1={x + W / 2}
                    y1={T + H + 2}
                    x2={x + W / 2}
                    y2={T + H + 24}
                    stroke={changed ? "#fb923c" : "#94a3b8"}
                    strokeWidth={changed ? 2.8 : 2}
                    markerEnd={`url(#${changed ? "ll-arrow-amber" : "ll-arrow-gray"})`}
                  />
                  <text
                    x={x + W / 2}
                    y={T + H + 40}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={12}
                    fill="#94a3b8"
                  >
                    null
                  </text>
                </g>
              );
            }
            return null;
          })}

          {/* Cut Link indicator */}
          {isCut && (() => {
            const a = st.h;
            const mx = LL_X[a] + W + 24;
            const my = T + 14;
            return (
              <g>
                <line
                  x1={LL_X[a] + W + 2}
                  y1={my}
                  x2={LL_X[a + 1] - 3}
                  y2={my}
                  stroke="#f43f5e"
                  strokeWidth={2}
                  strokeDasharray="4 3"
                />
                <path
                  d={`M${mx - 6} ${my - 6}L${mx + 6} ${my + 6}M${mx + 6} ${my - 6}L${mx - 6} ${my + 6}`}
                  stroke="#f43f5e"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  fill="none"
                />
                <text
                  x={LL_X[a] + W / 2}
                  y={T + H + 66}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={12}
                  fill="#f43f5e"
                >
                  head-&gt;next = nullptr
                </text>
              </g>
            );
          })()}

          {/* Labels */}
          {LL_VALS.map((_, i) => {
            const x = LL_X[i];
            return (
              <g key={`lbl-${i}`}>
                {i === st.h && stepIdx < LAST ? (
                  <text
                    x={x + W / 2}
                    y={40}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={15}
                    fontWeight={700}
                    fill="#fb923c"
                  >
                    head
                  </text>
                ) : i === 4 && stepIdx >= 5 ? (
                  <text
                    x={x + W / 2}
                    y={40}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={15}
                    fontWeight={700}
                    fill="#22c55e"
                  >
                    newHead
                  </text>
                ) : null}
                {i === st.nx && (
                  <text
                    x={x + W / 2}
                    y={20}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={12}
                    fill="#94a3b8"
                  >
                    head-&gt;next
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Pinned Call Stack Strip */}
      <div
        className="shrink-0 min-h-[36px] lg:min-h-[46px] px-2 lg:px-3 py-1 lg:py-1.5 border-t flex items-center gap-2 lg:gap-2.5"
        style={{
          background: "rgba(11, 16, 22, 0.96)",
          borderColor: "var(--border)",
        }}
      >
        <span className="text-[10px] lg:text-[11px] font-bold tracking-wide text-slate-400 whitespace-nowrap">
          Call Stack
        </span>
        <div className="flex-1 flex items-center gap-1 lg:gap-1.5 overflow-x-auto">
          {Array.from({ length: st.st }).map((_, i) => {
            let status: "waiting" | "running" | "returned" = "returned";
            if (stepIdx < LAST) {
              if (i < st.h) status = "waiting";
              else if (i === st.h) status = "running";
            }
            const styles =
              status === "running"
                ? {
                    background: "var(--amber-soft)",
                    color: "#fdba74",
                    borderColor: "var(--amber)",
                  }
                : status === "returned"
                  ? {
                      background: "var(--green-soft)",
                      color: "#86efac",
                      borderColor: "var(--green)",
                    }
                  : {
                      background: "var(--bg-elevated)",
                      color: "var(--text-secondary)",
                      borderColor: "var(--border-strong)",
                    };

            return (
              <div
                key={i}
                className="font-mono-tabular text-[10.5px] lg:text-xs px-1.5 lg:px-2 py-0.5 rounded-md border flex items-center gap-1 lg:gap-1.5 whitespace-nowrap"
                style={styles}
              >
                <span>reverse({LL_VALS[i]})</span>
                <span className="font-sans text-[9px] lg:text-[10px] font-bold opacity-90">
                  {status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
