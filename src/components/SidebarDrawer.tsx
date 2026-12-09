import React from "react";
import { X } from "lucide-react";
import { AlgorithmMeta, VisualizerId } from "../algorithms/types";

interface SidebarDrawerProps {
  open: boolean;
  activeId: VisualizerId;
  items: AlgorithmMeta[];
  onSelect: (id: VisualizerId) => void;
  onClose: () => void;
}

export const SidebarDrawer: React.FC<SidebarDrawerProps> = ({
  open,
  activeId,
  items,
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
          background: "rgba(5, 8, 12, 0.65)",
          backdropFilter: "blur(2px)",
        }}
      />
      <aside
        aria-label="Algorithm selector"
        className={`fixed left-0 top-0 bottom-0 w-[274px] z-50 border-r flex flex-col p-3.5 gap-3 transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-strong)",
          boxShadow: "12px 0 40px rgba(0, 0, 0, 0.6)",
        }}
      >
        <div
          className="flex items-center justify-between pb-2.5 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-bold text-slate-100">
              Algorithm Visualizers
            </span>
            <span className="text-xs text-slate-400">
              Pick an algorithm to explore
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-md border flex items-center justify-center text-slate-400 hover:text-slate-100 cursor-pointer transition-colors"
            style={{
              background: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
            }}
            title="Close sidebar (Esc)"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto flex flex-col gap-2 pr-0.5">
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(item.id);
                  onClose();
                }}
                className="w-full flex flex-col gap-1 px-3 py-2.5 rounded-lg border text-left cursor-pointer transition-colors"
                style={{
                  background: isActive ? "var(--sky-soft)" : "var(--bg-elevated)",
                  borderColor: isActive ? "var(--sky)" : "var(--border)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-slate-100">
                    {item.title}
                  </span>
                  <span
                    className="font-mono-tabular text-[11px] font-semibold shrink-0"
                    style={{
                      color: isActive ? "#7dd3fc" : "var(--sky)",
                    }}
                  >
                    {item.tag}
                  </span>
                </div>
                <span className="text-xs text-slate-400">{item.subtitle}</span>
              </button>
            );
          })}
        </nav>

        <div
          className="pt-2.5 border-t text-[11px] text-slate-400 leading-relaxed flex flex-col gap-1"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <kbd className="font-mono-tabular px-1.5 py-0.5 rounded bg-[#17212f] border border-[#364a66] text-slate-100 text-[10px]">
              &larr;
            </kbd>{" "}
            <kbd className="font-mono-tabular px-1.5 py-0.5 rounded bg-[#17212f] border border-[#364a66] text-slate-100 text-[10px]">
              &rarr;
            </kbd>{" "}
            Step &middot;{" "}
            <kbd className="font-mono-tabular px-1.5 py-0.5 rounded bg-[#17212f] border border-[#364a66] text-slate-100 text-[10px]">
              Space
            </kbd>{" "}
            Play / Pause
          </div>
          <div>
            <kbd className="font-mono-tabular px-1.5 py-0.5 rounded bg-[#17212f] border border-[#364a66] text-slate-100 text-[10px]">
              R
            </kbd>{" "}
            Reset &middot;{" "}
            <kbd className="font-mono-tabular px-1.5 py-0.5 rounded bg-[#17212f] border border-[#364a66] text-slate-100 text-[10px]">
              Esc
            </kbd>{" "}
            Toggle menu
          </div>
        </div>
      </aside>
    </>
  );
};
