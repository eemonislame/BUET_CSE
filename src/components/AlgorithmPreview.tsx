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
