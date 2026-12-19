import React from "react";
import { ChevronDown, Play } from "lucide-react";
import { AlgorithmMeta, TopicId, TopicMeta, VisualizerId } from "../algorithms/types";
import { AlgorithmPreview } from "./AlgorithmPreview";

interface HomePageProps {
  topics: TopicMeta[];
  items: AlgorithmMeta[];
  expandedTopicId: TopicId | null;
  onToggleTopic: (topicId: TopicId) => void;
  onSelectAlgorithm: (id: VisualizerId, sourceRect?: DOMRect) => void;
}

export const CARD_ACCENTS: Record<
  VisualizerId,
  { bg: string; tilt: string }
> = {
  bfs: { bg: "#63E2E0", tilt: "sm:-rotate-[0.6deg]" },
  dfs: { bg: "#F249A6", tilt: "sm:rotate-[0.5deg]" },
  "min-heapify": { bg: "#58D68D", tilt: "sm:-rotate-[0.5deg]" },
  "max-heapify": { bg: "#FF6B6B", tilt: "sm:rotate-[0.6deg]" },
  "build-heap": { bg: "#2DD4BF", tilt: "sm:rotate-[0.45deg]" },
  "heap-ops": { bg: "#A3E635", tilt: "sm:-rotate-[0.55deg]" },
  "extract-max": { bg: "#FB7185", tilt: "sm:rotate-[0.5deg]" },
  "increase-key": { bg: "#38BDF8", tilt: "sm:-rotate-[0.5deg]" },
  heapsort: { bg: "#B892FF", tilt: "sm:-rotate-[0.45deg]" },
  bst: { bg: "#FF8A1F", tilt: "sm:-rotate-[0.5deg]" },
  "bst-traversal": { bg: "#38BDF8", tilt: "sm:rotate-[0.5deg]" },
  "reverse-ll": { bg: "#FFD21E", tilt: "sm:rotate-[0.55deg]" },
  "merge-sort": { bg: "#7CA8FF", tilt: "sm:-rotate-[0.55deg]" },
  "insertion-sort": { bg: "#FBBF24", tilt: "sm:rotate-[0.5deg]" },
  "quick-sort": { bg: "#34D399", tilt: "sm:-rotate-[0.5deg]" },
  "matrix-chain": { bg: "#FB7185", tilt: "sm:rotate-[0.55deg]" },
  lcs: { bg: "#2DD4BF", tilt: "sm:-rotate-[0.55deg]" },
  "sequence-alignment": { bg: "#A3E635", tilt: "sm:rotate-[0.5deg]" },
  "knapsack-01": { bg: "#38BDF8", tilt: "sm:-rotate-[0.5deg]" },
  "activity-selection": { bg: "#FBBF24", tilt: "sm:rotate-[0.5deg]" },
  dijkstra: { bg: "#FB923C", tilt: "sm:-rotate-[0.55deg]" },
  "prim-mst": { bg: "#34D399", tilt: "sm:rotate-[0.5deg]" },
  "kruskal-mst": { bg: "#A78BFA", tilt: "sm:-rotate-[0.5deg]" },
  "counting-sort": { bg: "#63E2E0", tilt: "sm:rotate-[0.45deg]" },
  "radix-sort": { bg: "#FF8A1F", tilt: "sm:-rotate-[0.55deg]" },
  "bucket-sort": { bg: "#58D68D", tilt: "sm:rotate-[0.5deg]" },
  "comparison-sort": { bg: "#F472B6", tilt: "sm:-rotate-[0.45deg]" },
};

export const HomePage: React.FC<HomePageProps> = ({
  topics,
  items,
  expandedTopicId,
  onToggleTopic,
  onSelectAlgorithm,
}) => {
  const topicMap = new Map(topics.map((t) => [t.id, t.title]));

  return (
    <main className="flex-1 min-h-0 overflow-y-auto px-3.5 pt-[70px] pb-4 sm:px-6 sm:pt-[76px] sm:pb-6 lg:px-10 lg:pt-[82px] lg:pb-7">
      <div className="max-w-[1160px] mx-auto flex flex-col gap-4 sm:gap-5 pb-6">
        {/* Intro */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              className="font-display comic-topics-title inline-block origin-left rotate-[1.4deg] text-[40px] sm:text-[50px] uppercase tracking-[0.02em] leading-[0.95] pr-1.5 mb-1.5"
            >
              Topics
            </h2>
            <p
              className="text-sm sm:text-base mt-0.5"
              style={{ color: "var(--soft)" }}
            >
              Tap a topic banner below to expand its algorithm visualizers in place.
            </p>
          </div>
          <span className="hlb-chip text-xs sm:text-[13px] font-semibold px-3.5 py-1 self-start sm:self-auto pointer-events-none">
            {topics.length} Topics &middot; {items.length} Algorithms
          </span>
        </div>

        {/* Single-Open Topic Heading Bars + Inline Tinted Trays */}
        <div className="flex flex-col gap-4">
          {topics.map((topic) => {
            const isExpanded = expandedTopicId === topic.id;
            const topicItems = items.filter((item) =>
              item.topics.includes(topic.id)
            );

            return (
              <section
                key={topic.id}
                className="overflow-hidden transition-[box-shadow,background-color] duration-300 ease-out"
                style={{
                  border: "2.5px solid var(--edge)",
                  boxShadow: isExpanded
                    ? "6px 6px 0 var(--shadow)"
                    : "4px 4px 0 var(--shadow)",
                  backgroundColor: isExpanded
                    ? `color-mix(in srgb, ${topic.accentBg} 17%, var(--surface))`
                    : "var(--surface)",
                }}
              >
                {/* Topic Heading Banner */}
                <button
                  type="button"
                  onClick={() => onToggleTopic(topic.id)}
                  aria-expanded={isExpanded}
                  className="comic-halftone w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer transition-all duration-150 hover:brightness-[0.98] focus:outline-none"
                  style={{
                    backgroundColor: topic.accentBg,
                  }}
                >
                  <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-0.5 min-w-0">
                    <span
                      className="font-display topic-heading-outline text-[26px] sm:text-[28px] uppercase tracking-[0.055em] leading-none"
                    >
                      {topic.title}
                    </span>
                    <span
                      className="text-sm sm:text-[15px] font-semibold truncate max-w-[58ch] hidden sm:inline"
                      style={{ color: "rgba(24, 24, 24, 0.8)" }}
                    >
                      {topic.description}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="font-mono-tabular text-xs font-bold px-2.5 py-0.5 border-2"
                      style={{
                        background: "#FFFFFF",
                        color: "#181818",
                        borderColor: "#181818",
                        boxShadow: "2px 2px 0 #181818",
                      }}
                    >
                      {topicItems.length}{" "}
                      {topicItems.length === 1 ? "Algo" : "Algos"}
                    </span>
                    <span
                      className="w-8 h-8 flex items-center justify-center border-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        background: "#FFFFFF",
                        color: "#181818",
                        borderColor: "#181818",
                        boxShadow: "2px 2px 0 #181818",
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </div>
                </button>

                {/* Smoothly Animated Inline Tray (open & close) */}
                <div
                  className={`topic-collapse ${isExpanded ? "" : "pointer-events-none"}`}
                  data-open={isExpanded ? "true" : "false"}
                  aria-hidden={!isExpanded}
                >
                  <div className="topic-collapse-inner">
                    <div
                      className="topic-collapse-content border-t-[2.5px] p-3.5 sm:p-4 lg:p-5 flex flex-col gap-3"
                      style={{
                        borderColor: "var(--edge)",
                        backgroundImage: `radial-gradient(circle at 1px 1px, color-mix(in srgb, ${topic.accentBg} 38%, transparent) 1.2px, transparent 0)`,
                        backgroundSize: "18px 18px",
                      }}
                    >
                      <p
                        className="text-[13px] font-medium sm:hidden"
                        style={{ color: "var(--soft)" }}
                      >
                        {topic.description}
                      </p>

                      {/* Compact Cards Grid with Larger Readable Text */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                        {topicItems.map((item) => {
                          const accent = CARD_ACCENTS[item.id];
                          const otherTopics = item.topics
                            .filter((tid) => tid !== topic.id)
                            .map((tid) => topicMap.get(tid))
                            .filter(Boolean);

                          return (
                            <button
                              key={`${topic.id}-${item.id}`}
                              type="button"
                              tabIndex={isExpanded ? 0 : -1}
                              onClick={(e) =>
                                onSelectAlgorithm(
                                  item.id,
                                  e.currentTarget.getBoundingClientRect()
                                )
                              }
                              className={`comic-card group flex flex-col text-left cursor-pointer hover:rotate-0 hover:-translate-y-0.5 focus:outline-none ${accent.tilt}`}
                            >
                              {/* Colored Halftone Header */}
                              <div
                                className="comic-halftone flex items-start justify-between gap-2 px-3 py-2 border-b-2"
                                style={{
                                  backgroundColor: accent.bg,
                                  borderColor: "var(--edge)",
                                }}
                              >
                                <span
                                  className="font-display text-[17px] sm:text-[18px] uppercase tracking-wide leading-tight"
                                  style={{ color: "#181818" }}
                                >
                                  {item.title}
                                </span>
                                <span
                                  className="shrink-0 font-mono-tabular text-[11px] font-bold px-2 py-0.5 border-[1.5px]"
                                  style={{
                                    background: "#FFFFFF",
                                    color: "#181818",
                                    borderColor: "#181818",
                                    boxShadow: "1.5px 1.5px 0 #181818",
                                  }}
                                >
                                  {item.complexity}
                                </span>
                              </div>

                              {/* Compact Diagram Preview */}
                              <div
                                className="w-full h-[116px] sm:h-[124px] flex items-center justify-center p-1.5 border-b-2 pointer-events-none"
                                style={{
                                  background: "var(--surface)",
                                  borderColor: "var(--edge)",
                                }}
                              >
                                <AlgorithmPreview id={item.id} />
                              </div>

                              {/* Description + Action Footer */}
                              <div
                                className="flex-1 flex flex-col justify-between gap-2 px-3 py-2.5"
                                style={{ background: "var(--surface)" }}
                              >
                                <p
                                  className="text-[13px] leading-snug line-clamp-2"
                                  style={{ color: "var(--soft)" }}
                                  title={item.description}
                                >
                                  {item.description}
                                </p>

                                <div className="flex items-center justify-between gap-2 pt-0.5">
                                  <span
                                    className="font-mono-tabular text-[10.5px] font-bold uppercase px-1.5 py-0.5 border border-dashed truncate"
                                    style={{
                                      color: "var(--ink)",
                                      borderColor: "var(--edge)",
                                      background: "var(--bg)",
                                    }}
                                  >
                                    {otherTopics.length > 0
                                      ? `Also in ${otherTopics.join(", ")}`
                                      : item.tag}
                                  </span>
                                  <span
                                    className="inline-flex items-center gap-1 shrink-0 text-xs font-bold underline underline-offset-4 group-hover:translate-x-0.5 transition-transform"
                                    style={{ color: "var(--ink)" }}
                                  >
                                    <Play className="w-3 h-3 fill-current" />
                                    Open
                                  </span>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
};
