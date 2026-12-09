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
          className="shrink-0 w-full lg:w-auto lg:absolute lg:top-2.5 lg:left-2.5 lg:max-w-[calc(100%-20px)] z-10 border-b lg:border lg:rounded-lg px-2 py-1 lg:px-2.5 lg:py-1.5 flex flex-wrap items-center gap-x-2 lg:gap-x-3 gap-y-0.5 lg:gap-y-1 text-[9.5px] lg:text-[11px] font-semibold pointer-events-none"
          style={{
            background: "rgba(11, 16, 22, 0.92)",
            borderColor: "var(--border-strong)",
            color: "var(--text-secondary)",
          }}
        >
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-[#cbd5e1] border border-[#94a3b8]" />
            <span>Unvisited<span className="hidden sm:inline"> (WHITE)</span></span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-[#1e3a5f] border-2 border-[#38bdf8]" />
            <span>Queued<span className="hidden sm:inline"> (GRAY)</span></span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-[#070a0f] border-2 border-[#64748b]" />
            <span>Finished<span className="hidden sm:inline"> (BLACK)</span></span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-[#fb923c] border border-[#fed7aa]" />
            <span>Active u</span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2 border-dashed border-[#c084fc]" />
            <span>Edge (u,v)</span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span className="w-3 lg:w-4 border-t-2 border-[#22c55e]" />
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
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#22c55e" />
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
                  stroke="#334155"
                  strokeWidth={2.5}
                  strokeLinecap="round"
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
                  stroke="#22c55e"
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
                stroke="#c084fc"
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

              let fill = "#1e293b";
              let stroke = "#475569";
              let sw = 2;
              let dash = "4 3";
              let textFill = "#94a3b8";

              if (st?.color === "WHITE") {
                fill = "#cbd5e1";
                stroke = "#94a3b8";
                sw = 2.2;
                dash = "none";
                textFill = "#0b1016";
              } else if (st?.color === "GRAY") {
                fill = "#1e3a5f";
                stroke = isJustEnqueued ? "#22c55e" : "#38bdf8";
                sw = 2.8;
                dash = "none";
                textFill = "#f1f5f9";
              } else if (st?.color === "BLACK") {
                fill = "#070a0f";
                stroke = "#64748b";
                sw = 2.4;
                dash = "none";
                textFill = "#94a3b8";
              }

              const dText = `d=${fmtDist(st?.d)}`;
              const bw = Math.max(38, dText.length * 7.2 + 10);
              const rText = isU && isV ? "u,v" : isU ? "u" : "v";
              const rw = rText.length > 1 ? 30 : 20;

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
                      stroke={isU ? "#fb923c" : isJustEnqueued ? "#22c55e" : "#c084fc"}
                      strokeWidth={2.6}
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
                    fill="#0b1016"
                    stroke="#364a66"
                    strokeWidth={1.2}
                  />
                  <text
                    x={0}
                    y={R + 13.5}
                    className="font-mono-tabular pointer-events-none"
                    fontSize={10.5}
                    fontWeight={700}
                    fill="#f1f5f9"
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
                        fill={isU ? "#fb923c" : isJustEnqueued ? "#22c55e" : "#c084fc"}
                      />
                      <text
                        x={0}
                        y={-R - 14.5}
                        className="font-mono-tabular pointer-events-none"
                        fontSize={10.5}
                        fontWeight={800}
                        fill="#0b1016"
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
        className="shrink-0 border-t px-2 py-1 lg:px-3 lg:py-2 flex flex-col gap-1 lg:gap-1.5"
        style={{
          background: "rgba(11, 16, 22, 0.97)",
          borderColor: "var(--border)",
        }}
      >
        {/* Queue Header + Color Key */}
        <div className="flex items-center justify-between gap-1.5 lg:gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 lg:gap-2 text-[10.5px] lg:text-xs">
            <span className="font-bold text-slate-100">
              <span className="hidden sm:inline">FIFO </span>Queue (Q)
            </span>
            <span className="text-slate-500" aria-hidden="true">·</span>
            <span className="font-mono-tabular text-slate-400">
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
          <div className="flex items-center gap-2 lg:gap-3 text-[9.5px] lg:text-[11px] font-medium text-slate-300">
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm bg-[#fb923c]" />
              <span className="text-[#fdba74]">
                Dequeue<span className="hidden sm:inline"> (Front out)</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm bg-[#38bdf8]" />
              <span className="text-[#7dd3fc]">
                <span className="sm:hidden">In Q</span>
                <span className="hidden sm:inline">Waiting in Q</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-sm bg-[#22c55e]" />
              <span className="text-[#86efac]">
                Enqueue<span className="hidden sm:inline"> (Back in)</span>
              </span>
            </span>
          </div>
        </div>

        {/* 3-Zone Queue Pipeline: [DEQUEUE OUT] <-- [ FRONT ... BACK ] <-- [ENQUEUE IN] */}
        <div className="flex items-stretch gap-1 lg:gap-2 min-h-[40px] lg:min-h-[54px]">
          {/* ZONE 1: DEQUEUE EXIT SLOT (AMBER) */}
          <div
            className="shrink-0 w-[72px] sm:w-[104px] lg:w-[132px] rounded-lg border px-1 py-0.5 lg:px-2 lg:py-1 flex flex-col items-center justify-center transition-colors duration-150"
            style={{
              background: isDequeuing
                ? "rgba(251, 146, 60, 0.18)"
                : isExploringU
                  ? "rgba(251, 146, 60, 0.07)"
                  : "rgba(17, 24, 34, 0.7)",
              borderColor: isDequeuing
                ? "#fb923c"
                : isExploringU
                  ? "rgba(251, 146, 60, 0.45)"
                  : "#253347",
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
                  <span className="text-[8.5px] lg:text-[10px] font-bold tracking-wide text-[#fb923c] flex items-center gap-0.5 lg:gap-1">
                    <ArrowLeft className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                    <span className="sm:hidden">DEQ</span>
                    <span className="hidden sm:inline">DEQUEUED</span>
                  </span>
                  <div className="flex items-center gap-1 lg:gap-1.5">
                    <span className="font-mono-tabular text-[10.5px] lg:text-xs font-extrabold px-1.5 lg:px-2 py-0.5 rounded bg-[#fb923c] text-[#0b1016]">
                      u={dequeuedVertex}
                    </span>
                    <span className="hidden sm:inline font-mono-tabular text-[10px] lg:text-[11px] text-[#fdba74]">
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
                  <span className="text-[9px] lg:text-[10px] font-semibold text-[#fdba74]/80">
                    Active u
                  </span>
                  <span className="font-mono-tabular text-[10px] lg:text-xs font-bold px-1.5 lg:px-2 py-0.5 rounded border border-[#fb923c]/50 text-[#fdba74] bg-[#fb923c]/10">
                    {step.activeU}
                    <span className="hidden sm:inline">
                      {" "}(d={fmtDist(step.V[step.activeU]?.d)})
                    </span>
                  </span>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center text-[9px] lg:text-[10px] text-slate-500 leading-tight text-center">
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
              style={{ color: isDequeuing ? "#fb923c" : "#475569" }}
            />
          </div>

          {/* ZONE 2: LIVE FIFO QUEUE TRACK */}
          <div
            className="flex-1 min-w-0 rounded-lg border px-1.5 lg:px-2.5 py-0.5 lg:py-1 flex items-center gap-1.5 lg:gap-2 overflow-x-auto"
            style={{
              background: "#111822",
              borderColor: step.qAct?.type === "check" ? "#38bdf8" : "#364a66",
            }}
          >
            {!step.qInitialized ? (
              <div className="w-full text-center text-[10px] lg:text-xs text-slate-500 font-mono-tabular truncate">
                <span className="sm:hidden">Q uninitialized (line 8)</span>
                <span className="hidden sm:inline">Q not initialized yet (runs at line 8)</span>
              </div>
            ) : step.Q.length === 0 ? (
              <div className="w-full text-center text-[10px] lg:text-xs text-slate-400 font-mono-tabular">
                &empty; (empty)
              </div>
            ) : (
              <div className="flex items-center gap-1 lg:gap-1.5 w-full">
                <span className="shrink-0 text-[9px] lg:text-[10px] font-bold text-[#7dd3fc] pr-1 border-r border-slate-700">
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
                          className="shrink-0 rounded-md border px-1.5 py-0.5 lg:px-2 lg:py-1 flex items-center gap-1 lg:gap-1.5 font-mono-tabular"
                          style={{
                            background: isNewlyEnqueued
                              ? "rgba(34, 197, 94, 0.22)"
                              : isFront
                                ? "rgba(56, 189, 248, 0.2)"
                                : "rgba(56, 189, 248, 0.1)",
                            borderColor: isNewlyEnqueued
                              ? "#22c55e"
                              : isFront
                                ? "#38bdf8"
                                : "rgba(56, 189, 248, 0.5)",
                            borderWidth: isNewlyEnqueued || isFront ? "1.8px" : "1.2px",
                          }}
                        >
                          <span
                            className="text-[11px] lg:text-xs font-extrabold"
                            style={{
                              color: isNewlyEnqueued ? "#86efac" : "#f1f5f9",
                            }}
                          >
                            {vId}
                          </span>
                          <span
                            className="text-[9.5px] lg:text-[10px]"
                            style={{
                              color: isNewlyEnqueued ? "#bbf7d0" : "#94a3b8",
                            }}
                          >
                            d={dist}
                          </span>
                          {isNewlyEnqueued && (
                            <span className="hidden sm:inline text-[9px] font-bold px-1 rounded bg-[#22c55e] text-[#0b1016]">
                              IN
                            </span>
                          )}
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
                <span className="shrink-0 text-[9px] lg:text-[10px] font-bold text-slate-400 pl-1 border-l border-slate-700">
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
              style={{ color: isEnqueuing ? "#22c55e" : "#475569" }}
            />
          </div>

          {/* ZONE 3: ENQUEUE ENTRY SLOT (EMERALD GREEN) */}
          <div
            className="shrink-0 w-[72px] sm:w-[104px] lg:w-[132px] rounded-lg border px-1 py-0.5 lg:px-2 lg:py-1 flex flex-col items-center justify-center transition-colors duration-150"
            style={{
              background: isEnqueuing
                ? "rgba(34, 197, 94, 0.18)"
                : "rgba(17, 24, 34, 0.7)",
              borderColor: isEnqueuing ? "#22c55e" : "#253347",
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
                  <span className="text-[8.5px] lg:text-[10px] font-bold tracking-wide text-[#22c55e] flex items-center gap-0.5 lg:gap-1">
                    <ArrowLeft className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                    <span className="sm:hidden">ENQ</span>
                    <span className="hidden sm:inline">ENQUEUED</span>
                  </span>
                  <div className="flex items-center gap-1 lg:gap-1.5">
                    <span className="font-mono-tabular text-[10.5px] lg:text-xs font-extrabold px-1.5 lg:px-2 py-0.5 rounded bg-[#22c55e] text-[#0b1016]">
                      +{enqueuedVertex}
                    </span>
                    <span className="hidden sm:inline font-mono-tabular text-[10px] lg:text-[11px] text-[#86efac]">
                      d={fmtDist(step.V[enqueuedVertex]?.d)}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center text-[9px] lg:text-[10px] text-slate-500 leading-tight text-center">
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
