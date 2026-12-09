import React, { useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BfsNode, BfsStep } from "../algorithms/bfs";

interface BfsStageProps {
  nodes: BfsNode[];
  edges: [string, string][];
  step: BfsStep;
  sourceId: string;
  onMoveNode: (id: string, x: number, y: number) => void;
  onSelectSource: (id: string) => void;
}

function fmtDist(d: number | null | undefined): string {
  if (d === null || d === undefined) return "—";
  return d === Infinity ? "∞" : String(d);
}

export const BfsStage: React.FC<BfsStageProps> = ({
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

  const R = 22;
  const isDequeuing = step.qAct?.type === "dequeue";
  const isEnqueuing = step.qAct?.type === "enqueue";
  const isExploringU = step.line >= 12 && step.line <= 18 && Boolean(step.activeU);
  const dequeuedVertex = step.qAct?.type === "dequeue" ? step.qAct.v : null;
  const enqueuedVertex = step.qAct?.type === "enqueue" ? step.qAct.v : null;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Interactive SVG Graph Area */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center touch-none">
        {/* Top-left floating graph legend (compact strip on mobile, floating pill on desktop) */}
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
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--white-node)", borderColor: "var(--edge)" }}
            />
            <span>Unvisited<span className="hidden sm:inline"> (WHITE)</span></span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }}
            />
            <span>Queued<span className="hidden sm:inline"> (GRAY)</span></span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--black-node)", borderColor: "var(--edge)" }}
            />
            <span>Finished<span className="hidden sm:inline"> (BLACK)</span></span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--orange)", borderColor: "var(--edge)" }}
            />
            <span>Active u</span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-3 lg:w-4 border-t-2 border-dashed"
              style={{ borderColor: "var(--violet)" }}
            />
            <span>Edge (u,v)</span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-3 lg:w-4 border-t-2"
              style={{ borderColor: "var(--green)" }}
            />
            <span>Tree (&pi;)</span>
          </span>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 640 375"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label="BFS Graph"
        >
          <defs>
            <marker
              id="bfs-tree-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--green)" />
            </marker>
          </defs>

          {/* Base undirected edges */}
          <g>
            {edges.map(([aId, bId]) => {
              const a = getPos(aId);
              const b = getPos(bId);
              if (!a || !b) return null;
              return (
                <line
                  key={`${aId}-${bId}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="var(--muted)"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  opacity={0.6}
                />
              );
            })}
          </g>

          {/* BFS Tree edges (predecessor pi) */}
          <g>
            {nodes.map((node) => {
              const st = step.V[node.id];
              if (!st || !st.pi || st.pi === "NIL") return null;
              const p = getPos(st.pi);
              if (!p) return null;
              const dx = node.x - p.x;
              const dy = node.y - p.y;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;
              return (
                <line
                  key={`tree-${node.id}`}
                  x1={p.x + ux * (R + 2)}
                  y1={p.y + uy * (R + 2)}
                  x2={node.x - ux * (R + 6)}
                  y2={node.y - uy * (R + 6)}
                  stroke="var(--green)"
                  strokeWidth={3.6}
                  strokeLinecap="round"
                  markerEnd="url(#bfs-tree-arrow)"
                />
              );
            })}
          </g>

          {/* Inspecting edge */}
          {step.inspectEdge && (() => {
            const [uId, vId] = step.inspectEdge;
            const uP = getPos(uId);
            const vP = getPos(vId);
            if (!uP || !vP) return null;
            return (
              <line
                x1={uP.x}
                y1={uP.y}
                x2={vP.x}
                y2={vP.y}
                stroke="var(--violet)"
                strokeWidth={4}
                strokeDasharray="7 5"
                strokeLinecap="round"
                className="edge-inspect-animated"
              />
            );
          })()}

          {/* Graph Vertices */}
          <g>
            {nodes.map((node) => {
              const st = step.V[node.id];
              const isU = step.activeU === node.id;
              const isV = step.activeV === node.id;
              const isJustEnqueued = enqueuedVertex === node.id;

              let fill = "var(--hover)";
              let stroke = "var(--muted)";
              let sw = 2;
              let dash = "4 3";
              let textFill = "var(--soft)";

              if (st?.color === "WHITE") {
                fill = "var(--white-node)";
                stroke = "var(--edge)";
                sw = 2.4;
                dash = "none";
                textFill = "var(--ink)";
              } else if (st?.color === "GRAY") {
                fill = isJustEnqueued ? "var(--mint)" : "var(--blue-soft)";
                stroke = isJustEnqueued ? "var(--green)" : "var(--blue)";
                sw = 2.8;
                dash = "none";
                textFill = "var(--ink)";
              } else if (st?.color === "BLACK") {
                fill = "var(--black-node)";
                stroke = "var(--edge)";
                sw = 2.4;
                dash = "none";
                textFill = "var(--black-node-ink)";
              }

              const dText = `d=${fmtDist(st?.d)}`;
              const bw = Math.max(38, dText.length * 7.2 + 10);
              const rText = isU && isV ? "u,v" : isU ? "u" : "v";
              const rw = rText.length > 1 ? 30 : 22;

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
                      const nx = Math.max(36, Math.min(604, pt.x + dragState.offsetX));
                      const ny = Math.max(46, Math.min(330, pt.y + dragState.offsetY));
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
                      stroke={isU ? "var(--orange)" : isJustEnqueued ? "var(--green)" : "var(--violet)"}
                      strokeWidth={2.8}
                      strokeDasharray={isV && !isU ? "4 3" : "none"}
                    />
                  )}
                  <circle
                    r={R}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={sw}
                    strokeDasharray={dash}
                    style={{ transition: "fill 0.18s ease, stroke 0.18s ease" }}
                  />
                  <text
                    className="font-mono-tabular pointer-events-none"
                    fontSize={16}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={textFill}
                  >
                    {node.id}
                  </text>

                  {/* Distance badge */}
                  <rect
                    x={-bw / 2}
                    y={R + 5}
                    width={bw}
                    height={17}
                    rx={5}
                    fill="var(--paper)"
                    stroke="var(--edge)"
                    strokeWidth={1.5}
                  />
                  <text
                    x={0}
                    y={R + 13.5}
                    className="font-mono-tabular pointer-events-none"
                    fontSize={10.5}
                    fontWeight={700}
                    fill="var(--ink)"
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {dText}
                  </text>

                  {/* Role badge (u / v) */}
                  {(isU || isV) && (
                    <>
                      <rect
                        x={-rw / 2}
                        y={-R - 23}
                        width={rw}
                        height={17}
                        rx={5}
                        fill={isU ? "var(--orange)" : isJustEnqueued ? "var(--green)" : "var(--violet)"}
                        stroke="var(--edge)"
                        strokeWidth={1.2}
                      />
                      <text
                        x={0}
                        y={-R - 14.5}
                        className="font-mono-tabular pointer-events-none"
                        fontSize={10.5}
                        fontWeight={700}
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
          DEDICATED COLOR-CODED FIFO QUEUE VISUALIZER (ENQUEUE vs DEQUEUE)
         ======================================================================== */}
      <div
        className="shrink-0 border-t-2 px-2 py-1 lg:px-3 lg:py-2 flex flex-col gap-1 lg:gap-1.5"
        style={{
          background: "var(--bg)",
          borderColor: "var(--edge)",
        }}
      >
        {/* Queue Header + Color Key */}
        <div className="flex items-center justify-between gap-1.5 lg:gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 lg:gap-2 text-[10.5px] lg:text-xs">
            <span className="font-bold font-mono-tabular" style={{ color: "var(--ink)" }}>
              <span className="hidden sm:inline">FIFO </span>Queue (Q)
            </span>
            <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
            <span className="font-mono-tabular" style={{ color: "var(--soft)" }}>
              {!step.qInitialized ? (
                <>
                  <span className="sm:hidden">Uninit</span>
                  <span className="hidden sm:inline">Not initialized</span>
                </>
              ) : (
                <>
                  <span className="sm:hidden">Len: {step.Q.length}</span>
                  <span className="hidden sm:inline">Length: {step.Q.length}</span>
                </>
              )}
            </span>
          </div>

          {/* Distinct Color Legend for Queue Operations */}
          <div
            className="flex items-center gap-2 lg:gap-3 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold"
            style={{ color: "var(--soft)" }}
          >
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span
                className="w-2.5 h-2.5 rounded-sm border"
                style={{ background: "var(--orange)", borderColor: "var(--edge)" }}
              />
              <span>
                Dequeue<span className="hidden sm:inline"> (Front out)</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span
                className="w-2.5 h-2.5 rounded-sm border"
                style={{ background: "var(--blue)", borderColor: "var(--edge)" }}
              />
              <span>
                <span className="sm:hidden">In Q</span>
                <span className="hidden sm:inline">Waiting in Q</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span
                className="w-2.5 h-2.5 rounded-sm border"
                style={{ background: "var(--green)", borderColor: "var(--edge)" }}
              />
              <span>
                Enqueue<span className="hidden sm:inline"> (Back in)</span>
              </span>
            </span>
          </div>
        </div>

        {/* 3-Zone Queue Pipeline: [DEQUEUE OUT] <-- [ FRONT ... BACK ] <-- [ENQUEUE IN] */}
        <div className="flex items-stretch gap-1 lg:gap-2 min-h-[40px] lg:min-h-[54px]">
          {/* ZONE 1: DEQUEUE EXIT SLOT (ORANGE) */}
          <div
            className="shrink-0 w-[72px] sm:w-[104px] lg:w-[132px] rounded-lg border-2 px-1 py-0.5 lg:px-2 lg:py-1 flex flex-col items-center justify-center transition-colors duration-150"
            style={{
              background: isDequeuing
                ? "var(--orange-soft)"
                : isExploringU
                  ? "var(--paper)"
                  : "var(--surface)",
              borderColor: isDequeuing || isExploringU ? "var(--orange)" : "var(--line)",
              borderStyle: isDequeuing || isExploringU ? "solid" : "dashed",
            }}
          >
            <AnimatePresence mode="wait">
              {isDequeuing && dequeuedVertex ? (
                <motion.div
                  key={`deq-${dequeuedVertex}-${step.line}`}
                  initial={{ opacity: 0, x: 16, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center gap-0.5 w-full"
                >
                  <span
                    className="font-mono-tabular text-[8.5px] lg:text-[10px] font-bold tracking-wide flex items-center gap-0.5 lg:gap-1"
                    style={{ color: "var(--ink)" }}
                  >
                    <ArrowLeft className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                    <span className="sm:hidden">DEQ</span>
                    <span className="hidden sm:inline">DEQUEUED</span>
                  </span>
                  <div className="flex items-center gap-1 lg:gap-1.5">
                    <span
                      className="font-mono-tabular text-[10.5px] lg:text-xs font-bold px-1.5 lg:px-2 py-0.5 rounded border"
                      style={{
                        background: "var(--orange)",
                        borderColor: "var(--edge)",
                        color: "#232323",
                      }}
                    >
                      u={dequeuedVertex}
                    </span>
                    <span
                      className="hidden sm:inline font-mono-tabular text-[10px] lg:text-[11px] font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      d={fmtDist(step.V[dequeuedVertex]?.d)}
                    </span>
                  </div>
                </motion.div>
              ) : isExploringU && step.activeU ? (
                <motion.div
                  key={`cur-${step.activeU}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-0.5"
                >
                  <span className="font-mono-tabular text-[9px] lg:text-[10px] font-semibold" style={{ color: "var(--soft)" }}>
                    Active u
                  </span>
                  <span
                    className="font-mono-tabular text-[10px] lg:text-xs font-bold px-1.5 lg:px-2 py-0.5 rounded border"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--orange)",
                      color: "var(--ink)",
                    }}
                  >
                    {step.activeU}
                    <span className="hidden sm:inline">
                      {" "}(d={fmtDist(step.V[step.activeU]?.d)})
                    </span>
                  </span>
                </motion.div>
              ) : (
                <div
                  className="flex flex-col items-center text-[9px] lg:text-[10px] leading-tight text-center font-mono-tabular"
                  style={{ color: "var(--muted)" }}
                >
                  <span className="flex items-center gap-0.5 lg:gap-1 font-semibold">
                    <ArrowLeft className="w-2.5 h-2.5 lg:w-3 lg:h-3" /> Dequeue
                  </span>
                  <span className="hidden sm:inline">Front leaves here</span>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Direction Arrow: Front Out */}
          <div className="shrink-0 flex items-center justify-center">
            <ArrowLeft
              className="w-3 h-3 lg:w-4 lg:h-4 transition-colors duration-150"
              style={{ color: isDequeuing ? "var(--orange)" : "var(--muted)" }}
            />
          </div>

          {/* ZONE 2: LIVE FIFO QUEUE TRACK */}
          <div
            className="flex-1 min-w-0 rounded-lg border-2 px-1.5 lg:px-2.5 py-0.5 lg:py-1 flex items-center gap-1.5 lg:gap-2 overflow-x-auto"
            style={{
              background: "var(--surface)",
              borderColor: step.qAct?.type === "check" ? "var(--blue)" : "var(--edge)",
            }}
          >
            {!step.qInitialized ? (
              <div
                className="w-full text-center text-[10px] lg:text-xs font-mono-tabular truncate"
                style={{ color: "var(--muted)" }}
              >
                <span className="sm:hidden">Q uninitialized (line 8)</span>
                <span className="hidden sm:inline">Q not initialized yet (runs at line 8)</span>
              </div>
            ) : step.Q.length === 0 ? (
              <div
                className="w-full text-center text-[10px] lg:text-xs font-mono-tabular"
                style={{ color: "var(--soft)" }}
              >
                &empty; (empty)
              </div>
            ) : (
              <div className="flex items-center gap-1 lg:gap-1.5 w-full">
                <span
                  className="shrink-0 font-mono-tabular text-[9px] lg:text-[10px] font-bold pr-1 border-r"
                  style={{ color: "var(--blue)", borderColor: "var(--line)" }}
                >
                  <span className="sm:hidden">F</span>
                  <span className="hidden sm:inline">FRONT</span>
                </span>
                <div className="flex items-center gap-1 lg:gap-1.5 flex-1 min-w-0 overflow-x-auto py-0.5">
                  <AnimatePresence initial={false}>
                    {step.Q.map((vId, idx) => {
                      const isNewlyEnqueued =
                        isEnqueuing &&
                        enqueuedVertex === vId &&
                        idx === step.Q.length - 1;
                      const isFront = idx === 0;
                      const dist = fmtDist(step.V[vId]?.d);

                      return (
                        <motion.div
                          key={`${vId}-${idx}`}
                          layout
                          initial={{ opacity: 0, x: 18, scale: 0.9 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -18, scale: 0.9 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="shrink-0 rounded-md border-2 px-1.5 py-0.5 lg:px-2 lg:py-1 flex items-center gap-1 lg:gap-1.5 font-mono-tabular"
                          style={{
                            background: isNewlyEnqueued
                              ? "var(--mint)"
                              : isFront
                                ? "var(--blue-soft)"
                                : "var(--bg)",
                            borderColor: isNewlyEnqueued
                              ? "var(--green)"
                              : isFront
                                ? "var(--blue)"
                                : "var(--edge)",
                          }}
                        >
                          <span
                            className="text-[11px] lg:text-xs font-bold"
                            style={{ color: "var(--ink)" }}
                          >
                            {vId}
                          </span>
                          <span
                            className="text-[9.5px] lg:text-[10px]"
                            style={{ color: "var(--soft)" }}
                          >
                            d={dist}
                          </span>
                          {isNewlyEnqueued && (
                            <span
                              className="hidden sm:inline text-[9px] font-bold px-1 rounded"
                              style={{ background: "var(--green)", color: "#FFFFFF" }}
                            >
                              IN
                            </span>
                          )}
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
                <span
                  className="shrink-0 font-mono-tabular text-[9px] lg:text-[10px] font-bold pl-1 border-l"
                  style={{ color: "var(--soft)", borderColor: "var(--line)" }}
                >
                  <span className="sm:hidden">B</span>
                  <span className="hidden sm:inline">BACK</span>
                </span>
              </div>
            )}
          </div>

          {/* Direction Arrow: Back In */}
          <div className="shrink-0 flex items-center justify-center">
            <ArrowLeft
              className="w-3 h-3 lg:w-4 lg:h-4 transition-colors duration-150"
              style={{ color: isEnqueuing ? "var(--green)" : "var(--muted)" }}
            />
          </div>

          {/* ZONE 3: ENQUEUE ENTRY SLOT (GREEN) */}
          <div
            className="shrink-0 w-[72px] sm:w-[104px] lg:w-[132px] rounded-lg border-2 px-1 py-0.5 lg:px-2 lg:py-1 flex flex-col items-center justify-center transition-colors duration-150"
            style={{
              background: isEnqueuing ? "var(--mint)" : "var(--surface)",
              borderColor: isEnqueuing ? "var(--green)" : "var(--line)",
              borderStyle: isEnqueuing ? "solid" : "dashed",
            }}
          >
            <AnimatePresence mode="wait">
              {isEnqueuing && enqueuedVertex ? (
                <motion.div
                  key={`enq-${enqueuedVertex}-${step.line}`}
                  initial={{ opacity: 0, x: 16, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center gap-0.5 w-full"
                >
                  <span
                    className="font-mono-tabular text-[8.5px] lg:text-[10px] font-bold tracking-wide flex items-center gap-0.5 lg:gap-1"
                    style={{ color: "var(--green)" }}
                  >
                    <ArrowLeft className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                    <span className="sm:hidden">ENQ</span>
                    <span className="hidden sm:inline">ENQUEUED</span>
                  </span>
                  <div className="flex items-center gap-1 lg:gap-1.5">
                    <span
                      className="font-mono-tabular text-[10.5px] lg:text-xs font-bold px-1.5 lg:px-2 py-0.5 rounded border"
                      style={{
                        background: "var(--green)",
                        borderColor: "var(--edge)",
                        color: "#FFFFFF",
                      }}
                    >
                      +{enqueuedVertex}
                    </span>
                    <span
                      className="hidden sm:inline font-mono-tabular text-[10px] lg:text-[11px] font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      d={fmtDist(step.V[enqueuedVertex]?.d)}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <div
                  className="flex flex-col items-center text-[9px] lg:text-[10px] leading-tight text-center font-mono-tabular"
                  style={{ color: "var(--muted)" }}
                >
                  <span className="flex items-center gap-0.5 lg:gap-1 font-semibold">
                    <ArrowLeft className="w-2.5 h-2.5 lg:w-3 lg:h-3" /> Enqueue
                  </span>
                  <span className="hidden sm:inline">New nodes enter here</span>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
