import React, { useEffect, useRef } from "react";
import { CodeLine } from "../algorithms/types";

interface PseudocodePanelProps {
  title: string;
  subtitle: string;
  codeLines: CodeLine[];
  activeLines: number[];
  className?: string;
}

export const PseudocodePanel: React.FC<PseudocodePanelProps> = ({
  title,
  subtitle,
  codeLines,
  activeLines,
  className = "flex",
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
    <section className={`hlb-card flex-1 min-h-0 flex-col p-2.5 sm:p-2 lg:p-3 gap-1.5 sm:gap-1 lg:gap-2 overflow-hidden ${className}`}>
      {/* Header */}
      <div
        className="shrink-0 flex items-center justify-between gap-2 pb-1 lg:pb-1.5 border-b-2 text-[10.5px] lg:text-xs font-semibold tracking-wide font-mono-tabular uppercase"
        style={{ borderColor: "var(--line)", color: "var(--soft)" }}
      >
        <span className="truncate">{title}</span>
        <span className="text-[10px] lg:text-[11px] shrink-0">{subtitle}</span>
      </div>

      {/* Pseudocode lines — readable on mobile, scales cleanly on desktop */}
      <div className="flex-1 min-h-0 font-mono-tabular flex flex-col justify-start lg:justify-center overflow-y-auto overflow-x-auto lg:overflow-hidden text-[11.5px] sm:text-[clamp(0.58rem,1.22vh,0.72rem)] lg:text-[clamp(0.68rem,1.35vh,0.84rem)]">
        {codeLines.map((line, idx) => {
          const isActive = line.num !== "" && activeSet.has(Number(line.num));
          const attachRef = isActive && !assignedRef;
          if (attachRef) assignedRef = true;
          return (
            <div
              key={idx}
              ref={attachRef ? firstActiveRef : undefined}
              className={`grid grid-cols-[12px_18px_1fr] lg:grid-cols-[16px_22px_1fr] items-center px-1 lg:px-2 py-[1px] lg:py-[2px] rounded-md whitespace-pre leading-[1.22] lg:leading-[1.34] transition-colors duration-100 ${
                isActive ? "code-line-active font-bold" : ""
              }`}
              style={{
                backgroundColor: isActive ? "var(--yellow)" : "transparent",
                color: isActive ? "var(--on-yellow)" : "var(--ink)",
              }}
            >
              <span
                className="text-[8.5px] lg:text-[10px] text-center"
                style={{
                  visibility: isActive ? "visible" : "hidden",
                  color: "var(--on-yellow)",
                }}
              >
                &#9654;
              </span>
              <span
                className="text-right pr-1.5 lg:pr-2 select-none text-[9.5px] lg:text-[11px]"
                style={{
                  color: isActive ? "var(--on-yellow-soft)" : "var(--muted)",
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
    </section>
  );
};
