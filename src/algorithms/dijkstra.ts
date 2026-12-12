import { CodeLine, PresetOption } from "./types";

export interface DijkstraNode {
  id: string;
  x: number;
  y: number;
}

export interface DijkstraEdge {
  u: string;
  v: string;
  w: number;
}

export interface DijkstraPreset {
  id: string;
  label: string;
  defaultSource: string;
  nodes: DijkstraNode[];
  edges: DijkstraEdge[];
  note: string;
}

export interface DijkstraVertexState {
  d: number; // Infinity if unreachable so far
  pi: string | null; // predecessor id or null ("NIL")
  inS: boolean;
  inQ: boolean;
}

export interface RelaxCheckInfo {
  u: string;
  v: string;
  w: number;
  uDist: number;
  oldVDist: number;
  candidateDist: number;
  relaxed: boolean;
}

export interface DijkstraStep {
  lines: number[];
  phase: string;
  exp: string;
  V: Record<string, DijkstraVertexState>;
  S: string[]; // settled vertices in extraction order
  Q: string[]; // unsettled vertices sorted by d
  qInitialized: boolean;
  activeU: string | null;
  activeV: string | null;
  inspectEdge: [string, string] | null;
  extractedU: string | null;
  decreasedV: string | null;
  relaxInfo: RelaxCheckInfo | null;
  isMainLoopStart: boolean;
}

export const DIJKSTRA_PRESETS: Record<string, DijkstraPreset> = {
  clrs5: {
    id: "clrs5",
    label: "CLRS Classic (5 nodes)",
    defaultSource: "s",
    nodes: [
      { id: "s", x: 105, y: 190 },
      { id: "t", x: 270, y: 95 },
      { id: "y", x: 270, y: 285 },
      { id: "x", x: 470, y: 95 },
      { id: "z", x: 470, y: 285 },
    ],
    edges: [
      { u: "s", v: "t", w: 10 },
      { u: "s", v: "y", w: 5 },
      { u: "t", v: "x", w: 1 },
      { u: "t", v: "y", w: 2 },
      { u: "y", v: "t", w: 3 },
      { u: "y", v: "x", w: 9 },
      { u: "y", v: "z", w: 2 },
      { u: "x", v: "z", w: 4 },
      { u: "z", v: "x", w: 6 },
      { u: "z", v: "s", w: 7 },
    ],
    note: 'Classic CLRS graph from source <code>s</code>: notice how going <code>s &rarr; y &rarr; t</code> (<code>5 + 3 = 8</code>) relaxes and lowers <code>t.d</code> from <code>10</code> down to <code>8</code>!',
  },
  detour5: {
    id: "detour5",
    label: "Detour Shortcut (5 nodes)",
    defaultSource: "A",
    nodes: [
      { id: "A", x: 95, y: 190 },
      { id: "B", x: 225, y: 95 },
      { id: "C", x: 375, y: 95 },
      { id: "D", x: 325, y: 275 },
      { id: "E", x: 525, y: 190 },
    ],
    edges: [
      { u: "A", v: "B", w: 2 },
      { u: "A", v: "D", w: 12 },
      { u: "B", v: "C", w: 3 },
      { u: "B", v: "D", w: 8 },
      { u: "C", v: "D", w: 4 },
      { u: "C", v: "E", w: 9 },
      { u: "D", v: "E", w: 2 },
    ],
    note: 'A 3-hop path <code>A &rarr; B &rarr; C &rarr; D</code> (<code>2+3+4 = 9</code>) beats both the direct edge <code>A &rarr; D (12)</code> and <code>A &rarr; B &rarr; D (10)</code>, letting <code>E</code> finish at <code>11</code>.',
  },
  network6: {
    id: "network6",
    label: "Network (6 nodes)",
    defaultSource: "A",
    nodes: [
      { id: "A", x: 95, y: 190 },
      { id: "B", x: 235, y: 90 },
      { id: "C", x: 235, y: 290 },
      { id: "D", x: 400, y: 90 },
      { id: "E", x: 400, y: 290 },
      { id: "F", x: 540, y: 190 },
    ],
    edges: [
      { u: "A", v: "B", w: 4 },
      { u: "A", v: "C", w: 2 },
      { u: "C", v: "B", w: 1 },
      { u: "B", v: "D", w: 5 },
      { u: "C", v: "D", w: 8 },
      { u: "C", v: "E", w: 10 },
      { u: "D", v: "E", w: 2 },
      { u: "D", v: "F", w: 6 },
      { u: "E", v: "F", w: 3 },
    ],
    note: '6-node weighted network: going <code>A &rarr; C &rarr; B</code> (<code>2 + 1 = 3</code>) improves <code>B.d</code> from <code>4</code> to <code>3</code> before propagating through <code>D</code> and <code>E</code> to <code>F</code>.',
  },
};

export const DIJKSTRA_PRESET_LIST: PresetOption[] = Object.values(
  DIJKSTRA_PRESETS
).map((preset) => ({ id: preset.id, label: preset.label }));

export const DIJKSTRA_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>DIJKSTRA(G, w, s)</strong>` },
  { num: 1, html: `INITIALIZE-SINGLE-SOURCE(G, s)` },
  { num: 2, html: `S = &empty;;  Q = &empty;` },
  { num: 3, html: `<span class="code-line-kw">for</span> each vertex u &isin; G.V` },
  { num: 4, html: `    INSERT(Q, u)` },
  { num: 5, html: `<span class="code-line-kw">while</span> Q &ne; &empty;` },
  { num: 6, html: `    u = EXTRACT-MIN(Q)    <span class="code-line-comment">// greedy min d</span>` },
  { num: 7, html: `    S = S &cup; { u }` },
  { num: 8, html: `    <span class="code-line-kw">for</span> each vertex v &isin; G.Adj[u]` },
  { num: 9, html: `        RELAX(u, v, w)` },
  { num: 10, html: `        <span class="code-line-kw">if</span> RELAX decreased v.d` },
  { num: 11, html: `            DECREASE-KEY(Q, v, v.d)` },
  { num: "", html: `<strong>INITIALIZE-SINGLE-SOURCE(G, s)</strong>` },
  { num: 12, html: `<span class="code-line-kw">for</span> v &isin; G.V: v.d = &infin;, v.&pi; = NIL` },
  { num: 13, html: `s.d = 0` },
  { num: "", html: `<strong>RELAX(u, v, w)</strong>` },
  { num: 14, html: `<span class="code-line-kw">if</span> v.d &gt; u.d + w(u, v)` },
  { num: 15, html: `    v.d = u.d + w(u, v)` },
  { num: 16, html: `    v.&pi; = u` },
];

function fmtD(d: number): string {
  return d === Infinity ? "&infin;" : String(d);
}

function cloneV(
  V: Record<string, DijkstraVertexState>
): Record<string, DijkstraVertexState> {
  const copy: Record<string, DijkstraVertexState> = {};
  for (const k of Object.keys(V)) {
    copy[k] = { ...V[k] };
  }
  return copy;
}

export function buildDijkstraTrace(
  nodes: DijkstraNode[],
  edges: DijkstraEdge[],
  sourceId: string
): { steps: DijkstraStep[]; mainLoopIdx: number } {
  const order = nodes.map((n) => n.id);
  const adj: Record<string, Array<{ v: string; w: number }>> = {};
  for (const id of order) adj[id] = [];
  for (const e of edges) {
    if (adj[e.u]) {
      adj[e.u].push({ v: e.v, w: e.w });
    }
  }

  const V: Record<string, DijkstraVertexState> = {};
  for (const id of order) {
    V[id] = { d: Infinity, pi: null, inS: false, inQ: false };
  }

  let S: string[] = [];
  let Q: string[] = [];
  let qInitialized = false;

  const sortQ = (arr: string[]) =>
    [...arr].sort((a, b) => {
      const da = V[a].d;
      const db = V[b].d;
      if (da !== db) return da - db;
      return order.indexOf(a) - order.indexOf(b);
    });

  const steps: DijkstraStep[] = [];
  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<DijkstraStep> = {}
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      V: cloneV(V),
      S: [...S],
      Q: [...Q],
      qInitialized,
      activeU: opts.activeU ?? null,
      activeV: opts.activeV ?? null,
      inspectEdge: opts.inspectEdge ?? null,
      extractedU: opts.extractedU ?? null,
      decreasedV: opts.decreasedV ?? null,
      relaxInfo: opts.relaxInfo ?? null,
      isMainLoopStart: opts.isMainLoopStart ?? false,
    });
  };

  // Step 0: Initialize single source (lines 1, 12, 13)
  V[sourceId].d = 0;
  push(
    [1, 12, 13],
    "INITIALIZE SINGLE SOURCE",
    `Set every vertex <code>v.d = &infin;</code>, <code>v.&pi; = NIL</code>, and source <code>${sourceId}.d = <b>0</b></code>. Click any node on the graph to change the source.`,
    { activeU: sourceId }
  );

  // Step 1: Build empty S and fill min-priority queue Q (lines 2, 3, 4)
  qInitialized = true;
  Q = sortQ(order);
  for (const id of order) V[id].inQ = true;
  push(
    [2, 3, 4],
    "BUILD MIN-PRIORITY QUEUE Q",
    `Initialize settled set <code>S = &empty;</code> and insert all ${order.length} vertices into min-priority queue <code>Q</code> ordered by <code>d</code> (<code>${sourceId}</code> is at the front with <code>d = 0</code>).`,
    { isMainLoopStart: true }
  );
  const mainLoopIdx = steps.length - 1;

  while (Q.length > 0) {
    Q = sortQ(Q);
    const u = Q.shift()!;
    V[u].inQ = false;
    V[u].inS = true;
    S.push(u);

    const uDist = V[u].d;
    push(
      [5, 6, 7],
      `EXTRACT-MIN & SETTLE u = ${u}`,
      uDist === Infinity
        ? `<code>EXTRACT-MIN(Q)</code> picks unreachable vertex <code>${u}</code> (<code>d = &infin;</code>) and adds it to settled set <code>S</code>.`
        : `<b>Greedy choice:</b> <code>EXTRACT-MIN(Q)</code> pops <code>u = <b>${u}</b></code> with smallest distance <code>d = <b>${uDist}</b></code> and locks it into <code>S</code>!`,
      { activeU: u, extractedU: u }
    );

    for (const edge of adj[u] || []) {
      const v = edge.v;
      const w = edge.w;
      const oldVDist = V[v].d;
      const candidateDist = uDist === Infinity ? Infinity : uDist + w;
      const canRelax = candidateDist < oldVDist;

      // Inspect + RELAX check step
      push(
        [8, 9, 14],
        `RELAX (${u} → ${v}, w = ${w})`,
        uDist === Infinity
          ? `Check edge <code>(${u}, ${v})</code>: <code>${u}.d = &infin;</code>, so path through <code>${u}</code> cannot improve <code>${v}.d</code>.`
          : canRelax
            ? `Check <code>${v}.d (${fmtD(oldVDist)}) &gt; ${u}.d (${uDist}) + w(${u},${v}) (${w}) = <b>${candidateDist}</b></code>! Path through <code>${u}</code> is shorter.`
            : `Check <code>${v}.d (${fmtD(oldVDist)}) &le; ${u}.d (${uDist}) + w(${u},${v}) (${w}) = ${candidateDist}</code>. Current distance to <code>${v}</code> is already at least as good.`,
        {
          activeU: u,
          activeV: v,
          inspectEdge: [u, v],
          relaxInfo: {
            u,
            v,
            w,
            uDist,
            oldVDist,
            candidateDist,
            relaxed: canRelax,
          },
        }
      );

      if (canRelax) {
        V[v].d = candidateDist;
        V[v].pi = u;
        Q = sortQ(Q);
        push(
          [10, 11, 15, 16],
          `UPDATE ${v}.d = ${candidateDist} & DECREASE-KEY`,
          `Relaxed! Update <code>${v}.d = <b>${candidateDist}</b></code>, <code>${v}.&pi; = <b>${u}</b></code>, and reposition <code>${v}</code> in min-queue <code>Q</code>.`,
          {
            activeU: u,
            activeV: v,
            inspectEdge: [u, v],
            decreasedV: v,
            relaxInfo: {
              u,
              v,
              w,
              uDist,
              oldVDist,
              candidateDist,
              relaxed: true,
            },
          }
        );
      }
    }
  }

  const summary = S.map((id) => `${id}:${V[id].d === Infinity ? "∞" : V[id].d}`).join(", ");
  push(
    [5],
    "DONE · ALL SHORTEST PATHS SETTLED",
    `Queue <code>Q</code> is empty! All shortest distances from <code>${sourceId}</code> are locked in <code>S</code>: <code>${summary}</code>.`,
    {}
  );

  return { steps, mainLoopIdx };
}
