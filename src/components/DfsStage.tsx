import React, { useRef, useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { DfsNode, DfsStep } from "../algorithms/dfs";

interface DfsStageProps {
  nodes: DfsNode[];
  edges: [string, string][];
  directed: boolean;
  step: DfsStep;
  startId: string;
  onMoveNode: (id: string, x: number, y: number) => void;
  onSelectStart: (id: string) => void;
}

function fmtTime(t: number | null | undefined): string {
  if (t === null || t === undefined) return "—";
  return String(t);
}

export const DfsStage: React.FC<DfsStageProps> = ({
  nodes,
  edges,
  directed,
  step,
  startId,
  onMoveNode,
  onSelectStart,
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

  const R = 21;
  const isPushing = step.stackAct?.type === "push";
  const isPopping = step.stackAct?.type === "pop";
  const pushedVertex = step.stackAct?.type === "push" ? step.stackAct.v : null;
  const poppedAct = step.stackAct?.type === "pop" ? step.stackAct : null;

  const getEdgeKind = (uId: string, vId: string) => {
    const k = directed
      ? `${uId}->${vId}`
      : uId < vId
        ? `${uId}--${vId}`
        : `${vId}--${uId}`;
    return step.edgeKinds[k];
  };

  const buildEdgePath = (a: DfsNode, b: DfsNode, endPad: number) => {
    if (a.id === b.id) {
      const lx = a.x;
      const ly = a.y;
      return `M ${lx + 12} ${ly - R + 3} C ${lx + 42} ${ly - R - 34}, ${lx + 54} ${ly + 14}, ${lx + R + 3} ${ly + 6}`;
    }
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;

    // If a directed edge points steeply upward into the target's bottom d/f badge
    // (like u -> s), bow the edge cleanly outward so the arrowhead stays visible.
    if (directed && uy < -0.78) {
      const sign = dx >= 0 ? 1 : -1;
      const offset = Math.max(66, Math.min(92, dist * 0.42)) * sign;
      const cx = (a.x + b.x) / 2 + offset;
      const cy = (a.y + b.y) / 2;

      const sdx = cx - a.x;
      const sdy = cy - a.y;
      const sLen = Math.hypot(sdx, sdy) || 1;
      const x1 = a.x + (sdx / sLen) * (R + 1);
      const y1 = a.y + (sdy / sLen) * (R + 1);

      const edx = b.x - cx;
      const edy = b.y - cy;
      const eLen = Math.hypot(edx, edy) || 1;
      const x2 = b.x - (edx / eLen) * endPad;
      const y2 = b.y - (edy / eLen) * endPad;

      return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
    }

    const x1 = a.x + ux * (R + 1);
    const y1 = a.y + uy * (R + 1);
    const x2 = b.x - ux * endPad;
    const y2 = b.y - uy * endPad;
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Interactive SVG Graph Area */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center touch-none">
        {/* Top-left Graph Color Legend (Explicitly explains White / Green / Red) */}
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
            <span>
              White<span className="hidden sm:inline"> = Unvisited</span>
            </span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--green-soft)", borderColor: "var(--green)" }}
            />
            <span>
              Green<span className="hidden sm:inline"> = Visiting</span>
            </span>
          </span>
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "var(--red-soft)", borderColor: "var(--red)" }}
            />
            <span>
              Red<span className="hidden sm:inline"> = Finished</span>
            </span>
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
          <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
            <span
              className="px-1 py-0 rounded border text-[8.5px] lg:text-[9.5px] font-bold leading-tight"
              style={{
                background: "var(--paper)",
                borderColor: "var(--edge)",
                color: "var(--ink)",
              }}
            >
              d/f
            </span>
            <span>
              <span className="sm:hidden">Disc./Fin.</span>
              <span className="hidden sm:inline">Discovery, d / Finishing, f</span>
            </span>
          </span>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 640 375"
          preserveAspectRatio="xMidYMid meet"
          className="w-full flex-1 min-h-0 lg:h-full block"
          role="img"
          aria-label="DFS Graph"
        >
          <defs>
            <marker
              id="dfs-base-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="var(--soft)" />
            </marker>
            <marker
              id="dfs-tree-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.8"
              markerHeight="6.8"
              orient="auto"
            >
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="var(--green)" />
            </marker>
            <marker
              id="dfs-back-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="var(--orange)" />
            </marker>
          </defs>

          {/* Base Edges (directed or undirected, with self-loop & curved upward-edge support) */}
          <g>
            {edges.map(([aId, bId]) => {
              const a = getPos(aId);
              const b = getPos(bId);
              if (!a || !b) return null;

              const kind = getEdgeKind(aId, bId);
              const isBack = kind === "back";
              const d = buildEdgePath(a, b, directed ? R + 6 : R + 1);

              return (
                <path
                  key={`${aId}-${bId}`}
                  d={d}
                  fill="none"
                  stroke={isBack ? "var(--orange)" : "var(--soft)"}
                  strokeWidth={isBack ? 2.8 : 2.3}
                  strokeDasharray={isBack ? "5 4" : undefined}
                  strokeLinecap="round"
                  opacity={isBack ? 0.95 : 0.72}
                  markerEnd={
                    directed
                      ? isBack
                        ? "url(#dfs-back-arrow)"
                        : "url(#dfs-base-arrow)"
                      : undefined
                  }
                />
              );
            })}
          </g>

          {/* DFS Tree Edges (predecessor pi) */}
          <g>
            {nodes.map((node) => {
              const st = step.V[node.id];
              if (!st || !st.pi || st.pi === "NIL") return null;
              const p = getPos(st.pi);
              if (!p) return null;
              const d = buildEdgePath(p, node, R + 6);
              return (
                <path
                  key={`dfs-tree-${node.id}`}
                  d={d}
                  fill="none"
                  stroke="var(--green)"
                  strokeWidth={3.6}
                  strokeLinecap="round"
                  markerEnd="url(#dfs-tree-arrow)"
                />
              );
            })}
          </g>

          {/* Currently Inspecting Edge (u, v) */}
          {step.inspectEdge && (() => {
            const [uId, vId] = step.inspectEdge;
            const uP = getPos(uId);
            const vP = getPos(vId);
            if (!uP || !vP) return null;
            const d = buildEdgePath(uP, vP, directed ? R + 6 : R + 1);
            return (
              <path
                d={d}
                fill="none"
                stroke="var(--violet)"
                strokeWidth={3.8}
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
              const isJustPushed = pushedVertex === node.id;
              const isJustPopped = poppedAct?.v === node.id;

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
              } else if (st?.color === "GREEN") {
                // Green = Actively Visiting (on stack)
                fill = "var(--green-soft)";
                stroke = "var(--green)";
                sw = 3;
                dash = "none";
                textFill = "var(--ink)";
              } else if (st?.color === "RED") {
                // Red = Completely Finished
                fill = "var(--red-soft)";
                stroke = "var(--red)";
                sw = 2.8;
                dash = "none";
                textFill = "var(--ink)";
              }

              const dfText = `${fmtTime(st?.d)} / ${fmtTime(st?.f)}`;
              const bw = Math.max(44, dfText.length * 6.8 + 10);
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
                      const ny = Math.max(48, Math.min(330, pt.y + dragState.offsetY));
                      onMoveNode(node.id, nx, ny);
                    }
                  }}
                  onPointerUp={() => {
                    if (!dragState || dragState.id !== node.id) return;
                    const wasClick = !dragState.moved;
                    setDragState(null);
                    if (wasClick && node.id !== startId) {
                      onSelectStart(node.id);
                    }
                  }}
                >
                  {(isU || isV) && (
                    <circle
                      r={R + 6}
                      fill="none"
                      stroke={
                        isJustPopped
                          ? "var(--red)"
                          : isJustPushed
                            ? "var(--green)"
                            : isU
                              ? "var(--orange)"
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

                  {/* Discovery / Finish timestamp badge (d / f) */}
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
                    fontSize={10}
                    fontWeight={700}
                    fill="var(--ink)"
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {dfText}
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
                        fill={
                          isJustPopped
                            ? "var(--red)"
                            : isJustPushed
                              ? "var(--green)"
                              : isU
                                ? "var(--orange)"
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
                        fontWeight={700}
                        fill={isU && !isJustPopped && !isJustPushed ? "#232323" : "#FFFFFF"}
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
          DEDICATED DFS CALL STACK & TIMESTAMP VISUALIZER (PUSH / STACK / POP)
         ======================================================================== */}
      <div
        className="shrink-0 border-t-2 px-2 py-1 lg:px-3 lg:py-2 flex flex-col gap-1 lg:gap-1.5"
        style={{
          background: "var(--bg)",
          borderColor: "var(--edge)",
        }}
      >
        {/* Call Stack Header + Clock + Color Key */}
        <div className="flex items-center justify-between gap-1.5 lg:gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 lg:gap-2 text-[10.5px] lg:text-xs font-mono-tabular">
            <span className="font-bold" style={{ color: "var(--ink)" }}>
              <span className="hidden sm:inline">DFS </span>Call Stack
            </span>
            <span style={{ color: "var(--muted)" }} aria-hidden="true">·</span>
            <span
              className="px-1.5 py-0.5 rounded border font-bold text-[10px] lg:text-[11px]"
              style={{
                background: "var(--paper)",
                borderColor: "var(--edge)",
                color: "var(--ink)",
              }}
            >
              time = {step.time}
            </span>
            <span className="hidden sm:inline" style={{ color: "var(--soft)" }}>
              Depth: {step.stack.length}
            </span>
          </div>

          <div
            className="flex items-center gap-2 lg:gap-3 text-[9.5px] lg:text-[11px] font-mono-tabular font-semibold"
            style={{ color: "var(--soft)" }}
          >
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span
                className="w-2.5 h-2.5 rounded-sm border"
                style={{ background: "var(--green)", borderColor: "var(--edge)" }}
              />
              <span>
                Push<span className="hidden sm:inline"> (Visit / Green)</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span
                className="w-2.5 h-2.5 rounded-sm border"
                style={{ background: "var(--orange)", borderColor: "var(--edge)" }}
              />
              <span>Top Frame</span>
            </span>
            <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
              <span
                className="w-2.5 h-2.5 rounded-sm border"
                style={{ background: "var(--red)", borderColor: "var(--edge)" }}
              />
              <span>
                Pop<span className="hidden sm:inline"> (Finish / Red)</span>
              </span>
            </span>
          </div>
        </div>

        {/* 3-Zone Stack Pipeline: [PUSH IN] -> [ BOTTOM ... TOP ] -> [POP OUT] */}
        <div className="flex items-stretch gap-1 lg:gap-2 min-h-[40px] lg:min-h-[54px]">
          {/* ZONE 1: PUSH SLOT (GREEN) */}
          <div
            className="shrink-0 w-[72px] sm:w-[104px] lg:w-[132px] rounded-lg border-2 px-1 py-0.5 lg:px-2 lg:py-1 flex flex-col items-center justify-center transition-colors duration-150"
            style={{
              background: isPushing ? "var(--mint)" : "var(--surface)",
              borderColor: isPushing ? "var(--green)" : "var(--line)",
              borderStyle: isPushing ? "solid" : "dashed",
            }}
          >
            <AnimatePresence mode="wait">
              {isPushing && pushedVertex ? (
                <motion.div
                  key={`push-${pushedVertex}-${step.time}`}
                  initial={{ opacity: 0, x: -12, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center gap-0.5 w-full"
                >
                  <span
                    className="font-mono-tabular text-[8.5px] lg:text-[10px] font-bold tracking-wide flex items-center gap-0.5 lg:gap-1"
                    style={{ color: "var(--green)" }}
                  >
                    <ArrowDownLeft className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                    <span className="sm:hidden">PUSH</span>
                    <span className="hidden sm:inline">PUSHED</span>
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
                      +{pushedVertex}
                    </span>
                    <span
                      className="hidden sm:inline font-mono-tabular text-[10px] lg:text-[11px] font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      d={fmtTime(step.V[pushedVertex]?.d)}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <div
                  className="flex flex-col items-center text-[9px] lg:text-[10px] leading-tight text-center font-mono-tabular"
                  style={{ color: "var(--muted)" }}
                >
                  <span className="flex items-center gap-0.5 lg:gap-1 font-semibold">
                    <ArrowDownLeft className="w-2.5 h-2.5 lg:w-3 lg:h-3" /> Push
                  </span>
                  <span className="hidden sm:inline">Enter DFS-VISIT</span>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* ZONE 2: LIVE RECURSION CALL STACK */}
          <div
            className="flex-1 min-w-0 rounded-lg border-2 px-1.5 lg:px-2.5 py-0.5 lg:py-1 flex items-center gap-1.5 lg:gap-2 overflow-x-auto"
            style={{
              background: "var(--surface)",
              borderColor: step.stack.length > 0 ? "var(--edge)" : "var(--line)",
            }}
          >
            {step.stack.length === 0 ? (
              <div
                className="w-full text-center text-[10px] lg:text-xs font-mono-tabular"
                style={{ color: "var(--soft)" }}
              >
                &empty; (call stack empty)
              </div>
            ) : (
              <div className="flex items-center gap-1 lg:gap-1.5 w-full">
                <span
                  className="shrink-0 font-mono-tabular text-[9px] lg:text-[10px] font-bold pr-1 border-r"
                  style={{ color: "var(--soft)", borderColor: "var(--line)" }}
                >
                  <span className="sm:hidden">B</span>
                  <span className="hidden sm:inline">BASE</span>
                </span>
                <div className="flex items-center gap-1 lg:gap-1.5 flex-1 min-w-0 overflow-x-auto py-0.5">
                  <AnimatePresence initial={false}>
                    {step.stack.map((vId, idx) => {
                      const isTop = idx === step.stack.length - 1;
                      const isNewlyPushed = isPushing && pushedVertex === vId && isTop;
                      const dVal = fmtTime(step.V[vId]?.d);

                      return (
                        <motion.div
                          key={`${vId}-${idx}`}
                          layout
                          initial={{ opacity: 0, x: -16, scale: 0.9 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 16, scale: 0.9 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="shrink-0 rounded-md border-2 px-1.5 py-0.5 lg:px-2 lg:py-1 flex items-center gap-1 lg:gap-1.5 font-mono-tabular"
                          style={{
                            background: isNewlyPushed
                              ? "var(--mint)"
                              : isTop
                                ? "var(--orange-soft)"
                                : "var(--green-soft)",
                            borderColor: isNewlyPushed
                              ? "var(--green)"
                              : isTop
                                ? "var(--orange)"
                                : "var(--green)",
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
                            d={dVal}
                          </span>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
                <span
                  className="shrink-0 font-mono-tabular text-[9px] lg:text-[10px] font-bold pl-1 border-l"
                  style={{ color: "var(--orange)", borderColor: "var(--line)" }}
                >
                  TOP
                </span>
              </div>
            )}
          </div>

          {/* ZONE 3: POP SLOT (RED = FINISHED) */}
          <div
            className="shrink-0 w-[72px] sm:w-[104px] lg:w-[132px] rounded-lg border-2 px-1 py-0.5 lg:px-2 lg:py-1 flex flex-col items-center justify-center transition-colors duration-150"
            style={{
              background: isPopping ? "var(--red-soft)" : "var(--surface)",
              borderColor: isPopping ? "var(--red)" : "var(--line)",
              borderStyle: isPopping ? "solid" : "dashed",
            }}
          >
            <AnimatePresence mode="wait">
              {isPopping && poppedAct ? (
                <motion.div
                  key={`pop-${poppedAct.v}-${poppedAct.f}`}
                  initial={{ opacity: 0, x: -12, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center gap-0.5 w-full"
                >
                  <span
                    className="font-mono-tabular text-[8.5px] lg:text-[10px] font-bold tracking-wide flex items-center gap-0.5 lg:gap-1"
                    style={{ color: "var(--red)" }}
                  >
                    <ArrowUpRight className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                    <span className="sm:hidden">POP</span>
                    <span className="hidden sm:inline">FINISHED</span>
                  </span>
                  <div className="flex items-center gap-1 lg:gap-1.5">
                    <span
                      className="font-mono-tabular text-[10.5px] lg:text-xs font-bold px-1.5 lg:px-2 py-0.5 rounded border"
                      style={{
                        background: "var(--red)",
                        borderColor: "var(--edge)",
                        color: "#FFFFFF",
                      }}
                    >
                      {poppedAct.v}
                    </span>
                    <span
                      className="hidden sm:inline font-mono-tabular text-[10px] lg:text-[11px] font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      {poppedAct.d}/{poppedAct.f}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <div
                  className="flex flex-col items-center text-[9px] lg:text-[10px] leading-tight text-center font-mono-tabular"
                  style={{ color: "var(--muted)" }}
                >
                  <span className="flex items-center gap-0.5 lg:gap-1 font-semibold">
                    Pop <ArrowUpRight className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                  </span>
                  <span className="hidden sm:inline">Done (d/f set)</span>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
