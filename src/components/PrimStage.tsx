import React, { useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  PrimEdge,
  PrimNode,
  PrimStep,
  undirectedEdgeKey,
} from "../algorithms/primMst";

interface PrimStageProps {
  nodes: PrimNode[];
  edges: PrimEdge[];
  step: PrimStep;
  rootId: string;
  onMoveNode: (id: string, x: number, y: number) => void;
  onSelectRoot: (id: string) => void;
}

function fmtKey(k: number | null | undefined): string {
  if (k === null || k === undefined) return "—";
  return k === Infinity ? "∞" : String(k);
}

export const PrimStage: React.FC<PrimStageProps> = ({
  nodes,
  edges,
  step,
  rootId,
  onMoveNode,
  onSelectRoot,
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

  const mstEdgeKeys = new Set(
    step.mstEdges.map((e) => undirectedEdgeKey(e.u, e.v))
  );
  const inspectKey = step.inspectEdge
    ? undirectedEdgeKey(step.inspectEdge[0], step.inspectEdge[1])
    : null;

  const R = 22;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Interactive Undirected Weighted Graph Area */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center touch-none">
        {/* Top-left Legend */}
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
            <span>In Q (key &lt; ∞)</span>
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
            <span>In MST</span>
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="w-3 lg:w-4 border-t-2"
              style={{ borderColor: "var(--green)" }}
            />
            <span>MST Edge</span>
          </span>
        </div>

        {/* Top-right MST Total Weight Counter */}
        <div
          className="hidden lg:flex absolute top-2.5 right-2.5 z-10 border-2 rounded-lg px-2.5 py-1 items-center gap-1.5 font-mono-tabular text-[11px] font-extrabold pointer-events-none"
          style={{
            background: step.treeOrder.length === nodes.length ? "var(--mint)" : "var(--surface)",
            borderColor: step.treeOrder.length === nodes.length ? "var(--green)" : "var(--edge)",
            color: "var(--ink)",
            boxShadow: "2px 2px 0 var(--shadow)",
          }}
        >
          <span>MST Weight:</span>
          <span style={{ color: "var(--green)" }}>{step.totalWeight}</span>
          <span style={{ color: "var(--muted)" }}>
            ({step.mstEdges.length}/{Math.max(0, nodes.length - 1)})
          </span>
        </div>

        {/* Floating Live Key-Check Formula Pill */}
        {step.keyCheck && (
          <div
            className="shrink-0 w-full lg:w-auto lg:absolute lg:bottom-2.5 lg:right-2.5 z-10 border-b-2 lg:border-2 lg:rounded-lg px-2.5 py-1 flex items-center justify-center gap-1.5 font-mono-tabular text-[10px] lg:text-[11px] font-bold pointer-events-none"
            style={{
              background: step.keyCheck.updated ? "var(--mint)" : "var(--paper)",
              borderColor: step.keyCheck.updated ? "var(--green)" : "var(--edge)",
              color: "var(--ink)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            <span>
              Check ({step.keyCheck.u}, {step.keyCheck.v}):
            </span>
            {!step.keyCheck.vInQ ? (
              <span>{step.keyCheck.v} ∉ Q (already in MST)</span>
            ) : (
              <span>
                w={step.keyCheck.w} {step.keyCheck.updated ? "<" : "≥"}{" "}
                key={fmtKey(step.keyCheck.oldKey)}
              </span>
            )}
            <span
              className="px-1.5 py-[1px] rounded border text-[9.5px] font-black"
              style={{
                background: "var(--surface)",
                borderColor: step.keyCheck.updated ? "var(--green)" : "var(--edge)",
                color: step.keyCheck.updated ? "var(--green)" : "var(--soft)",
              }}
            >
              {step.keyCheck.updated
                ? `${step.keyCheck.v}.key ← ${step.keyCheck.w}`
                : "Skip"}
            </span>
          </div>
        )}

        <svg
          ref={svgRef}
          viewBox="0 0 640 375"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label="Prim MST Undirected Weighted Graph"
        >
          {/* Undirected Weighted Edges */}
          <g>
            {edges.map((e) => {
              const a = getPos(e.u);
              const b = getPos(e.v);
              if (!a || !b) return null;
              const eKey = undirectedEdgeKey(e.u, e.v);
              const isInspect = inspectKey === eKey;
              const isMstEdge = mstEdgeKeys.has(eKey);

              // Also check if this is currently the best tentative π candidate edge (blue dashed)
              const isTentativePi =
                !isMstEdge &&
                ((step.V[e.v]?.pi === e.u && step.V[e.v]?.inQ) ||
                  (step.V[e.u]?.pi === e.v && step.V[e.u]?.inQ));

              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;

              return (
                <g key={eKey}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={
                      isInspect
                        ? step.keyCheck?.updated
                          ? "var(--green)"
                          : "var(--violet)"
                        : isMstEdge
                          ? "var(--green)"
                          : isTentativePi
                            ? "var(--blue)"
                            : "var(--muted)"
                    }
                    strokeWidth={
                      isInspect ? 4.2 : isMstEdge ? 4 : isTentativePi ? 2.5 : 2
                    }
                    strokeDasharray={
                      isInspect && !step.keyCheck?.updated && !isMstEdge
                        ? "7 5"
                        : isTentativePi
                          ? "5 4"
                          : "none"
                    }
                    strokeLinecap="round"
                    opacity={isInspect || isMstEdge || isTentativePi ? 1 : 0.55}
                    className={
                      isInspect && !step.keyCheck?.updated && !isMstEdge
                        ? "edge-inspect-animated"
                        : undefined
                    }
                  />
                  {/* Weight badge */}
                  <g transform={`translate(${mx}, ${my})`}>
                    <rect
                      x={-11}
                      y={-9}
                      width={22}
                      height={18}
                      rx={5}
                      fill={
                        isMstEdge || (isInspect && step.keyCheck?.updated)
                          ? "var(--mint)"
                          : isInspect
                            ? "var(--paper)"
                            : isTentativePi
                              ? "var(--blue-soft)"
                              : "var(--surface)"
                      }
                      stroke={
                        isMstEdge || (isInspect && step.keyCheck?.updated)
                          ? "var(--green)"
                          : isInspect
                            ? "var(--violet)"
                            : isTentativePi
                              ? "var(--blue)"
                              : "var(--edge)"
                      }
                      strokeWidth={isInspect || isMstEdge ? 1.9 : 1.3}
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
              const inTree = st?.inTree;
              const isFiniteQ = !inTree && st && st.key < Infinity;
              const isRoot = node.id === rootId;

              let fill = "var(--white-node)";
              let stroke = "var(--edge)";
              let sw = 2.4;

              if (inTree || isDecreased) {
                fill = "var(--mint)";
                stroke = "var(--green)";
                sw = 2.8;
              } else if (isFiniteQ) {
                fill = "var(--blue-soft)";
                stroke = "var(--blue)";
                sw = 2.6;
              }

              const keyText = `key=${fmtKey(st?.key)}`;
              const piText = st?.pi ? ` π=${st.pi}` : "";
              const fullBadge = `${keyText}${piText}`;
              const bw = Math.max(46, fullBadge.length * 6.7 + 12);
              const rText = isU ? "u" : isV ? "v" : isRoot ? "r" : null;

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
                    if (wasClick && node.id !== rootId) {
                      onSelectRoot(node.id);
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

                  {/* Key + Predecessor badge */}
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
                    fontSize={9.5}
                    fontWeight={700}
                    fill={isDecreased ? "var(--on-yellow)" : "var(--ink)"}
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {fullBadge}
                  </text>

                  {/* Role badge (u / v / r) */}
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
                              : isV
                                ? "var(--violet)"
                                : "var(--surface)"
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
                        fill={
                          isU
                            ? "#232323"
                            : isV || isDecreased
                              ? "#FFFFFF"
                              : "var(--ink)"
                        }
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

      {/* Bottom Tray: Min-Q + MST Edges */}
      <div
        className="shrink-0 border-t-2 px-2 py-1.5 lg:px-3 lg:py-2 flex flex-col gap-1.5"
        style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
      >
        {/* Row 1: Priority Queue Q (sorted ascending by key) + EXTRACT-MIN slot */}
        <div className="flex items-stretch gap-1.5 lg:gap-2 min-h-[38px] lg:min-h-[44px]">
          <div
            className="shrink-0 w-[98px] sm:w-[130px] rounded-lg border-2 px-2 py-0.5 flex flex-col items-center justify-center"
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
                  k={fmtKey(step.V[step.extractedU]?.key)}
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
                &empty; (all vertices in MST)
              </span>
            ) : (
              <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                <AnimatePresence initial={false}>
                  {step.Q.map((vId, idx) => {
                    const isMin = idx === 0;
                    const isDecreased = step.decreasedV === vId;
                    const key = step.V[vId]?.key;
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
                          k={fmtKey(key)}
                        </span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* Row 2: MST Tree Edges + Total Weight */}
        <div
          className="rounded-lg border-2 px-2 py-1 flex items-center justify-between gap-2 min-h-[30px]"
          style={{ background: "var(--surface)", borderColor: "var(--edge)" }}
        >
          <div className="flex items-center gap-1.5 overflow-x-auto min-w-0">
            <span
              className="shrink-0 font-mono-tabular text-[9.5px] lg:text-[10.5px] font-extrabold pr-1.5 border-r"
              style={{ color: "var(--green)", borderColor: "var(--line)" }}
            >
              MST Tree
            </span>
            {step.mstEdges.length === 0 ? (
              <span className="font-mono-tabular text-[10.5px]" style={{ color: "var(--muted)" }}>
                {step.treeOrder.length > 0 ? `Root ${step.treeOrder[0]} only` : "∅"}
              </span>
            ) : (
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {step.mstEdges.map((edge) => (
                  <span
                    key={`${edge.u}-${edge.v}`}
                    className="shrink-0 rounded border-2 px-1.5 py-[1px] font-mono-tabular text-[10.5px] font-bold"
                    style={{
                      background: "var(--mint)",
                      borderColor: "var(--green)",
                      color: "var(--ink)",
                    }}
                  >
                    ({edge.u},{edge.v}):{edge.w}
                  </span>
                ))}
              </div>
            )}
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
