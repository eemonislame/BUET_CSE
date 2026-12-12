import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  KruskalEdge,
  KruskalNode,
  KruskalStep,
  kruskalEdgeKey,
} from "../algorithms/kruskalMst";

interface KruskalStageProps {
  nodes: KruskalNode[];
  edges: KruskalEdge[];
  step: KruskalStep;
  onMoveNode: (id: string, x: number, y: number) => void;
}

const COMP_PALETTE = [
  { fill: "#FFE4B5", stroke: "#D97706" },
  { fill: "#DBEAFE", stroke: "#2563EB" },
  { fill: "#FCE7F3", stroke: "#DB2777" },
  { fill: "#EDE9FE", stroke: "#7C3AED" },
  { fill: "#FEF3C7", stroke: "#B45309" },
  { fill: "#CCFBF1", stroke: "#0D9488" },
];

export const KruskalStage: React.FC<KruskalStageProps> = ({
  nodes,
  edges,
  step,
  onMoveNode,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [dragState, setDragState] = useState<{
    id: string;
    startX: number;
    startY: number;
    offsetX: number;
    offsetY: number;
    moved: boolean;
  } | null>(null);

  const clientToSvg = (cx: number, cy: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = cx;
    pt.y = cy;
    const ctm = svg.getScreenCTM();
    return ctm ? pt.matrixTransform(ctm.inverse()) : { x: 0, y: 0 };
  };

  const getPos = (id: string) => nodes.find((n) => n.id === id);

  const mstSet = new Set(step.mstEdgeKeys);
  const rejectedSet = new Set(step.rejectedEdgeKeys);
  const allUnified = step.components.length === 1 && nodes.length > 0;
  const R = 22;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Interactive Undirected Graph Area */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center touch-none">
        {/* Legend */}
        <div
          className="shrink-0 w-full lg:w-auto lg:absolute lg:top-2.5 lg:left-2.5 lg:max-w-[calc(100%-175px)] z-10 border-b-2 lg:border-2 lg:rounded-full px-2 py-1 lg:px-3 lg:py-1 flex flex-wrap items-center gap-x-2 lg:gap-x-3 gap-y-0.5 lg:gap-y-1 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--edge)",
            color: "var(--soft)",
            boxShadow: "2px 2px 0 var(--shadow)",
          }}
        >
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-3 lg:w-4 border-t-2"
              style={{ borderColor: "var(--green)" }}
            />
            <span>MST Edge (A)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-3 lg:w-4 border-t-2 border-dashed"
              style={{ borderColor: "var(--red)" }}
            />
            <span>Cycle (Skipped)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange)", borderColor: "var(--edge)" }}
            />
            <span>Testing (u, v)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Component Color</span>
          </span>
        </div>

        {/* Top-right MST Total Weight Counter */}
        <div
          className="hidden lg:flex absolute top-2.5 right-2.5 z-10 border-2 rounded-lg px-2.5 py-1 items-center gap-1.5 font-mono-tabular text-[11px] font-extrabold pointer-events-none"
          style={{
            background: allUnified ? "var(--mint)" : "var(--surface)",
            borderColor: allUnified ? "var(--green)" : "var(--edge)",
            color: "var(--ink)",
            boxShadow: "2px 2px 0 var(--shadow)",
          }}
        >
          <span>MST Weight:</span>
          <span style={{ color: "var(--green)" }}>{step.totalWeight}</span>
          <span style={{ color: "var(--muted)" }}>
            ({step.mstEdgeKeys.length}/{Math.max(0, nodes.length - 1)})
          </span>
        </div>

        {/* Floating Live FIND-SET Check Pill */}
        {step.ufCheck && (
          <div
            className="shrink-0 w-full lg:w-auto lg:absolute lg:bottom-2.5 lg:right-2.5 z-10 border-b-2 lg:border-2 lg:rounded-lg px-2.5 py-1 flex items-center justify-center gap-1.5 font-mono-tabular text-[10px] lg:text-[11px] font-bold pointer-events-none"
            style={{
              background: step.ufCheck.accepted ? "var(--mint)" : "var(--red-soft)",
              borderColor: step.ufCheck.accepted ? "var(--green)" : "var(--red)",
              color: "var(--ink)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            <span>
              FIND-SET({step.ufCheck.u})={step.ufCheck.repU}{" "}
              {step.ufCheck.accepted ? "≠" : "="}{" "}
              FIND-SET({step.ufCheck.v})={step.ufCheck.repV}
            </span>
            <span
              className="px-1.5 py-[1px] rounded border text-[9.5px] font-black"
              style={{
                background: "var(--surface)",
                borderColor: step.ufCheck.accepted ? "var(--green)" : "var(--red)",
                color: step.ufCheck.accepted ? "var(--green)" : "var(--red)",
              }}
            >
              {step.ufCheck.accepted ? "UNION + Add to A" : "Cycle · Skip"}
            </span>
          </div>
        )}

        <svg
          ref={svgRef}
          viewBox="0 0 640 375"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label="Kruskal MST Undirected Weighted Graph"
        >
          {/* Undirected Weighted Edges */}
          <g>
            {edges.map((e) => {
              const a = getPos(e.u);
              const b = getPos(e.v);
              if (!a || !b) return null;
              const eKey = kruskalEdgeKey(e.u, e.v);
              const isActive = step.activeEdgeKey === eKey;
              const isMst = mstSet.has(eKey);
              const isRejected = rejectedSet.has(eKey);

              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;

              let stroke = "var(--muted)";
              let sw = 2.1;
              let opacity = 0.58;
              let dash = "none";

              if (isActive && isMst) {
                stroke = "var(--green)";
                sw = 4.6;
                opacity = 1;
              } else if (isActive && isRejected) {
                stroke = "var(--red)";
                sw = 3.8;
                opacity = 1;
                dash = "7 5";
              } else if (isMst) {
                stroke = "var(--green)";
                sw = 4;
                opacity = 1;
              } else if (isRejected) {
                stroke = "var(--red)";
                sw = 1.8;
                opacity = 0.34;
                dash = "4 4";
              }

              return (
                <g key={eKey}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={stroke}
                    strokeWidth={sw}
                    strokeDasharray={dash}
                    strokeLinecap="round"
                    opacity={opacity}
                    className={
                      isActive && isRejected ? "edge-inspect-animated" : undefined
                    }
                  />
                  {/* Weight badge */}
                  <g transform={`translate(${mx}, ${my})`} opacity={isRejected && !isActive ? 0.55 : 1}>
                    <rect
                      x={-11}
                      y={-9}
                      width={22}
                      height={18}
                      rx={5}
                      fill={
                        isMst
                          ? "var(--mint)"
                          : isRejected
                            ? "var(--red-soft)"
                            : "var(--surface)"
                      }
                      stroke={
                        isMst
                          ? "var(--green)"
                          : isRejected
                            ? "var(--red)"
                            : "var(--edge)"
                      }
                      strokeWidth={isActive || isMst ? 1.9 : 1.3}
                    />
                    <text
                      x={0}
                      y={0}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular pointer-events-none"
                      fontSize={10.5}
                      fontWeight={800}
                      fill={isRejected ? "var(--red)" : "var(--ink)"}
                      textDecoration={isRejected && !isActive ? "line-through" : undefined}
                    >
                      {e.w}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>

          {/* Vertices */}
          <g>
            {nodes.map((node) => {
              const isEndpoint =
                step.activeU === node.id || step.activeV === node.id;
              const rep = step.repByNode[node.id] ?? node.id;
              const compIdx = step.compColorByNode[node.id] ?? 0;
              const palette = COMP_PALETTE[compIdx % COMP_PALETTE.length];

              const fill = allUnified ? "var(--mint)" : palette.fill;
              const stroke = allUnified ? "var(--green)" : palette.stroke;

              const badgeText = `set=${rep}`;
              const bw = Math.max(44, badgeText.length * 6.8 + 10);

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  className="cursor-grab active:cursor-grabbing"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    const pt = clientToSvg(e.clientX, e.clientY);
                    setDragState({
                      id: node.id,
                      startX: e.clientX,
                      startY: e.clientY,
                      offsetX: node.x - pt.x,
                      offsetY: node.y - pt.y,
                      moved: false,
                    });
                    (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (!dragState || dragState.id !== node.id) return;
                    const movedNow =
                      dragState.moved ||
                      Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY) > 5;
                    if (movedNow) {
                      if (!dragState.moved) {
                        setDragState((prev) => (prev ? { ...prev, moved: true } : null));
                      }
                      const pt = clientToSvg(e.clientX, e.clientY);
                      const nx = Math.max(38, Math.min(602, pt.x + dragState.offsetX));
                      const ny = Math.max(48, Math.min(328, pt.y + dragState.offsetY));
                      onMoveNode(node.id, nx, ny);
                    }
                  }}
                  onPointerUp={() => {
                    if (dragState && dragState.id === node.id) {
                      setDragState(null);
                    }
                  }}
                >
                  {isEndpoint && (
                    <circle
                      r={R + 6}
                      fill="none"
                      stroke={
                        step.ufCheck?.accepted === false
                          ? "var(--red)"
                          : "var(--orange)"
                      }
                      strokeWidth={2.8}
                    />
                  )}
                  <circle
                    r={R}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={2.6}
                    style={{ transition: "fill 0.2s ease, stroke 0.2s ease" }}
                  />
                  <text
                    className="font-mono-tabular pointer-events-none"
                    fontSize={16}
                    fontWeight={800}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#181818"
                  >
                    {node.id}
                  </text>

                  {/* Disjoint-set representative pill */}
                  <rect
                    x={-bw / 2}
                    y={R + 5}
                    width={bw}
                    height={16}
                    rx={5}
                    fill="var(--paper)"
                    stroke="var(--edge)"
                    strokeWidth={1.4}
                  />
                  <text
                    x={0}
                    y={R + 13}
                    className="font-mono-tabular pointer-events-none"
                    fontSize={9.5}
                    fontWeight={700}
                    fill="var(--ink)"
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {badgeText}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Bottom Tray: Sorted Edge Queue + Disjoint-Set Components */}
      <div
        className="shrink-0 border-t-2 px-2 py-1.5 lg:px-3 lg:py-2 flex flex-col gap-1.5"
        style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
      >
        {/* Row 1: Sorted Edges G.E */}
        <div
          className="rounded-lg border-2 px-2 py-1 flex items-center gap-1.5 overflow-x-auto min-h-[38px]"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <span
            className="shrink-0 font-mono-tabular text-[9.5px] lg:text-[10.5px] font-extrabold pr-1.5 border-r"
            style={{ color: "var(--blue)", borderColor: "var(--line)" }}
          >
            {step.edgesSorted ? "Sorted Edges" : "Unsorted Edges"}
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {step.sortedEdges.map((edge) => {
              const isActive = step.activeEdgeKey === edge.key;
              const isAccepted = edge.status === "accepted";
              const isRejected = edge.status === "rejected";
              return (
                <motion.div
                  key={edge.key}
                  layout
                  transition={{ duration: 0.2 }}
                  className="shrink-0 rounded-md border-2 px-1.5 py-0.5 flex items-center gap-1 font-mono-tabular text-[10.5px] font-bold"
                  style={{
                    background: isAccepted
                      ? "var(--mint)"
                      : isRejected
                        ? "var(--red-soft)"
                        : isActive
                          ? "var(--yellow)"
                          : "var(--bg)",
                    borderColor: isAccepted
                      ? "var(--green)"
                      : isRejected
                        ? "var(--red)"
                        : isActive
                          ? "var(--edge)"
                          : "var(--edge)",
                    opacity: isRejected && !isActive ? 0.65 : 1,
                    transform: isActive ? "translateY(-1px)" : undefined,
                  }}
                >
                  <span
                    style={{
                      color: isRejected ? "var(--red)" : "var(--ink)",
                      textDecoration: isRejected ? "line-through" : undefined,
                    }}
                  >
                    ({edge.u},{edge.v}):{edge.w}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Row 2: Union-Find Disjoint Sets + Total MST Weight */}
        <div
          className="rounded-lg border-2 px-2 py-1 flex items-center justify-between gap-2 min-h-[30px]"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <div className="flex items-center gap-1.5 overflow-x-auto min-w-0">
            <span
              className="shrink-0 font-mono-tabular text-[9.5px] lg:text-[10.5px] font-extrabold pr-1.5 border-r"
              style={{ color: "var(--green)", borderColor: "var(--line)" }}
            >
              Sets ({step.components.length})
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {step.components.map((comp) => {
                const cIdx = step.compColorByNode[comp[0]] ?? 0;
                const pal = COMP_PALETTE[cIdx % COMP_PALETTE.length];
                return (
                  <span
                    key={comp.join(",")}
                    className="shrink-0 rounded border-2 px-1.5 py-[1px] font-mono-tabular text-[10.5px] font-bold"
                    style={{
                      background: allUnified ? "var(--mint)" : pal.fill,
                      borderColor: allUnified ? "var(--green)" : pal.stroke,
                      color: "#181818",
                    }}
                  >
                    {"{" + comp.join(",") + "}"}
                  </span>
                );
              })}
            </div>
          </div>
          <span
            className="shrink-0 font-mono-tabular text-[10.5px] font-extrabold px-1.5 py-0.5 rounded border"
            style={{
              background: "var(--paper)",
              borderColor: "var(--edge)",
              color: "var(--ink)",
            }}
          >
            Σ = {step.totalWeight}
          </span>
        </div>
      </div>
    </div>
  );
};
