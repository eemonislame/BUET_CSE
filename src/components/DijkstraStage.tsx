import React, { useMemo, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  DijkstraEdge,
  DijkstraNode,
  DijkstraStep,
} from "../algorithms/dijkstra";

interface DijkstraStageProps {
  nodes: DijkstraNode[];
  edges: DijkstraEdge[];
  step: DijkstraStep;
  sourceId: string;
  onMoveNode: (id: string, x: number, y: number) => void;
  onSelectSource: (id: string) => void;
}

function fmtDist(d: number | null | undefined): string {
  if (d === null || d === undefined) return "—";
  return d === Infinity ? "∞" : String(d);
}

export const DijkstraStage: React.FC<DijkstraStageProps> = ({
  nodes,
  edges,
  step,
  sourceId,
  onMoveNode,
  onSelectSource,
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

  const edgeSet = useMemo(() => {
    const set = new Set<string>();
    for (const e of edges) set.add(`${e.u}->${e.v}`);
    return set;
  }, [edges]);

  const R = 22;

  const buildEdgeGeom = (
    a: DijkstraNode,
    b: DijkstraNode,
    hasReverse: boolean,
    endPad: number
  ) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;

    if (hasReverse) {
      // Curve gently right-of-direction so opposite edges never collide
      const nx = -uy;
      const ny = ux;
      const curveOffset = Math.min(28, dist * 0.16);
      const mx = (a.x + b.x) / 2 + nx * curveOffset;
      const my = (a.y + b.y) / 2 + ny * curveOffset;

      const sdx = mx - a.x;
      const sdy = my - a.y;
      const sLen = Math.hypot(sdx, sdy) || 1;
      const x1 = a.x + (sdx / sLen) * (R + 2);
      const y1 = a.y + (sdy / sLen) * (R + 2);

      const edx = b.x - mx;
      const edy = b.y - my;
      const eLen = Math.hypot(edx, edy) || 1;
      const x2 = b.x - (edx / eLen) * endPad;
      const y2 = b.y - (edy / eLen) * endPad;

      // Quadratic curve midpoint at t=0.5
      const labelX = 0.25 * a.x + 0.5 * mx + 0.25 * b.x;
      const labelY = 0.25 * a.y + 0.5 * my + 0.25 * b.y;
      return {
        path: `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`,
        labelX,
        labelY,
      };
    }

    const x1 = a.x + ux * (R + 2);
    const y1 = a.y + uy * (R + 2);
    const x2 = b.x - ux * endPad;
    const y2 = b.y - uy * endPad;
    return {
      path: `M ${x1} ${y1} L ${x2} ${y2}`,
      labelX: (a.x + b.x) / 2,
      labelY: (a.y + b.y) / 2,
    };
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Interactive Weighted Directed Graph Area */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center touch-none">
        {/* Legend */}
        <div
          className="shrink-0 w-full lg:w-auto lg:absolute lg:top-2.5 lg:left-2.5 lg:max-w-[calc(100%-20px)] z-10 border-b-2 lg:border-2 lg:rounded-full px-2 py-1 lg:px-3 lg:py-1 flex flex-wrap items-center gap-x-2 lg:gap-x-3 gap-y-0.5 lg:gap-y-1 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold pointer-events-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--edge)",
            color: "var(--soft)",
            boxShadow: "2px 2px 0 var(--shadow)",
          }}
        >
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--white-node)", borderColor: "var(--edge)" }}
            />
            <span>Unreached (∞)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>In Q (d &lt; ∞)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange)", borderColor: "var(--edge)" }}
            />
            <span>Active u</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--mint)", borderColor: "var(--green)" }}
            />
            <span>Settled (S)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-3 lg:w-4 border-t-2 border-dashed"
              style={{ borderColor: "var(--violet)" }}
            />
            <span>Relax (u,v)</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-3 lg:w-4 border-t-2"
              style={{ borderColor: "var(--green)" }}
            />
            <span>Path (π)</span>
          </span>
        </div>

        {/* Live RELAX Formula Pill floating at top-right on desktop or bar below legend on mobile */}
        {step.relaxInfo && (
          <div
            className="shrink-0 w-full lg:w-auto lg:absolute lg:bottom-2.5 lg:right-2.5 z-10 border-b-2 lg:border-2 lg:rounded-lg px-2.5 py-1 flex items-center justify-center gap-1.5 font-mono-tabular text-[10px] lg:text-[11px] font-bold pointer-events-none"
            style={{
              background: step.relaxInfo.relaxed ? "var(--mint)" : "var(--paper)",
              borderColor: step.relaxInfo.relaxed ? "var(--green)" : "var(--edge)",
              color: "var(--ink)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            <span>
              RELAX({step.relaxInfo.u}, {step.relaxInfo.v}):
            </span>
            <span>
              {fmtDist(step.relaxInfo.oldVDist)}{" "}
              {step.relaxInfo.relaxed ? ">" : "≤"}{" "}
              {fmtDist(step.relaxInfo.uDist)} + {step.relaxInfo.w} ={" "}
              {fmtDist(step.relaxInfo.candidateDist)}
            </span>
            <span
              className="px-1.5 py-[1px] rounded border text-[9.5px] font-black"
              style={{
                background: "var(--surface)",
                borderColor: step.relaxInfo.relaxed ? "var(--green)" : "var(--edge)",
                color: step.relaxInfo.relaxed ? "var(--green)" : "var(--soft)",
              }}
            >
              {step.relaxInfo.relaxed ? `v.d ← ${step.relaxInfo.candidateDist}` : "Keep"}
            </span>
          </div>
        )}

        <svg
          ref={svgRef}
          viewBox="0 0 640 375"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label="Dijkstra Weighted Directed Graph"
        >
          <defs>
            <marker
              id="dijk-arrow-muted"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--muted)" />
            </marker>
            <marker
              id="dijk-arrow-green"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--green)" />
            </marker>
            <marker
              id="dijk-arrow-inspect"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--violet)" />
            </marker>
          </defs>

          {/* Base Directed Weighted Edges */}
          <g>
            {edges.map((e) => {
              const a = getPos(e.u);
              const b = getPos(e.v);
              if (!a || !b) return null;
              const hasReverse = edgeSet.has(`${e.v}->${e.u}`);
              const isInspect =
                step.inspectEdge &&
                step.inspectEdge[0] === e.u &&
                step.inspectEdge[1] === e.v;
              const isTreeEdge = step.V[e.v]?.pi === e.u;

              const geom = buildEdgeGeom(
                a,
                b,
                hasReverse,
                isTreeEdge || isInspect ? R + 7 : R + 6
              );

              return (
                <g key={`${e.u}->${e.v}`}>
                  <path
                    d={geom.path}
                    fill="none"
                    stroke={
                      isInspect
                        ? step.decreasedV === e.v
                          ? "var(--green)"
                          : "var(--violet)"
                        : isTreeEdge
                          ? "var(--green)"
                          : "var(--muted)"
                    }
                    strokeWidth={isInspect ? 3.8 : isTreeEdge ? 3.4 : 2.1}
                    strokeDasharray={isInspect && step.decreasedV !== e.v ? "7 5" : "none"}
                    strokeLinecap="round"
                    opacity={isInspect || isTreeEdge ? 1 : 0.65}
                    className={
                      isInspect && step.decreasedV !== e.v
                        ? "edge-inspect-animated"
                        : undefined
                    }
                    markerEnd={
                      isInspect && step.decreasedV !== e.v
                        ? "url(#dijk-arrow-inspect)"
                        : isTreeEdge || (isInspect && step.decreasedV === e.v)
                          ? "url(#dijk-arrow-green)"
                          : "url(#dijk-arrow-muted)"
                    }
                  />
                  {/* Weight badge */}
                  <g transform={`translate(${geom.labelX}, ${geom.labelY})`}>
                    <rect
                      x={-10}
                      y={-9}
                      width={20}
                      height={18}
                      rx={5}
                      fill={
                        isInspect
                          ? step.decreasedV === e.v
                            ? "var(--mint)"
                            : "var(--paper)"
                          : isTreeEdge
                            ? "var(--mint)"
                            : "var(--surface)"
                      }
                      stroke={
                        isInspect
                          ? step.decreasedV === e.v
                            ? "var(--green)"
                            : "var(--violet)"
                          : isTreeEdge
                            ? "var(--green)"
                            : "var(--edge)"
                      }
                      strokeWidth={isInspect || isTreeEdge ? 1.8 : 1.3}
                    />
                    <text
                      x={0}
                      y={0}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular pointer-events-none"
                      fontSize={10.5}
                      fontWeight={800}
                      fill="var(--ink)"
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
              const st = step.V[node.id];
              const isU = step.activeU === node.id;
              const isV = step.activeV === node.id;
              const isDecreased = step.decreasedV === node.id;
              const inS = st?.inS;
              const isFiniteQ = !inS && st && st.d < Infinity;

              let fill = "var(--white-node)";
              let stroke = "var(--edge)";
              let sw = 2.4;

              if (inS) {
                fill = "var(--mint)";
                stroke = "var(--green)";
                sw = 2.8;
              } else if (isDecreased) {
                fill = "var(--mint)";
                stroke = "var(--green)";
                sw = 2.8;
              } else if (isFiniteQ) {
                fill = "var(--blue-soft)";
                stroke = "var(--blue)";
                sw = 2.6;
              }

              const dText = `d=${fmtDist(st?.d)}`;
              const piText = st?.pi ? ` π=${st.pi}` : "";
              const fullBadge = `${dText}${piText}`;
              const bw = Math.max(40, fullBadge.length * 6.8 + 10);
              const rText = isU ? "u" : isV ? "v" : null;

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
                    if (!dragState || dragState.id !== node.id) return;
                    const wasClick = !dragState.moved;
                    setDragState(null);
                    if (wasClick && node.id !== sourceId) {
                      onSelectSource(node.id);
                    }
                  }}
                >
                  {(isU || isV) && (
                    <circle
                      r={R + 6}
                      fill="none"
                      stroke={
                        isU
                          ? "var(--orange)"
                          : isDecreased
                            ? "var(--green)"
                            : "var(--violet)"
                      }
                      strokeWidth={2.8}
                      strokeDasharray={isV && !isU ? "4 3" : "none"}
                    />
                  )}
                  <circle
                    r={R}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={sw}
                    style={{ transition: "fill 0.18s ease, stroke 0.18s ease" }}
                  />
                  <text
                    className="font-mono-tabular pointer-events-none"
                    fontSize={16}
                    fontWeight={800}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="var(--ink)"
                  >
                    {node.id}
                  </text>

                  {/* Distance + Predecessor badge */}
                  <rect
                    x={-bw / 2}
                    y={R + 5}
                    width={bw}
                    height={17}
                    rx={5}
                    fill={isDecreased ? "var(--yellow)" : "var(--paper)"}
                    stroke="var(--edge)"
                    strokeWidth={1.5}
                  />
                  <text
                    x={0}
                    y={R + 13.5}
                    className="font-mono-tabular pointer-events-none"
                    fontSize={10}
                    fontWeight={700}
                    fill={isDecreased ? "var(--on-yellow)" : "var(--ink)"}
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {fullBadge}
                  </text>

                  {/* Role badge (u / v) */}
                  {rText && (
                    <>
                      <rect
                        x={-11}
                        y={-R - 23}
                        width={22}
                        height={17}
                        rx={5}
                        fill={
                          isU
                            ? "var(--orange)"
                            : isDecreased
                              ? "var(--green)"
                              : "var(--violet)"
                        }
                        stroke="var(--edge)"
                        strokeWidth={1.2}
                      />
                      <text
                        x={0}
                        y={-R - 14.5}
                        className="font-mono-tabular pointer-events-none"
                        fontSize={10.5}
                        fontWeight={800}
                        fill={isU ? "#232323" : "#FFFFFF"}
                        textAnchor="middle"
                        dominantBaseline="central"
                      >
                        {rText}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* ========================================================================
          BOTTOM TRAY: MIN-PRIORITY QUEUE Q + SETTLED SET S
         ======================================================================== */}
      <div
        className="shrink-0 border-t-2 px-2 py-1.5 lg:px-3 lg:py-2 flex flex-col gap-1.5"
        style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
      >
        {/* Row 1: Priority Queue Q (sorted ascending by d) + EXTRACT-MIN slot */}
        <div className="flex items-stretch gap-1.5 lg:gap-2 min-h-[38px] lg:min-h-[44px]">
          <div
            className="shrink-0 w-[94px] sm:w-[126px] rounded-lg border-2 px-2 py-0.5 flex flex-col items-center justify-center"
            style={{
              background: step.extractedU ? "var(--orange-soft)" : "var(--surface)",
              borderColor: step.extractedU ? "var(--orange)" : "var(--line)",
              borderStyle: step.extractedU ? "solid" : "dashed",
            }}
          >
            {step.extractedU ? (
              <div className="flex items-center gap-1 font-mono-tabular text-[10.5px] lg:text-xs font-bold">
                <ArrowLeft className="w-3 h-3" style={{ color: "var(--orange)" }} />
                <span
                  className="px-1.5 py-0.5 rounded border"
                  style={{
                    background: "var(--orange)",
                    borderColor: "var(--edge)",
                    color: "#232323",
                  }}
                >
                  u={step.extractedU}
                </span>
                <span style={{ color: "var(--ink)" }}>
                  d={fmtDist(step.V[step.extractedU]?.d)}
                </span>
              </div>
            ) : (
              <span
                className="font-mono-tabular text-[9.5px] lg:text-[10px] font-semibold text-center"
                style={{ color: "var(--muted)" }}
              >
                EXTRACT-MIN(Q)
              </span>
            )}
          </div>

          <div
            className="flex-1 min-w-0 rounded-lg border-2 px-2 py-1 flex items-center gap-1.5 overflow-x-auto"
            style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
          >
            <span
              className="shrink-0 font-mono-tabular text-[9.5px] lg:text-[10.5px] font-extrabold pr-1.5 border-r"
              style={{ color: "var(--blue)", borderColor: "var(--line)" }}
            >
              Min-Q
            </span>
            {!step.qInitialized ? (
              <span className="font-mono-tabular text-[10.5px]" style={{ color: "var(--muted)" }}>
                &empty; (waiting for INSERT)
              </span>
            ) : step.Q.length === 0 ? (
              <span className="font-mono-tabular text-[10.5px]" style={{ color: "var(--soft)" }}>
                &empty; (all vertices settled)
              </span>
            ) : (
              <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                <AnimatePresence initial={false}>
                  {step.Q.map((vId, idx) => {
                    const isMin = idx === 0;
                    const isDecreased = step.decreasedV === vId;
                    const d = step.V[vId]?.d;
                    return (
                      <motion.div
                        key={vId}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, x: -14, scale: 0.9 }}
                        transition={{ duration: 0.18 }}
                        className="shrink-0 rounded-md border-2 px-1.5 py-0.5 flex items-center gap-1 font-mono-tabular"
                        style={{
                          background: isDecreased
                            ? "var(--yellow)"
                            : isMin
                              ? "var(--blue-soft)"
                              : "var(--bg)",
                          borderColor: isDecreased
                            ? "var(--edge)"
                            : isMin
                              ? "var(--blue)"
                              : "var(--edge)",
                        }}
                      >
                        <span
                          className="text-[11px] font-black"
                          style={{
                            color: isDecreased ? "var(--on-yellow)" : "var(--ink)",
                          }}
                        >
                          {vId}
                        </span>
                        <span
                          className="text-[9.5px] font-bold"
                          style={{
                            color: isDecreased ? "var(--on-yellow-soft)" : "var(--soft)",
                          }}
                        >
                          d={fmtDist(d)}
                        </span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* Row 2: Settled Set S */}
        <div
          className="rounded-lg border-2 px-2 py-1 flex items-center gap-1.5 overflow-x-auto min-h-[30px]"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <span
            className="shrink-0 font-mono-tabular text-[9.5px] lg:text-[10.5px] font-extrabold pr-1.5 border-r"
            style={{ color: "var(--green)", borderColor: "var(--line)" }}
          >
            Settled S
          </span>
          {step.S.length === 0 ? (
            <span className="font-mono-tabular text-[10.5px]" style={{ color: "var(--muted)" }}>
              &empty;
            </span>
          ) : (
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {step.S.map((vId) => (
                <span
                  key={`S-${vId}`}
                  className="shrink-0 rounded border-2 px-1.5 py-[1px] font-mono-tabular text-[10.5px] font-bold"
                  style={{
                    background: "var(--mint)",
                    borderColor: "var(--green)",
                    color: "var(--ink)",
                  }}
                >
                  {vId}:{fmtDist(step.V[vId]?.d)}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
