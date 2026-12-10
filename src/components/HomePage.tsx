import React from "react";
import { Play } from "lucide-react";
import { AlgorithmMeta, VisualizerId } from "../algorithms/types";
import { AlgorithmPreview } from "./AlgorithmPreview";

interface HomePageProps {
  items: AlgorithmMeta[];
  onSelect: (id: VisualizerId) => void;
}

const CARD_ACCENTS: Record<
  VisualizerId,
  { bg: string; tilt: string }
> = {
  bfs: { bg: "#63E2E0", tilt: "sm:-rotate-[0.9deg]" },
  dfs: { bg: "#F249A6", tilt: "sm:rotate-[0.7deg]" },
  "min-heapify": { bg: "#58D68D", tilt: "sm:-rotate-[0.65deg]" },
  "max-heapify": { bg: "#FF6B6B", tilt: "sm:rotate-[0.8deg]" },
  "build-heap": { bg: "#2DD4BF", tilt: "sm:rotate-[0.55deg]" },
  "heap-ops": { bg: "#A3E635", tilt: "sm:-rotate-[0.7deg]" },
  "extract-max": { bg: "#FB7185", tilt: "sm:rotate-[0.65deg]" },
  "increase-key": { bg: "#38BDF8", tilt: "sm:-rotate-[0.65deg]" },
  heapsort: { bg: "#B892FF", tilt: "sm:-rotate-[0.55deg]" },
  bst: { bg: "#FF8A1F", tilt: "sm:-rotate-[0.6deg]" },
  "reverse-ll": { bg: "#FFD21E", tilt: "sm:rotate-[0.75deg]" },
  "merge-sort": { bg: "#7CA8FF", tilt: "sm:-rotate-[0.75deg]" },
  "insertion-sort": { bg: "#FBBF24", tilt: "sm:rotate-[0.65deg]" },
  "quick-sort": { bg: "#34D399", tilt: "sm:-rotate-[0.65deg]" },
};

export const HomePage: React.FC<HomePageProps> = ({ items, onSelect }) => {
  return (
    <main className="flex-1 min-h-0 overflow-y-auto px-4 py-5 sm:px-6 sm:py-7 lg:px-10 lg:py-8">
      <div className="max-w-[1160px] mx-auto flex flex-col gap-5 sm:gap-6">
        {/* Compact Page Intro */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              className="font-display text-2xl sm:text-3xl tracking-wide leading-tight"
              style={{ color: "var(--ink)" }}
            >
              Choose an Algorithm Visualizer
            </h2>
            <p
              className="text-xs sm:text-sm mt-0.5"
              style={{ color: "var(--soft)" }}
            >
              Pick any card below (or open the Algorithms menu) to step through synchronized pseudocode and diagrams.
            </p>
          </div>
          <span
            className="hlb-chip text-[11px] font-semibold px-3 py-1 self-start sm:self-auto pointer-events-none"
          >
            {items.length} Visualizers
          </span>
        </div>

        {/* Comic-Style Cards Grid (matches reference image) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 pb-4">
          {items.map((item) => {
            const accent = CARD_ACCENTS[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`comic-card group flex flex-col text-left cursor-pointer hover:rotate-0 hover:-translate-y-1 focus:outline-none ${accent.tilt}`}
              >
                {/* Colored Halftone Header Banner */}
                <div
                  className="comic-halftone flex items-start justify-between gap-2 px-3.5 py-2.5 border-b-[2.5px]"
                  style={{
                    backgroundColor: accent.bg,
                    borderColor: "var(--edge)",
                  }}
                >
                  <span
                    className="font-display text-lg sm:text-[19px] uppercase tracking-wide leading-tight"
                    style={{ color: "#181818" }}
                  >
                    {item.title}
                  </span>
                  <span
                    className="shrink-0 font-mono-tabular text-[11px] font-bold px-2 py-0.5 border-2"
                    style={{
                      background: "#FFFFFF",
                      color: "#181818",
                      borderColor: "#181818",
                      boxShadow: "2px 2px 0 #181818",
                    }}
                  >
                    {item.complexity}
                  </span>
                </div>

                {/* Static Graph / Diagram Preview (no interactive functionality) */}
                <div
                  className="w-full h-[156px] sm:h-[168px] flex items-center justify-center p-2 border-b-[2px] pointer-events-none"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--edge)",
                  }}
                >
                  <AlgorithmPreview id={item.id} />
                </div>

                {/* Bottom Description + Action Link */}
                <div
                  className="flex-1 flex flex-col justify-between gap-2.5 px-3.5 py-3"
                  style={{ background: "var(--surface)" }}
                >
                  <p
                    className="text-xs sm:text-[13px] leading-relaxed"
                    style={{ color: "var(--soft)" }}
                  >
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span
                      className="font-mono-tabular text-[10px] font-bold uppercase px-1.5 py-0.5 border border-dashed"
                      style={{
                        color: "var(--ink)",
                        borderColor: "var(--edge)",
                        background: "var(--bg)",
                      }}
                    >
                      {item.tag}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4 group-hover:translate-x-0.5 transition-transform"
                      style={{ color: "var(--ink)" }}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Open visualizer
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
};
