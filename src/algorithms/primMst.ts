import { CodeLine, PresetOption } from "./types";

export interface PrimNode {
  id: string;
  x: number;
  y: number;
}

export interface PrimEdge {
  u: string;
  v: string;
  w: number;
}

export interface PrimPreset {
  id: string;
  label: string;
  defaultRoot: string;
  nodes: PrimNode[];
  edges: PrimEdge[];
  note: string;
}

export interface PrimVertexState {
  key: number; // Infinity until connected to cut
  pi: string | null; // parent id in MST or null ("NIL")
  inTree: boolean; // true once extracted from Q
  inQ: boolean;
}

export interface PrimKeyCheckInfo {
  u: string;
  v: string;
  w: number;
  vInQ: boolean;
  oldKey: number;
  updated: boolean;
}

export interface PrimStep {
  lines: number[];
  phase: string;
  exp: string;
  V: Record<string, PrimVertexState>;
  treeOrder: string[]; // vertices extracted into MST in order
  mstEdges: Array<{ u: string; v: string; w: number }>;
  totalWeight: number;
  Q: string[]; // vertices still in Q sorted by key
  qInitialized: boolean;
  activeU: string | null;
  activeV: string | null;
  inspectEdge: [string, string] | null;
  extractedU: string | null;
  decreasedV: string | null;
  keyCheck: PrimKeyCheckInfo | null;
  isMainLoopStart: boolean;
}

export function undirectedEdgeKey(a: string, b: string): string {
  return a < b ? `${a}--${b}` : `${b}--${a}`;
}

export const PRIM_PRESETS: Record<string, PrimPreset> = {
  clrs6: {
    id: "clrs6",
    label: "Classic 6-Node MST",
    defaultRoot: "a",
    nodes: [
      { id: "a", x: 95, y: 190 },
      { id: "b", x: 230, y: 88 },
      { id: "c", x: 405, y: 88 },
      { id: "d", x: 535, y: 190 },
      { id: "e", x: 405, y: 292 },
      { id: "f", x: 230, y: 292 },
    ],
    edges: [
      { u: "a", v: "b", w: 4 },
      { u: "a", v: "f", w: 8 },
      { u: "b", v: "f", w: 11 },
      { u: "b", v: "c", w: 9 },
      { u: "c", v: "d", w: 7 },
      { u: "c", v: "e", w: 4 },
      { u: "c", v: "f", w: 2 },
      { u: "d", v: "e", w: 9 },
      { u: "e", v: "f", w: 6 },
    ],
    note: 'Growing the MST from root <code>a</code>: watch how extracting <code>f</code> lowers <code>c.key</code> from <code>9</code> down to <code>2</code>, and then extracting <code>c</code> lowers <code>e.key</code> from <code>6</code> to <code>4</code> (total MST weight = <b>25</b>).',
  },
  diamond5: {
    id: "diamond5",
    label: "Bridge Graph (5 nodes)",
    defaultRoot: "A",
    nodes: [
      { id: "A", x: 95, y: 190 },
      { id: "B", x: 255, y: 92 },
      { id: "C", x: 255, y: 288 },
      { id: "D", x: 425, y: 288 },
      { id: "E", x: 535, y: 190 },
    ],
    edges: [
      { u: "A", v: "B", w: 2 },
      { u: "A", v: "C", w: 5 },
      { u: "B", v: "C", w: 3 },
      { u: "B", v: "D", w: 7 },
      { u: "C", v: "D", w: 1 },
      { u: "C", v: "E", w: 6 },
      { u: "D", v: "E", w: 4 },
    ],
    note: 'Each step picks the lightest edge crossing the MST cut: <code>A-B (2)</code>, <code>B-C (3)</code>, <code>C-D (1)</code>, and <code>D-E (4)</code> for a total MST weight of <b>10</b>.',
  },
  grid6: {
    id: "grid6",
    label: "2×3 Grid (6 nodes)",
    defaultRoot: "A",
    nodes: [
      { id: "A", x: 110, y: 100 },
      { id: "B", x: 320, y: 100 },
      { id: "C", x: 530, y: 100 },
      { id: "D", x: 110, y: 278 },
      { id: "E", x: 320, y: 278 },
      { id: "F", x: 530, y: 278 },
    ],
    edges: [
      { u: "A", v: "B", w: 6 },
      { u: "B", v: "C", w: 5 },
      { u: "A", v: "D", w: 2 },
      { u: "B", v: "E", w: 3 },
      { u: "C", v: "F", w: 4 },
      { u: "D", v: "E", w: 1 },
      { u: "E", v: "F", w: 7 },
      { u: "B", v: "D", w: 8 },
      { u: "C", v: "E", w: 2 },
    ],
    note: 'A 6-node undirected grid: Prim grows an MST of weight <b>12</b> by greedily attaching the closest non-tree vertex at every step.',
  },
};

export const PRIM_PRESET_LIST: PresetOption[] = Object.values(
  PRIM_PRESETS
).map((preset) => ({ id: preset.id, label: preset.label }));

export const PRIM_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>MST-PRIM(G, w, r)</strong>` },
  { num: 1, html: `<span class="code-line-kw">for</span> each vertex u &isin; G.V` },
  { num: 2, html: `    u.key = &infin;` },
  { num: 3, html: `    u.&pi; = NIL` },
  { num: 4, html: `r.key = 0` },
  { num: 5, html: `Q = &empty;` },
  { num: 6, html: `<span class="code-line-kw">for</span> each vertex u &isin; G.V` },
  { num: 7, html: `    INSERT(Q, u)` },
  { num: 8, html: `<span class="code-line-kw">while</span> Q &ne; &empty;` },
  { num: 9, html: `    u = EXTRACT-MIN(Q)          <span class="code-line-comment">// add u to the tree</span>` },
  { num: 10, html: `    <span class="code-line-kw">for</span> each v &isin; G.Adj[u]     <span class="code-line-comment">// update non-tree neighbors</span>` },
  { num: 11, html: `        <span class="code-line-kw">if</span> v &isin; Q <span class="code-line-kw">and</span> w(u, v) &lt; v.key` },
  { num: 12, html: `            v.&pi; = u` },
  { num: 13, html: `            v.key = w(u, v)` },
  { num: 14, html: `            DECREASE-KEY(Q, v, w(u, v))` },
];

function fmtKey(k: number): string {
  return k === Infinity ? "&infin;" : String(k);
}

function cloneV(
  V: Record<string, PrimVertexState>
): Record<string, PrimVertexState> {
  const copy: Record<string, PrimVertexState> = {};
  for (const k of Object.keys(V)) {
    copy[k] = { ...V[k] };
  }
  return copy;
}

export function buildPrimTrace(
  nodes: PrimNode[],
  edges: PrimEdge[],
  rootId: string
): { steps: PrimStep[]; mainLoopIdx: number } {
  const order = nodes.map((n) => n.id);
  const adj: Record<string, Array<{ v: string; w: number }>> = {};
  for (const id of order) adj[id] = [];
  for (const e of edges) {
    if (adj[e.u] && adj[e.v]) {
      adj[e.u].push({ v: e.v, w: e.w });
      adj[e.v].push({ v: e.u, w: e.w });
    }
  }

  const V: Record<string, PrimVertexState> = {};
  for (const id of order) {
    V[id] = { key: Infinity, pi: null, inTree: false, inQ: false };
  }

  const treeOrder: string[] = [];
  const mstEdges: Array<{ u: string; v: string; w: number }> = [];
  let totalWeight = 0;
  let Q: string[] = [];
  let qInitialized = false;

  const sortQ = (arr: string[]) =>
    [...arr].sort((a, b) => {
      const ka = V[a].key;
      const kb = V[b].key;
      if (ka !== kb) return ka - kb;
      return order.indexOf(a) - order.indexOf(b);
    });

  const steps: PrimStep[] = [];
  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<PrimStep> = {}
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      V: cloneV(V),
      treeOrder: [...treeOrder],
      mstEdges: mstEdges.map((m) => ({ ...m })),
      totalWeight,
      Q: [...Q],
      qInitialized,
      activeU: opts.activeU ?? null,
      activeV: opts.activeV ?? null,
      inspectEdge: opts.inspectEdge ?? null,
      extractedU: opts.extractedU ?? null,
      decreasedV: opts.decreasedV ?? null,
      keyCheck: opts.keyCheck ?? null,
      isMainLoopStart: opts.isMainLoopStart ?? false,
    });
  };

  // Step 0: Init keys & pi (lines 1-4)
  V[rootId].key = 0;
  push(
    [1, 2, 3, 4],
    "INITIALIZE VERTEX KEYS",
    `Set <code>u.key = &infin;</code> and <code>u.&pi; = NIL</code> for all vertices, and set root <code>${rootId}.key = <b>0</b></code>. Click any vertex on the graph to pick a different MST root.`,
    { activeU: rootId }
  );

  // Step 1: Build Min-Q (lines 5-7)
  qInitialized = true;
  Q = sortQ(order);
  for (const id of order) V[id].inQ = true;
  push(
    [5, 6, 7],
    "BUILD MIN-PRIORITY QUEUE Q",
    `Insert all ${order.length} vertices into min-priority queue <code>Q</code> ordered by smallest <code>key</code> (the cheapest edge connecting each vertex to the growing MST).`,
    { isMainLoopStart: true }
  );
  const mainLoopIdx = steps.length - 1;

  while (Q.length > 0) {
    Q = sortQ(Q);
    const u = Q.shift()!;
    V[u].inQ = false;
    V[u].inTree = true;
    treeOrder.push(u);

    const parent = V[u].pi;
    if (parent !== null) {
      mstEdges.push({ u: parent, v: u, w: V[u].key });
      totalWeight += V[u].key;
    }

    push(
      [8, 9],
      `EXTRACT-MIN & ADD ${u} TO MST`,
      parent === null
        ? `Extract root <code>u = ${u}</code> (smallest key = <code>0</code>) from <code>Q</code> to start the Minimum Spanning Tree.`
        : `Greedily extract <code>u = ${u}</code> (lightest cut edge <code>(${parent}, ${u})</code> with weight <b>${V[u].key}</b>) and add edge <code>(${parent}, ${u})</code> to the MST. Total MST weight is now <b>${totalWeight}</b>.`,
      {
        activeU: u,
        extractedU: u,
        inspectEdge: parent ? [parent, u] : null,
      }
    );

    for (const { v, w } of adj[u]) {
      const vInQ = V[v].inQ;
      const oldKey = V[v].key;

      if (vInQ && w < oldKey) {
        V[v].pi = u;
        V[v].key = w;
        Q = sortQ(Q);
        push(
          [10, 11, 12, 13, 14],
          `UPDATE KEY ${v}.key ← ${w}`,
          `Check neighbor <code>${v} &isin; Q</code>: edge weight <code>w(${u}, ${v}) = <b>${w}</b> &lt; ${v}.key (${fmtKey(oldKey)})</code>! Set <code>${v}.&pi; = ${u}</code>, lower <code>${v}.key = <b>${w}</b></code>, and run <code>DECREASE-KEY(Q, ${v}, ${w})</code>.`,
          {
            activeU: u,
            activeV: v,
            inspectEdge: [u, v],
            decreasedV: v,
            keyCheck: { u, v, w, vInQ: true, oldKey, updated: true },
          }
        );
      } else if (!vInQ) {
        push(
          [10, 11],
          `SKIP ${v} (ALREADY IN MST)`,
          `Check neighbor <code>${v}</code> across edge <code>(${u}, ${v})</code>: since <code>${v} &notin; Q</code>, vertex <code>${v}</code> is already in the MST—skip it to avoid a cycle.`,
          {
            activeU: u,
            activeV: v,
            inspectEdge: [u, v],
            keyCheck: { u, v, w, vInQ: false, oldKey, updated: false },
          }
        );
      } else {
        push(
          [10, 11],
          `KEEP ${v}.key = ${fmtKey(oldKey)}`,
          `Check neighbor <code>${v} &isin; Q</code>: <code>w(${u}, ${v}) = ${w} &ge; ${v}.key (${fmtKey(oldKey)})</code>, so no improvement—keep <code>${v}.&pi; = ${V[v].pi ?? "NIL"}</code>.`,
          {
            activeU: u,
            activeV: v,
            inspectEdge: [u, v],
            keyCheck: { u, v, w, vInQ: true, oldKey, updated: false },
          }
        );
      }
    }
  }

  push(
    [],
    "MST COMPLETE",
    `<code>Q</code> is now empty! All <b>${order.length}</b> vertices are connected with <b>${mstEdges.length}</b> MST edges and minimum total weight <b>${totalWeight}</b>.`,
    {}
  );

  return { steps, mainLoopIdx };
}
