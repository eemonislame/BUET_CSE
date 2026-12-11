import React from "react";
import { BookOpen, Keyboard, Palette, X } from "lucide-react";

interface GuideDrawerProps {
  open: boolean;
  onClose: () => void;
}

const COMPLEXITY_CHEATSHEET = [
  { name: "Insertion Sort", best: "Θ(n)", avg: "Θ(n²)", worst: "Θ(n²)", space: "O(1)" },
  { name: "Merge Sort", best: "Θ(n log n)", avg: "Θ(n log n)", worst: "Θ(n log n)", space: "O(n)" },
  { name: "Quick Sort", best: "Θ(n log n)", avg: "Θ(n log n)", worst: "Θ(n²)", space: "O(log n)" },
  { name: "Heapsort", best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)" },
  { name: "Build Heap", best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(1)" },
  { name: "Heapify / PQ Ops", best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
  { name: "BFS / DFS", best: "Θ(V + E)", avg: "Θ(V + E)", worst: "Θ(V + E)", space: "O(V)" },
  { name: "BST Delete", best: "O(log n)", avg: "O(log n)", worst: "O(n)", space: "O(h)" },
  { name: "Reverse Linked List", best: "Θ(n)", avg: "Θ(n)", worst: "Θ(n)", space: "O(n)" },
];

const COLOR_LEGEND = [
  { label: "Sorted / Valid / Done", bg: "var(--mint)", border: "var(--green)" },
  { label: "Pivot / Active Key / Focus", bg: "var(--orange-soft)", border: "var(--orange)" },
  { label: "≤ Pivot / Queue / Compare", bg: "var(--blue-soft)", border: "var(--blue)" },
  { label: "> Pivot / Candidate / Child", bg: "var(--violet-soft)", border: "var(--violet)" },
  { label: "Swap / Violation / Cut", bg: "var(--red-soft)", border: "var(--red)" },
];

export const GuideDrawer: React.FC<GuideDrawerProps> = ({ open, onClose }) => {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 transition-opacity duration-200 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          background: "rgba(35, 35, 35, 0.45)",
          backdropFilter: "blur(2px)",
        }}
      />
      <aside
        aria-label="Complexity cheat sheet and keyboard shortcuts"
        className={`fixed left-0 top-0 bottom-0 w-[320px] max-w-[92vw] z-50 border-r-2 flex flex-col p-4 gap-3.5 transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--surface)",
          borderColor: "var(--edge)",
          boxShadow: open ? "6px 0 0 var(--shadow)" : "none",
          color: "var(--ink)",
        }}
      >
        <div
          className="flex items-center justify-between pb-2.5 border-b-2"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" style={{ color: "var(--orange)" }} />
            <div className="flex flex-col">
              <span className="font-display text-xl leading-none" style={{ color: "var(--ink)" }}>
                CS Cheat Sheet
              </span>
              <span className="text-xs mt-0.5" style={{ color: "var(--soft)" }}>
                Big-O Reference · Colors · Shortcuts
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="hlb-chip w-8 h-8 flex items-center justify-center cursor-pointer"
            title="Close Cheat Sheet (Esc)"
            aria-label="Close Cheat Sheet"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-4 pr-0.5">
          {/* Big-O Complexity Quick Table */}
          <section className="flex flex-col gap-2">
            <h3
              className="font-mono-tabular text-xs font-bold uppercase tracking-wider"
              style={{ color: "var(--soft)" }}
            >
              Time &amp; Space Complexity
            </h3>
            <div
              className="rounded-xl border-2 overflow-hidden"
              style={{
                background: "var(--bg)",
                borderColor: "var(--edge)",
                boxShadow: "3px 3px 0 var(--shadow)",
              }}
            >
              {COMPLEXITY_CHEATSHEET.map((row, idx) => (
                <div
                  key={row.name}
                  className="px-3 py-2 flex flex-col gap-0.5"
                  style={{
                    borderTop: idx > 0 ? "1.5px solid var(--line)" : "none",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-bold" style={{ color: "var(--ink)" }}>
                      {row.name}
                    </span>
                    <span
                      className="font-mono-tabular text-[11px] font-semibold px-1.5 py-0.5 rounded border"
                      style={{
                        background: "var(--surface)",
                        borderColor: "var(--edge)",
                        color: "var(--soft)",
                      }}
                    >
                      Space: {row.space}
                    </span>
                  </div>
                  <div
                    className="font-mono-tabular text-[11.5px] flex flex-wrap gap-x-2.5"
                    style={{ color: "var(--soft)" }}
                  >
                    <span>Best: <strong style={{ color: "var(--green)" }}>{row.best}</strong></span>
                    <span>Avg: <strong style={{ color: "var(--blue)" }}>{row.avg}</strong></span>
                    <span>Worst: <strong style={{ color: "var(--red)" }}>{row.worst}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Visual Color Language */}
          <section className="flex flex-col gap-2">
            <h3
              className="font-mono-tabular text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
              style={{ color: "var(--soft)" }}
            >
              <Palette className="w-3.5 h-3.5" />
              Diagram Color Guide
            </h3>
            <div
              className="rounded-xl border-2 p-2.5 flex flex-col gap-2"
              style={{
                background: "var(--bg)",
                borderColor: "var(--edge)",
                boxShadow: "3px 3px 0 var(--shadow)",
              }}
            >
              {COLOR_LEGEND.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5 text-[12.5px] font-semibold">
                  <span
                    className="w-4 h-4 rounded-md border-2 shrink-0"
                    style={{ background: item.bg, borderColor: item.border }}
                  />
                  <span style={{ color: "var(--ink)" }}>{item.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Keyboard Controls Footer */}
        <div
          className="pt-2.5 border-t-2 text-xs leading-relaxed flex flex-col gap-1.5"
          style={{ borderColor: "var(--line)", color: "var(--soft)" }}
        >
          <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Keyboard className="w-3.5 h-3.5" />
            Visualizer Shortcuts
          </div>
          <div>
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              &larr;
            </kbd>{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              &rarr;
            </kbd>{" "}
            Step &middot;{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              Space
            </kbd>{" "}
            Play / Pause
          </div>
          <div>
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              R
            </kbd>{" "}
            Reset &middot;{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              Esc
            </kbd>{" "}
            Toggle Cheat Sheet
          </div>
        </div>
      </aside>
    </>
  );
};
