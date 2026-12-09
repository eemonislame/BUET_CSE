import React from "react";
import { MsModel } from "../algorithms/mergeSort";

interface MergeSortStageProps {
  model: MsModel;
  stepIdx: number;
}

export const MergeSortStage: React.FC<MergeSortStageProps> = ({
  model,
  stepIdx,
}) => {
  const { treeNodes, topY, botY, trace } = model;
  const st = trace[stepIdx];
  const midY = (topY + botY) / 2;
  const divMidY = (topY + midY) / 2;
  const mrgMidY = (midY + botY) / 2;
  const mf = st.mergeFocus;

  const badgeStyle =
    st.badgeType === "divide"
      ? {
          background: "var(--red-soft)",
          color: "#fda4af",
          borderColor: "var(--red)",
        }
      : st.badgeType === "merge"
        ? {
            background: "var(--green-soft)",
            color: "#86efac",
            borderColor: "var(--green)",
          }
        : {
            background: "var(--sky-soft)",
            color: "#bae6fd",
            borderColor: "var(--sky)",
          };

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
            <span className="w-3 lg:w-4 border-t-2 border-[#f43f5e]" />
            Divide
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm"
              style={{ background: "rgba(56,189,248,0.25)", border: "1.5px solid #38bdf8" }}
            />
            Left L
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm"
              style={{ background: "rgba(192,132,252,0.25)", border: "1.5px solid #c084fc" }}
            />
            Right R
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm"
              style={{ background: "rgba(251,146,60,0.35)", border: "1.5px solid #fb923c" }}
            />
            Compare
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm"
              style={{ background: "rgba(34,197,94,0.3)", border: "1.5px solid #22c55e" }}
            />
            Sorted
          </span>
        </div>

        <svg
          viewBox="0 0 680 420"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label="Merge Sort Divide and Merge Tree"
        >
          <defs>
            <marker
              id="ms-arr-red"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M1 1.5L8.5 5L1 8.5"
                fill="none"
                stroke="#f43f5e"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
            <marker
              id="ms-arr-green"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M1 1.5L8.5 5L1 8.5"
                fill="none"
                stroke="#22c55e"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* Left side DIVIDE / MERGE labels */}
          <line
            x1={34}
            y1={topY + 4}
            x2={34}
            y2={midY - 8}
            stroke="#f43f5e"
            strokeWidth={2}
            strokeDasharray="4 3"
            opacity={0.6}
          />
          <text
            x={20}
            y={divMidY}
            fontSize={12}
            fontWeight={800}
            letterSpacing="0.2em"
            textAnchor="middle"
            fill="#f43f5e"
            transform={`rotate(-90 20 ${divMidY})`}
          >
            DIVIDE
          </text>
          <line
            x1={34}
            y1={midY + 8}
            x2={34}
            y2={botY - 4}
            stroke="#22c55e"
            strokeWidth={2}
            strokeDasharray="4 3"
            opacity={0.6}
          />
          <text
            x={20}
            y={mrgMidY}
            fontSize={12}
            fontWeight={800}
            letterSpacing="0.2em"
            textAnchor="middle"
            fill="#22c55e"
            transform={`rotate(-90 20 ${mrgMidY})`}
          >
            MERGE
          </text>

          {/* Split arrows */}
          {st.splitEdges.map(({ from, to }, idx) => {
            const a = treeNodes[from];
            const b = treeNodes[to];
            const isHot = st.splitFocus === from;
            return (
              <line
                key={`split-${idx}`}
                x1={a.cx}
                y1={a.cy + a.h / 2 + 2}
                x2={b.cx}
                y2={b.cy - b.h / 2 - 4}
                stroke="#f43f5e"
                strokeWidth={isHot ? 2.6 : 1.5}
                opacity={isHot ? 1 : 0.55}
                markerEnd="url(#ms-arr-red)"
              />
            );
          })}

          {/* Merge arrows */}
          {st.mergeEdges.map(({ from, to }, idx) => {
            const a = treeNodes[from];
            const b = treeNodes[to];
            const isHot = Boolean(mf && mf.targetId === to);
            return (
              <line
                key={`merge-${idx}`}
                x1={a.cx}
                y1={a.cy + a.h / 2 + 2}
                x2={b.cx}
                y2={b.cy - b.h / 2 - 4}
                stroke="#22c55e"
                strokeWidth={isHot ? 2.6 : 1.5}
                opacity={isHot ? 1 : 0.55}
                markerEnd="url(#ms-arr-green)"
              />
            );
          })}

          {/* Array cell nodes */}
          {Object.keys(treeNodes).map((id) => {
            const nd = treeNodes[id];
            const ns = st.nodes[id];
            if (!ns.visible) return null;

            const x0 = nd.cx - nd.w / 2;
            const y0 = nd.cy - nd.h / 2;

            const isLeftSrc = Boolean(mf && mf.leftId === id);
            const isRightSrc = Boolean(mf && mf.rightId === id);
            const isTarget = Boolean(mf && mf.targetId === id);
            const isSplitSrc = st.splitFocus === id;

            let outerStroke = "#364a66";
            if (isSplitSrc) outerStroke = "#f43f5e";
            else if (isLeftSrc) outerStroke = "#38bdf8";
            else if (isRightSrc) outerStroke = "#c084fc";
            else if (isTarget || ns.status === "sorted") outerStroke = "#22c55e";

            return (
              <g key={id}>
                {Array.from({ length: nd.size }).map((_, idx) => {
                  const cx = x0 + idx * nd.cellW;
                  const val = ns.vals[idx];

                  let cellFill = "#17212f";
                  let textFill = "#f1f5f9";

                  if (isLeftSrc && mf) {
                    cellFill =
                      mf.i === idx
                        ? "rgba(251, 146, 60, 0.35)"
                        : "rgba(56, 189, 248, 0.16)";
                    textFill = mf.i === idx ? "#fdba74" : "#bae6fd";
                  } else if (isRightSrc && mf) {
                    cellFill =
                      mf.j === idx
                        ? "rgba(251, 146, 60, 0.35)"
                        : "rgba(192, 132, 252, 0.16)";
                    textFill = mf.j === idx ? "#fdba74" : "#e9d5ff";
                  } else if (isTarget && mf) {
                    if (idx === mf.placedIdx) {
                      cellFill = "rgba(34, 197, 94, 0.38)";
                      textFill = "#ffffff";
                    } else if (val !== null) {
                      cellFill = "rgba(34, 197, 94, 0.16)";
                      textFill = "#86efac";
                    } else {
                      cellFill = "#0f1722";
                    }
                  } else if (ns.status === "sorted") {
                    cellFill = "rgba(34, 197, 94, 0.12)";
                    textFill = "#86efac";
                  }

                  const activeCell =
                    (isLeftSrc && mf?.i === idx) || (isRightSrc && mf?.j === idx);

                  return (
                    <g key={`${id}-${idx}`}>
                      <rect
                        x={cx}
                        y={y0}
                        width={nd.cellW}
                        height={nd.h}
                        fill={cellFill}
                        stroke={outerStroke}
                        strokeWidth={activeCell ? 2.4 : 1.3}
                      />
                      {val !== null && (
                        <text
                          x={cx + nd.cellW / 2}
                          y={nd.cy}
                          className="font-mono-tabular pointer-events-none"
                          fontSize={13}
                          fontWeight={700}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill={textFill}
                        >
                          {val}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Operation Summary Strip */}
      <div
        className="shrink-0 min-h-[36px] lg:min-h-[46px] px-2 lg:px-3 py-1 lg:py-1.5 border-t flex items-center gap-2 lg:gap-2.5"
        style={{
          background: "rgba(11, 16, 22, 0.96)",
          borderColor: "var(--border)",
        }}
      >
        <span
          className="text-[10px] lg:text-[11px] font-bold tracking-wide px-1.5 lg:px-2 py-0.5 rounded border whitespace-nowrap"
          style={badgeStyle}
        >
          {st.badgeText}
        </span>
        <span className="font-mono-tabular text-[11px] lg:text-xs text-slate-100 truncate">
          {st.summary}
        </span>
      </div>
    </div>
  );
};
