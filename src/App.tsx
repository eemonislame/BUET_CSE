import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FastForward,
  Menu,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  BFS_CODE_LINES,
  BFS_PRESETS,
  BFS_PRESET_LIST,
  BfsNode,
  buildBfsTrace,
} from "./algorithms/bfs";
import {
  BST_CASES,
  BST_CODE_LINES,
  BST_PRESET_LIST,
  BST_REF_BOX_HTML,
} from "./algorithms/bst";
import {
  MS_CODE_LINES,
  MS_PRESETS,
  MS_PRESET_LIST,
  buildDiamondTrace,
} from "./algorithms/mergeSort";
import { LL_CODE_LINES, LL_STEPS } from "./algorithms/reverseLinkedList";
import { AlgorithmMeta, VisualizerId } from "./algorithms/types";
import { BfsStage } from "./components/BfsStage";
import { BstStage } from "./components/BstStage";
import { LinkedListStage } from "./components/LinkedListStage";
import { MergeSortStage } from "./components/MergeSortStage";
import { PseudocodePanel } from "./components/PseudocodePanel";
import { SidebarDrawer } from "./components/SidebarDrawer";

const ALGORITHM_LIST: AlgorithmMeta[] = [
  {
    id: "bfs",
    title: "BFS Traversal (CLRS)",
    subtitle: "Graph · CLRS 18 lines · Live Queue",
    tag: "Graph",
    codeTitle: "CLRS BFS Pseudocode",
    codeSub: "18 Lines",
    codeLines: BFS_CODE_LINES,
    presets: BFS_PRESET_LIST,
    hasSkipInit: true,
  },
  {
    id: "bst",
    title: "BST Node Deletion",
    subtitle: "Tree · CLRS 13 lines · 5 cases",
    tag: "Tree",
    codeTitle: "TREE_DELETE Pseudocode",
    codeSub: "13 Lines · All Cases",
    codeLines: BST_CODE_LINES,
    presets: BST_PRESET_LIST,
    hasSkipInit: false,
    refBoxHtml: BST_REF_BOX_HTML,
  },
  {
    id: "reverse-ll",
    title: "Reverse Singly Linked List",
    subtitle: "Linked List · Recursive C++ · 5 lines",
    tag: "Linked List",
    codeTitle: "Recursive C++ Implementation",
    codeSub: "5 Lines",
    codeLines: LL_CODE_LINES,
    presets: [],
    hasSkipInit: false,
  },
  {
    id: "merge-sort",
    title: "Merge Sort (Divide & Merge Tree)",
    subtitle: "Sorting · CLRS Divide & Conquer",
    tag: "Sorting",
    codeTitle: "CLRS MERGE-SORT & MERGE",
    codeSub: "11 Lines",
    codeLines: MS_CODE_LINES,
    presets: MS_PRESET_LIST,
    hasSkipInit: false,
  },
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeId, setActiveId] = useState<VisualizerId>("bfs");
  const [isPlaying, setIsPlaying] = useState(false);
  const [playDelayMs, setPlayDelayMs] = useState(700);

  // BFS State
  const [bfsPresetId, setBfsPresetId] = useState<string>("clrs");
  const [bfsNodes, setBfsNodes] = useState<BfsNode[]>(() =>
    BFS_PRESETS.clrs.nodes.map((n) => ({ ...n }))
  );
  const [bfsEdges, setBfsEdges] = useState<[string, string][]>(() =>
    BFS_PRESETS.clrs.edges.map((e) => [...e] as [string, string])
  );
  const [bfsSourceId, setBfsSourceId] = useState<string>(
    BFS_PRESETS.clrs.defaultSource
  );
  const [bfsStepIdx, setBfsStepIdx] = useState(0);

  const bfsTrace = useMemo(
    () => buildBfsTrace(bfsNodes, bfsEdges, bfsSourceId),
    [bfsNodes, bfsEdges, bfsSourceId]
  );

  // BST State
  const [bstCaseId, setBstCaseId] = useState<string>("leaf");
  const [bstStepIdx, setBstStepIdx] = useState(0);
  const currentBstCase = useMemo(
    () => BST_CASES.find((c) => c.id === bstCaseId) || BST_CASES[0],
    [bstCaseId]
  );

  // Linked List State
  const [llStepIdx, setLlStepIdx] = useState(0);

  // Merge Sort State
  const [msPresetId, setMsPresetId] = useState<string>("classic8");
  const [msStepIdx, setMsStepIdx] = useState(0);
  const msModel = useMemo(
    () => buildDiamondTrace(MS_PRESETS[msPresetId].arr),
    [msPresetId]
  );

  const activeMeta = useMemo(
    () => ALGORITHM_LIST.find((a) => a.id === activeId) || ALGORITHM_LIST[0],
    [activeId]
  );

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Derive unified step state for controls & right panel
  const viewState = useMemo(() => {
    if (activeId === "bfs") {
      const step = bfsTrace.steps[bfsStepIdx] || bfsTrace.steps[0];
      return {
        presetId: bfsPresetId,
        hintHtml: `Click node to set source <strong>${bfsSourceId}</strong> · Drag to move`,
        contextBannerHtml: null,
        displayStep: `Step ${bfsStepIdx} / ${bfsTrace.steps.length - 1}`,
        activeLines: step.line > 0 && step.line <= 18 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: bfsStepIdx > 0,
        canNext: bfsStepIdx < bfsTrace.steps.length - 1,
        canSkipInit: bfsStepIdx < bfsTrace.mainLoopIdx,
        minPlayDelay: 250,
      };
    }
    if (activeId === "bst") {
      const [line, , , text] = currentBstCase.steps[bstStepIdx];
      return {
        presetId: bstCaseId,
        hintHtml: "",
        contextBannerHtml: currentBstCase.idea,
        displayStep: `Step ${bstStepIdx + 1} / ${currentBstCase.steps.length}`,
        activeLines: line >= 0 ? [line] : [],
        phase: currentBstCase.label,
        explanation: text,
        canBack: bstStepIdx > 0,
        canNext: bstStepIdx < currentBstCase.steps.length - 1,
        canSkipInit: false,
        minPlayDelay: 950,
      };
    }
    if (activeId === "reverse-ll") {
      const st = LL_STEPS[llStepIdx];
      return {
        presetId: null,
        hintHtml: "List: <strong>15 &rarr; 5 &rarr; 10 &rarr; 32 &rarr; 12</strong>",
        contextBannerHtml: null,
        displayStep: `Step ${llStepIdx + 1} / ${LL_STEPS.length}`,
        activeLines: st.hl,
        phase:
          llStepIdx <= 4
            ? "Going down (Recursion)"
            : "Coming back up (Rewiring)",
        explanation: st.cap,
        canBack: llStepIdx > 0,
        canNext: llStepIdx < LL_STEPS.length - 1,
        canSkipInit: false,
        minPlayDelay: 600,
      };
    }
    // merge-sort
    const st = msModel.trace[msStepIdx];
    return {
      presetId: msPresetId,
      hintHtml:
        "Diamond tree: <strong>DIVIDE</strong> top-down, <strong>MERGE</strong> bottom-up",
      contextBannerHtml: null,
      displayStep: `Step ${msStepIdx + 1} / ${msModel.trace.length}`,
      activeLines: st.activeLines,
      phase: st.phase,
      explanation: st.explanation,
      canBack: msStepIdx > 0,
      canNext: msStepIdx < msModel.trace.length - 1,
      canSkipInit: false,
      minPlayDelay: 450,
    };
  }, [
    activeId,
    bfsTrace,
    bfsStepIdx,
    bfsPresetId,
    bfsSourceId,
    currentBstCase,
    bstStepIdx,
    bstCaseId,
    llStepIdx,
    msModel,
    msStepIdx,
    msPresetId,
  ]);

  const stepForward = useCallback(() => {
    if (activeId === "bfs") {
      if (bfsStepIdx < bfsTrace.steps.length - 1) {
        setBfsStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "bst") {
      if (bstStepIdx < currentBstCase.steps.length - 1) {
        setBstStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "reverse-ll") {
      if (llStepIdx < LL_STEPS.length - 1) {
        setLlStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (msStepIdx < msModel.trace.length - 1) {
      setMsStepIdx((s) => s + 1);
      return true;
    }
    return false;
  }, [
    activeId,
    bfsStepIdx,
    bfsTrace.steps.length,
    bstStepIdx,
    currentBstCase.steps.length,
    llStepIdx,
    msStepIdx,
    msModel.trace.length,
  ]);

  const stepBack = useCallback(() => {
    if (activeId === "bfs") {
      setBfsStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "bst") {
      setBstStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "reverse-ll") {
      setLlStepIdx((s) => Math.max(0, s - 1));
    } else {
      setMsStepIdx((s) => Math.max(0, s - 1));
    }
  }, [activeId]);

  const resetVisualizer = useCallback(() => {
    if (activeId === "bfs") setBfsStepIdx(0);
    else if (activeId === "bst") setBstStepIdx(0);
    else if (activeId === "reverse-ll") setLlStepIdx(0);
    else setMsStepIdx(0);
  }, [activeId]);

  const skipInit = useCallback(() => {
    if (activeId === "bfs") {
      setBfsStepIdx(bfsTrace.mainLoopIdx);
    }
  }, [activeId, bfsTrace.mainLoopIdx]);

  const selectPreset = useCallback(
    (presetId: string) => {
      stopPlayback();
      if (activeId === "bfs") {
        const p = BFS_PRESETS[presetId];
        setBfsPresetId(presetId);
        setBfsNodes(p.nodes.map((n) => ({ ...n })));
        setBfsEdges(p.edges.map((e) => [...e] as [string, string]));
        setBfsSourceId(p.defaultSource);
        setBfsStepIdx(0);
      } else if (activeId === "bst") {
        setBstCaseId(presetId);
        setBstStepIdx(0);
      } else if (activeId === "merge-sort") {
        setMsPresetId(presetId);
        setMsStepIdx(0);
      }
    },
    [activeId, stopPlayback]
  );

  // Playback interval
  const stepForwardRef = useRef(stepForward);
  stepForwardRef.current = stepForward;

  useEffect(() => {
    if (!isPlaying) return;
    const delay = Math.max(playDelayMs, viewState.minPlayDelay);
    const timer = window.setInterval(() => {
      const advanced = stepForwardRef.current();
      if (!advanced) {
        setIsPlaying(false);
      }
    }, delay);
    return () => window.clearInterval(timer);
  }, [isPlaying, playDelayMs, viewState.minPlayDelay]);

  const togglePlayback = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (!viewState.canNext) {
      resetVisualizer();
    }
    setIsPlaying(true);
  }, [isPlaying, viewState.canNext, resetVisualizer]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (document.activeElement as HTMLElement | null)?.tagName;
      if (tag && ["INPUT", "SELECT", "TEXTAREA"].includes(tag)) return;

      if (e.code === "Escape") {
        e.preventDefault();
        setSidebarOpen((o) => !o);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        stopPlayback();
        stepForward();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        stopPlayback();
        stepBack();
      } else if (e.code === "Space") {
        e.preventDefault();
        togglePlayback();
      } else if (e.code === "KeyR") {
        e.preventDefault();
        stopPlayback();
        resetVisualizer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stopPlayback, stepForward, stepBack, togglePlayback, resetVisualizer]);

  const handleMoveBfsNode = useCallback((id: string, x: number, y: number) => {
    setBfsNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x, y } : n))
    );
  }, []);

  const handleSelectBfsSource = useCallback(
    (id: string) => {
      stopPlayback();
      setBfsSourceId(id);
      setBfsStepIdx(0);
    },
    [stopPlayback]
  );

  return (
    <div className="w-screen h-dvh flex flex-col overflow-hidden bg-[#0b1016] text-slate-100">
      <SidebarDrawer
        open={sidebarOpen}
        activeId={activeId}
        items={ALGORITHM_LIST}
        onSelect={(id) => {
          stopPlayback();
          setActiveId(id);
        }}
        onClose={() => setSidebarOpen(false)}
      />

      {/* SLIM TOP BAR */}
      <header
        className="h-[40px] lg:h-[44px] shrink-0 border-b px-2 lg:px-3 flex items-center justify-between gap-2 lg:gap-3"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center gap-1.5 lg:gap-2.5 min-w-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-[11px] lg:text-xs font-bold px-2 py-1 lg:px-2.5 lg:py-1.5 rounded-md border inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap cursor-pointer transition-colors hover:border-[#38bdf8]"
            style={{
              background: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
            }}
            title="Open Algorithms menu (Esc)"
          >
            <Menu className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Algorithms</span>
          </button>
          <h1 className="text-[13px] lg:text-[15px] font-bold text-slate-100 truncate">
            {activeMeta.title}
          </h1>
        </div>

        <div className="flex items-center gap-2 lg:gap-3 min-w-0 max-w-[46vw] lg:max-w-none overflow-x-auto">
          {viewState.hintHtml && (
            <span
              className="text-xs text-slate-400 whitespace-nowrap hidden xl:inline [&_strong]:text-[#facc15] [&_strong]:font-mono-tabular"
              dangerouslySetInnerHTML={{ __html: viewState.hintHtml }}
            />
          )}

          {activeMeta.presets.length > 0 && (
            <div className="flex items-center gap-1 lg:gap-1.5 shrink-0">
              {activeMeta.presets.map((p) => {
                const active = p.id === viewState.presetId;
                return (
                  <button
                    key={p.id}
                    onClick={() => selectPreset(p.id)}
                    className="text-[10.5px] lg:text-xs font-semibold px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-md border whitespace-nowrap cursor-pointer transition-colors"
                    style={{
                      background: active
                        ? "var(--sky-soft)"
                        : "var(--bg-elevated)",
                      borderColor: active
                        ? "var(--sky)"
                        : "var(--border-strong)",
                      color: active ? "#f1f5f9" : "var(--text-secondary)",
                    }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* WORKSPACE: SIDE-BY-SIDE ON HORIZONTAL (LANDSCAPE) SCREENS, STACKED ON VERTICAL (PORTRAIT) SCREENS */}
      <main className="flex-1 min-h-0 flex flex-col landscape:grid landscape:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-1.5 lg:gap-2.5 p-1.5 lg:p-2.5">
        {/* LEFT / TOP COLUMN: INTERACTIVE STAGE + PLAYBACK CONTROLS */}
        <div className="flex flex-col gap-1.5 lg:gap-2 min-h-0 min-w-0 flex-[1.25] landscape:flex-none">
          <section
            className="flex-1 min-h-0 relative stage-grid-bg border rounded-[10px] flex flex-col overflow-hidden select-none"
            style={{ borderColor: "var(--border)" }}
          >
            {activeId === "bfs" && (
              <BfsStage
                nodes={bfsNodes}
                edges={bfsEdges}
                step={bfsTrace.steps[bfsStepIdx] || bfsTrace.steps[0]}
                sourceId={bfsSourceId}
                onMoveNode={handleMoveBfsNode}
                onSelectSource={handleSelectBfsSource}
              />
            )}
            {activeId === "bst" && (
              <BstStage bstCase={currentBstCase} stepIdx={bstStepIdx} />
            )}
            {activeId === "reverse-ll" && (
              <LinkedListStage stepIdx={llStepIdx} />
            )}
            {activeId === "merge-sort" && (
              <MergeSortStage model={msModel} stepIdx={msStepIdx} />
            )}
          </section>

          {/* PLAYBACK CONTROLS BAR */}
          <section
            className="shrink-0 flex items-center justify-between gap-1 lg:gap-2 px-1.5 py-1 sm:px-2 sm:py-1.5 lg:px-2.5 lg:py-2 rounded-[10px] border flex-nowrap"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center gap-1 lg:gap-1.5 shrink-0">
              <button
                onClick={() => {
                  stopPlayback();
                  stepBack();
                }}
                disabled={!viewState.canBack}
                className="text-[11px] lg:text-xs font-bold border px-1.5 py-1 sm:px-2 lg:px-2.5 lg:py-1.5 rounded-md inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#38bdf8] transition-colors"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                  color: "var(--text-primary)",
                }}
                title="Previous Step (Left Arrow)"
                aria-label="Previous Step"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back</span>
              </button>

              <button
                onClick={togglePlayback}
                className="text-[11px] lg:text-xs font-bold border px-2 py-1 sm:px-2.5 lg:px-3 lg:py-1.5 rounded-md inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  background: "var(--sky)",
                  borderColor: "var(--sky)",
                  color: "#0b1016",
                }}
                title="Play / Pause (Space)"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  stopPlayback();
                  stepForward();
                }}
                disabled={!viewState.canNext}
                className="text-[11px] lg:text-xs font-bold border px-1.5 py-1 sm:px-2 lg:px-2.5 lg:py-1.5 rounded-md inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#38bdf8] transition-colors"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                  color: "var(--text-primary)",
                }}
                title="Next Step (Right Arrow)"
                aria-label="Next Step"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              {activeMeta.hasSkipInit && (
                <button
                  onClick={() => {
                    stopPlayback();
                    skipInit();
                  }}
                  disabled={!viewState.canSkipInit}
                  className="text-[10.5px] lg:text-xs font-bold border px-1.5 py-1 sm:px-2 lg:px-2.5 lg:py-1.5 rounded-md inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#38bdf8] transition-colors"
                  style={{
                    background: "var(--bg-elevated)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-primary)",
                  }}
                  title="Jump directly to main while loop"
                >
                  <FastForward className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                  <span className="sm:hidden">Skip</span>
                  <span className="hidden sm:inline">Skip Init</span>
                </button>
              )}

              <button
                onClick={() => {
                  stopPlayback();
                  resetVisualizer();
                }}
                className="text-[11px] lg:text-xs font-bold border px-1.5 py-1 sm:px-2 lg:px-2.5 lg:py-1.5 rounded-md inline-flex items-center gap-1 whitespace-nowrap cursor-pointer hover:border-[#38bdf8] transition-colors"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                  color: "var(--text-primary)",
                }}
                title="Reset (R)"
                aria-label="Reset"
              >
                <RotateCcw className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3 text-[10.5px] lg:text-xs text-slate-400 min-w-0">
              <label className="flex items-center gap-1 lg:gap-2 cursor-pointer">
                <span className="hidden sm:inline">Speed</span>
                <input
                  type="range"
                  min={250}
                  max={1500}
                  step={50}
                  value={playDelayMs}
                  onChange={(e) => setPlayDelayMs(Number(e.target.value))}
                  className="w-[38px] sm:w-[60px] lg:w-[72px] accent-[#38bdf8] cursor-pointer"
                  aria-label="Playback delay in milliseconds"
                />
                <span className="hidden sm:inline font-mono-tabular text-[11px] text-slate-300 w-11">
                  {playDelayMs}ms
                </span>
              </label>

              <span className="font-mono-tabular font-bold text-slate-100 sm:min-w-[82px] lg:min-w-[88px] text-right whitespace-nowrap">
                <span className="sm:hidden">
                  {viewState.displayStep.replace("Step ", "")}
                </span>
                <span className="hidden sm:inline">{viewState.displayStep}</span>
              </span>
            </div>
          </section>
        </div>

        {/* RIGHT / BOTTOM COLUMN: PSEUDOCODE + STEP EXPLANATION */}
        <div className="flex flex-col gap-1.5 lg:gap-2 min-h-0 min-w-0 flex-1 landscape:flex-none">
          <PseudocodePanel
            title={activeMeta.codeTitle}
            subtitle={activeMeta.codeSub}
            codeLines={activeMeta.codeLines}
            activeLines={viewState.activeLines}
            contextBannerHtml={viewState.contextBannerHtml}
            refBoxHtml={activeMeta.refBoxHtml}
          />

          <section
            aria-live="polite"
            className="shrink-0 min-h-[54px] max-h-[76px] lg:min-h-[82px] lg:max-h-[116px] overflow-y-auto rounded-[10px] border px-2.5 py-1.5 lg:px-3 lg:py-2.5 text-[11.5px] lg:text-[13px] leading-snug lg:leading-relaxed text-slate-100 flex flex-col justify-center gap-0.5 lg:gap-1"
            style={{
              background: "var(--bg-card)",
              borderColor: "rgba(250, 204, 21, 0.35)",
            }}
          >
            {viewState.phase && (
              <div
                className="font-mono-tabular text-[10px] lg:text-[11px] font-bold tracking-wide"
                style={{ color: "var(--yellow)" }}
              >
                {viewState.phase}
              </div>
            )}
            <div
              className="explanation-rich"
              dangerouslySetInnerHTML={{ __html: viewState.explanation }}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
