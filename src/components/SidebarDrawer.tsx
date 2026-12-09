import React from "react";
import { Home, X } from "lucide-react";
import { AlgorithmMeta, VisualizerId } from "../algorithms/types";

interface SidebarDrawerProps {
  open: boolean;
  isHome: boolean;
  activeId: VisualizerId;
  items: AlgorithmMeta[];
  onHome: () => void;
  onSelect: (id: VisualizerId) => void;
  onClose: () => void;
}

export const SidebarDrawer: React.FC<SidebarDrawerProps> = ({
  open,
  isHome,
  activeId,
  items,
  onHome,
  onSelect,
  onClose,
}) => {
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
        aria-label="Algorithm selector"
        className={`fixed left-0 top-0 bottom-0 w-[280px] z-50 border-r-2 flex flex-col p-3.5 gap-3 transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--surface)",
          borderColor: "var(--edge)",
          boxShadow: "6px 0 0 var(--shadow)",
          color: "var(--ink)",
        }}
      >
        <div
          className="flex items-center justify-between pb-2.5 border-b-2"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-xl leading-none" style={{ color: "var(--ink)" }}>
              Algorithm Visualizers
            </span>
            <span className="text-xs" style={{ color: "var(--soft)" }}>
              Pick an algorithm to explore
            </span>
          </div>
          <button
            onClick={onClose}
            className="hlb-chip w-8 h-8 flex items-center justify-center cursor-pointer"
            title="Close sidebar (Esc)"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto flex flex-col gap-2 pr-0.5">
          <button
            onClick={() => {
              onHome();
              onClose();
            }}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border-2 text-left cursor-pointer transition-transform duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5"
            style={{
              background: isHome ? "var(--yellow)" : "var(--bg)",
              borderColor: isHome ? "var(--on-yellow)" : "var(--edge)",
              color: isHome ? "var(--on-yellow)" : "var(--ink)",
              boxShadow: "2px 2px 0 var(--shadow)",
            }}
          >
            <span className="inline-flex items-center gap-2 text-[13.5px] font-bold">
              <Home className="w-4 h-4" />
              Homepage (All Cards)
            </span>
          </button>

          {items.map((item) => {
            const isActive = !isHome && item.id === activeId;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(item.id);
                  onClose();
                }}
                className="w-full flex flex-col gap-1 px-3 py-2.5 rounded-xl border-2 text-left cursor-pointer transition-transform duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5"
                style={{
                  background: isActive ? "var(--yellow)" : "var(--bg)",
                  borderColor: isActive ? "var(--on-yellow)" : "var(--edge)",
                  color: isActive ? "var(--on-yellow)" : "var(--ink)",
                  boxShadow: "2px 2px 0 var(--shadow)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-bold">
                    {item.title}
                  </span>
                  <span
                    className="font-mono-tabular text-[11px] font-semibold shrink-0"
                    style={{
                      color: isActive ? "var(--on-yellow-soft)" : "var(--blue)",
                    }}
                  >
                    {item.tag}
                  </span>
                </div>
                <span
                  className="text-xs"
                  style={{
                    color: isActive ? "var(--on-yellow-soft)" : "var(--soft)",
                  }}
                >
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </nav>

        <div
          className="pt-2.5 border-t-2 text-[11px] leading-relaxed flex flex-col gap-1"
          style={{ borderColor: "var(--line)", color: "var(--soft)" }}
        >
          <div>
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[10px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              &larr;
            </kbd>{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[10px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              &rarr;
            </kbd>{" "}
            Step &middot;{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[10px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              Space
            </kbd>{" "}
            Play / Pause
          </div>
          <div>
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[10px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              R
            </kbd>{" "}
            Reset &middot;{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[10px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              Esc
            </kbd>{" "}
            Toggle menu
          </div>
        </div>
      </aside>
    </>
  );
};
