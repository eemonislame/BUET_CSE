import React, { useEffect, useState } from "react";
import { BST_BASE_POS, BstCase, BstEdge } from "../algorithms/bst";

interface BstStageProps {
  bstCase: BstCase;
  stepIdx: number;
}

const STUBS: Record<string, number[]> = {
  l: [-1, 1],
  r: [1],
  x: [-1, 1],
};

export const BstStage: React.FC<BstStageProps> = ({ bstCase, stepIdx }) => {
  const steps = bstCase.steps;
  const [, P, E] = steps[stepIdx];
  const prevStep = stepIdx > 0 ? steps[stepIdx - 1] : null;
  const prevPos = prevStep ? prevStep[1] : P;
  const prevEdges = prevStep ? prevStep[2] : E;

  const [edgesReady, setEdgesReady] = useState(true);

  useEffect(() => {
    const moved = Boolean(stepIdx > 0 && prevPos !== P);
    if (!moved) {
      setEdgesReady(true);
      return;
    }
    setEdgesReady(false);
    const timer = window.setTimeout(() => {
      setEdgesReady(true);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [stepIdx, bstCase.id, prevPos, P]);

  const keyOf = (e: BstEdge) => e[0] + e[1];
  const cutEdges: BstEdge[] = prevEdges
    .filter((e) => e[2] !== "g" && !E.some((n) => keyOf(n) === keyOf(e)))
    .map((e) => [e[0], e[1], e[2] === "d" ? "gd" : "g"]);

  const allEdges: BstEdge[] = [...cutEdges, ...E];

  return (
    <div className="relative flex-1 min-h-0 w-full flex flex-col lg:flex-row lg:items-center lg:justify-center">
      {/* Legend: slim strip on mobile, floating pill on desktop */}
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
            style={{ background: "var(--surface)", borderColor: "var(--red)" }}
          />
          u (delete)
        </span>
        <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
          <span
            className="w-2.5 h-2.5 rounded-full border-2"
            style={{ background: "var(--surface)", borderColor: "var(--violet)" }}
          />
          y (successor)
        </span>
        <span className="inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap">
          <span
            className="w-2.5 h-2.5 rounded-full border-2"
            style={{ background: "var(--surface)", borderColor: "var(--blue)" }}
          />
          other nodes
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap" style={{ color: "var(--green)" }}>
          &#9473; new link
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap" style={{ color: "var(--red)" }}>
          &#10005; deleted link
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap" style={{ color: "var(--blue)" }}>
          &#9473; other links
        </span>
      </div>

      <svg
        viewBox="0 0 640 500"
        preserveAspectRatio="xMidYMid meet"
        className="w-full flex-1 min-h-0 lg:h-full block"
        role="img"
        aria-label="BST Deletion Diagram"
      >
        {/* Edges */}
        <g>
          {edgesReady &&
            allEdges.map((e, idx) => {
              const [a, b, t = ""] = e;
              const pA = P[a] || BST_BASE_POS[a];
              const pB = P[b] || BST_BASE_POS[b];
              if (!P[a] || !P[b]) return null;
              const [x1, y1] = pA;
              const [x2, y2] = pB;
              const old = prevEdges.find((p) => keyOf(p) === keyOf(e));
              const isRed = t[0] === "g";
              const isGreen = !isRed && (!old || t === "o" || old[2] === "o");
              const color = isRed
                ? "var(--red)"
                : isGreen
                  ? "var(--green)"
                  : "var(--blue)";
              const len = Math.hypot(x2 - x1, y2 - y1) || 1;
              const k = (len - 28) / len;

              return (
                <g key={`${a}-${b}-${idx}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={color}
                    strokeWidth={isRed || isGreen ? 6 : 3.8}
                    strokeDasharray={t.includes("d") ? "11 8" : undefined}
                  />
                  {isRed && (
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 + 10}
                      textAnchor="middle"
                      fontSize={30}
                      fontWeight={800}
                      fill={color}
                      stroke="var(--surface)"
                      strokeWidth={5}
                      paintOrder="stroke"
                    >
                      &#10005;
                    </text>
                  )}
                  {t === "o" && (
                    <circle
                      cx={x1 + (x2 - x1) * k}
                      cy={y1 + (y2 - y1) * k}
                      r={8}
                      fill={color}
                    />
                  )}
                </g>
              );
            })}

          {edgesReady && P.y && !E.some((e) => e[0] === "y" && e[1] === "l") && (
            <>
              <path
                d={`M${P.y[0]} ${P.y[1]}l-44 62`}
                stroke="var(--blue)"
                strokeWidth={3.5}
              />
              <text
                x={P.y[0] - 68}
                y={P.y[1] + 82}
                fontSize={14}
                className="font-mono-tabular"
                fill="var(--soft)"
              >
                NULL
              </text>
            </>
          )}
        </g>

        {/* Nodes */}
        {Object.keys(BST_BASE_POS).map((k) => {
          const pos = P[k];
          const strokeCol =
            k === "u" ? "var(--red)" : k === "y" ? "var(--violet)" : "var(--blue)";
          const fillCol =
            k === "u"
              ? "var(--red-soft)"
              : k === "y"
                ? "var(--violet-soft)"
                : "var(--surface)";
          const opacity = !pos ? 0 : k === "u" && !E.some((e) => e[1] === "u") ? 0.3 : 1;
          const transform = pos
            ? `translate(${pos[0]}px, ${pos[1]}px)`
            : `translate(${BST_BASE_POS[k][0]}px, ${BST_BASE_POS[k][1]}px)`;

          return (
            <g
              key={k}
              className="bst-node-transition"
              style={{ transform, opacity }}
            >
              {(STUBS[k] || []).map((d, i) => (
                <path
                  key={i}
                  d={`M${d * 14} 22l${d * 22} 36`}
                  stroke="var(--muted)"
                  strokeWidth={3.5}
                  strokeDasharray="9 6"
                />
              ))}
              <circle
                r={24}
                fill={fillCol}
                stroke={strokeCol}
                strokeWidth={4.5}
              />
              <text
                textAnchor="middle"
                dy={8}
                fontSize={23}
                fontStyle="italic"
                fontWeight={700}
                fill="var(--ink)"
              >
                {k}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
