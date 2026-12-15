import React from "react";
import { VisualizerId } from "../algorithms/types";

interface AlgorithmPreviewProps {
  id: VisualizerId;
}

export const AlgorithmPreview: React.FC<AlgorithmPreviewProps> = ({ id }) => {
  if (id === "bfs") {
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-bfs-arr"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--green)" />
          </marker>
        </defs>
        {/* Base edges */}
        <g stroke="var(--muted)" strokeWidth="2" opacity="0.55">
          <line x1="65" y1="45" x2="140" y2="45" />
          <line x1="65" y1="45" x2="65" y2="112" />
          <line x1="140" y1="45" x2="215" y2="45" />
          <line x1="140" y1="45" x2="140" y2="112" />
          <line x1="140" y1="112" x2="215" y2="112" />
          <line x1="215" y1="45" x2="215" y2="112" />
        </g>
        {/* Tree edges */}
        <g stroke="var(--green)" strokeWidth="2.8" markerEnd="url(#prev-bfs-arr)">
          <line x1="123" y1="45" x2="84" y2="45" />
          <line x1="140" y1="62" x2="140" y2="93" />
          <line x1="65" y1="62" x2="65" y2="93" />
          <line x1="157" y1="112" x2="196" y2="112" />
        </g>
        {/* Nodes */}
        {[
          { id: "s", x: 140, y: 45, fill: "var(--black-node)", stroke: "var(--edge)", text: "var(--black-node-ink)" },
          { id: "r", x: 65, y: 45, fill: "var(--blue-soft)", stroke: "var(--blue)", text: "var(--ink)" },
          { id: "w", x: 140, y: 112, fill: "var(--blue-soft)", stroke: "var(--blue)", text: "var(--ink)" },
          { id: "v", x: 65, y: 112, fill: "var(--white-node)", stroke: "var(--edge)", text: "var(--ink)" },
          { id: "t", x: 215, y: 45, fill: "var(--white-node)", stroke: "var(--edge)", text: "var(--ink)" },
          { id: "x", x: 215, y: 112, fill: "var(--mint)", stroke: "var(--green)", text: "var(--ink)" },
        ].map((n) => (
          <g key={n.id} transform={`translate(${n.x},${n.y})`}>
            <circle r="15" fill={n.fill} stroke={n.stroke} strokeWidth="2.2" />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="12"
              fontWeight="700"
              fill={n.text}
            >
              {n.id}
            </text>
          </g>
        ))}
        {/* Mini Queue Strip */}
        <g transform="translate(56, 138)">
          <rect width="168" height="20" rx="5" fill="var(--surface)" stroke="var(--edge)" strokeWidth="1.6" />
          <text x="10" y="10" dominantBaseline="central" className="font-mono-tabular" fontSize="9.5" fontWeight="700" fill="var(--soft)">
            Q:
          </text>
          <rect x="28" y="3" width="28" height="14" rx="3" fill="var(--orange)" stroke="var(--edge)" strokeWidth="1" />
          <text x="42" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9" fontWeight="700" fill="#232323">
            r
          </text>
          <rect x="62" y="3" width="28" height="14" rx="3" fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth="1" />
          <text x="76" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9" fontWeight="700" fill="var(--ink)">
            w
          </text>
          <rect x="96" y="3" width="28" height="14" rx="3" fill="var(--mint)" stroke="var(--green)" strokeWidth="1" />
          <text x="110" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9" fontWeight="700" fill="var(--ink)">
            +x
          </text>
          <text x="148" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8.5" fontWeight="600" fill="var(--muted)">
            FIFO
          </text>
        </g>
      </svg>
    );
  }

  if (id === "dfs") {
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-dfs-arr"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--soft)" />
          </marker>
          <marker
            id="prev-dfs-tree"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--green)" />
          </marker>
          <marker
            id="prev-dfs-back"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--orange)" />
          </marker>
        </defs>
        {/* Base directed edges */}
        <g fill="none" stroke="var(--soft)" strokeWidth="1.8" opacity="0.65" markerEnd="url(#prev-dfs-arr)">
          <line x1="100" y1="36" x2="146" y2="36" />
          <line x1="94" y1="49" x2="152" y2="106" />
          <line x1="56" y1="84" x2="143" y2="112" />
          <line x1="164" y1="50" x2="164" y2="100" />
          <line x1="176" y1="46" x2="195" y2="66" />
          <line x1="196" y1="88" x2="176" y2="106" />
          <line x1="224" y1="36" x2="180" y2="36" />
          <line x1="230" y1="48" x2="214" y2="66" />
          <line x1="240" y1="50" x2="240" y2="100" />
          <line x1="224" y1="116" x2="180" y2="116" />
          <line x1="148" y1="116" x2="102" y2="116" />
        </g>
        {/* Tree edges */}
        <g fill="none" stroke="var(--green)" strokeWidth="2.5" markerEnd="url(#prev-dfs-tree)">
          <line x1="74" y1="46" x2="54" y2="66" />
          <line x1="54" y1="88" x2="72" y2="105" />
        </g>
        {/* Back edge u -> s curved */}
        <path
          d="M 92 103 Q 124 76 96 49"
          fill="none"
          stroke="var(--orange)"
          strokeWidth="2.2"
          strokeDasharray="4 3"
          markerEnd="url(#prev-dfs-back)"
        />
        {/* Nodes (White / Green / Red) */}
        {[
          { id: "s", x: 84, y: 36, fill: "var(--green-soft)", stroke: "var(--green)", df: "1/—" },
          { id: "t", x: 42, y: 78, fill: "var(--green-soft)", stroke: "var(--green)", df: "2/—" },
          { id: "u", x: 84, y: 116, fill: "var(--red-soft)", stroke: "var(--red)", df: "3/4" },
          { id: "w", x: 164, y: 36, fill: "var(--white-node)", stroke: "var(--edge)", df: null },
          { id: "v", x: 164, y: 116, fill: "var(--white-node)", stroke: "var(--edge)", df: null },
          { id: "x", x: 205, y: 78, fill: "var(--white-node)", stroke: "var(--edge)", df: null },
          { id: "y", x: 240, y: 36, fill: "var(--white-node)", stroke: "var(--edge)", df: null },
          { id: "z", x: 240, y: 116, fill: "var(--white-node)", stroke: "var(--edge)", df: null },
        ].map((n) => (
          <g key={n.id} transform={`translate(${n.x},${n.y})`}>
            <circle r="13" fill={n.fill} stroke={n.stroke} strokeWidth="2.2" />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="11"
              fontWeight="700"
              fill="var(--ink)"
            >
              {n.id}
            </text>
            {n.df && (
              <g transform="translate(0, 19)">
                <rect x="-15" y="-6" width="30" height="12" rx="3" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1" />
                <text textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8" fontWeight="700" fill="var(--ink)">
                  {n.df}
                </text>
              </g>
            )}
          </g>
        ))}
        {/* Mini Stack Strip */}
        <g transform="translate(46, 140)">
          <rect width="188" height="18" rx="5" fill="var(--surface)" stroke="var(--edge)" strokeWidth="1.5" />
          <text x="10" y="9" dominantBaseline="central" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--soft)">
            Stack:
          </text>
          <rect x="46" y="3" width="28" height="12" rx="3" fill="var(--green-soft)" stroke="var(--green)" strokeWidth="1" />
          <text x="60" y="9" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--ink)">
            s
          </text>
          <rect x="80" y="3" width="28" height="12" rx="3" fill="var(--orange-soft)" stroke="var(--orange)" strokeWidth="1" />
          <text x="94" y="9" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--ink)">
            t
          </text>
          <text x="150" y="9" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8" fontWeight="700" fill="var(--red)">
            pop u (3/4)
          </text>
        </g>
      </svg>
    );
  }

  if (id === "min-heapify" || id === "max-heapify") {
    const isMin = id === "min-heapify";
    const vals = isMin ? [15, 9, 12, 10, 14, 26] : [4, 14, 10, 8, 7, 9];
    const nodes = [
      { idx: 1, x: 140, y: 26, fill: "var(--orange-soft)", stroke: "var(--orange)" },
      { idx: 2, x: 86, y: 66, fill: "var(--mint)", stroke: "var(--green)" },
      { idx: 3, x: 194, y: 66, fill: "var(--violet-soft)", stroke: "var(--violet)" },
      { idx: 4, x: 56, y: 104, fill: "var(--surface)", stroke: "var(--edge)" },
      { idx: 5, x: 116, y: 104, fill: "var(--surface)", stroke: "var(--edge)" },
      { idx: 6, x: 168, y: 104, fill: "var(--surface)", stroke: "var(--edge)" },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id={`prev-heap-sw-${id}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
          </marker>
        </defs>
        {/* Tree Edges */}
        <line x1="140" y1="26" x2="86" y2="66" stroke="var(--red)" strokeWidth="2.4" markerStart={`url(#prev-heap-sw-${id})`} markerEnd={`url(#prev-heap-sw-${id})`} />
        <line x1="140" y1="26" x2="194" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="56" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="116" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="194" y1="66" x2="168" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        {/* Tree Nodes */}
        {nodes.map((n, k) => (
          <g key={n.idx} transform={`translate(${n.x}, ${n.y})`}>
            <circle r="13" fill={n.fill} stroke={n.stroke} strokeWidth="2.2" />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="10.5"
              fontWeight="700"
              fill="var(--ink)"
            >
              {vals[k]}
            </text>
          </g>
        ))}
        {/* Curved Swap Arc on Array */}
        <path
          d="M 65 135 Q 80 121 95 135"
          fill="none"
          stroke="var(--red)"
          strokeWidth="2"
          markerStart={`url(#prev-heap-sw-${id})`}
          markerEnd={`url(#prev-heap-sw-${id})`}
        />
        {/* 1-based Array Cells */}
        {vals.map((v, k) => {
          const x = 50 + k * 30;
          const isSwap = k === 0 || k === 1;
          return (
            <g key={`arr-${k}`}>
              <text x={x + 15} y={131} textAnchor="middle" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill="var(--soft)">
                {k + 1}
              </text>
              <rect
                x={x}
                y={135}
                width="30"
                height="22"
                fill={k === 0 ? "var(--orange-soft)" : k === 1 ? "var(--mint)" : "var(--surface)"}
                stroke={isSwap ? "var(--red)" : "var(--edge)"}
                strokeWidth={isSwap ? "2" : "1.5"}
              />
              <text
                x={x + 15}
                y={146}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="10"
                fontWeight="700"
                fill="var(--ink)"
              >
                {v}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === "build-heap") {
    const vals = [4, 1, 10, 14, 16, 9, 3];
    const nodes = [
      { idx: 1, x: 140, y: 26, fill: "var(--surface)", stroke: "var(--edge)" },
      { idx: 2, x: 86, y: 66, fill: "var(--orange-soft)", stroke: "var(--orange)" },
      { idx: 3, x: 194, y: 66, fill: "var(--mint)", stroke: "var(--green)" },
      { idx: 4, x: 56, y: 104, fill: "var(--mint)", stroke: "var(--green)" },
      { idx: 5, x: 116, y: 104, fill: "var(--violet-soft)", stroke: "var(--violet)" },
      { idx: 6, x: 168, y: 104, fill: "var(--mint)", stroke: "var(--green)" },
      { idx: 7, x: 222, y: 104, fill: "var(--mint)", stroke: "var(--green)" },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-bh-sw"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
          </marker>
        </defs>
        {/* Top-left mini Max / Min badge */}
        <g transform="translate(8, 8)">
          <rect width="74" height="16" rx="8" fill="var(--surface)" stroke="var(--edge)" strokeWidth="1.3" />
          <rect x="2" y="2" width="35" height="12" rx="6" fill="var(--red)" />
          <text x="19.5" y="8" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill="#FFFFFF">
            Max
          </text>
          <text x="55" y="8" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill="var(--soft)">
            Min
          </text>
        </g>
        {/* Tree Edges */}
        <line x1="140" y1="26" x2="86" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="140" y1="26" x2="194" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="56" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="116" y2="104" stroke="var(--red)" strokeWidth="2.4" markerStart="url(#prev-bh-sw)" markerEnd="url(#prev-bh-sw)" />
        <line x1="194" y1="66" x2="168" y2="104" stroke="var(--green)" strokeWidth="1.8" opacity="0.7" />
        <line x1="194" y1="66" x2="222" y2="104" stroke="var(--green)" strokeWidth="1.8" opacity="0.7" />
        {/* Tree Nodes */}
        {nodes.map((n, k) => (
          <g key={n.idx} transform={`translate(${n.x}, ${n.y})`}>
            <circle r="13" fill={n.fill} stroke={n.stroke} strokeWidth="2.2" />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="10.5"
              fontWeight="700"
              fill="var(--ink)"
            >
              {vals[k]}
            </text>
          </g>
        ))}
        {/* Curved Swap Arc on Array between A[2] and A[5] */}
        <path
          d="M 80 135 Q 125 120 170 135"
          fill="none"
          stroke="var(--red)"
          strokeWidth="2"
          markerStart="url(#prev-bh-sw)"
          markerEnd="url(#prev-bh-sw)"
        />
        {/* 1-based Array Cells: Internal (1..3) | Leaves (4..7) */}
        {vals.map((v, k) => {
          const x = 35 + k * 30;
          const isLeaf = k >= 3;
          const isI = k === 1;
          const isChild = k === 4;
          return (
            <g key={`bh-arr-${k}`}>
              <text x={x + 15} y={130} textAnchor="middle" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill={isLeaf ? "var(--green)" : isI ? "var(--orange)" : "var(--soft)"}>
                {k + 1}
              </text>
              <rect
                x={x}
                y={135}
                width="30"
                height="22"
                fill={
                  isI
                    ? "var(--orange-soft)"
                    : isChild
                      ? "var(--violet-soft)"
                      : isLeaf
                        ? "var(--mint)"
                        : "var(--surface)"
                }
                stroke={
                  isI || isChild
                    ? "var(--red)"
                    : isLeaf
                      ? "var(--green)"
                      : "var(--edge)"
                }
                strokeWidth={isI || isChild || isLeaf ? "1.9" : "1.5"}
              />
              <text
                x={x + 15}
                y={146}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="10"
                fontWeight="700"
                fill="var(--ink)"
              >
                {v}
              </text>
            </g>
          );
        })}
        {/* Internal | Leaves divider */}
        <line x1="125" y1="131" x2="125" y2="160" stroke="var(--green)" strokeWidth="2.2" strokeDasharray="3 2" />
      </svg>
    );
  }

  if (id === "heap-ops") {
    const vals = [16, 14, 10, 8, 7, 9, 15];
    const nodes = [
      { idx: 1, x: 140, y: 26, fill: "var(--surface)", stroke: "var(--edge)", isNew: false },
      { idx: 2, x: 86, y: 66, fill: "var(--surface)", stroke: "var(--edge)", isNew: false },
      { idx: 3, x: 194, y: 66, fill: "var(--violet-soft)", stroke: "var(--violet)", isNew: false },
      { idx: 4, x: 56, y: 104, fill: "var(--surface)", stroke: "var(--edge)", isNew: false },
      { idx: 5, x: 116, y: 104, fill: "var(--surface)", stroke: "var(--edge)", isNew: false },
      { idx: 6, x: 168, y: 104, fill: "var(--surface)", stroke: "var(--edge)", isNew: false },
      { idx: 7, x: 222, y: 104, fill: "var(--mint)", stroke: "var(--green)", isNew: true },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-ho-sw"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
          </marker>
        </defs>
        {/* Top-left mini +Add / -Del pill */}
        <g transform="translate(8, 8)">
          <rect width="78" height="16" rx="8" fill="var(--surface)" stroke="var(--edge)" strokeWidth="1.3" />
          <rect x="2" y="2" width="37" height="12" rx="6" fill="var(--green)" />
          <text x="20.5" y="8" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill="#FFFFFF">
            +Add
          </text>
          <text x="58" y="8" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill="var(--soft)">
            -Del
          </text>
        </g>
        {/* Edges */}
        <line x1="140" y1="26" x2="86" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="140" y1="26" x2="194" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="56" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="116" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="194" y1="66" x2="168" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="194" y1="66" x2="222" y2="104" stroke="var(--red)" strokeWidth="2.4" strokeDasharray="4 2" markerStart="url(#prev-ho-sw)" markerEnd="url(#prev-ho-sw)" />
        {/* Nodes */}
        {nodes.map((n, k) => (
          <g key={n.idx} transform={`translate(${n.x}, ${n.y})`}>
            <circle
              r="13"
              fill={n.fill}
              stroke={n.stroke}
              strokeWidth="2.2"
              strokeDasharray={n.isNew ? "4 2" : undefined}
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="10.5"
              fontWeight="700"
              fill="var(--ink)"
            >
              {vals[k]}
            </text>
          </g>
        ))}
        {/* Curved Bubble-Up Arc on Array from A[7] to A[3] */}
        <path
          d="M 230 135 Q 170 119 110 135"
          fill="none"
          stroke="var(--red)"
          strokeWidth="2"
          markerStart="url(#prev-ho-sw)"
          markerEnd="url(#prev-ho-sw)"
        />
        {/* 1-based Array Cells */}
        {vals.map((v, k) => {
          const x = 35 + k * 30;
          const isNew = k === 6;
          const isParent = k === 2;
          return (
            <g key={`ho-arr-${k}`}>
              <text x={x + 15} y={130} textAnchor="middle" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill={isNew ? "var(--green)" : "var(--soft)"}>
                {k + 1}
              </text>
              <rect
                x={x}
                y={135}
                width="30"
                height="22"
                fill={isNew ? "var(--mint)" : isParent ? "var(--violet-soft)" : "var(--surface)"}
                stroke={isNew ? "var(--green)" : isParent ? "var(--violet)" : "var(--edge)"}
                strokeWidth={isNew || isParent ? "2" : "1.5"}
                strokeDasharray={isNew ? "3 2" : undefined}
              />
              <text
                x={x + 15}
                y={146}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="10"
                fontWeight="700"
                fill="var(--ink)"
              >
                {v}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === "extract-max") {
    const vals = [1, 14, 10, 8, 7, 9, 3];
    const nodes = [
      { idx: 1, x: 140, y: 28, fill: "var(--orange-soft)", stroke: "var(--orange)", dropped: false },
      { idx: 2, x: 86, y: 66, fill: "var(--surface)", stroke: "var(--edge)", dropped: false },
      { idx: 3, x: 194, y: 66, fill: "var(--surface)", stroke: "var(--edge)", dropped: false },
      { idx: 4, x: 56, y: 104, fill: "var(--surface)", stroke: "var(--edge)", dropped: false },
      { idx: 5, x: 116, y: 104, fill: "var(--surface)", stroke: "var(--edge)", dropped: false },
      { idx: 6, x: 168, y: 104, fill: "var(--surface)", stroke: "var(--edge)", dropped: false },
      { idx: 7, x: 222, y: 104, fill: "var(--bg)", stroke: "var(--muted)", dropped: true },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-em-pop"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--green)" />
          </marker>
          <marker
            id="prev-em-mv"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--blue)" />
          </marker>
        </defs>
        {/* Edges */}
        <line x1="140" y1="28" x2="86" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="140" y1="28" x2="194" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="56" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="116" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="194" y1="66" x2="168" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="194" y1="66" x2="222" y2="104" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.35" />
        {/* Popped Max Node 16 top-right */}
        <path d="M 155 24 Q 202 8 225 22" fill="none" stroke="var(--green)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#prev-em-pop)" />
        <g transform="translate(242, 26)">
          <circle r="13" fill="var(--mint)" stroke="var(--green)" strokeWidth="2.2" />
          <text textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink)">
            16
          </text>
        </g>
        {/* Move last leaf -> root arrow */}
        <path d="M 222 90 Q 238 45 156 31" fill="none" stroke="var(--blue)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#prev-em-mv)" />
        {/* Nodes */}
        {nodes.map((n, k) => (
          <g key={n.idx} transform={`translate(${n.x}, ${n.y})`} opacity={n.dropped ? 0.35 : 1}>
            <circle r="13" fill={n.fill} stroke={n.stroke} strokeWidth="2" strokeDasharray={n.dropped ? "3 2" : undefined} />
            <text textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10.5" fontWeight="700" fill={n.dropped ? "var(--muted)" : "var(--ink)"}>
              {vals[k]}
            </text>
          </g>
        ))}
        {/* Array */}
        {[14, 8, 10, 4, 7, 9].map((v, k) => {
          const x = 50 + k * 30;
          return (
            <g key={`em-arr-${k}`}>
              <text x={x + 15} y={131} textAnchor="middle" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill="var(--soft)">
                {k + 1}
              </text>
              <rect x={x} y={135} width="30" height="22" fill={k === 0 ? "var(--orange-soft)" : "var(--surface)"} stroke={k === 0 ? "var(--orange)" : "var(--edge)"} strokeWidth="1.6" />
              <text x={x + 15} y={146} textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink)">
                {v}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === "increase-key") {
    const vals = [16, 14, 10, 15, 7, 9, 8];
    const nodes = [
      { idx: 1, x: 140, y: 26, fill: "var(--surface)", stroke: "var(--edge)" },
      { idx: 2, x: 86, y: 66, fill: "var(--violet-soft)", stroke: "var(--violet)" },
      { idx: 3, x: 194, y: 66, fill: "var(--surface)", stroke: "var(--edge)" },
      { idx: 4, x: 56, y: 104, fill: "var(--orange-soft)", stroke: "var(--orange)" },
      { idx: 5, x: 116, y: 104, fill: "var(--surface)", stroke: "var(--edge)" },
      { idx: 6, x: 168, y: 104, fill: "var(--surface)", stroke: "var(--edge)" },
      { idx: 7, x: 222, y: 104, fill: "var(--mint)", stroke: "var(--green)" },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-ik-sw"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
          </marker>
        </defs>
        {/* Edges */}
        <line x1="140" y1="26" x2="86" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="140" y1="26" x2="194" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="56" y2="104" stroke="var(--red)" strokeWidth="2.4" markerStart="url(#prev-ik-sw)" markerEnd="url(#prev-ik-sw)" />
        <line x1="86" y1="66" x2="116" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="194" y1="66" x2="168" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="194" y1="66" x2="222" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        {/* Nodes */}
        {nodes.map((n, k) => (
          <g key={n.idx} transform={`translate(${n.x}, ${n.y})`}>
            <circle r="13" fill={n.fill} stroke={n.stroke} strokeWidth="2.2" />
            <text textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10.5" fontWeight="700" fill="var(--ink)">
              {vals[k]}
            </text>
          </g>
        ))}
        {/* Curved Swap Arc on Array between A[2] and A[4] */}
        <path d="M 80 135 Q 110 120 140 135" fill="none" stroke="var(--red)" strokeWidth="2" markerStart="url(#prev-ik-sw)" markerEnd="url(#prev-ik-sw)" />
        {/* Array */}
        {vals.map((v, k) => {
          const x = 35 + k * 30;
          const isI = k === 3;
          const isP = k === 1;
          return (
            <g key={`ik-arr-${k}`}>
              <text x={x + 15} y={130} textAnchor="middle" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill={isI ? "var(--orange)" : "var(--soft)"}>
                {k + 1}
              </text>
              <rect
                x={x}
                y={135}
                width="30"
                height="22"
                fill={isI ? "var(--orange-soft)" : isP ? "var(--violet-soft)" : "var(--surface)"}
                stroke={isI || isP ? "var(--red)" : "var(--edge)"}
                strokeWidth={isI || isP ? "2" : "1.5"}
              />
              <text x={x + 15} y={146} textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink)">
                {v}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === "heapsort") {
    const vals = [14, 10, 8, 7, 4, 16];
    const nodes = [
      { idx: 1, x: 140, y: 26, fill: "var(--orange-soft)", stroke: "var(--orange)", sorted: false },
      { idx: 2, x: 86, y: 66, fill: "var(--violet-soft)", stroke: "var(--violet)", sorted: false },
      { idx: 3, x: 194, y: 66, fill: "var(--surface)", stroke: "var(--edge)", sorted: false },
      { idx: 4, x: 56, y: 104, fill: "var(--surface)", stroke: "var(--edge)", sorted: false },
      { idx: 5, x: 116, y: 104, fill: "var(--blue-soft)", stroke: "var(--blue)", sorted: false },
      { idx: 6, x: 174, y: 104, fill: "var(--mint)", stroke: "var(--green)", sorted: true },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-hs-sw"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
          </marker>
        </defs>
        {/* Tree Edges */}
        <line x1="140" y1="26" x2="86" y2="66" stroke="var(--violet)" strokeWidth="2.2" />
        <line x1="140" y1="26" x2="194" y2="66" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="56" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="86" y1="66" x2="116" y2="104" stroke="var(--edge)" strokeWidth="1.8" opacity="0.55" />
        <line x1="194" y1="66" x2="174" y2="104" stroke="var(--muted)" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.4" />
        {/* Tree Nodes */}
        {nodes.map((n, k) => (
          <g key={n.idx} transform={`translate(${n.x}, ${n.y})`} opacity={n.sorted ? 0.85 : 1}>
            <circle
              r="13"
              fill={n.fill}
              stroke={n.stroke}
              strokeWidth="2.2"
              strokeDasharray={n.sorted ? "3 2" : undefined}
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="10.5"
              fontWeight="700"
              fill="var(--ink)"
            >
              {vals[k]}
            </text>
          </g>
        ))}
        {/* Curved Swap Arc from A[1] to A[5] */}
        <path
          d="M 65 135 Q 125 117 185 135"
          fill="none"
          stroke="var(--red)"
          strokeWidth="2"
          markerStart="url(#prev-hs-sw)"
          markerEnd="url(#prev-hs-sw)"
        />
        {/* 1-based Array Cells: Active Heap (1..5) + Sorted Tail (6) */}
        {vals.map((v, k) => {
          const x = 50 + k * 30;
          const isSorted = k === 5;
          const isRoot = k === 0;
          const isTarget = k === 4;
          return (
            <g key={`hs-arr-${k}`}>
              <text x={x + 15} y={130} textAnchor="middle" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill={isSorted ? "var(--green)" : "var(--soft)"}>
                {k + 1}
              </text>
              <rect
                x={x}
                y={135}
                width="30"
                height="22"
                fill={
                  isSorted
                    ? "var(--mint)"
                    : isRoot
                      ? "var(--orange-soft)"
                      : isTarget
                        ? "var(--blue-soft)"
                        : "var(--surface)"
                }
                stroke={
                  isSorted
                    ? "var(--green)"
                    : isRoot || isTarget
                      ? "var(--red)"
                      : "var(--edge)"
                }
                strokeWidth={isSorted || isRoot || isTarget ? "2" : "1.5"}
              />
              <text
                x={x + 15}
                y={146}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="10"
                fontWeight="700"
                fill="var(--ink)"
              >
                {v}
              </text>
            </g>
          );
        })}
        {/* Divider between active heap and sorted element */}
        <line x1="200" y1="131" x2="200" y2="160" stroke="var(--green)" strokeWidth="2.4" strokeDasharray="3 2" />
      </svg>
    );
  }

  if (id === "bst") {
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Edges */}
        <line x1="140" y1="30" x2="90" y2="74" stroke="var(--red)" strokeWidth="2.8" strokeDasharray="5 3" />
        <line x1="140" y1="30" x2="195" y2="74" stroke="var(--blue)" strokeWidth="2.4" />
        <line x1="90" y1="74" x2="60" y2="122" stroke="var(--blue)" strokeWidth="2.4" />
        <line x1="90" y1="74" x2="128" y2="122" stroke="var(--green)" strokeWidth="2.8" />
        <line x1="195" y1="74" x2="172" y2="122" stroke="var(--blue)" strokeWidth="2.4" />
        <line x1="195" y1="74" x2="225" y2="122" stroke="var(--blue)" strokeWidth="2.4" />
        {/* Cut marker */}
        <text x="112" y="55" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--red)">
          &#10005;
        </text>
        {/* Nodes */}
        {[
          { lbl: "p", x: 140, y: 30, fill: "var(--surface)", stroke: "var(--blue)" },
          { lbl: "u", x: 90, y: 74, fill: "var(--red-soft)", stroke: "var(--red)" },
          { lbl: "r", x: 195, y: 74, fill: "var(--surface)", stroke: "var(--blue)" },
          { lbl: "l", x: 60, y: 122, fill: "var(--surface)", stroke: "var(--blue)" },
          { lbl: "y", x: 128, y: 122, fill: "var(--violet-soft)", stroke: "var(--violet)" },
          { lbl: "x", x: 172, y: 122, fill: "var(--surface)", stroke: "var(--blue)" },
          { lbl: "z", x: 225, y: 122, fill: "var(--surface)", stroke: "var(--blue)" },
        ].map((n) => (
          <g key={n.lbl} transform={`translate(${n.x},${n.y})`}>
            <circle r="15" fill={n.fill} stroke={n.stroke} strokeWidth="2.6" />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="13"
              fontStyle="italic"
              fontWeight="700"
              fill="var(--ink)"
            >
              {n.lbl}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === "reverse-ll") {
    const vals = [15, 5, 10, 32, 12];
    const xs = [20, 72, 124, 176, 228];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker id="prev-ll-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M2 1L8 5L2 9" fill="none" stroke="var(--soft)" strokeWidth="2" />
          </marker>
          <marker id="prev-ll-gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M2 1L8 5L2 9" fill="none" stroke="var(--green)" strokeWidth="2" />
          </marker>
        </defs>
        <text x="92" y="34" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--orange)">
          head
        </text>
        <text x="246" y="34" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--green)">
          newHead
        </text>
        {/* Forward pointers */}
        <line x1="56" y1="62" x2="70" y2="62" stroke="var(--soft)" strokeWidth="2" markerEnd="url(#prev-ll-g)" />
        <line x1="108" y1="62" x2="122" y2="62" stroke="var(--soft)" strokeWidth="2" markerEnd="url(#prev-ll-g)" />
        {/* Cut pointer */}
        <line x1="160" y1="62" x2="174" y2="62" stroke="var(--red)" strokeWidth="1.8" strokeDasharray="3 2" />
        {/* Reversed curved pointers */}
        <path d="M 184 82 C 184 108 152 108 152 84" fill="none" stroke="var(--green)" strokeWidth="2.4" markerEnd="url(#prev-ll-gr)" />
        <path d="M 236 82 C 236 108 204 108 204 84" fill="none" stroke="var(--green)" strokeWidth="2.4" markerEnd="url(#prev-ll-gr)" />
        {vals.map((v, i) => {
          const isHead = i === 1;
          const isRev = i >= 2;
          return (
            <g key={v}>
              <rect
                x={xs[i]}
                y={46}
                width={36}
                height={34}
                rx={6}
                fill={isHead ? "var(--orange-soft)" : isRev ? "var(--green-soft)" : "var(--surface)"}
                stroke={isHead ? "var(--orange)" : isRev ? "var(--green)" : "var(--edge)"}
                strokeWidth="2"
              />
              <text
                x={xs[i] + 18}
                y={63}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="11.5"
                fontWeight="700"
                fill="var(--ink)"
              >
                {v}
              </text>
            </g>
          );
        })}
        {/* Mini Call Stack pills */}
        <g transform="translate(32, 128)">
          <rect x="0" y="0" width="66" height="18" rx="9" fill="var(--surface)" stroke="var(--edge)" strokeWidth="1.4" />
          <text x="33" y="9" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8.5" fontWeight="600" fill="var(--soft)">
            rev(15)
          </text>
          <rect x="74" y="0" width="66" height="18" rx="9" fill="var(--orange-soft)" stroke="var(--orange)" strokeWidth="1.4" />
          <text x="107" y="9" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--ink)">
            rev(5)
          </text>
          <rect x="148" y="0" width="68" height="18" rx="9" fill="var(--green-soft)" stroke="var(--green)" strokeWidth="1.4" />
          <text x="182" y="9" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--ink)">
            rev(10)
          </text>
        </g>
      </svg>
    );
  }

  if (id === "insertion-sort") {
    const vals = [2, 4, 5, 6, 1, 3];
    const barHeights = [26, 46, 56, 68, 16, 36];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-is-shift"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--blue)" />
          </marker>
        </defs>
        {/* Floating key = 4 badge above gap at index 2 */}
        <g transform="translate(97, 22)">
          <rect x="-24" y="-11" width="48" height="22" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" strokeWidth="2" />
          <text textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9.5" fontWeight="700" fill="var(--ink)">
            key: 4
          </text>
          <line x1="0" y1="12" x2="0" y2="21" stroke="var(--orange)" strokeWidth="1.6" strokeDasharray="3 2" />
        </g>
        {/* Blue shift arrow from A[2] -> A[3] */}
        <path
          d="M 102 68 Q 116 54 130 68"
          fill="none"
          stroke="var(--blue)"
          strokeWidth="2.2"
          markerEnd="url(#prev-is-shift)"
        />
        {/* Bars + Array cells */}
        {vals.map((v, k) => {
          const x = 35 + k * 34;
          const cx = x + 17;
          const isGap = k === 1;
          const isShiftDst = k === 2;
          const isSorted = k <= 2;
          const h = isGap ? 18 : barHeights[k];
          const fill = isGap
            ? "var(--bg)"
            : isShiftDst
              ? "var(--blue-soft)"
              : isSorted
                ? "var(--mint)"
                : "var(--surface)";
          const stroke = isGap
            ? "var(--orange)"
            : isShiftDst
              ? "var(--blue)"
              : isSorted
                ? "var(--green)"
                : "var(--edge)";
          return (
            <g key={`prev-is-${k}`}>
              <rect
                x={x + 4}
                y={114 - h}
                width="26"
                height={h}
                rx="4"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.8"
                strokeDasharray={isGap ? "4 2" : undefined}
              />
              <rect
                x={x}
                y={122}
                width="34"
                height="22"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.7"
                strokeDasharray={isGap ? "3 2" : undefined}
              />
              <text
                x={cx}
                y={133}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="10.5"
                fontWeight="700"
                fill={isGap ? "var(--orange)" : "var(--ink)"}
              >
                {isGap ? "?" : v}
              </text>
              <text
                x={cx}
                y={154}
                textAnchor="middle"
                className="font-mono-tabular"
                fontSize="8"
                fontWeight="700"
                fill="var(--soft)"
              >
                {k + 1}
              </text>
            </g>
          );
        })}
        {/* Sorted subarray green dashed boundary */}
        <line x1="137" y1="42" x2="137" y2="148" stroke="var(--green)" strokeWidth="2.2" strokeDasharray="4 2" />
      </svg>
    );
  }

  if (id === "quick-sort") {
    const vals = [2, 1, 3, 8, 7, 4];
    const barHeights = [26, 18, 36, 68, 58, 44];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="prev-qs-sw"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--red)" />
          </marker>
        </defs>
        {/* Floating Pivot Badge above A[6] = 4 */}
        <g transform="translate(222, 20)">
          <rect x="-32" y="-10" width="64" height="20" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" strokeWidth="1.8" />
          <text textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9" fontWeight="700" fill="var(--ink)">
            pivot x=4
          </text>
        </g>
        {/* Blue Lomuto boundary between A[3] (<=x) and A[4] (>x) */}
        <line x1="137" y1="34" x2="137" y2="148" stroke="var(--blue)" strokeWidth="2.2" strokeDasharray="4 2" />
        {/* Red swap arc between A[4] and A[6] */}
        <path
          d="M 154 42 Q 188 26 222 42"
          fill="none"
          stroke="var(--red)"
          strokeWidth="2"
          markerStart="url(#prev-qs-sw)"
          markerEnd="url(#prev-qs-sw)"
        />
        {/* Bars + Array cells */}
        {vals.map((v, k) => {
          const x = 35 + k * 34;
          const cx = x + 17;
          const isLeq = k <= 2;
          const isPivot = k === 5;
          const h = barHeights[k];
          const fill = isPivot
            ? "var(--orange-soft)"
            : isLeq
              ? "var(--blue-soft)"
              : "var(--violet-soft)";
          const stroke = isPivot
            ? "var(--orange)"
            : isLeq
              ? "var(--blue)"
              : "var(--violet)";
          return (
            <g key={`prev-qs-${k}`}>
              <rect
                x={x + 4}
                y={114 - h}
                width="26"
                height={h}
                rx="4"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.8"
              />
              <rect
                x={x}
                y={122}
                width="34"
                height="22"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.7"
              />
              <text
                x={cx}
                y={133}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="10.5"
                fontWeight="700"
                fill="var(--ink)"
              >
                {v}
              </text>
              <text
                x={cx}
                y={154}
                textAnchor="middle"
                className="font-mono-tabular"
                fontSize="8"
                fontWeight="700"
                fill={isPivot ? "var(--orange)" : isLeq ? "var(--blue)" : "var(--violet)"}
              >
                {k + 1}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === "matrix-chain") {
    const cells = [
      ["0", "120", "88", "158"],
      ["·", "0", "48", "104"],
      ["·", "·", "0", "84"],
      ["·", "·", "·", "0"],
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Top Matrix Split: (A1 A2) | A3 A4 */}
        <g transform="translate(28, 12)">
          <rect x="0" y="0" width="46" height="32" rx="6" fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth="1.8" />
          <text x="23" y="13" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink)">
            A₁
          </text>
          <text x="23" y="25" textAnchor="middle" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--blue)">
            5×4
          </text>

          <rect x="54" y="0" width="46" height="32" rx="6" fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth="1.8" />
          <text x="77" y="13" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink)">
            A₂
          </text>
          <text x="77" y="25" textAnchor="middle" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--blue)">
            4×6
          </text>

          {/* Split bar k */}
          <rect x="107" y="4" width="12" height="24" rx="4" fill="var(--orange)" stroke="var(--edge)" strokeWidth="1.4" />
          <text x="113" y="16" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9.5" fontWeight="800" fill="#181818">
            k
          </text>

          <rect x="126" y="0" width="46" height="32" rx="6" fill="var(--violet-soft)" stroke="var(--violet)" strokeWidth="1.8" />
          <text x="149" y="13" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink)">
            A₃
          </text>
          <text x="149" y="25" textAnchor="middle" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--violet)">
            6×2
          </text>

          <rect x="180" y="0" width="46" height="32" rx="6" fill="var(--violet-soft)" stroke="var(--violet)" strokeWidth="1.8" />
          <text x="203" y="13" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink)">
            A₄
          </text>
          <text x="203" y="25" textAnchor="middle" className="font-mono-tabular" fontSize="8.5" fontWeight="700" fill="var(--violet)">
            2×7
          </text>
        </g>

        {/* Bottom 4x4 DP Table m[i,j] */}
        <g transform="translate(64, 56)">
          {cells.map((row, r) =>
            row.map((val, c) => {
              const isLower = r > c;
              const isTarget = r === 0 && c === 3;
              const isLeft = r === 0 && c === 1;
              const isRight = r === 2 && c === 3;
              const fill = isLower
                ? "transparent"
                : isTarget
                  ? "var(--mint)"
                  : isLeft
                    ? "var(--blue-soft)"
                    : isRight
                      ? "var(--violet-soft)"
                      : "var(--surface)";
              const stroke = isLower
                ? "transparent"
                : isTarget
                  ? "var(--green)"
                  : isLeft
                    ? "var(--blue)"
                    : isRight
                      ? "var(--violet)"
                      : "var(--edge)";
              return (
                <g key={`${r}-${c}`} transform={`translate(${c * 38}, ${r * 24})`}>
                  <rect
                    width="34"
                    height="20"
                    rx="4"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isTarget || isLeft || isRight ? "1.8" : "1.2"}
                  />
                  <text
                    x="17"
                    y="10"
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono-tabular"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={isLower ? "var(--muted)" : "var(--ink)"}
                  >
                    {val}
                  </text>
                </g>
              );
            })
          )}
        </g>
      </svg>
    );
  }

  if (id === "lcs") {
    const colHdrs = ["ε", "A", "C", "B"];
    const rowHdrs = ["ε", "A", "B", "C"];
    const grid = [
      ["0", "0", "0", "0"],
      ["0", "↖1", "←1", "←1"],
      ["0", "↑1", "↑1", "↖2"],
      ["0", "↑1", "↖2", "←2"],
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Top sequence pills */}
        <g transform="translate(34, 12)">
          <text x="0" y="13" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--soft)">
            X:
          </text>
          {["A", "B", "C"].map((ch, idx) => (
            <g key={`x-${idx}`} transform={`translate(${18 + idx * 24}, 0)`}>
              <rect
                width="20"
                height="20"
                rx="4"
                fill={idx !== 1 ? "var(--mint)" : "var(--surface)"}
                stroke={idx !== 1 ? "var(--green)" : "var(--edge)"}
                strokeWidth="1.5"
              />
              <text x="10" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10" fontWeight="800" fill="var(--ink)">
                {ch}
              </text>
            </g>
          ))}

          <text x="112" y="13" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--soft)">
            Y:
          </text>
          {["A", "C", "B"].map((ch, idx) => (
            <g key={`y-${idx}`} transform={`translate(${130 + idx * 24}, 0)`}>
              <rect
                width="20"
                height="20"
                rx="4"
                fill={idx !== 2 ? "var(--mint)" : "var(--surface)"}
                stroke={idx !== 2 ? "var(--green)" : "var(--edge)"}
                strokeWidth="1.5"
              />
              <text x="10" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10" fontWeight="800" fill="var(--ink)">
                {ch}
              </text>
            </g>
          ))}
        </g>

        {/* Mini 4x4 LCS DP table */}
        <g transform="translate(52, 44)">
          {colHdrs.map((ch, c) => (
            <text
              key={`ch-${c}`}
              x={22 + c * 42 + 18}
              y="10"
              textAnchor="middle"
              className="font-mono-tabular"
              fontSize="9.5"
              fontWeight="800"
              fill="var(--soft)"
            >
              {ch}
            </text>
          ))}
          {grid.map((row, r) => (
            <g key={`row-${r}`} transform={`translate(0, ${16 + r * 24})`}>
              <text
                x="10"
                y="10"
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="9.5"
                fontWeight="800"
                fill="var(--soft)"
              >
                {rowHdrs[r]}
              </text>
              {row.map((cell, c) => {
                const isMatch = (r === 1 && c === 1) || (r === 3 && c === 2);
                const isBack = r === 3 && c === 3;
                const fill = isMatch
                  ? "var(--mint)"
                  : isBack
                    ? "var(--paper)"
                    : r === 0 || c === 0
                      ? "var(--hover)"
                      : "var(--surface)";
                const stroke = isMatch
                  ? "var(--green)"
                  : isBack
                    ? "var(--orange)"
                    : "var(--edge)";
                return (
                  <g key={`c-${r}-${c}`} transform={`translate(${22 + c * 42}, 0)`}>
                    <rect
                      width="36"
                      height="20"
                      rx="4"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isMatch || isBack ? "1.7" : "1.2"}
                    />
                    <text
                      x="18"
                      y="10"
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--ink)"
                    >
                      {cell}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (id === "sequence-alignment") {
    const xCols = ["S", "T", "–", "O", "P"];
    const yCols = ["–", "T", "O", "P", "S"];
    const miniGrid = [
      ["0", "2", "4", "6"],
      ["2", "3", "4", "6"],
      ["4", "2", "4", "6"],
      ["6", "4", "2", "4"],
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Aligned character stacks with gap */}
        {xCols.map((xc, idx) => {
          const yc = yCols[idx];
          const isMatch = xc === yc;
          const isGap = xc === "–" || yc === "–";
          const fill = isMatch
            ? "var(--mint)"
            : isGap
              ? "var(--blue-soft)"
              : "var(--paper)";
          const stroke = isMatch
            ? "var(--green)"
            : isGap
              ? "var(--blue)"
              : "var(--orange)";
          return (
            <g key={`sa-${idx}`} transform={`translate(${54 + idx * 36}, 14)`}>
              <rect
                width="28"
                height="34"
                rx="5"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.6"
              />
              <text
                x="14"
                y="10"
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="10"
                fontWeight="800"
                fill="var(--ink)"
              >
                {xc}
              </text>
              <line
                x1="6"
                y1="17"
                x2="22"
                y2="17"
                stroke={stroke}
                strokeWidth="1"
                opacity="0.45"
              />
              <text
                x="14"
                y="25"
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="10"
                fontWeight="800"
                fill="var(--ink)"
              >
                {yc}
              </text>
            </g>
          );
        })}

        {/* Mini DP cost table M[i,j] */}
        <g transform="translate(46, 58)">
          {miniGrid.map((row, r) => (
            <g key={`sar-${r}`} transform={`translate(0, ${r * 24})`}>
              {row.map((val, c) => {
                const isDiagMatch =
                  (r === 2 && c === 1) || (r === 3 && c === 2);
                const isCornerGap = (r === 1 && c === 0) || (r === 3 && c === 3);
                const fill = isDiagMatch
                  ? "var(--mint)"
                  : isCornerGap
                    ? "var(--blue-soft)"
                    : r === 0 || c === 0
                      ? "var(--hover)"
                      : "var(--surface)";
                const stroke = isDiagMatch
                  ? "var(--green)"
                  : isCornerGap
                    ? "var(--blue)"
                    : "var(--edge)";
                return (
                  <g key={`sac-${r}-${c}`} transform={`translate(${14 + c * 42}, 0)`}>
                    <rect
                      width="36"
                      height="20"
                      rx="4"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isDiagMatch || isCornerGap ? "1.7" : "1.2"}
                    />
                    <text
                      x="18"
                      y="10"
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--ink)"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (id === "knapsack-01") {
    const weights = [2, 1, 3, 2];
    const values = [12, 10, 20, 15];
    const pickedCols = [false, true, true, true];
    const grid = [
      ["0", "0", "0", "0"],
      ["0", "0", "12", "12"],
      ["0", "10", "12", "22"],
      ["0", "10", "15", "30"],
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Two stacked arrays: w[] directly over v[] */}
        <g transform="translate(36, 10)">
          <text
            x="24"
            y="10"
            textAnchor="end"
            dominantBaseline="central"
            className="font-mono-tabular"
            fontSize="9"
            fontWeight="800"
            fill="var(--blue)"
          >
            w[]
          </text>
          <text
            x="24"
            y="29"
            textAnchor="end"
            dominantBaseline="central"
            className="font-mono-tabular"
            fontSize="9"
            fontWeight="800"
            fill="var(--green)"
          >
            v[]
          </text>
          {weights.map((wt, idx) => {
            const picked = pickedCols[idx];
            const fill = picked ? "var(--mint)" : "var(--surface)";
            const stroke = picked ? "var(--green)" : "var(--edge)";
            return (
              <g key={`k-arr-${idx}`} transform={`translate(${32 + idx * 42}, 0)`}>
                <rect
                  x="0"
                  y="1"
                  width="38"
                  height="18"
                  rx="3"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={picked ? "1.6" : "1.2"}
                />
                <text
                  x="19"
                  y="10"
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize="9"
                  fontWeight="800"
                  fill="var(--ink)"
                >
                  {wt}
                </text>
                <rect
                  x="0"
                  y="20"
                  width="38"
                  height="18"
                  rx="3"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={picked ? "1.6" : "1.2"}
                />
                <text
                  x="19"
                  y="29"
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-tabular"
                  fontSize="9"
                  fontWeight="800"
                  fill="var(--ink)"
                >
                  {values[idx]}
                </text>
              </g>
            );
          })}
        </g>

        {/* Mini DP Table M[i,w] */}
        <g transform="translate(52, 58)">
          {grid.map((row, r) => (
            <g key={`kr-${r}`} transform={`translate(0, ${r * 24})`}>
              {row.map((val, c) => {
                const isPicked =
                  (r === 2 && c === 1) ||
                  (r === 3 && c === 3);
                const isActive = r === 3 && c === 2;
                const fill = isPicked
                  ? "var(--mint)"
                  : isActive
                    ? "var(--paper)"
                    : r === 0
                      ? "var(--hover)"
                      : "var(--surface)";
                const stroke = isPicked
                  ? "var(--green)"
                  : isActive
                    ? "var(--orange)"
                    : "var(--edge)";
                return (
                  <g key={`kc-${r}-${c}`} transform={`translate(${c * 45}, 0)`}>
                    <rect
                      width="40"
                      height="20"
                      rx="4"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isPicked || isActive ? "1.7" : "1.2"}
                    />
                    <text
                      x="20"
                      y="10"
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-mono-tabular"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--ink)"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (id === "activity-selection") {
    const bars = [
      { y: 20, x: 24, w: 62, picked: true, label: "a₁" },
      { y: 44, x: 54, w: 58, picked: false, label: "a₂" },
      { y: 68, x: 14, w: 94, picked: false, label: "a₃" },
      { y: 92, x: 90, w: 56, picked: true, label: "a₄" },
      { y: 116, x: 114, w: 72, picked: false, label: "a₅" },
      { y: 140, x: 150, w: 68, picked: true, label: "a₆" },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Vertical finish-time gridlines */}
        {[86, 146, 218].map((gx, i) => (
          <line
            key={`gx-${i}`}
            x1={gx}
            y1="14"
            x2={gx}
            y2="156"
            stroke="var(--blue)"
            strokeWidth="1.3"
            strokeDasharray="3 3"
            opacity="0.55"
          />
        ))}
        {/* Activity intervals */}
        {bars.map((b, idx) => (
          <g key={`act-${idx}`}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height="16"
              rx="4"
              fill={b.picked ? "var(--mint)" : "var(--hover)"}
              stroke={b.picked ? "var(--green)" : "var(--muted)"}
              strokeWidth={b.picked ? "1.8" : "1.2"}
              opacity={b.picked ? 1 : 0.68}
            />
            <text
              x={b.x + b.w / 2}
              y={b.y + 8}
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="8.5"
              fontWeight="800"
              fill="var(--ink)"
              opacity={b.picked ? 1 : 0.7}
            >
              {b.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === "dijkstra") {
    const nodes = [
      { id: "s", x: 52, y: 84, d: "0", settled: true },
      { id: "t", x: 140, y: 40, d: "8", settled: false },
      { id: "y", x: 140, y: 126, d: "5", settled: true },
      { id: "x", x: 228, y: 40, d: "9", settled: false },
      { id: "z", x: 228, y: 126, d: "7", settled: false },
    ];
    const edges = [
      { x1: 52, y1: 84, x2: 140, y2: 40, w: "10", tree: false },
      { x1: 52, y1: 84, x2: 140, y2: 126, w: "5", tree: true },
      { x1: 140, y1: 126, x2: 140, y2: 40, w: "3", tree: true },
      { x1: 140, y1: 40, x2: 228, y2: 40, w: "1", tree: false },
      { x1: 140, y1: 126, x2: 228, y2: 126, w: "2", tree: true },
      { x1: 228, y1: 40, x2: 228, y2: 126, w: "4", tree: false },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="pv-dij-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--edge-soft)" />
          </marker>
          <marker
            id="pv-dij-arrow-tree"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--green)" />
          </marker>
        </defs>
        {edges.map((e, idx) => {
          const dx = e.x2 - e.x1;
          const dy = e.y2 - e.y1;
          const dist = Math.hypot(dx, dy) || 1;
          const sx = e.x1 + (dx / dist) * 18;
          const sy = e.y1 + (dy / dist) * 18;
          const ex = e.x2 - (dx / dist) * 18;
          const ey = e.y2 - (dy / dist) * 18;
          const mx = (e.x1 + e.x2) / 2;
          const my = (e.y1 + e.y2) / 2;
          return (
            <g key={`de-${idx}`}>
              <line
                x1={sx}
                y1={sy}
                x2={ex}
                y2={ey}
                stroke={e.tree ? "var(--green)" : "var(--edge-soft)"}
                strokeWidth={e.tree ? "2.6" : "1.8"}
                markerEnd={
                  e.tree ? "url(#pv-dij-arrow-tree)" : "url(#pv-dij-arrow)"
                }
              />
              <rect
                x={mx - 9}
                y={my - 8}
                width="18"
                height="15"
                rx="3"
                fill="var(--surface)"
                stroke={e.tree ? "var(--green)" : "var(--edge-soft)"}
                strokeWidth="1.2"
              />
              <text
                x={mx}
                y={my - 0.5}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="8.5"
                fontWeight="800"
                fill="var(--ink)"
              >
                {e.w}
              </text>
            </g>
          );
        })}
        {nodes.map((n) => (
          <g key={`dn-${n.id}`}>
            <circle
              cx={n.x}
              cy={n.y}
              r="16"
              fill={n.settled ? "var(--mint)" : "var(--orange-soft)"}
              stroke={n.settled ? "var(--green)" : "var(--orange)"}
              strokeWidth="2.2"
            />
            <text
              x={n.x}
              y={n.y - 3}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11"
              fontWeight="800"
              fill="var(--ink)"
            >
              {n.id}
            </text>
            <text
              x={n.x}
              y={n.y + 8}
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="7.5"
              fontWeight="800"
              fill="var(--muted)"
            >
              d={n.d}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === "prim-mst") {
    const nodes = [
      { id: "a", x: 52, y: 84, k: "0", tree: true },
      { id: "b", x: 140, y: 38, k: "4", tree: true },
      { id: "f", x: 140, y: 128, k: "8", tree: true },
      { id: "c", x: 228, y: 38, k: "2", tree: false },
      { id: "e", x: 228, y: 128, k: "6", tree: false },
    ];
    const edges = [
      { x1: 52, y1: 84, x2: 140, y2: 38, w: "4", mst: true, cand: false },
      { x1: 52, y1: 84, x2: 140, y2: 128, w: "8", mst: true, cand: false },
      { x1: 140, y1: 38, x2: 140, y2: 128, w: "11", mst: false, cand: false },
      { x1: 140, y1: 38, x2: 228, y2: 38, w: "9", mst: false, cand: false },
      { x1: 140, y1: 128, x2: 228, y2: 38, w: "2", mst: false, cand: true },
      { x1: 140, y1: 128, x2: 228, y2: 128, w: "6", mst: false, cand: false },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {edges.map((e, idx) => {
          const mx = (e.x1 + e.x2) / 2;
          const my = (e.y1 + e.y2) / 2;
          return (
            <g key={`pe-${idx}`}>
              <line
                x1={e.x1}
                y1={e.y1}
                x2={e.x2}
                y2={e.y2}
                stroke={
                  e.mst
                    ? "var(--green)"
                    : e.cand
                      ? "var(--orange)"
                      : "var(--edge-soft)"
                }
                strokeWidth={e.mst ? "3" : e.cand ? "2.6" : "1.7"}
                strokeDasharray={e.cand ? "4 3" : undefined}
              />
              <rect
                x={mx - 9}
                y={my - 8}
                width="18"
                height="15"
                rx="3"
                fill={e.mst ? "var(--mint)" : e.cand ? "var(--yellow)" : "var(--surface)"}
                stroke={e.mst ? "var(--green)" : "var(--edge-soft)"}
                strokeWidth="1.2"
              />
              <text
                x={mx}
                y={my - 0.5}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="8.5"
                fontWeight="800"
                fill="var(--ink)"
              >
                {e.w}
              </text>
            </g>
          );
        })}
        {nodes.map((n) => (
          <g key={`pn-${n.id}`}>
            <circle
              cx={n.x}
              cy={n.y}
              r="16"
              fill={n.tree ? "var(--mint)" : "var(--blue-soft)"}
              stroke={n.tree ? "var(--green)" : "var(--blue)"}
              strokeWidth="2.2"
            />
            <text
              x={n.x}
              y={n.y - 3}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11"
              fontWeight="800"
              fill="var(--ink)"
            >
              {n.id}
            </text>
            <text
              x={n.x}
              y={n.y + 8}
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono-tabular"
              fontSize="7.5"
              fontWeight="800"
              fill="var(--muted)"
            >
              k={n.k}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === "kruskal-mst") {
    const nodes = [
      { id: "a", x: 52, y: 84, fill: "#FFE4B5", stroke: "#D97706" },
      { id: "b", x: 140, y: 38, fill: "#FFE4B5", stroke: "#D97706" },
      { id: "c", x: 228, y: 38, fill: "#DBEAFE", stroke: "#2563EB" },
      { id: "f", x: 140, y: 128, fill: "#DBEAFE", stroke: "#2563EB" },
      { id: "e", x: 228, y: 128, fill: "#DBEAFE", stroke: "#2563EB" },
    ];
    const edges = [
      { x1: 52, y1: 84, x2: 140, y2: 38, w: "4", state: "mst" },
      { x1: 140, y1: 128, x2: 228, y2: 38, w: "2", state: "mst" },
      { x1: 228, y1: 38, x2: 228, y2: 128, w: "4", state: "mst" },
      { x1: 140, y1: 128, x2: 228, y2: 128, w: "6", state: "cycle" },
      { x1: 52, y1: 84, x2: 140, y2: 128, w: "8", state: "idle" },
      { x1: 140, y1: 38, x2: 228, y2: 38, w: "9", state: "idle" },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {edges.map((e, idx) => {
          const mx = (e.x1 + e.x2) / 2;
          const my = (e.y1 + e.y2) / 2;
          return (
            <g key={`ke-${idx}`}>
              <line
                x1={e.x1}
                y1={e.y1}
                x2={e.x2}
                y2={e.y2}
                stroke={
                  e.state === "mst"
                    ? "var(--green)"
                    : e.state === "cycle"
                      ? "var(--red)"
                      : "var(--edge-soft)"
                }
                strokeWidth={e.state === "mst" ? "3" : "1.8"}
                strokeDasharray={e.state === "cycle" ? "4 3" : undefined}
                opacity={e.state === "idle" ? 0.6 : 1}
              />
              <rect
                x={mx - 9}
                y={my - 8}
                width="18"
                height="15"
                rx="3"
                fill={
                  e.state === "mst"
                    ? "var(--mint)"
                    : e.state === "cycle"
                      ? "var(--red-soft)"
                      : "var(--surface)"
                }
                stroke={
                  e.state === "mst"
                    ? "var(--green)"
                    : e.state === "cycle"
                      ? "var(--red)"
                      : "var(--edge-soft)"
                }
                strokeWidth="1.2"
              />
              <text
                x={mx}
                y={my - 0.5}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular"
                fontSize="8.5"
                fontWeight="800"
                fill={e.state === "cycle" ? "var(--red)" : "var(--ink)"}
              >
                {e.w}
              </text>
            </g>
          );
        })}
        {nodes.map((n) => (
          <g key={`kn-${n.id}`}>
            <circle
              cx={n.x}
              cy={n.y}
              r="15"
              fill={n.fill}
              stroke={n.stroke}
              strokeWidth="2.2"
            />
            <text
              x={n.x}
              y={n.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11.5"
              fontWeight="800"
              fill="#181818"
            >
              {n.id}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === "counting-sort") {
    const aVals = [2, 5, 3, 0, 2, 3];
    const cVals = [1, 1, 3, 5, 5, 6];
    const bVals = [0, 2, 2, 3, 3, 5];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <text x="26" y="29" className="font-mono-tabular" fontSize="9.5" fontWeight="800" fill="var(--orange)">A</text>
        {aVals.map((v, i) => (
          <g key={`ca-${i}`} transform={`translate(${44 + i * 35}, 14)`}>
            <rect width="29" height="24" rx="5" fill={i === 2 ? "var(--orange)" : "var(--surface)"} stroke="var(--edge)" strokeWidth="1.5" />
            <text x="14.5" y="12" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10.5" fontWeight="800" fill={i === 2 ? "#232323" : "var(--ink)"}>{v}</text>
          </g>
        ))}
        <text x="26" y="84" className="font-mono-tabular" fontSize="9.5" fontWeight="800" fill="var(--blue)">C</text>
        {cVals.map((v, i) => (
          <g key={`cc-${i}`} transform={`translate(${44 + i * 35}, 68)`}>
            <rect width="29" height="24" rx="5" fill={i === 3 ? "var(--yellow)" : "var(--blue-soft)"} stroke={i === 3 ? "var(--edge)" : "var(--blue)"} strokeWidth="1.5" />
            <text x="14.5" y="12" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10.5" fontWeight="800" fill="var(--ink)">{v}</text>
            <text x="14.5" y="33" textAnchor="middle" className="font-mono-tabular" fontSize="7.5" fontWeight="700" fill="var(--muted)">{i}</text>
          </g>
        ))}
        <text x="26" y="138" className="font-mono-tabular" fontSize="9.5" fontWeight="800" fill="var(--green)">B</text>
        {bVals.map((v, i) => (
          <g key={`cb-${i}`} transform={`translate(${44 + i * 35}, 122)`}>
            <rect width="29" height="24" rx="5" fill="var(--mint)" stroke="var(--green)" strokeWidth="1.5" />
            <text x="14.5" y="12" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10.5" fontWeight="800" fill="var(--ink)">{v}</text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === "radix-sort") {
    const nums = ["329", "720", "436", "457", "657"];
    const bins = [
      { idx: "0", vals: ["720"] },
      { idx: "6", vals: ["436"] },
      { idx: "7", vals: ["457", "657"] },
      { idx: "9", vals: ["329"] },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {nums.map((str, i) => {
          const x = 14 + i * 52;
          return (
            <g key={`rn-${i}`} transform={`translate(${x}, 18)`}>
              <rect width="46" height="26" rx="6" fill="var(--surface)" stroke="var(--edge)" strokeWidth="1.5" />
              <text x="14" y="13" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10.5" fontWeight="700" fill="var(--ink)">
                {str.slice(0, 2)}
              </text>
              <rect x="26" y="4" width="15" height="18" rx="3" fill="var(--yellow)" stroke="var(--edge)" strokeWidth="1.2" />
              <text x="33.5" y="13" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10.5" fontWeight="800" fill="var(--on-yellow)">
                {str[2]}
              </text>
            </g>
          );
        })}
        {bins.map((b, i) => {
          const bx = 20 + i * 62;
          return (
            <g key={`rb-${b.idx}`} transform={`translate(${bx}, 64)`}>
              <rect width="54" height="84" rx="7" fill="var(--surface)" stroke="var(--blue)" strokeWidth="1.7" />
              <rect width="54" height="20" rx="5" fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth="1.4" />
              <text x="27" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10" fontWeight="800" fill="var(--ink)">
                bin {b.idx}
              </text>
              {b.vals.map((val, vi) => (
                <g key={val} transform={`translate(7, ${27 + vi * 25})`}>
                  <rect width="40" height="20" rx="4" fill="var(--mint)" stroke="var(--green)" strokeWidth="1.3" />
                  <text x="20" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9.5" fontWeight="800" fill="var(--ink)">
                    {val}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === "bucket-sort") {
    const buckets = [
      { label: "B[0]", items: ["0.12", "0.17"] },
      { label: "B[1]", items: ["0.21", "0.23", "0.26"] },
      { label: "B[2]", items: ["0.39"] },
      { label: "B[3]", items: ["0.72", "0.78"] },
    ];
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {[0.78, 0.17, 0.39, 0.26].map((v, i) => (
          <g key={`ba-${i}`} transform={`translate(${24 + i * 60}, 14)`}>
            <rect width="50" height="22" rx="5" fill={i === 1 ? "var(--orange)" : "var(--surface)"} stroke="var(--edge)" strokeWidth="1.5" />
            <text x="25" y="11" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="10" fontWeight="800" fill={i === 1 ? "#232323" : "var(--ink)"}>
              {v.toFixed(2)}
            </text>
          </g>
        ))}
        {buckets.map((b, i) => {
          const bx = 18 + i * 62;
          return (
            <g key={b.label} transform={`translate(${bx}, 52)`}>
              <rect width="54" height="98" rx="7" fill="var(--surface)" stroke="var(--green)" strokeWidth="1.6" />
              <rect width="54" height="20" rx="5" fill="var(--mint)" stroke="var(--green)" strokeWidth="1.4" />
              <text x="27" y="10" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9.5" fontWeight="800" fill="var(--ink)">
                {b.label}
              </text>
              {b.items.map((item, idx) => (
                <g key={item} transform={`translate(6, ${26 + idx * 23})`}>
                  <rect width="42" height="19" rx="4" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.2" />
                  <text x="21" y="9.5" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9.5" fontWeight="800" fill="var(--ink)">
                    {item}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === "comparison-sort") {
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Edges */}
        <line x1="140" y1="30" x2="78" y2="76" stroke="var(--edge)" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="140" y1="30" x2="202" y2="76" stroke="#2563EB" strokeWidth="2.4" />
        <line x1="78" y1="76" x2="44" y2="124" stroke="var(--edge)" strokeWidth="1.4" strokeDasharray="3 2" />
        <line x1="78" y1="76" x2="112" y2="124" stroke="var(--edge)" strokeWidth="1.4" strokeDasharray="3 2" />
        <line x1="202" y1="76" x2="168" y2="124" stroke="#2563EB" strokeWidth="2.4" />
        <line x1="202" y1="76" x2="236" y2="124" stroke="var(--edge)" strokeWidth="1.4" strokeDasharray="3 2" />
        <text x="176" y="49" fontSize="8.5" fontWeight="800" fill="#2563EB">&gt;</text>
        <text x="100" y="49" fontSize="8.5" fontWeight="700" fill="var(--ink-soft)">≤</text>
        <text x="176" y="101" fontSize="8.5" fontWeight="800" fill="#2563EB">≤</text>
        {/* Root */}
        <rect x="112" y="16" width="56" height="24" rx="12" fill="#FEF08A" stroke="var(--edge)" strokeWidth="1.8" />
        <text x="140" y="28" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9.5" fontWeight="800" fill="var(--ink)">
          a₁ : a₂
        </text>
        {/* Level 1 */}
        <rect x="52" y="64" width="52" height="22" rx="11" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.5" />
        <text x="78" y="75" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9" fontWeight="700" fill="var(--ink-soft)">
          a₂ : a₃
        </text>
        <rect x="176" y="64" width="52" height="22" rx="11" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2" />
        <text x="202" y="75" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="9" fontWeight="800" fill="#1E3A8A">
          a₁ : a₃
        </text>
        {/* Leaves */}
        <rect x="20" y="116" width="48" height="22" rx="5" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.4" />
        <text x="44" y="127" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8" fontWeight="700" fill="var(--ink-soft)">
          a₁,a₂,a₃
        </text>
        <rect x="88" y="116" width="48" height="22" rx="5" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.4" />
        <text x="112" y="127" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8" fontWeight="700" fill="var(--ink-soft)">
          a₂,a₃,a₁
        </text>
        <rect x="144" y="116" width="48" height="22" rx="5" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
        <text x="168" y="127" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8" fontWeight="800" fill="#14532D">
          a₂,a₁,a₃
        </text>
        <rect x="212" y="116" width="48" height="22" rx="5" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.4" />
        <text x="236" y="127" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="8" fontWeight="700" fill="var(--ink-soft)">
          a₃,a₂,a₁
        </text>
        <text x="140" y="155" textAnchor="middle" className="font-mono-tabular" fontSize="8.5" fontWeight="800" fill="var(--ink-soft)">
          n! leaves ⇒ h ≥ log₂(n!) = Ω(n log n)
        </text>
      </svg>
    );
  }

  if (id === "bst-traversal") {
    return (
      <svg
        viewBox="0 0 280 165"
        className="w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Edges */}
        <line x1="140" y1="30" x2="80" y2="74" stroke="#15803D" strokeWidth="2.2" />
        <line x1="140" y1="30" x2="200" y2="74" stroke="#2563EB" strokeWidth="2.4" />
        <line x1="80" y1="74" x2="46" y2="118" stroke="#15803D" strokeWidth="2" />
        <line x1="80" y1="74" x2="114" y2="118" stroke="#15803D" strokeWidth="2" />
        <line x1="200" y1="74" x2="166" y2="118" stroke="var(--edge)" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="200" y1="74" x2="234" y2="118" stroke="var(--edge)" strokeWidth="1.5" strokeDasharray="3 2" />

        {/* Root 8 (visited #4) */}
        <circle cx="140" cy="30" r="14" fill="#FEF08A" stroke="var(--edge)" strokeWidth="2" />
        <text x="140" y="34" textAnchor="middle" className="font-mono-tabular" fontSize="11" fontWeight="800" fill="#1E1B18">8</text>
        <rect x="149" y="12" width="16" height="12" rx="3" fill="#EA580C" stroke="var(--edge)" strokeWidth="1.2" />
        <text x="157" y="21" textAnchor="middle" className="font-mono-tabular" fontSize="7.5" fontWeight="800" fill="#FFFFFF">#4</text>

        {/* Left subtree 4 (#2), 2 (#1), 6 (#3) */}
        <circle cx="80" cy="74" r="13" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
        <text x="80" y="78" textAnchor="middle" className="font-mono-tabular" fontSize="10.5" fontWeight="800" fill="#14532D">4</text>
        <rect x="89" y="57" width="15" height="11" rx="3" fill="#15803D" stroke="var(--edge)" strokeWidth="1.1" />
        <text x="96.5" y="65.5" textAnchor="middle" className="font-mono-tabular" fontSize="7" fontWeight="800" fill="#FFFFFF">#2</text>

        <circle cx="46" cy="118" r="12" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
        <text x="46" y="122" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="800" fill="#14532D">2</text>
        <rect x="54" y="102" width="15" height="11" rx="3" fill="#15803D" stroke="var(--edge)" strokeWidth="1.1" />
        <text x="61.5" y="110.5" textAnchor="middle" className="font-mono-tabular" fontSize="7" fontWeight="800" fill="#FFFFFF">#1</text>

        <circle cx="114" cy="118" r="12" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
        <text x="114" y="122" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="800" fill="#14532D">6</text>
        <rect x="122" y="102" width="15" height="11" rx="3" fill="#15803D" stroke="var(--edge)" strokeWidth="1.1" />
        <text x="129.5" y="110.5" textAnchor="middle" className="font-mono-tabular" fontSize="7" fontWeight="800" fill="#FFFFFF">#3</text>

        {/* Right subtree 12 (active), 10, 14 */}
        <circle cx="200" cy="74" r="13" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2" />
        <text x="200" y="78" textAnchor="middle" className="font-mono-tabular" fontSize="10.5" fontWeight="800" fill="#1E3A8A">12</text>
        <circle cx="166" cy="118" r="12" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.6" />
        <text x="166" y="122" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink-soft)">10</text>
        <circle cx="234" cy="118" r="12" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.6" />
        <text x="234" y="122" textAnchor="middle" className="font-mono-tabular" fontSize="10" fontWeight="700" fill="var(--ink-soft)">14</text>

        {/* Bottom label */}
        <text x="140" y="152" textAnchor="middle" className="font-mono-tabular" fontSize="8.8" fontWeight="800" fill="var(--ink-soft)">
          Pre (N-L-R) · In (L-N-R) · Post (L-R-N)
        </text>
      </svg>
    );
  }

  // merge-sort
  return (
    <svg
      viewBox="0 0 280 165"
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Top unsorted */}
      {[5, 2, 4, 7].map((v, idx) => (
        <g key={`top-${idx}`} transform={`translate(${88 + idx * 26}, 16)`}>
          <rect width="26" height="22" fill="var(--surface)" stroke="var(--edge)" strokeWidth="1.6" />
          <text x="13" y="11" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="11" fontWeight="700" fill="var(--ink)">
            {v}
          </text>
        </g>
      ))}
      {/* Divide arrows */}
      <g stroke="var(--red)" strokeWidth="1.8" opacity="0.8">
        <line x1="120" y1="40" x2="88" y2="64" />
        <line x1="160" y1="40" x2="192" y2="64" />
      </g>
      {/* Middle split halves */}
      {[2, 5].map((v, idx) => (
        <g key={`l-${idx}`} transform={`translate(${54 + idx * 26}, 68)`}>
          <rect width="26" height="22" fill={idx === 0 ? "var(--yellow)" : "var(--blue-soft)"} stroke="var(--blue)" strokeWidth="1.8" />
          <text x="13" y="11" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="11" fontWeight="700" fill="var(--ink)">
            {v}
          </text>
        </g>
      ))}
      {[4, 7].map((v, idx) => (
        <g key={`r-${idx}`} transform={`translate(${174 + idx * 26}, 68)`}>
          <rect width="26" height="22" fill={idx === 0 ? "var(--yellow)" : "var(--violet-soft)"} stroke="var(--violet)" strokeWidth="1.8" />
          <text x="13" y="11" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="11" fontWeight="700" fill="var(--ink)">
            {v}
          </text>
        </g>
      ))}
      {/* Merge arrows */}
      <g stroke="var(--green)" strokeWidth="2">
        <line x1="88" y1="92" x2="120" y2="118" />
        <line x1="192" y1="92" x2="160" y2="118" />
      </g>
      {/* Bottom merged sorted */}
      {[2, 4, 5, 7].map((v, idx) => (
        <g key={`bot-${idx}`} transform={`translate(${88 + idx * 26}, 122)`}>
          <rect width="26" height="22" fill="var(--mint)" stroke="var(--green)" strokeWidth="1.8" />
          <text x="13" y="11" textAnchor="middle" dominantBaseline="central" className="font-mono-tabular" fontSize="11" fontWeight="700" fill="var(--ink)">
            {v}
          </text>
        </g>
      ))}
    </svg>
  );
};
