import React from "react";
import { ComparisonSortStep } from "../algorithms/comparisonSort";

interface ComparisonSortStageProps {
  step: ComparisonSortStep;
}

interface TreeNodeDef {
  id: string;
  x: number;
  y: number;
  label: string;
  isLeaf?: boolean;
}

const TREE_NODES: TreeNodeDef[] = [
  { id: "root", x: 345, y: 32, label: "a₁ : a₂" },
  { id: "L", x: 175, y: 100, label: "a₂ : a₃" },
  { id: "R", x: 512, y: 100, label: "a₁ : a₃" },

  { id: "LL", x: 82, y: 172, label: "a₁,a₂,a₃", isLeaf: true },
  { id: "LR", x: 262, y: 172, label: "a₁ : a₃" },
  { id: "RL", x: 424, y: 172, label: "a₂,a₁,a₃", isLeaf: true },
  { id: "RR", x: 586, y: 172, label: "a₂ : a₃" },

  { id: "LRL", x: 204, y: 244, label: "a₁,a₃,a₂", isLeaf: true },
  { id: "LRR", x: 320, y: 244, label: "a₃,a₁,a₂", isLeaf: true },
  { id: "RRL", x: 526, y: 244, label: "a₂,a₃,a₁", isLeaf: true },
  { id: "RRR", x: 638, y: 244, label: "a₃,a₂,a₁", isLeaf: true },
];

const TREE_EDGES: Array<{ from: string; to: string; side: "L" | "R" }> = [
  { from: "root", to: "L", side: "L" },
  { from: "root", to: "R", side: "R" },
  { from: "L", to: "LL", side: "L" },
  { from: "L", to: "LR", side: "R" },
  { from: "LR", to: "LRL", side: "L" },
  { from: "LR", to: "LRR", side: "R" },
  { from: "R", to: "RL", side: "L" },
  { from: "R", to: "RR", side: "R" },
  { from: "RR", to: "RRL", side: "L" },
  { from: "RR", to: "RRR", side: "R" },
];

export const ComparisonSortStage: React.FC<ComparisonSortStageProps> = ({
  step,
}) => {
  const visitedNodeSet = new Set(step.visitedNodeIds);
  const visitedEdgeSet = new Set(step.visitedEdgeIds);
  const nodeMap = new Map(TREE_NODES.map((n) => [n.id, n]));

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Top Bar: Legend + Lower-Bound Status */}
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
              style={{ background: "var(--yellow)", borderColor: "var(--orange)" }}
            />
            <span>Active Compare</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange-soft)", borderColor: "var(--orange)" }}
            />
            <span>Taken Branch</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Sorted Leaf (n!)</span>
          </span>
        </div>

        <div
          className="text-[10px] lg:text-xs font-mono-tabular font-extrabold px-2 py-0.5 rounded border"
          style={{
            background: step.reachedLeafId ? "var(--mint)" : "var(--paper)",
            borderColor: step.reachedLeafId ? "var(--green)" : "var(--edge)",
            color: "var(--ink)",
          }}
        >
          {step.formulaText || "n! = 6 leaves · Ω(n log n)"}
        </div>
      </div>

      {/* Live Array Strip (A[1..3] with original a₁, a₂, a₃ tags) */}
      <div className="shrink-0 px-3 pt-2 pb-1 flex flex-col items-center gap-1">
        <div className="flex items-center justify-center gap-2.5">
          {step.items.map((item, idx) => {
            const isComparing =
              step.compareIndices &&
              (step.compareIndices[0] === idx || step.compareIndices[1] === idx);
            const isLeafDone = step.reachedLeafId !== null && !step.compareIndices;
            return (
              <div key={item.origLabel} className="flex items-center gap-2">
                <div className="flex flex-col items-center gap-0.5">
                  <span
                    className="text-[9px] font-mono-tabular font-bold leading-none"
                    style={{ color: "var(--soft)" }}
                  >
                    A[{idx + 1}]
                  </span>
                  <div
                    className="w-12 h-10 rounded-lg border-2 flex flex-col items-center justify-center font-mono-tabular transition-all duration-150"
                    style={{
                      background: isComparing
                        ? step.swapped
                          ? "var(--red-soft)"
                          : "var(--yellow)"
                        : isLeafDone
                          ? "var(--mint)"
                          : "var(--surface)",
                      borderColor: isComparing
                        ? step.swapped
                          ? "var(--red)"
                          : "var(--orange)"
                        : isLeafDone
                          ? "var(--green)"
                          : "var(--edge)",
                      boxShadow: isComparing ? "2px 2px 0 var(--shadow)" : undefined,
                      transform: isComparing ? "translateY(-2px)" : undefined,
                    }}
                  >
                    <span
                      className="text-sm font-black leading-none"
                      style={{
                        color:
                          isComparing && !step.swapped
                            ? "var(--on-yellow)"
                            : "var(--ink)",
                      }}
                    >
                      {item.val}
                    </span>
                    <span
                      className="text-[9.5px] font-bold leading-none mt-0.5"
                      style={{
                        color:
                          isComparing && !step.swapped
                            ? "var(--on-yellow)"
                            : "var(--muted)",
                      }}
                    >
                      {item.origLabel}
                    </span>
                  </div>
                </div>

                {step.compareIndices && step.compareIndices[0] === idx && (
                  <span
                    className="mt-2.5 font-mono-tabular text-xs font-black px-1.5 py-0.5 rounded border"
                    style={{
                      background:
                        step.lastBranch === "right"
                          ? "var(--red-soft)"
                          : "var(--mint)",
                      borderColor:
                        step.lastBranch === "right"
                          ? "var(--red)"
                          : "var(--green)",
                      color: "var(--ink)",
                    }}
                  >
                    {step.lastBranch === "right" ? ">" : "≤"}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Binary Decision Tree Visualization */}
      <div className="flex-1 min-h-0 w-full flex items-center justify-center p-1 lg:p-2">
        <svg
          viewBox="0 0 690 276"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label="Comparison Sort Binary Decision Tree"
        >
          {/* Edges with evaluated comparison badges */}
          {TREE_EDGES.map((edge) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const edgeKey = `${edge.from}->${edge.to}`;
            const isCommitted = visitedEdgeSet.has(edgeKey);
            const isActiveEdge = step.activeEdgeId === edgeKey;
            const edgeInfo = step.edgeComparisons[edgeKey];

            const x1 = from.x;
            const y1 = from.y + 16;
            const x2 = to.x;
            const y2 = to.y - (to.isLeaf ? 18 : 16);
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;

            const strokeColor = isActiveEdge
              ? edge.side === "R"
                ? "var(--red)"
                : "var(--green)"
              : isCommitted
                ? "var(--orange)"
                : "var(--muted)";

            return (
              <g
                key={edgeKey}
                opacity={isActiveEdge || isCommitted ? 1 : 0.35}
              >
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={strokeColor}
                  strokeWidth={isActiveEdge ? 3.4 : isCommitted ? 2.8 : 1.5}
                  strokeDasharray={isActiveEdge ? "5 3" : undefined}
                  strokeLinecap="round"
                />

                {edgeInfo && (isActiveEdge || isCommitted) ? (
                  <g transform={`translate(${mx}, ${my})`}>
                    <rect
                      x={-26}
                      y={-10}
                      width={52}
                      height={20}
                      rx={6}
                      fill={
                        isActiveEdge
                          ? edge.side === "R"
                            ? "var(--red-soft)"
                            : "var(--mint)"
                          : "var(--paper)"
                      }
                      stroke={strokeColor}
                      strokeWidth={isActiveEdge ? 1.8 : 1.4}
                    />
                    <text
                      x={0}
                      y={0}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular"
                      fontSize="9.5"
                      fontWeight="800"
                      fill="var(--ink)"
                    >
                      {edgeInfo.text}
                    </text>
                  </g>
                ) : (
                  <text
                    x={mx + (edge.side === "L" ? -10 : 10)}
                    y={my}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono-tabular"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="var(--soft)"
                  >
                    {edge.side === "L" ? "≤" : ">"}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes & Permutation Leaves */}
          {TREE_NODES.map((node) => {
            const isActive = step.activeTreeNodeId === node.id;
            const isVisited = visitedNodeSet.has(node.id);
            const isLeafDone = node.isLeaf && step.reachedLeafId === node.id;
            const compInfo = step.nodeComparisons[node.id];
            const showDetailedComp = Boolean(compInfo) && (isActive || isVisited);

            const w = node.isLeaf
              ? isLeafDone && step.sortedValues
                ? 88
                : 74
              : showDetailedComp
                ? 92
                : 74;
            const h = node.isLeaf
              ? isLeafDone && step.sortedValues
                ? 36
                : 28
              : showDetailedComp
                ? 34
                : 28;

            const textColor =
              isActive && !isLeafDone ? "var(--on-yellow)" : "var(--ink)";
            const subTextColor =
              isActive && !isLeafDone ? "var(--on-yellow)" : "var(--soft)";

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                opacity={isVisited || isActive ? 1 : 0.45}
              >
                <rect
                  x={-w / 2}
                  y={-h / 2}
                  width={w}
                  height={h}
                  rx={node.isLeaf ? 7 : 14}
                  fill={
                    isLeafDone
                      ? "var(--mint)"
                      : isActive
                        ? "var(--yellow)"
                        : isVisited
                          ? "var(--orange-soft)"
                          : "var(--surface)"
                  }
                  stroke={
                    isLeafDone
                      ? "var(--green)"
                      : isActive || isVisited
                        ? "var(--orange)"
                        : "var(--edge)"
                  }
                  strokeWidth={isActive || isLeafDone ? 2.5 : 1.5}
                />

                {node.isLeaf ? (
                  isLeafDone && step.sortedValues ? (
                    <>
                      <text
                        x={0}
                        y={-6.5}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="font-mono-tabular pointer-events-none"
                        fontSize="10"
                        fontWeight="800"
                        fill="var(--ink)"
                      >
                        {`⟨${node.label}⟩`}
                      </text>
                      <text
                        x={0}
                        y={8.5}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="font-mono-tabular pointer-events-none"
                        fontSize="9.5"
                        fontWeight="900"
                        fill="var(--green)"
                      >
                        {`[${step.sortedValues.join(", ")}]`}
                      </text>
                    </>
                  ) : (
                    <text
                      x={0}
                      y={0}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular pointer-events-none"
                      fontSize="10"
                      fontWeight="800"
                      fill="var(--ink)"
                    >
                      {`⟨${node.label}⟩`}
                    </text>
                  )
                ) : showDetailedComp && compInfo ? (
                  <>
                    <text
                      x={0}
                      y={-6}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular pointer-events-none"
                      fontSize="10"
                      fontWeight="800"
                      fill={textColor}
                    >
                      {node.label}
                    </text>
                    <text
                      x={0}
                      y={8}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular pointer-events-none"
                      fontSize="9.5"
                      fontWeight="900"
                      fill={subTextColor}
                    >
                      {`${compInfo.leftVal} ${compInfo.op} ${compInfo.rightVal}`}
                    </text>
                    {/* Comparison Index Badge C1 / C2 / C3 */}
                    <g transform={`translate(${-w / 2 + 2}, ${-h / 2 + 2})`}>
                      <circle
                        cx={0}
                        cy={0}
                        r={8.5}
                        fill="var(--ink)"
                        stroke="var(--paper)"
                        strokeWidth={1.5}
                      />
                      <text
                        x={0}
                        y={0}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="font-mono-tabular pointer-events-none"
                        fontSize="8"
                        fontWeight="900"
                        fill="var(--paper)"
                      >
                        {`C${compInfo.index}`}
                      </text>
                    </g>
                  </>
                ) : (
                  <text
                    x={0}
                    y={0}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono-tabular pointer-events-none"
                    fontSize="10.5"
                    fontWeight="800"
                    fill={textColor}
                  >
                    {node.label}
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
