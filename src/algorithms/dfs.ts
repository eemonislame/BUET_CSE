import { CodeLine, PresetOption } from "./types";

export interface DfsNode {
  id: string;
  x: number;
  y: number;
}

export interface DfsPreset {
  id: string;
  label: string;
  directed: boolean;
  defaultStart: string;
  nodes: DfsNode[];
  edges: [string, string][];
}

export type DfsVertexColor = "NONE" | "WHITE" | "GREEN" | "RED";

export interface DfsVertexState {
  color: DfsVertexColor;
  d: number | null;
  f: number | null;
  pi: string | null;
}

export type DfsEdgeKind = "tree" | "back" | "forward" | "cross";

export type StackAction =
  | { type: "push"; v: string }
  | { type: "pop"; v: string; d: number; f: number };

export interface DfsStep {
  line: number;
  exp: string;
  phase: string;
  time: number;
  V: Record<string, DfsVertexState>;
  stack: string[];
  activeU: string | null;
  activeV: string | null;
  inspectEdge: [string, string] | null;
  edgeKinds: Record<string, DfsEdgeKind>;
  stackAct: StackAction | null;
  isMainLoopStart: boolean;
}

export const DFS_PRESETS: Record<string, DfsPreset> = {
  lecture: {
    id: "lecture",
    label: "Directed (Provided)",
    directed: true,
    defaultStart: "s",
    nodes: [
      { id: "s", x: 190, y: 82 },
      { id: "w", x: 375, y: 82 },
      { id: "y", x: 555, y: 82 },
      { id: "t", x: 90, y: 190 },
      { id: "x", x: 470, y: 190 },
      { id: "u", x: 190, y: 285 },
      { id: "v", x: 375, y: 285 },
      { id: "z", x: 555, y: 285 },
    ],
    edges: [
      ["s", "t"],
      ["s", "v"],
      ["s", "w"],
      ["t", "u"],
      ["t", "v"],
      ["u", "s"],
      ["v", "u"],
      ["w", "v"],
      ["w", "x"],
      ["x", "v"],
      ["y", "w"],
      ["y", "x"],
      ["y", "z"],
      ["z", "v"],
    ],
  },
  clrs6: {
    id: "clrs6",
    label: "CLRS Cycle + Loop",
    directed: true,
    defaultStart: "u",
    nodes: [
      { id: "u", x: 120, y: 105 },
      { id: "v", x: 295, y: 105 },
      { id: "w", x: 495, y: 105 },
      { id: "x", x: 120, y: 275 },
      { id: "y", x: 295, y: 275 },
      { id: "z", x: 495, y: 275 },
    ],
    edges: [
      ["u", "v"],
      ["u", "x"],
      ["v", "y"],
      ["y", "x"],
      ["x", "v"],
      ["w", "y"],
      ["w", "z"],
      ["z", "z"],
    ],
  },
  undirected: {
    id: "undirected",
    label: "Undirected Graph",
    directed: false,
    defaultStart: "A",
    nodes: [
      { id: "A", x: 100, y: 190 },
      { id: "B", x: 225, y: 95 },
      { id: "C", x: 225, y: 285 },
      { id: "D", x: 365, y: 95 },
      { id: "E", x: 365, y: 285 },
      { id: "F", x: 505, y: 125 },
      { id: "G", x: 505, y: 265 },
    ],
    edges: [
      ["A", "B"],
      ["A", "C"],
      ["B", "C"],
      ["B", "D"],
      ["C", "E"],
      ["D", "E"],
      ["D", "F"],
      ["E", "F"],
      ["F", "G"],
    ],
  },
  dag: {
    id: "dag",
    label: "DAG / Forest",
    directed: true,
    defaultStart: "A",
    nodes: [
      { id: "A", x: 100, y: 190 },
      { id: "B", x: 230, y: 100 },
      { id: "C", x: 230, y: 280 },
      { id: "D", x: 355, y: 190 },
      { id: "E", x: 475, y: 100 },
      { id: "F", x: 550, y: 255 },
      { id: "G", x: 430, y: 275 },
    ],
    edges: [
      ["A", "B"],
      ["A", "C"],
      ["B", "D"],
      ["C", "D"],
      ["E", "F"],
      ["E", "G"],
    ],
  },
};

export const DFS_PRESET_LIST: PresetOption[] = Object.values(DFS_PRESETS).map(
  (p) => ({ id: p.id, label: p.label })
);

export const DFS_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>DFS(G)</strong>` },
  { num: 1, html: `<span class="code-line-kw">for</span> each vertex u &isin; G.V` },
  { num: 2, html: `    u.color = WHITE` },
  { num: 3, html: `    u.&pi; = NIL` },
  { num: 4, html: `time = 0` },
  { num: 5, html: `<span class="code-line-kw">for</span> each vertex u &isin; G.V` },
  { num: 6, html: `    <span class="code-line-kw">if</span> u.color == WHITE` },
  { num: 7, html: `        DFS-VISIT(G, u)` },
  { num: "", html: `<strong>DFS-VISIT(G, u)</strong>` },
  { num: 8, html: `time = time + 1` },
  { num: 9, html: `u.d = time` },
  { num: 10, html: `u.color = GREEN` },
  { num: 11, html: `<span class="code-line-kw">for</span> each v &isin; G.Adj[u]` },
  { num: 12, html: `    <span class="code-line-kw">if</span> v.color == WHITE` },
  { num: 13, html: `        v.&pi; = u` },
  { num: 14, html: `        DFS-VISIT(G, v)` },
  { num: 15, html: `u.color = RED` },
  { num: 16, html: `time = time + 1` },
  { num: 17, html: `u.f = time` },
];

export function buildDfsAdj(
  nodes: DfsNode[],
  edges: [string, string][],
  directed: boolean
): Record<string, string[]> {
  const adj: Record<string, string[]> = {};
  for (const n of nodes) adj[n.id] = [];
  for (const [u, v] of edges) {
    if (!adj[u].includes(v)) adj[u].push(v);
    if (!directed && u !== v && !adj[v].includes(u)) adj[v].push(u);
  }
  return adj;
}

function edgeKey(u: string, v: string, directed: boolean): string {
  if (directed) return `${u}->${v}`;
  return u < v ? `${u}--${v}` : `${v}--${u}`;
}

export function buildDfsTrace(
  nodes: DfsNode[],
  edges: [string, string][],
  directed: boolean,
  startId: string
): { steps: DfsStep[]; mainLoopIdx: number } {
  const adj = buildDfsAdj(nodes, edges, directed);
  const out: DfsStep[] = [];
  const V: Record<string, DfsVertexState> = {};
  for (const n of nodes) {
    V[n.id] = { color: "NONE", d: null, f: null, pi: null };
  }

  let time = 0;
  const stack: string[] = [];
  const edgeKinds: Record<string, DfsEdgeKind> = {};

  // Put user-selected starting node first in G.V iteration order
  const orderedIds = [
    startId,
    ...nodes.map((n) => n.id).filter((id) => id !== startId),
  ];

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: {
      activeU?: string | null;
      activeV?: string | null;
      inspectEdge?: [string, string] | null;
      stackAct?: StackAction | null;
      isMainLoopStart?: boolean;
    } = {}
  ) => {
    const snapV: Record<string, DfsVertexState> = {};
    for (const id of Object.keys(V)) snapV[id] = { ...V[id] };
    out.push({
      line,
      phase,
      exp,
      time,
      V: snapV,
      stack: [...stack],
      activeU: opts.activeU ?? null,
      activeV: opts.activeV ?? null,
      inspectEdge: opts.inspectEdge ?? null,
      edgeKinds: { ...edgeKinds },
      stackAct: opts.stackAct ?? null,
      isMainLoopStart: Boolean(opts.isMainLoopStart),
    });
  };

  push(
    0,
    "Ready",
    `Ready to run <code>DFS(G)</code> starting at <code>${startId}</code>. Colors: <strong>White</strong> = Unvisited, <strong>Green</strong> = Visiting, <strong>Red</strong> = Finished. Badges show <strong>d / f</strong> (<strong>Discovery time, d</strong> / <strong>Finishing time, f</strong>).`
  );

  // Lines 1-3: Initialize all vertices
  for (const u of orderedIds) {
    push(
      1,
      "Initialization · Θ(V)",
      `Init loop: select vertex <code>u = ${u}</code> &isin; <code>G.V</code>.`,
      { activeU: u }
    );
    V[u].color = "WHITE";
    push(
      2,
      "Initialization · Θ(V)",
      `Mark <code>${u}.color = WHITE</code> &rarr; shown in <strong>White</strong> (unvisited).`,
      { activeU: u }
    );
    V[u].pi = "NIL";
    push(
      3,
      "Initialization · Θ(V)",
      `Set predecessor <code>${u}.&pi; = NIL</code> (no parent yet).`,
      { activeU: u }
    );
  }

  // Line 4: time = 0
  time = 0;
  push(
    4,
    "Reset Clock",
    `Set global timestamp clock <code>time = 0</code>. Ready to start DFS traversal from <code>${startId}</code>.`,
    { isMainLoopStart: true }
  );

  let treeCount = 0;

  const dfsVisit = (u: string) => {
    time += 1;
    push(
      8,
      `Discover ${u}`,
      `<strong>DFS-VISIT(G, ${u})</strong>: increment <code>time</code> to <code>${time}</code>.`,
      { activeU: u }
    );

    V[u].d = time;
    push(
      9,
      `Discover ${u}`,
      `Record <strong>Discovery time</strong> <code>${u}.d = ${time}</code>.`,
      { activeU: u }
    );

    V[u].color = "GREEN";
    stack.push(u);
    push(
      10,
      `Visit ${u} (Green)`,
      `Mark <code>${u}.color = GREEN</code> &rarr; <strong>Green</strong> means actively visiting (<strong>pushed onto the call stack</strong>).`,
      { activeU: u, stackAct: { type: "push", v: u } }
    );

    for (const v of adj[u] || []) {
      push(
        11,
        `Explore Neighbors of ${u}`,
        `Inspect outgoing edge <code>(${u}, ${v})</code> &isin; <code>G.Adj[${u}]</code>.`,
        { activeU: u, activeV: v, inspectEdge: [u, v] }
      );

      const vColor = V[v].color;
      if (vColor === "WHITE") {
        push(
          12,
          `Explore Neighbors of ${u}`,
          `Check <code>${v}.color == WHITE</code>: <code>${v}</code> is <strong>White</strong> (unvisited) &rarr; <strong>TRUE</strong> (Tree Edge).`,
          { activeU: u, activeV: v, inspectEdge: [u, v] }
        );

        V[v].pi = u;
        edgeKinds[edgeKey(u, v, directed)] = "tree";
        push(
          13,
          `Tree Edge ${u} → ${v}`,
          `Set parent <code>${v}.&pi; = ${u}</code> &rarr; <strong>green tree edge</strong> <code>${u} &rarr; ${v}</code>.`,
          { activeU: u, activeV: v, inspectEdge: [u, v] }
        );

        push(
          14,
          `Recurse into ${v}`,
          `Call <strong>DFS-VISIT(G, ${v})</strong>: dive deeper to explore <code>${v}</code> before finishing <code>${u}</code>.`,
          { activeU: u, activeV: v, inspectEdge: [u, v] }
        );

        dfsVisit(v);

        push(
          11,
          `Back in ${u}`,
          `Returned from <code>DFS-VISIT(G, ${v})</code> back to <code>${u}</code>; continue checking remaining neighbors of <code>${u}</code>.`,
          { activeU: u }
        );
      } else if (vColor === "GREEN") {
        const isUndirectedParent = !directed && V[u].pi === v;
        if (!isUndirectedParent) {
          edgeKinds[edgeKey(u, v, directed)] = "back";
        }
        push(
          12,
          `Skip ${v} (${isUndirectedParent ? "Parent" : "Back Edge"})`,
          isUndirectedParent
            ? `Check <code>${v}.color == WHITE</code>: <strong>FALSE</strong> (<code>${v}</code> is <strong>Green</strong> and is the immediate parent <code>${u}.&pi;</code> in an undirected graph) &rarr; skip.`
            : `Check <code>${v}.color == WHITE</code>: <strong>FALSE</strong> (<code>${v}</code> is <strong>Green</strong> / still on the stack!) &rarr; <strong>Back Edge</strong> (cycle) — skip.`,
          { activeU: u, activeV: v, inspectEdge: [u, v] }
        );
      } else {
        // RED (Finished)
        const isForward = directed && (V[u].d ?? 0) < (V[v].d ?? 0);
        const kind: DfsEdgeKind = isForward ? "forward" : "cross";
        if (directed) {
          edgeKinds[edgeKey(u, v, directed)] = kind;
        }
        push(
          12,
          `Skip ${v} (${isForward ? "Forward" : "Cross"} Edge)`,
          directed
            ? `Check <code>${v}.color == WHITE</code>: <strong>FALSE</strong> (<code>${v}</code> is <strong>Red</strong> / finished). Since <code>${u}.d ${isForward ? "&lt;" : "&gt;"} ${v}.d</code>, <code>(${u}, ${v})</code> is a <strong>${isForward ? "Forward" : "Cross"} Edge</strong> — skip.`
            : `Check <code>${v}.color == WHITE</code>: <strong>FALSE</strong> (<code>${v}</code> is <strong>Red</strong> / already finished) &rarr; skip.`,
          { activeU: u, activeV: v, inspectEdge: [u, v] }
        );
      }
    }

    // Lines 15-17: Finish u
    V[u].color = "RED";
    push(
      15,
      `Finish ${u} (Red)`,
      `All neighbors of <code>${u}</code> checked: mark <code>${u}.color = RED</code> &rarr; <strong>Red</strong> means completely finished.`,
      { activeU: u }
    );

    time += 1;
    push(
      16,
      `Finish ${u}`,
      `Increment clock <code>time</code> to <code>${time}</code>.`,
      { activeU: u }
    );

    V[u].f = time;
    stack.pop();
    push(
      17,
      `Pop ${u} (f=${time})`,
      `Record <strong>Finishing time</strong> <code>${u}.f = ${time}</code> (<code>d / f = ${V[u].d} / ${time}</code>) and <strong>pop <code>${u}</code> from the call stack</strong>.`,
      {
        activeU: u,
        stackAct: { type: "pop", v: u, d: V[u].d ?? 0, f: time },
      }
    );
  };

  // Lines 5-7: Outer loop over all vertices
  for (const u of orderedIds) {
    push(
      5,
      "Main DFS Loop · Θ(V + E)",
      `Outer loop: check vertex <code>u = ${u}</code>.`,
      { activeU: u }
    );

    const isWhite = V[u].color === "WHITE";
    push(
      6,
      "Main DFS Loop · Θ(V + E)",
      `Check <code>${u}.color == WHITE</code>: currently <strong>${
        isWhite ? "White (unvisited)" : "Red (already finished)"
      }</strong> &rarr; <strong>${isWhite ? "TRUE (start new DFS tree)" : "FALSE (skip)"}</strong>.`,
      { activeU: u }
    );

    if (isWhite) {
      treeCount += 1;
      push(
        7,
        `Start DFS Tree #${treeCount} at ${u}`,
        `Call <strong>DFS-VISIT(G, ${u})</strong> &rarr; begins DFS Tree #${treeCount} rooted at <code>${u}</code>.`,
        { activeU: u }
      );
      dfsVisit(u);
    }
  }

  push(
    18,
    "Complete · Θ(V + E)",
    `<strong>DFS Complete!</strong> All ${nodes.length} vertices are <strong>Red</strong> (finished) across ${treeCount} DFS ${
      treeCount === 1 ? "tree" : "trees"
    } with <strong>Discovery time (d)</strong> and <strong>Finishing time (f)</strong> shown as <code>d / f</code>.`
  );

  const idx = out.findIndex((s) => s.isMainLoopStart);
  return { steps: out, mainLoopIdx: idx === -1 ? 0 : idx };
}
