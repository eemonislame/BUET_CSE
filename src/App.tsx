import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FastForward,
  Home,
  Menu,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
} from "lucide-react";
import {
  BFS_CODE_LINES,
  BFS_PRESETS,
  BFS_PRESET_LIST,
  BfsNode,
  buildBfsTrace,
} from "./algorithms/bfs";
import {
  DFS_CODE_LINES,
  DFS_PRESETS,
  DFS_PRESET_LIST,
  DfsNode,
  buildDfsTrace,
} from "./algorithms/dfs";
import {
  BST_CASES,
  BST_CODE_LINES,
  BST_PRESET_LIST,
  BST_REF_BOX_HTML,
} from "./algorithms/bst";
import {
  HEAP_REF_BOX_HTML,
  MAX_HEAPIFY_CODE_LINES,
  MAX_HEAP_PRESETS,
  MAX_HEAP_PRESET_LIST,
  MIN_HEAPIFY_CODE_LINES,
  MIN_HEAP_PRESETS,
  MIN_HEAP_PRESET_LIST,
  buildHeapifyTrace,
} from "./algorithms/heapify";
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
import { DfsStage } from "./components/DfsStage";
import { HeapStage } from "./components/HeapStage";
import { HomePage } from "./components/HomePage";
import { LinkedListStage } from "./components/LinkedListStage";
import { MergeSortStage } from "./components/MergeSortStage";
import { PseudocodePanel } from "./components/PseudocodePanel";
import { SidebarDrawer } from "./components/SidebarDrawer";

const ALGORITHM_LIST: AlgorithmMeta[] = [
  {
    id: "bfs",
    title: "BFS Traversal (CLRS)",
    subtitle: "Graph · CLRS 18 lines · Live Queue",
    description:
      "Explores a graph level by level from a source vertex using a color-coded FIFO queue to find shortest path distances.",
    complexity: "Θ(V + E)",
    tag: "Graph",
    codeTitle: "CLRS BFS Pseudocode",
    codeSub: "18 Lines",
    codeLines: BFS_CODE_LINES,
    presets: BFS_PRESET_LIST,
    hasSkipInit: true,
  },
  {
    id: "dfs",
    title: "DFS Traversal (CLRS)",
    subtitle: "Graph · CLRS 17 lines · Stack & Timestamps",
    description:
      "Dives deep along each branch via recursion, tracking White, Green, and Red states, call stack frames, and discovery/finishing times (d / f).",
    complexity: "Θ(V + E)",
    tag: "Graph",
    codeTitle: "CLRS DFS & DFS-VISIT",
    codeSub: "17 Lines",
    codeLines: DFS_CODE_LINES,
    presets: DFS_PRESET_LIST,
    hasSkipInit: true,
  },
  {
    id: "min-heapify",
    title: "Min-Heapify (Tree & Array)",
    subtitle: "Heap · CLRS 10 lines · 1-Based Array",
    description:
      "Fixes a single min-heap violation at index i by letting A[i] float down to its smallest child across both the binary tree and 1-based array.",
    complexity: "O(log n)",
    tag: "Heap",
    codeTitle: "CLRS MIN-HEAPIFY(A, i)",
    codeSub: "10 Lines",
    codeLines: MIN_HEAPIFY_CODE_LINES,
    presets: MIN_HEAP_PRESET_LIST,
    hasSkipInit: false,
    refBoxHtml: HEAP_REF_BOX_HTML,
  },
  {
    id: "max-heapify",
    title: "Max-Heapify (Tree & Array)",
    subtitle: "Heap · CLRS 10 lines · 1-Based Array",
    description:
      "Restores the max-heap property when A[i] is smaller than its children by sinking A[i] toward the largest child in tree and array views.",
    complexity: "O(log n)",
    tag: "Heap",
    codeTitle: "CLRS MAX-HEAPIFY(A, i)",
    codeSub: "10 Lines",
    codeLines: MAX_HEAPIFY_CODE_LINES,
    presets: MAX_HEAP_PRESET_LIST,
    hasSkipInit: false,
    refBoxHtml: HEAP_REF_BOX_HTML,
  },
  {
    id: "bst",
    title: "BST Node Deletion",
    subtitle: "Tree · CLRS 13 lines · 5 cases",
    description:
      "Steps through all five CLRS TREE_DELETE pointer rewiring cases—leaf, single child, immediate successor, and deep successor.",
    complexity: "O(h)",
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
    description:
      "Visualizes recursive stack unwinding and pointer rewiring as each node flips its next link to reverse a linked list in place.",
    complexity: "O(n)",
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
    description:
      "Animates the top-down array split phase and bottom-up sorted merge comparisons across a full diamond recursion tree.",
    complexity: "Θ(n log n)",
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
  const [activeView, setActiveView] = useState<"home" | "visualizer">("home");
  const [activeId, setActiveId] = useState<VisualizerId>("bfs");
  const [isPlaying, setIsPlaying] = useState(false);
  const [playDelayMs, setPlayDelayMs] = useState(700);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("hlb-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // ignore storage access errors
    }
    return "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("hlb-theme", theme);
    } catch {
      // ignore storage access errors
    }
  }, [theme]);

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

  // DFS State
  const [dfsPresetId, setDfsPresetId] = useState<string>("lecture");
  const [dfsNodes, setDfsNodes] = useState<DfsNode[]>(() =>
    DFS_PRESETS.lecture.nodes.map((n) => ({ ...n }))
  );
  const [dfsEdges, setDfsEdges] = useState<[string, string][]>(() =>
    DFS_PRESETS.lecture.edges.map((e) => [...e] as [string, string])
  );
  const [dfsDirected, setDfsDirected] = useState<boolean>(
    DFS_PRESETS.lecture.directed
  );
  const [dfsStartId, setDfsStartId] = useState<string>(
    DFS_PRESETS.lecture.defaultStart
  );
  const [dfsStepIdx, setDfsStepIdx] = useState(0);

  const dfsTrace = useMemo(
    () => buildDfsTrace(dfsNodes, dfsEdges, dfsDirected, dfsStartId),
    [dfsNodes, dfsEdges, dfsDirected, dfsStartId]
  );

  // Min-Heapify State
  const [minHeapPresetId, setMinHeapPresetId] = useState<string>("slide1");
  const [minHeapStepIdx, setMinHeapStepIdx] = useState(0);
  const currentMinHeapPreset = useMemo(
    () => MIN_HEAP_PRESETS[minHeapPresetId] || MIN_HEAP_PRESETS.slide1,
    [minHeapPresetId]
  );
  const minHeapTrace = useMemo(
    () =>
      buildHeapifyTrace(
        "min",
        currentMinHeapPreset.arr,
        currentMinHeapPreset.startIndex
      ),
    [currentMinHeapPreset]
  );

  // Max-Heapify State
  const [maxHeapPresetId, setMaxHeapPresetId] = useState<string>("clrs2");
  const [maxHeapStepIdx, setMaxHeapStepIdx] = useState(0);
  const currentMaxHeapPreset = useMemo(
    () => MAX_HEAP_PRESETS[maxHeapPresetId] || MAX_HEAP_PRESETS.clrs2,
    [maxHeapPresetId]
  );
  const maxHeapTrace = useMemo(
    () =>
      buildHeapifyTrace(
        "max",
        currentMaxHeapPreset.arr,
        currentMaxHeapPreset.startIndex
      ),
    [currentMaxHeapPreset]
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
    if (activeId === "dfs") {
      const step = dfsTrace.steps[dfsStepIdx] || dfsTrace.steps[0];
      return {
        presetId: dfsPresetId,
        hintHtml: `Click node to start at <strong>${dfsStartId}</strong> · Drag to move`,
        contextBannerHtml: null,
        displayStep: `Step ${dfsStepIdx} / ${dfsTrace.steps.length - 1}`,
        activeLines: step.line > 0 && step.line <= 17 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: dfsStepIdx > 0,
        canNext: dfsStepIdx < dfsTrace.steps.length - 1,
        canSkipInit: dfsStepIdx < dfsTrace.mainLoopIdx,
        minPlayDelay: 250,
      };
    }
    if (activeId === "min-heapify") {
      const step = minHeapTrace[minHeapStepIdx] || minHeapTrace[0];
      return {
        presetId: minHeapPresetId,
        hintHtml: `1-based indices: <strong>l = 2i</strong>, <strong>r = 2i + 1</strong>`,
        contextBannerHtml: currentMinHeapPreset.note,
        displayStep: `Step ${minHeapStepIdx} / ${minHeapTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 10 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: minHeapStepIdx > 0,
        canNext: minHeapStepIdx < minHeapTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 450,
      };
    }
    if (activeId === "max-heapify") {
      const step = maxHeapTrace[maxHeapStepIdx] || maxHeapTrace[0];
      return {
        presetId: maxHeapPresetId,
        hintHtml: `1-based indices: <strong>l = 2i</strong>, <strong>r = 2i + 1</strong>`,
        contextBannerHtml: currentMaxHeapPreset.note,
        displayStep: `Step ${maxHeapStepIdx} / ${maxHeapTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 10 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: maxHeapStepIdx > 0,
        canNext: maxHeapStepIdx < maxHeapTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 450,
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
    dfsTrace,
    dfsStepIdx,
    dfsPresetId,
    dfsStartId,
    minHeapTrace,
    minHeapStepIdx,
    minHeapPresetId,
    currentMinHeapPreset,
    maxHeapTrace,
    maxHeapStepIdx,
    maxHeapPresetId,
    currentMaxHeapPreset,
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
    if (activeId === "dfs") {
      if (dfsStepIdx < dfsTrace.steps.length - 1) {
        setDfsStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "min-heapify") {
      if (minHeapStepIdx < minHeapTrace.length - 1) {
        setMinHeapStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "max-heapify") {
      if (maxHeapStepIdx < maxHeapTrace.length - 1) {
        setMaxHeapStepIdx((s) => s + 1);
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
    dfsStepIdx,
    dfsTrace.steps.length,
    minHeapStepIdx,
    minHeapTrace.length,
    maxHeapStepIdx,
    maxHeapTrace.length,
    bstStepIdx,
    currentBstCase.steps.length,
    llStepIdx,
    msStepIdx,
    msModel.trace.length,
  ]);

  const stepBack = useCallback(() => {
    if (activeId === "bfs") {
      setBfsStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "dfs") {
      setDfsStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "min-heapify") {
      setMinHeapStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "max-heapify") {
      setMaxHeapStepIdx((s) => Math.max(0, s - 1));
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
    else if (activeId === "dfs") setDfsStepIdx(0);
    else if (activeId === "min-heapify") setMinHeapStepIdx(0);
    else if (activeId === "max-heapify") setMaxHeapStepIdx(0);
    else if (activeId === "bst") setBstStepIdx(0);
    else if (activeId === "reverse-ll") setLlStepIdx(0);
    else setMsStepIdx(0);
  }, [activeId]);

  const skipInit = useCallback(() => {
    if (activeId === "bfs") {
      setBfsStepIdx(bfsTrace.mainLoopIdx);
    } else if (activeId === "dfs") {
      setDfsStepIdx(dfsTrace.mainLoopIdx);
    }
  }, [activeId, bfsTrace.mainLoopIdx, dfsTrace.mainLoopIdx]);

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
      } else if (activeId === "dfs") {
        const p = DFS_PRESETS[presetId];
        setDfsPresetId(presetId);
        setDfsNodes(p.nodes.map((n) => ({ ...n })));
        setDfsEdges(p.edges.map((e) => [...e] as [string, string]));
        setDfsDirected(p.directed);
        setDfsStartId(p.defaultStart);
        setDfsStepIdx(0);
      } else if (activeId === "min-heapify") {
        setMinHeapPresetId(presetId);
        setMinHeapStepIdx(0);
      } else if (activeId === "max-heapify") {
        setMaxHeapPresetId(presetId);
        setMaxHeapStepIdx(0);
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
        return;
      }

      if (activeView !== "visualizer") return;

      if (e.code === "ArrowRight") {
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
  }, [activeView, stopPlayback, stepForward, stepBack, togglePlayback, resetVisualizer]);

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

  const handleMoveDfsNode = useCallback((id: string, x: number, y: number) => {
    setDfsNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x, y } : n))
    );
  }, []);

  const handleSelectDfsStart = useCallback(
    (id: string) => {
      stopPlayback();
      setDfsStartId(id);
      setDfsStepIdx(0);
    },
    [stopPlayback]
  );

  const openVisualizer = useCallback(
    (id: VisualizerId) => {
      stopPlayback();
      setActiveId(id);
      setActiveView("visualizer");
    },
    [stopPlayback]
  );

  const goHome = useCallback(() => {
    stopPlayback();
    setActiveView("home");
  }, [stopPlayback]);

  return (
    <div
      className="w-screen h-dvh flex flex-col overflow-hidden"
      style={{ background: "var(--bg)", color: "var(--ink)" }}
    >
      <SidebarDrawer
        open={sidebarOpen}
        isHome={activeView === "home"}
        activeId={activeId}
        items={ALGORITHM_LIST}
        onHome={goHome}
        onSelect={openVisualizer}
        onClose={() => setSidebarOpen(false)}
      />

      {/* SLIM TOP BAR (HARNESS LEADERBOARD WARM PAPER + INK) */}
      <header
        className="h-[44px] lg:h-[48px] shrink-0 border-b-2 px-2 lg:px-3.5 flex items-center justify-between gap-2 lg:gap-3"
        style={{
          background: "var(--topbar)",
          borderColor: "var(--edge)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="flex items-center gap-1.5 lg:gap-2.5 min-w-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="hlb-chip text-[11px] lg:text-xs font-semibold px-2.5 py-1 lg:px-3 lg:py-1 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            title="Open Algorithms menu (Esc)"
          >
            <Menu className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Algorithms</span>
          </button>

          {activeView === "visualizer" && (
            <button
              onClick={goHome}
              className="hlb-chip text-[11px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              title="Back to Homepage"
              aria-label="Back to Homepage"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Home</span>
            </button>
          )}

          {activeView === "home" ? (
            <h1
              className="text-[14px] lg:text-[17px] font-bold truncate"
              style={{ color: "var(--ink)" }}
            >
              <span
                className="px-1.5 py-0.5 rounded-md mr-1.5 hidden sm:inline-block font-display text-[15px] lg:text-[18px] font-normal tracking-wide border"
                style={{
                  background: "var(--yellow)",
                  color: "var(--on-yellow)",
                  borderColor: "var(--on-yellow)",
                }}
              >
                Visual CS
              </span>
              Algorithm Visualizer
            </h1>
          ) : (
            <h1
              className="text-[14px] lg:text-[17px] font-bold truncate"
              style={{ color: "var(--ink)" }}
            >
              <span
                className="px-1.5 py-0.5 rounded-md mr-1.5 hidden sm:inline-block font-display text-[15px] lg:text-[18px] font-normal tracking-wide border"
                style={{
                  background: "var(--yellow)",
                  color: "var(--on-yellow)",
                  borderColor: "var(--on-yellow)",
                }}
              >
                {activeMeta.tag}
              </span>
              {activeMeta.title}
            </h1>
          )}
        </div>

        <div className="flex items-center gap-1.5 lg:gap-2.5 min-w-0">
          {activeView === "visualizer" && viewState.hintHtml && (
            <span
              className="text-xs whitespace-nowrap hidden xl:inline font-mono-tabular [&_strong]:px-1 [&_strong]:rounded [&_strong]:bg-[var(--paper)] [&_strong]:text-[var(--ink)] [&_strong]:border [&_strong]:border-[var(--edge)]"
              style={{ color: "var(--soft)" }}
              dangerouslySetInnerHTML={{ __html: viewState.hintHtml }}
            />
          )}

          {activeView === "visualizer" && activeMeta.presets.length > 0 && (
            <div className="flex items-center gap-1 lg:gap-1.5 max-w-[44vw] lg:max-w-none overflow-x-auto py-0.5 pr-0.5">
              {activeMeta.presets.map((p) => {
                const active = p.id === viewState.presetId;
                return (
                  <button
                    key={p.id}
                    onClick={() => selectPreset(p.id)}
                    className={`${active ? "hlb-chip-active" : "hlb-chip"} text-[10.5px] lg:text-xs px-2.5 py-0.5 lg:px-3 lg:py-1 whitespace-nowrap cursor-pointer`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Theme Switch (Light Warm Paper / Dark Warm Slate) */}
          <button
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            className="hlb-chip w-7 h-7 lg:w-8 lg:h-8 shrink-0 flex items-center justify-center cursor-pointer"
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? (
              <Moon className="w-3.5 h-3.5" />
            ) : (
              <Sun className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </header>

      {activeView === "home" ? (
        <HomePage items={ALGORITHM_LIST} onSelect={openVisualizer} />
      ) : (
        /* WORKSPACE: SIDE-BY-SIDE ON HORIZONTAL (LANDSCAPE) SCREENS, STACKED ON VERTICAL (PORTRAIT) SCREENS */
        <main className="flex-1 min-h-0 flex flex-col landscape:grid landscape:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-2 lg:gap-3 p-2 lg:p-3">
        {/* LEFT / TOP COLUMN: INTERACTIVE STAGE + PLAYBACK CONTROLS */}
        <div className="flex flex-col gap-2 lg:gap-2.5 min-h-0 min-w-0 flex-[1.25] landscape:flex-none">
          <section className="hlb-card flex-1 min-h-0 relative stage-grid-bg flex flex-col overflow-hidden select-none">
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
            {activeId === "dfs" && (
              <DfsStage
                nodes={dfsNodes}
                edges={dfsEdges}
                directed={dfsDirected}
                step={dfsTrace.steps[dfsStepIdx] || dfsTrace.steps[0]}
                startId={dfsStartId}
                onMoveNode={handleMoveDfsNode}
                onSelectStart={handleSelectDfsStart}
              />
            )}
            {activeId === "min-heapify" && (
              <HeapStage
                mode="min"
                step={minHeapTrace[minHeapStepIdx] || minHeapTrace[0]}
              />
            )}
            {activeId === "max-heapify" && (
              <HeapStage
                mode="max"
                step={maxHeapTrace[maxHeapStepIdx] || maxHeapTrace[0]}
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
          <section className="hlb-card-sm shrink-0 flex items-center justify-between gap-1 lg:gap-2 px-2 py-1.5 sm:px-2.5 lg:px-3 lg:py-2 flex-nowrap">
            <div className="flex items-center gap-1 lg:gap-1.5 shrink-0">
              <button
                onClick={() => {
                  stopPlayback();
                  stepBack();
                }}
                disabled={!viewState.canBack}
                className="hlb-chip text-[11px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:shadow-none"
                title="Previous Step (Left Arrow)"
                aria-label="Previous Step"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back</span>
              </button>

              <button
                onClick={togglePlayback}
                className="hlb-chip-active text-[11px] lg:text-xs font-bold px-2.5 py-1 lg:px-3.5 lg:py-1 inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap cursor-pointer"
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
                className="hlb-chip text-[11px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:shadow-none"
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
                  className="hlb-chip text-[10.5px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:shadow-none"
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
                className="hlb-chip text-[11px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                title="Reset (R)"
                aria-label="Reset"
              >
                <RotateCcw className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>

            <div
              className="flex items-center gap-1.5 sm:gap-2 lg:gap-3 text-[10.5px] lg:text-xs font-mono-tabular min-w-0"
              style={{ color: "var(--soft)" }}
            >
              <label className="flex items-center gap-1 lg:gap-2 cursor-pointer">
                <span className="hidden sm:inline">Speed</span>
                <input
                  type="range"
                  min={250}
                  max={1500}
                  step={50}
                  value={playDelayMs}
                  onChange={(e) => setPlayDelayMs(Number(e.target.value))}
                  className="w-[38px] sm:w-[60px] lg:w-[72px] cursor-pointer"
                  style={{ accentColor: "var(--blue)" }}
                  aria-label="Playback delay in milliseconds"
                />
                <span className="hidden sm:inline text-[11px] w-11">
                  {playDelayMs}ms
                </span>
              </label>

              <span
                className="font-bold sm:min-w-[82px] lg:min-w-[88px] text-right whitespace-nowrap"
                style={{ color: "var(--ink)" }}
              >
                <span className="sm:hidden">
                  {viewState.displayStep.replace("Step ", "")}
                </span>
                <span className="hidden sm:inline">{viewState.displayStep}</span>
              </span>
            </div>
          </section>
        </div>

        {/* RIGHT / BOTTOM COLUMN: PSEUDOCODE + STEP EXPLANATION */}
        <div className="flex flex-col gap-2 lg:gap-2.5 min-h-0 min-w-0 flex-1 landscape:flex-none">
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
            className="hlb-card-sm shrink-0 min-h-[54px] max-h-[78px] lg:min-h-[84px] lg:max-h-[118px] overflow-y-auto px-2.5 py-1.5 lg:px-3.5 lg:py-2.5 text-[12px] lg:text-[13.5px] leading-snug lg:leading-relaxed flex flex-col justify-center gap-0.5 lg:gap-1"
            style={{
              background: "var(--paper)",
              color: "var(--ink)",
            }}
          >
            {viewState.phase && (
              <div
                className="font-mono-tabular text-[10px] lg:text-[11px] font-bold uppercase tracking-wider"
                style={{ color: "var(--soft)" }}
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
      )}
    </div>
  );
}
