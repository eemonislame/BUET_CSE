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
          background: "var(--pink)",
          color: "var(--ink)",
          borderColor: "var(--red)",
        }
      : st.badgeType === "merge"
        ? {
            background: "var(--mint)",
            color: "var(--ink)",
            borderColor: "var(--green)",
          }
        : {
            background: "var(--yellow)",
            color: "var(--on-yellow)",
            borderColor: "var(--on-yellow)",
          };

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
            <span className="w-3 lg:w-4 border-t-2" style={{ borderColor: "var(--red)" }} />
            Divide
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-sm border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            Left L
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-sm border-2"
              style={{ background: "var(--violet-soft)", borderColor: "var(--violet)" }}
            />
            Right R
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-sm border-2"
              style={{ background: "var(--yellow)", borderColor: "var(--on-yellow)" }}
            />
            Compare
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-sm border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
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
                stroke="var(--red)"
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
                stroke="var(--green)"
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
            stroke="var(--red)"
            strokeWidth={2}
            strokeDasharray="4 3"
            opacity={0.75}
          />
          <text
            x={20}
            y={divMidY}
            fontSize={12}
            fontWeight={800}
            letterSpacing="0.2em"
            textAnchor="middle"
            fill="var(--red)"
            transform={`rotate(-90 20 ${divMidY})`}
          >
            DIVIDE
          </text>
          <line
            x1={34}
            y1={midY + 8}
            x2={34}
            y2={botY - 4}
            stroke="var(--green)"
            strokeWidth={2}
            strokeDasharray="4 3"
            opacity={0.75}
          />
          <text
            x={20}
            y={mrgMidY}
            fontSize={12}
            fontWeight={800}
            letterSpacing="0.2em"
            textAnchor="middle"
            fill="var(--green)"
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
                stroke="var(--red)"
                strokeWidth={isHot ? 2.6 : 1.6}
                opacity={isHot ? 1 : 0.65}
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
                stroke="var(--green)"
                strokeWidth={isHot ? 2.6 : 1.6}
                opacity={isHot ? 1 : 0.65}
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

            let outerStroke = "var(--edge)";
            if (isSplitSrc) outerStroke = "var(--red)";
            else if (isLeftSrc) outerStroke = "var(--blue)";
            else if (isRightSrc) outerStroke = "var(--violet)";
            else if (isTarget || ns.status === "sorted") outerStroke = "var(--green)";

            return (
              <g key={id}>
                {Array.from({ length: nd.size }).map((_, idx) => {
                  const cx = x0 + idx * nd.cellW;
                  const val = ns.vals[idx];

                  let cellFill = "var(--surface)";
                  let textFill = "var(--ink)";

                  if (isLeftSrc && mf) {
                    cellFill = mf.i === idx ? "var(--yellow)" : "var(--blue-soft)";
                    textFill = mf.i === idx ? "var(--on-yellow)" : "var(--ink)";
                  } else if (isRightSrc && mf) {
                    cellFill = mf.j === idx ? "var(--yellow)" : "var(--violet-soft)";
                    textFill = mf.j === idx ? "var(--on-yellow)" : "var(--ink)";
                  } else if (isTarget && mf) {
                    if (idx === mf.placedIdx) {
                      cellFill = "var(--green)";
                      textFill = "#FFFFFF";
                    } else if (val !== null) {
                      cellFill = "var(--mint)";
                      textFill = "var(--ink)";
                    } else {
                      cellFill = "var(--bg)";
                    }
                  } else if (ns.status === "sorted") {
                    cellFill = "var(--mint)";
                    textFill = "var(--ink)";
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
                        strokeWidth={activeCell ? 2.6 : 1.5}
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
        className="shrink-0 min-h-[38px] lg:min-h-[48px] px-2 lg:px-3 py-1 lg:py-1.5 border-t-2 flex items-center gap-2 lg:gap-2.5"
        style={{
          background: "var(--bg)",
          borderColor: "var(--edge)",
        }}
      >
        <span
          className="font-mono-tabular text-[10px] lg:text-[11px] font-bold tracking-wide px-2 py-0.5 rounded-full border-2 whitespace-nowrap"
          style={badgeStyle}
        >
          {st.badgeText}
        </span>
        <span
          className="font-mono-tabular text-[11px] lg:text-xs font-medium truncate"
          style={{ color: "var(--ink)" }}
        >
          {st.summary}
        </span>
      </div>
    </div>
  );
};
