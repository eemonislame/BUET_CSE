export type VisualizerId =
  | "bfs"
  | "dfs"
  | "min-heapify"
  | "max-heapify"
  | "build-heap"
  | "heap-ops"
  | "extract-max"
  | "increase-key"
  | "heapsort"
  | "bst"
  | "bst-traversal"
  | "reverse-ll"
  | "merge-sort"
  | "insertion-sort"
  | "quick-sort"
  | "matrix-chain"
  | "lcs"
  | "sequence-alignment"
  | "knapsack-01"
  | "activity-selection"
  | "dijkstra"
  | "prim-mst"
  | "kruskal-mst"
  | "counting-sort"
  | "radix-sort"
  | "bucket-sort"
  | "comparison-sort";

export type TopicId =
  | "sorting"
  | "divide-conquer"
  | "dynamic-programming"
  | "greedy"
  | "heap"
  | "priority-queue"
  | "bfs"
  | "dfs"
  | "bst"
  | "linked-list";

export interface TopicMeta {
  id: TopicId;
  title: string;
  description: string;
  previewId: VisualizerId;
  accentBg: string;
  tilt: string;
}

export interface CodeLine {
  num: number | "";
  html: string;
}

export interface PresetOption {
  id: string;
  label: string;
}

export interface AlgorithmMeta {
  id: VisualizerId;
  title: string;
  subtitle: string;
  description: string;
  complexity: string;
  tag: string;
  topics: TopicId[];
  codeTitle: string;
  codeSub: string;
  codeLines: CodeLine[];
  presets: PresetOption[];
  hasSkipInit: boolean;
}
