import React from "react";
import {
  BST_TRAVERSAL_PRESETS,
  BST_TRAVERSAL_TREES,
  BstTraversalMode,
  BstTraversalStep,
  BstTraversalTreeId,
} from "../algorithms/bstTraversal";

interface BstTraversalStageProps {
  mode: BstTraversalMode;
  treeId: BstTraversalTreeId;
  step: BstTraversalStep;
  onChangeTree: (treeId: BstTraversalTreeId) => void;
}

export const BstTraversalStage: React.FC<BstTraversalStageProps> = ({
  mode,
  treeId,
  step,
  onChangeTree,
}) => {
  const tree = BST_TRAVERSAL_TREES[treeId];
  const preset = BST_TRAVERSAL_PRESETS[mode];
  const nodes = tree.order.map((id) => tree.nodes[id]);
  const totalNodes = nodes.length;

  const isTraversedEdge = (u: string, v: string) =>
    step.traversedEdges.some(([a, b]) => a === u && b === v);

  const isActiveEdge = (u: string, v: string) =>
    Boolean(step.activeEdge && step.activeEdge[0] === u && step.activeEdge[1] === v);

  const nilParent = step.nilHint ? tree.nodes[step.nilHint.parentId] : null;
  const nilTarget =
    nilParent && step.nilHint
      ? {
          x: nilParent.x + (step.nilHint.side === "left" ? -42 : 42),
          y: nilParent.y + 48,
        }
      : null;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* TOP BAR: TREE SHAPE TOGGLE + ORDER INDICATOR + LEGEND */}
      <div
        className="shrink-0 w-full border-b-2 px-2 py-1.5 lg:px-3 lg:py-1.5 flex flex-wrap items-center justify-between gap-2"
        style={{
          background: "var(--bg)",
          borderColor: "var(--edge)",
        }}
      >
        <div className="flex items-center gap-1.5 flex-wrap">
          <div
            role="group"
            aria-label="Choose BST Shape"
            className="inline-flex items-center gap-1 p-0.5 rounded-lg border-2"
            style={{
              background: "var(--surface)",
              borderColor: "var(--edge)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            {(["balanced", "mixed"] as BstTraversalTreeId[]).map((tid) => {
              const active = treeId === tid;
              return (
                <button
                  key={tid}
                  type="button"
                  onClick={() => onChangeTree(tid)}
                  className="px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-md text-[10px] lg:text-[11px] font-mono-tabular font-bold transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    background: active ? "var(--blue)" : "transparent",
                    color: active ? "#FFFFFF" : "var(--soft)",
                  }}
                >
                  {BST_TRAVERSAL_TREES[tid].label}
                </button>
              );
            })}
          </div>

          <span
            className="px-2 py-0.5 lg:py-1 rounded-md border-2 text-[10px] lg:text-[11px] font-mono-tabular font-extrabold whitespace-nowrap"
            style={{
              background: "var(--yellow)",
              borderColor: "var(--edge)",
              color: "var(--on-yellow)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            {preset.shortOrder}
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-x-2.5 lg:gap-x-3 gap-y-0.5 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
          style={{ color: "var(--soft)" }}
        >
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Active frame</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--yellow)", borderColor: "var(--edge)" }}
            />
            <span>Visiting</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Visited (#k)</span>
          </span>
        </div>
      </div>

      {/* MAIN TREE CANVAS */}
      <div className="flex-1 min-h-0 w-full flex items-center justify-center px-1.5 py-1">
        <svg
          viewBox="0 0 640 315"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label="Binary Search Tree Traversal Visualization"
        >
          <defs>
            <marker
              id="bst-walk-arrow"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--blue)" />
            </marker>
          </defs>

          {/* TREE EDGES */}
          {nodes.map((node) => {
            const children: { id: string; side: "L" | "R" }[] = [];
            if (node.left) children.push({ id: node.left, side: "L" });
            if (node.right) children.push({ id: node.right, side: "R" });

            return children.map(({ id: childId, side }) => {
              const child = tree.nodes[childId];
              const active = isActiveEdge(node.id, child.id);
              const traversed = isTraversedEdge(node.id, child.id);
              const mx = (node.x + child.x) / 2;
              const my = (node.y + child.y) / 2;

              // Trim slightly so arrowhead touches edge cleanly
              const dx = child.x - node.x;
              const dy = child.y - node.y;
              const len = Math.hypot(dx, dy) || 1;
              const trim = 27;
              const tx = child.x - (dx / len) * trim;
              const ty = child.y - (dy / len) * trim;

              return (
                <g key={`${node.id}-${child.id}`}>
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={active ? tx : child.x}
                    y2={active ? ty : child.y}
                    stroke={
                      active
                        ? "var(--blue)"
                        : traversed
                          ? "var(--green)"
                          : "var(--muted)"
                    }
                    strokeWidth={active ? 4.5 : traversed ? 3 : 2.2}
                    strokeDasharray={!active && !traversed ? "6 4" : undefined}
                    markerEnd={active ? "url(#bst-walk-arrow)" : undefined}
                  />
                  <rect
                    x={mx - 8}
                    y={my - 8}
                    width={16}
                    height={16}
                    rx={4}
                    fill={active ? "var(--blue)" : "var(--surface)"}
                    stroke={
                      active
                        ? "var(--edge)"
                        : traversed
                          ? "var(--green)"
                          : "var(--line)"
                    }
                    strokeWidth={1.5}
                  />
                  <text
                    x={mx}
                    y={my + 3.5}
                    textAnchor="middle"
                    fontSize={9.5}
                    fontWeight={800}
                    className="font-mono-tabular"
                    fill={active ? "#FFFFFF" : "var(--soft)"}
                  >
                    {side}
                  </text>
                </g>
              );
            });
          })}

          {/* NIL BASE-CASE STUB WHEN CHECKING EMPTY CHILD */}
          {nilParent && nilTarget && step.nilHint && (
            <g>
              <line
                x1={nilParent.x}
                y1={nilParent.y}
                x2={nilTarget.x}
                y2={nilTarget.y}
                stroke="var(--red)"
                strokeWidth={3}
                strokeDasharray="5 4"
              />
              <rect
                x={nilTarget.x - 19}
                y={nilTarget.y - 11}
                width={38}
                height={22}
                rx={5}
                fill="var(--red-soft)"
                stroke="var(--red)"
                strokeWidth={2}
              />
              <text
                x={nilTarget.x}
                y={nilTarget.y + 4}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={800}
                className="font-mono-tabular"
                fill="var(--red)"
              >
                NIL
              </text>
            </g>
          )}

          {/* TREE NODES */}
          {nodes.map((node) => {
            const visitNum = step.visitedOrder[node.id];
            const isJustVisited = step.justVisitedId === node.id;
            const isCurrent = step.currentId === node.id;
            const isOnStack = step.callStack.some((f) => f.nodeId === node.id);

            let fill = "var(--surface)";
            let stroke = "var(--edge)";
            let strokeWidth = 2.6;
            let textColor = "var(--ink)";

            if (isJustVisited) {
              fill = "var(--yellow)";
              stroke = "var(--edge)";
              strokeWidth = 3.5;
              textColor = "var(--on-yellow)";
            } else if (isCurrent) {
              fill = "var(--blue-soft)";
              stroke = "var(--blue)";
              strokeWidth = 3.6;
              textColor = "var(--ink)";
            } else if (visitNum !== undefined) {
              fill = "var(--mint)";
              stroke = "var(--green)";
              strokeWidth = 3;
              textColor = "var(--ink)";
            } else if (isOnStack) {
              fill = "var(--paper)";
              stroke = "var(--blue)";
              strokeWidth = 2.6;
            }

            return (
              <g key={node.id}>
                {(isCurrent || isJustVisited) && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={28}
                    fill="none"
                    stroke={isJustVisited ? "var(--orange)" : "var(--blue)"}
                    strokeWidth={2}
                    strokeDasharray="4 3"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={22}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
                <text
                  x={node.x}
                  y={node.y + 5.5}
                  textAnchor="middle"
                  fontSize={16}
                  fontWeight={800}
                  className="font-mono-tabular"
                  fill={textColor}
                >
                  {node.key}
                </text>

                {/* Visit order tag (#1..#7) */}
                {visitNum !== undefined && (
                  <g transform={`translate(${node.x + 19}, ${node.y - 19})`}>
                    <rect
                      x={-11}
                      y={-9}
                      width={22}
                      height={18}
                      rx={5}
                      fill={isJustVisited ? "var(--orange)" : "var(--green)"}
                      stroke="var(--edge)"
                      strokeWidth={1.6}
                    />
                    <text
                      x={0}
                      y={3.5}
                      textAnchor="middle"
                      fontSize={9.5}
                      fontWeight={800}
                      className="font-mono-tabular"
                      fill="#FFFFFF"
                    >
                      #{visitNum}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* BOTTOM STRIPS: CALL STACK + TRAVERSAL OUTPUT */}
      <div
        className="shrink-0 w-full border-t-2 px-2 py-1.5 lg:px-3 lg:py-2 flex flex-col gap-1.5"
        style={{
          background: "var(--paper)",
          borderColor: "var(--edge)",
        }}
      >
        {/* Call Stack Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span
            className="shrink-0 text-[10px] lg:text-[11px] font-mono-tabular font-bold uppercase tracking-wider"
            style={{ color: "var(--soft)" }}
          >
            Call Stack:
          </span>
          {step.callStack.length === 0 ? (
            <span
              className="text-[11px] font-mono-tabular italic"
              style={{ color: "var(--muted)" }}
            >
              empty
            </span>
          ) : (
            <div className="flex items-center gap-1">
              {step.callStack.map((frame, idx) => {
                const isTop = idx === step.callStack.length - 1;
                const isNil = frame.nodeId === null;
                return (
                  <React.Fragment key={`${frame.label}-${idx}`}>
                    {idx > 0 && (
                      <span
                        className="text-[10px] font-bold"
                        style={{ color: "var(--muted)" }}
                      >
                        &rarr;
                      </span>
                    )}
                    <span
                      className="px-1.5 py-0.5 rounded border-2 text-[10.5px] lg:text-[11px] font-mono-tabular font-bold whitespace-nowrap"
                      style={{
                        background: isNil
                          ? "var(--red-soft)"
                          : isTop
                            ? "var(--blue-soft)"
                            : "var(--surface)",
                        borderColor: isNil
                          ? "var(--red)"
                          : isTop
                            ? "var(--blue)"
                            : "var(--edge)",
                        color: isNil ? "var(--red)" : "var(--ink)",
                      }}
                    >
                      {frame.nodeId === null
                        ? "NIL"
                        : `${frame.label} (${frame.stage})`}
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>

        {/* Traversal Output Array Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span
            className="shrink-0 text-[10px] lg:text-[11px] font-mono-tabular font-bold uppercase tracking-wider"
            style={{ color: "var(--soft)" }}
          >
            Output ({step.output.length}/{totalNodes}):
          </span>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalNodes }).map((_, idx) => {
              const val = step.output[idx];
              const hasVal = val !== undefined;
              const isNewest = hasVal && idx === step.output.length - 1 && step.justVisitedId !== null;
              return (
                <div
                  key={idx}
                  className="w-7 h-6 lg:w-8 lg:h-7 rounded border-2 flex items-center justify-center font-mono-tabular text-[11px] lg:text-xs font-extrabold transition-colors"
                  style={{
                    background: isNewest
                      ? "var(--yellow)"
                      : hasVal
                        ? "var(--mint)"
                        : "var(--surface)",
                    borderColor: isNewest
                      ? "var(--edge)"
                      : hasVal
                        ? "var(--green)"
                        : "var(--line)",
                    color: isNewest
                      ? "var(--on-yellow)"
                      : hasVal
                        ? "var(--ink)"
                        : "var(--muted)",
                  }}
                >
                  {hasVal ? val : "·"}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
