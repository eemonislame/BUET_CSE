export type VisualizerId = "bfs" | "bst" | "reverse-ll" | "merge-sort";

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
  tag: string;
  codeTitle: string;
  codeSub: string;
  codeLines: CodeLine[];
  presets: PresetOption[];
  hasSkipInit: boolean;
  refBoxHtml?: string;
}
