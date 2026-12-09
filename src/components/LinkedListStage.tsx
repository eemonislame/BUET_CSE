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
          className="shrink-0 w-full lg:w-auto lg:absolute lg:top-2.5 lg:left-2.5 lg:max-w-[calc(100%-20px)] z-10 border-b-2 lg:border-2 lg:rounded-full px-2 py-1 lg:px-3 lg:py-1 flex flex-wrap items-center gap-x-2 lg:gap-x-3 gap-y-0.5 lg:gap-y-1 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--edge)",
            color: "var(--soft)",
            boxShadow: "2px 2px 0 var(--shadow)",
          }}
        >
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-sm border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            active head
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-sm border-2"
              style={{ background: "var(--green-soft)", borderColor: "var(--green)" }}
            />
            reversed node
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2" style={{ borderColor: "var(--soft)" }} />
            original next
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2" style={{ borderColor: "var(--green)" }} />
            reversed ptr
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2 border-dashed" style={{ borderColor: "var(--red)" }} />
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
                stroke="var(--soft)"
                strokeWidth={1.8}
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
                stroke="var(--green)"
                strokeWidth={1.8}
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
                stroke="var(--orange)"
                strokeWidth={1.8}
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
              ? "var(--orange-soft)"
              : done
                ? "var(--green-soft)"
                : "var(--surface)";
            const stroke = isHead
              ? "var(--orange)"
              : done
                ? "var(--green)"
                : "var(--edge)";
            const sw = isHead || done ? 2.5 : 2;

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
                  fill="var(--ink)"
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
                  stroke="var(--soft)"
                  strokeWidth={2.2}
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
                    stroke="var(--green)"
                    strokeWidth={changed ? 3.2 : 2.2}
                    markerEnd="url(#ll-arrow-green)"
                  />
                  {changed && !isCut && (
                    <text
                      x={(sx + ex) / 2}
                      y={T + H + 66}
                      textAnchor="middle"
                      className="font-mono-tabular"
                      fontSize={12}
                      fontWeight={600}
                      fill="var(--green)"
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
                    stroke={changed ? "var(--orange)" : "var(--soft)"}
                    strokeWidth={changed ? 3 : 2.2}
                    markerEnd={`url(#${changed ? "ll-arrow-amber" : "ll-arrow-gray"})`}
                  />
                  <text
                    x={x + W / 2}
                    y={T + H + 40}
                    textAnchor="middle"
                    className="font-mono-tabular"
                    fontSize={12}
                    fill="var(--soft)"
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
                  stroke="var(--red)"
                  strokeWidth={2.2}
                  strokeDasharray="4 3"
                />
                <path
                  d={`M${mx - 6} ${my - 6}L${mx + 6} ${my + 6}M${mx + 6} ${my - 6}L${mx - 6} ${my + 6}`}
                  stroke="var(--red)"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  fill="none"
                />
                <text
                  x={LL_X[a] + W / 2}
                  y={T + H + 66}
                  textAnchor="middle"
                  className="font-mono-tabular"
                  fontSize={12}
                  fontWeight={600}
                  fill="var(--red)"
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
                    fill="var(--orange)"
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
                    fill="var(--green)"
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
                    fill="var(--soft)"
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
        className="shrink-0 min-h-[38px] lg:min-h-[48px] px-2 lg:px-3 py-1 lg:py-1.5 border-t-2 flex items-center gap-2 lg:gap-2.5"
        style={{
          background: "var(--bg)",
          borderColor: "var(--edge)",
        }}
      >
        <span
          className="font-mono-tabular text-[10px] lg:text-[11px] font-bold uppercase tracking-wide whitespace-nowrap"
          style={{ color: "var(--soft)" }}
        >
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
                    background: "var(--orange-soft)",
                    color: "var(--ink)",
                    borderColor: "var(--orange)",
                  }
                : status === "returned"
                  ? {
                      background: "var(--green-soft)",
                      color: "var(--ink)",
                      borderColor: "var(--green)",
                    }
                  : {
                      background: "var(--surface)",
                      color: "var(--soft)",
                      borderColor: "var(--edge)",
                    };

            return (
              <div
                key={i}
                className="font-mono-tabular text-[10.5px] lg:text-xs px-2 py-0.5 rounded-full border-2 flex items-center gap-1 lg:gap-1.5 whitespace-nowrap font-semibold"
                style={styles}
              >
                <span>reverse({LL_VALS[i]})</span>
                <span className="font-sans text-[9px] lg:text-[10px] font-bold opacity-80">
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
