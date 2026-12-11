import React, { useEffect, useState } from "react";
import { AlgorithmMeta } from "../algorithms/types";
import { AlgorithmPreview } from "./AlgorithmPreview";

interface CardZoomTransitionProps {
  meta: AlgorithmMeta;
  accentBg: string;
  sourceRect: DOMRect;
  phase: "expanding" | "revealing";
}

export const CardZoomTransition: React.FC<CardZoomTransitionProps> = ({
  meta,
  accentBg,
  sourceRect,
  phase,
}) => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setExpanded(true);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  const isRevealing = phase === "revealing";

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle paper/slate dim behind the magnifying card */}
      <div
        className="absolute inset-0 transition-opacity duration-250 ease-out"
        style={{
          backgroundColor: "var(--bg)",
          opacity: isRevealing ? 0 : expanded ? 0.72 : 0,
        }}
      />

      {/* Magnifying Comic Card Frame -> Docks into Visualizer Viewport */}
      <div
        className="fixed flex flex-col overflow-hidden"
        style={{
          top: expanded ? 0 : sourceRect.top,
          left: expanded ? 0 : sourceRect.left,
          width: expanded ? "100vw" : sourceRect.width,
          height: expanded ? "100dvh" : sourceRect.height,
          backgroundColor: "var(--surface)",
          borderStyle: "solid",
          borderColor: "var(--edge)",
          borderWidth: expanded ? 0 : 2.5,
          boxShadow: expanded
            ? "0px 0px 0px var(--shadow)"
            : "6px 6px 0px var(--shadow)",
          opacity: isRevealing ? 0 : 1,
          transition: isRevealing
            ? "opacity 170ms cubic-bezier(0.22, 1, 0.36, 1)"
            : [
                "top 260ms cubic-bezier(0.22, 1, 0.36, 1)",
                "left 260ms cubic-bezier(0.22, 1, 0.36, 1)",
                "width 260ms cubic-bezier(0.22, 1, 0.36, 1)",
                "height 260ms cubic-bezier(0.22, 1, 0.36, 1)",
                "border-width 220ms ease",
                "box-shadow 220ms ease",
              ].join(", "),
        }}
      >
        {/* Exact Halftone Card Heading */}
        <div
          className="comic-halftone shrink-0 flex items-center justify-between gap-2 border-b-2 transition-[padding,height] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            backgroundColor: accentBg,
            borderColor: "var(--edge)",
            padding: expanded ? "0 14px" : "8px 12px",
            height: expanded ? "50px" : "42px",
          }}
        >
          <span
            className="font-display uppercase tracking-wide leading-none truncate transition-[font-size] duration-250"
            style={{
              color: "#181818",
              fontSize: expanded ? "21px" : "18px",
            }}
          >
            {meta.title}
          </span>
          <span
            className="shrink-0 font-mono-tabular text-[11px] font-bold px-2 py-0.5 border-[1.5px]"
            style={{
              background: "#FFFFFF",
              color: "#181818",
              borderColor: "#181818",
              boxShadow: expanded ? "none" : "1.5px 1.5px 0 #181818",
            }}
          >
            {meta.complexity}
          </span>
        </div>

        {/* Stage Graph-Paper Body with Vector Diagram Magnifying */}
        <div
          className="flex-1 min-h-0 stage-grid-bg flex flex-col items-center justify-center p-4 overflow-hidden"
          style={{ backgroundColor: "var(--surface)" }}
        >
          <div
            className="w-full max-w-[420px] h-full max-h-[210px] flex items-center justify-center transition-transform duration-280 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: expanded ? "scale(1.38)" : "scale(1)",
            }}
          >
            <AlgorithmPreview id={meta.id} />
          </div>
        </div>
      </div>
    </div>
  );
};
