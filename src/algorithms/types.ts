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
  | "reverse-ll"
  | "merge-sort"
  | "insertion-sort"
  | "quick-sort";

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
  codeTitle: string;
  codeSub: string;
  codeLines: CodeLine[];
  presets: PresetOption[];
  hasSkipInit: boolean;
  refBoxHtml?: string;
}
