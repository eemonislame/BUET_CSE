import React, { useEffect, useRef } from "react";
import { CodeLine } from "../algorithms/types";

interface PseudocodePanelProps {
  title: string;
  subtitle: string;
  codeLines: CodeLine[];
  activeLines: number[];
  contextBannerHtml?: string | null;
  refBoxHtml?: string | null;
}

export const PseudocodePanel: React.FC<PseudocodePanelProps> = ({
  title,
  subtitle,
  codeLines,
  activeLines,
  contextBannerHtml,
  refBoxHtml,
}) => {
  const activeSet = new Set(activeLines);
  const firstActiveRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = firstActiveRef.current;
    const container = el?.parentElement;
    if (el && container && container.scrollHeight > container.clientHeight) {
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [activeLines]);

  let assignedRef = false;

  return (
    <section
      className="flex-1 min-h-0 flex flex-col rounded-[10px] border p-2 lg:p-3 gap-1 lg:gap-2 overflow-hidden"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      {/* Header */}
      <div
        className="shrink-0 flex items-center justify-between pb-1 lg:pb-1.5 border-b text-[10.5px] lg:text-xs font-bold tracking-wide text-slate-400"
        style={{ borderColor: "var(--border)" }}
      >
        <span>{title}</span>
        <span className="font-mono-tabular text-[10px] lg:text-[11px] font-semibold text-slate-400">
          {subtitle}
        </span>
      </div>

      {/* Optional context banner */}
      {contextBannerHtml && (
        <div
          className="shrink-0 rounded-md border px-2 py-1 lg:px-2.5 lg:py-1.5 text-[10.5px] lg:text-xs text-slate-300 leading-snug explanation-rich"
          style={{
            background: "var(--bg-elevated)",
            borderColor: "var(--border-strong)",
          }}
          dangerouslySetInnerHTML={{ __html: contextBannerHtml }}
        />
      )}

      {/* Pseudocode lines — compact on mobile, scales cleanly on desktop */}
      <div className="flex-1 min-h-0 font-mono-tabular flex flex-col justify-start lg:justify-center overflow-y-auto lg:overflow-hidden text-[clamp(0.58rem,1.22vh,0.72rem)] lg:text-[clamp(0.68rem,1.35vh,0.84rem)]">
        {codeLines.map((line, idx) => {
          const isActive = line.num !== "" && activeSet.has(Number(line.num));
          const attachRef = isActive && !assignedRef;
          if (attachRef) assignedRef = true;
          return (
            <div
              key={idx}
              ref={attachRef ? firstActiveRef : undefined}
              className={`grid grid-cols-[12px_18px_1fr] lg:grid-cols-[16px_22px_1fr] items-center px-1 lg:px-2 py-[1px] lg:py-[2px] rounded whitespace-pre leading-[1.22] lg:leading-[1.34] transition-colors duration-100 ${
                isActive ? "code-line-active font-bold" : ""
              }`}
              style={{
                backgroundColor: isActive ? "var(--yellow)" : "transparent",
                color: isActive ? "var(--yellow-ink)" : "var(--text-primary)",
              }}
            >
              <span
                className="text-[8.5px] lg:text-[10px] text-center"
                style={{
                  visibility: isActive ? "visible" : "hidden",
                  color: "var(--yellow-ink)",
                }}
              >
                &#9654;
              </span>
              <span
                className="text-right pr-1.5 lg:pr-2 select-none text-[9.5px] lg:text-[11px]"
                style={{
                  color: isActive ? "var(--yellow-ink)" : "var(--text-muted)",
                  fontWeight: isActive ? 700 : 400,
                }}
              >
                {line.num === "" ? "" : line.num}
              </span>
              <span dangerouslySetInnerHTML={{ __html: line.html }} />
            </div>
          );
        })}
      </div>

      {/* Optional reference box (e.g. TRANSPLANT definition for BST) */}
      {refBoxHtml && (
        <div
          className="shrink-0 rounded-md border px-2 py-1 lg:px-2.5 lg:py-2 font-mono-tabular text-[10px] lg:text-[11px] leading-snug text-slate-300"
          style={{
            background: "var(--bg-elevated)",
            borderColor: "var(--border-strong)",
          }}
          dangerouslySetInnerHTML={{ __html: refBoxHtml }}
        />
      )}
    </section>
  );
};
