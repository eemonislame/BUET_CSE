import { CodeLine, PresetOption } from "./types";

export interface BfsNode {
  id: string;
  x: number;
  y: number;
}

export interface BfsPreset {
  id: string;
  label: string;
  defaultSource: string;
  nodes: BfsNode[];
  edges: [string, string][];
}

export type VertexColor = "NONE" | "WHITE" | "GRAY" | "BLACK";

export interface VertexState {
  color: VertexColor;
  d: number | null;
  pi: string | null;
}

export type QueueAction =
  | { type: "init" }
  | { type: "check"; nonEmpty: boolean }
  | { type: "enqueue"; v: string }
  | { type: "dequeue"; v: string };

export interface BfsStep {
  line: number;
  exp: string;
  phase: string;
  V: Record<string, VertexState>;
  Q: string[];
  qInitialized: boolean;
  activeU: string | null;
  activeV: string | null;
  inspectEdge: [string, string] | null;
  qAct: QueueAction | null;
  isMainLoopStart: boolean;
}

export const BFS_PRESETS: Record<string, BfsPreset> = {
  clrs: {
    id: "clrs",
    label: "CLRS Classic",
    defaultSource: "s",
    nodes: [
      { id: "r", x: 110, y: 110 },
      { id: "s", x: 250, y: 110 },
      { id: "t", x: 390, y: 110 },
      { id: "u", x: 530, y: 110 },
      { id: "v", x: 110, y: 270 },
      { id: "w", x: 250, y: 270 },
      { id: "x", x: 390, y: 270 },
      { id: "y", x: 530, y: 270 },
    ],
    edges: [
      ["r", "s"],
      ["r", "v"],
      ["s", "w"],
      ["w", "t"],
      ["w", "x"],
      ["t", "x"],
      ["t", "u"],
      ["x", "u"],
      ["x", "y"],
      ["u", "y"],
    ],
  },
  compact: {
    id: "compact",
    label: "Compact",
    defaultSource: "A",
    nodes: [
      { id: "A", x: 110, y: 195 },
      { id: "B", x: 260, y: 100 },
      { id: "C", x: 260, y: 290 },
      { id: "D", x: 420, y: 100 },
      { id: "E", x: 420, y: 290 },
      { id: "F", x: 545, y: 195 },
    ],
    edges: [
      ["A", "B"],
      ["A", "C"],
      ["B", "D"],
      ["B", "E"],
      ["C", "E"],
      ["D", "F"],
      ["E", "F"],
    ],
  },
  disconnected: {
    id: "disconnected",
    label: "Disconnected",
    defaultSource: "s",
    nodes: [
      { id: "s", x: 95, y: 195 },
      { id: "a", x: 215, y: 105 },
      { id: "b", x: 215, y: 285 },
      { id: "c", x: 335, y: 195 },
      { id: "d", x: 430, y: 105 },
      { id: "x", x: 535, y: 130 },
      { id: "y", x: 535, y: 275 },
    ],
    edges: [
      ["s", "a"],
      ["s", "b"],
      ["a", "c"],
      ["b", "c"],
      ["c", "d"],
      ["x", "y"],
    ],
  },
};

export const BFS_PRESET_LIST: PresetOption[] = Object.values(BFS_PRESETS).map(
  (p) => ({ id: p.id, label: p.label })
);

export const BFS_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>BFS(G, s)</strong>` },
  { num: 1, html: `<span class="code-line-kw">for</span> each vertex u &isin; G.V - {s}` },
  { num: 2, html: `    u.color = WHITE` },
  { num: 3, html: `    u.d = &infin;` },
  { num: 4, html: `    u.&pi; = NIL` },
  { num: 5, html: `s.color = GRAY` },
  { num: 6, html: `s.d = 0` },
  { num: 7, html: `s.&pi; = NIL` },
  { num: 8, html: `Q = &emptyset;` },
  { num: 9, html: `ENQUEUE(Q, s)` },
  { num: 10, html: `<span class="code-line-kw">while</span> Q &ne; &emptyset;` },
  { num: 11, html: `    u = DEQUEUE(Q)` },
  { num: 12, html: `    <span class="code-line-kw">for</span> each v &isin; G.Adj[u]` },
  { num: 13, html: `        <span class="code-line-kw">if</span> v.color == WHITE` },
  { num: 14, html: `            v.color = GRAY` },
  { num: 15, html: `            v.d = u.d + 1` },
  { num: 16, html: `            v.&pi; = u` },
  { num: 17, html: `            ENQUEUE(Q, v)` },
  { num: 18, html: `    u.color = BLACK` },
];

export function buildBfsAdj(
  nodes: BfsNode[],
  edges: [string, string][]
): Record<string, string[]> {
  const adj: Record<string, string[]> = {};
  for (const n of nodes) adj[n.id] = [];
  for (const [u, v] of edges) {
    if (!adj[u].includes(v)) adj[u].push(v);
    if (!adj[v].includes(u)) adj[v].push(u);
  }
  return adj;
}

export function buildBfsTrace(
  nodes: BfsNode[],
  edges: [string, string][],
  sourceId: string
): { steps: BfsStep[]; mainLoopIdx: number } {
  const adj = buildBfsAdj(nodes, edges);
  const out: BfsStep[] = [];
  const V: Record<string, VertexState> = {};
  for (const n of nodes) {
    V[n.id] = { color: "NONE", d: null, pi: null };
  }
  const Q: string[] = [];
  let qInitialized = false;

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: {
      activeU?: string | null;
      activeV?: string | null;
      inspectEdge?: [string, string] | null;
      qAct?: QueueAction | null;
      isMainLoopStart?: boolean;
    } = {}
  ) => {
    const snap: Record<string, VertexState> = {};
    for (const id of Object.keys(V)) snap[id] = { ...V[id] };
    out.push({
      line,
      phase,
      exp,
      V: snap,
      Q: [...Q],
      qInitialized,
      activeU: opts.activeU ?? null,
      activeV: opts.activeV ?? null,
      inspectEdge: opts.inspectEdge ?? null,
      qAct: opts.qAct ?? null,
      isMainLoopStart: Boolean(opts.isMainLoopStart),
    });
  };

  push(
    0,
    "Ready",
    `Ready to run <code>BFS(G, ${sourceId})</code>. Click <strong>Next</strong> or <strong>Play</strong> to watch nodes enter and leave the FIFO queue.`
  );

  for (const u of nodes.map((n) => n.id).filter((id) => id !== sourceId)) {
    push(
      1,
      "Initialization · O(V)",
      `Init loop: select <code>u = ${u}</code> &isin; G.V - {${sourceId}}.`,
      { activeU: u }
    );
    V[u].color = "WHITE";
    push(
      2,
      "Initialization · O(V)",
      `Mark <code>${u}.color = WHITE</code> (unvisited).`,
      { activeU: u }
    );
    V[u].d = Infinity;
    push(
      3,
      "Initialization · O(V)",
      `Set <code>${u}.d = &infin;</code> (distance unknown).`,
      { activeU: u }
    );
    V[u].pi = "NIL";
    push(
      4,
      "Initialization · O(V)",
      `Set <code>${u}.&pi; = NIL</code> (no predecessor).`,
      { activeU: u }
    );
  }

  V[sourceId].color = "GRAY";
  push(
    5,
    "Discover Source",
    `Discover source: set <code>${sourceId}.color = GRAY</code>.`,
    { activeU: sourceId }
  );
  V[sourceId].d = 0;
  push(
    6,
    "Discover Source",
    `Source distance is zero: <code>${sourceId}.d = 0</code>.`,
    { activeU: sourceId }
  );
  V[sourceId].pi = "NIL";
  push(
    7,
    "Discover Source",
    `Source has no parent: <code>${sourceId}.&pi; = NIL</code>.`,
    { activeU: sourceId }
  );

  Q.length = 0;
  qInitialized = true;
  push(
    8,
    "Initialize Queue",
    `Initialize empty FIFO queue <code>Q = &emptyset;</code>.`,
    { activeU: sourceId, qAct: { type: "init" } }
  );

  Q.push(sourceId);
  push(
    9,
    "Enqueue Source",
    `<strong>ENQUEUE(Q, ${sourceId})</strong>: push source vertex <code>${sourceId}</code> into the back of the queue (highlighted in <strong>green</strong>).`,
    {
      activeU: sourceId,
      qAct: { type: "enqueue", v: sourceId },
    }
  );

  let firstLoop = true;
  while (Q.length > 0) {
    push(
      10,
      "Queue Traversal · O(V + E)",
      `Check <code>Q &ne; &emptyset;</code>: queue holds <code>[${Q.join(", ")}]</code> (next out is <code>${Q[0]}</code>).`,
      { isMainLoopStart: firstLoop, qAct: { type: "check", nonEmpty: true } }
    );
    firstLoop = false;

    const u = Q.shift()!;
    push(
      11,
      "Dequeue Front Vertex",
      `<strong>u = DEQUEUE(Q)</strong>: pop front vertex <code>${u}</code> (<code>d = ${V[u].d}</code>) out of the queue in <strong>amber</strong> to explore its neighbors.`,
      { activeU: u, qAct: { type: "dequeue", v: u } }
    );

    for (const v of adj[u] || []) {
      push(
        12,
        `Explore Neighbors of ${u}`,
        `Inspect neighbor <code>v = ${v}</code> &isin; <code>G.Adj[${u}]</code>.`,
        { activeU: u, activeV: v, inspectEdge: [u, v] }
      );
      const isWhite = V[v].color === "WHITE";
      push(
        13,
        `Explore Neighbors of ${u}`,
        `Check <code>${v}.color == WHITE</code>: currently <code>${V[v].color}</code> &rarr; <strong>${isWhite ? "TRUE (discover & queue)" : "FALSE (skip)"}</strong>.`,
        { activeU: u, activeV: v, inspectEdge: [u, v] }
      );
      if (isWhite) {
        V[v].color = "GRAY";
        push(
          14,
          `Discover ${v}`,
          `Mark <code>${v}.color = GRAY</code> (discovered, about to be enqueued).`,
          { activeU: u, activeV: v, inspectEdge: [u, v] }
        );
        V[v].d = (V[u].d ?? 0) + 1;
        push(
          15,
          `Discover ${v}`,
          `Set distance <code>${v}.d = ${u}.d + 1 = ${V[v].d}</code>.`,
          { activeU: u, activeV: v, inspectEdge: [u, v] }
        );
        V[v].pi = u;
        push(
          16,
          `Discover ${v}`,
          `Set predecessor <code>${v}.&pi; = ${u}</code> (green tree edge <code>${u} &rarr; ${v}</code>).`,
          { activeU: u, activeV: v, inspectEdge: [u, v] }
        );
        Q.push(v);
        push(
          17,
          `Enqueue ${v}`,
          `<strong>ENQUEUE(Q, ${v})</strong>: add newly discovered <code>${v}</code> to the back of <code>Q</code> in <strong>green</strong>.`,
          {
            activeU: u,
            activeV: v,
            inspectEdge: [u, v],
            qAct: { type: "enqueue", v },
          }
        );
      }
    }

    V[u].color = "BLACK";
    push(
      18,
      `Finish ${u}`,
      `All neighbors of <code>${u}</code> checked: mark <code>${u}.color = BLACK</code> (finished).`,
      { activeU: u }
    );
  }

  push(
    10,
    "Check Queue",
    `Check <code>Q &ne; &emptyset;</code>: queue is now empty &rarr; exit <code>while</code> loop.`,
    { isMainLoopStart: firstLoop, qAct: { type: "check", nonEmpty: false } }
  );

  const unreach = nodes
    .filter((n) => V[n.id].color === "WHITE")
    .map((n) => n.id);
  push(
    19,
    "Complete",
    unreach.length
      ? `<strong>BFS Complete!</strong> Shortest distances from <code>${sourceId}</code> found. Unreachable: <code>${unreach.join(", ")}</code> (<code>d = &infin;</code>).`
      : `<strong>BFS Complete!</strong> Every reachable vertex from <code>${sourceId}</code> is <code>BLACK</code> with shortest-path distances.`
  );

  const idx = out.findIndex((s) => s.isMainLoopStart);
  return { steps: out, mainLoopIdx: idx === -1 ? 0 : idx };
}
