import { CodeLine, PresetOption } from "./types";

export interface KruskalNode {
  id: string;
  x: number;
  y: number;
}

export interface KruskalEdge {
  u: string;
  v: string;
  w: number;
}

export interface KruskalPreset {
  id: string;
  label: string;
  nodes: KruskalNode[];
  edges: KruskalEdge[];
  note: string;
}

export type SortedEdgeStatus = "pending" | "testing" | "accepted" | "rejected";

export interface KruskalSortedEdgeItem extends KruskalEdge {
  key: string;
  status: SortedEdgeStatus;
}

export interface UnionFindCheckInfo {
  u: string;
  v: string;
  w: number;
  repU: string;
  repV: string;
  accepted: boolean;
}

export interface KruskalStep {
  lines: number[];
  phase: string;
  exp: string;
  sortedEdges: KruskalSortedEdgeItem[];
  edgesSorted: boolean;
  activeEdgeKey: string | null;
  activeU: string | null;
  activeV: string | null;
  mstEdgeKeys: string[];
  rejectedEdgeKeys: string[];
  totalWeight: number;
  repByNode: Record<string, string>;
  compColorByNode: Record<string, number>;
  components: string[][];
  ufCheck: UnionFindCheckInfo | null;
  isMainLoopStart: boolean;
}

export function kruskalEdgeKey(u: string, v: string): string {
  return u < v ? `${u}--${v}` : `${v}--${u}`;
}

export const KRUSKAL_PRESETS: Record<string, KruskalPreset> = {
  clrs6: {
    id: "clrs6",
    label: "Classic 6-Node MST",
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
    note: 'After sorting all 9 edges by weight, Kruskal adds <code>(c,f):2</code>, <code>(a,b):4</code>, <code>(c,e):4</code>, skips cycle <code>(e,f):6</code>, adds <code>(c,d):7</code> &amp; <code>(a,f):8</code>, and skips the remaining cycles for MST weight <b>25</b>.',
  },
  bridge5: {
    id: "bridge5",
    label: "Bridge Graph (5 nodes)",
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
    note: 'Notice how Kruskal first joins disconnected clusters <code>{C,D}</code> (weight 1) and <code>{A,B}</code> (weight 2), then links <code>B-C (3)</code> and <code>D-E (4)</code> while rejecting <code>A-C</code>, <code>C-E</code>, and <code>B-D</code> as cycles (MST weight = <b>10</b>).',
  },
  grid6: {
    id: "grid6",
    label: "2×3 Grid (6 nodes)",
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
    note: 'A 6-node undirected grid: Kruskal scans edges from weight <code>1</code> up to <code>8</code>, merging disjoint sets until all 6 nodes share one component with MST weight <b>12</b>.',
  },
};

export const KRUSKAL_PRESET_LIST: PresetOption[] = Object.values(
  KRUSKAL_PRESETS
).map((preset) => ({ id: preset.id, label: preset.label }));

export const KRUSKAL_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>MST-KRUSKAL(G, w)</strong>` },
  { num: 1, html: `A = &empty;                         <span class="code-line-comment">// MST edge set</span>` },
  { num: 2, html: `<span class="code-line-kw">for</span> each vertex v &isin; G.V` },
  { num: 3, html: `    MAKE-SET(v)               <span class="code-line-comment">// singleton components</span>` },
  { num: 4, html: `list edges of G.E` },
  { num: 5, html: `sort edges ascending by w     <span class="code-line-comment">// O(E log E)</span>` },
  { num: 6, html: `<span class="code-line-kw">for</span> each (u, v) in sorted list` },
  { num: 7, html: `    <span class="code-line-kw">if</span> FIND-SET(u) &ne; FIND-SET(v)  <span class="code-line-comment">// no cycle?</span>` },
  { num: 8, html: `        A = A &cup; {(u, v)}` },
  { num: 9, html: `        UNION(u, v)` },
  { num: 10, html: `<span class="code-line-kw">return</span> A` },
];

export function buildKruskalTrace(
  nodes: KruskalNode[],
  edges: KruskalEdge[]
): { steps: KruskalStep[]; mainLoopIdx: number } {
  const nodeIds = nodes.map((n) => n.id);

  // Union-Find using deterministic component representative (lowest index in nodeIds)
  const parent: Record<string, string> = {};
  const colorIdxByRep: Record<string, number> = {};
  nodeIds.forEach((id, idx) => {
    parent[id] = id;
    colorIdxByRep[id] = idx;
  });

  const findSet = (x: string): string => {
    let cur = x;
    while (parent[cur] !== cur) cur = parent[cur];
    return cur;
  };

  const getRepSnapshot = () => {
    const repByNode: Record<string, string> = {};
    const compColorByNode: Record<string, number> = {};
    const groups = new Map<string, string[]>();
    for (const id of nodeIds) {
      const r = findSet(id);
      repByNode[id] = r;
      compColorByNode[id] = colorIdxByRep[r] ?? 0;
      const arr = groups.get(r);
      if (arr) arr.push(id);
      else groups.set(r, [id]);
    }
    const components = Array.from(groups.values());
    return { repByNode, compColorByNode, components };
  };

  const unsortedItems: KruskalSortedEdgeItem[] = edges.map((e) => ({
    ...e,
    key: kruskalEdgeKey(e.u, e.v),
    status: "pending",
  }));

  const sortedRaw = [...edges].sort(
    (a, b) => a.w - b.w || a.u.localeCompare(b.u) || a.v.localeCompare(b.v)
  );
  const edgeItems: KruskalSortedEdgeItem[] = sortedRaw.map((e) => ({
    ...e,
    key: kruskalEdgeKey(e.u, e.v),
    status: "pending",
  }));

  const mstEdgeKeys: string[] = [];
  const rejectedEdgeKeys: string[] = [];
  let totalWeight = 0;

  const steps: KruskalStep[] = [];
  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: {
      edgesSorted?: boolean;
      useSorted?: boolean;
      activeEdgeKey?: string | null;
      activeU?: string | null;
      activeV?: string | null;
      ufCheck?: UnionFindCheckInfo | null;
      isMainLoopStart?: boolean;
    } = {}
  ) => {
    const snap = getRepSnapshot();
    const list = opts.useSorted ? edgeItems : unsortedItems;
    steps.push({
      lines,
      phase,
      exp,
      sortedEdges: list.map((it) => ({ ...it })),
      edgesSorted: opts.edgesSorted ?? true,
      activeEdgeKey: opts.activeEdgeKey ?? null,
      activeU: opts.activeU ?? null,
      activeV: opts.activeV ?? null,
      mstEdgeKeys: [...mstEdgeKeys],
      rejectedEdgeKeys: [...rejectedEdgeKeys],
      totalWeight,
      repByNode: snap.repByNode,
      compColorByNode: snap.compColorByNode,
      components: snap.components,
      ufCheck: opts.ufCheck ?? null,
      isMainLoopStart: opts.isMainLoopStart ?? false,
    });
  };

  // Step 0: A = empty, MAKE-SET(v) (lines 1-3)
  push(
    [1, 2, 3],
    "MAKE-SET INITIALIZATION",
    `Set <code>A = &empty;</code> and call <code>MAKE-SET(v)</code> for all <b>${nodeIds.length}</b> vertices so every vertex starts in its own singleton component.`,
    { edgesSorted: false, useSorted: false }
  );

  // Step 1: Collect & sort edges ascending by weight (lines 4-5)
  push(
    [4, 5],
    "SORT EDGES BY WEIGHT",
    `Sort all <b>${edgeItems.length}</b> undirected edges in ascending order of weight <code>w</code> (<code>O(E log E)</code>) so we always try the cheapest remaining edge first.`,
    { edgesSorted: true, useSorted: true, isMainLoopStart: true }
  );
  const mainLoopIdx = steps.length - 1;

  for (let idx = 0; idx < edgeItems.length; idx++) {
    const edge = edgeItems[idx];
    const repU = findSet(edge.u);
    const repV = findSet(edge.v);

    // Testing edge highlight
    edge.status = "testing";
    const willAccept = repU !== repV;

    if (willAccept) {
      // Keep deterministic lower-index rep as winner
      const winner =
        nodeIds.indexOf(repU) <= nodeIds.indexOf(repV) ? repU : repV;
      const loser = winner === repU ? repV : repU;
      parent[loser] = winner;

      edge.status = "accepted";
      mstEdgeKeys.push(edge.key);
      totalWeight += edge.w;

      push(
        [6, 7, 8, 9],
        `ACCEPT (${edge.u}, ${edge.v}) : w=${edge.w}`,
        `Test edge <code>(${edge.u}, ${edge.v})</code> (w = <b>${edge.w}</b>): <code>FIND-SET(${edge.u}) = {${repU}}</code> &ne; <code>FIND-SET(${edge.v}) = {${repV}}</code>—no cycle! Add edge to <code>A</code> and run <code>UNION(${edge.u}, ${edge.v})</code> (MST weight = <b>${totalWeight}</b>).`,
        {
          useSorted: true,
          activeEdgeKey: edge.key,
          activeU: edge.u,
          activeV: edge.v,
          ufCheck: { u: edge.u, v: edge.v, w: edge.w, repU, repV, accepted: true },
        }
      );
    } else {
      edge.status = "rejected";
      rejectedEdgeKeys.push(edge.key);

      push(
        [6, 7],
        `SKIP CYCLE (${edge.u}, ${edge.v}) : w=${edge.w}`,
        `Test edge <code>(${edge.u}, ${edge.v})</code> (w = <b>${edge.w}</b>): both endpoints already share <code>FIND-SET = {${repU}}</code>! Adding it would form a cycle, so skip it.`,
        {
          useSorted: true,
          activeEdgeKey: edge.key,
          activeU: edge.u,
          activeV: edge.v,
          ufCheck: { u: edge.u, v: edge.v, w: edge.w, repU, repV, accepted: false },
        }
      );
    }
  }

  push(
    [10],
    "RETURN A · MST COMPLETE",
    `All ${edgeItems.length} sorted edges scanned! Return <code>A</code> containing <b>${mstEdgeKeys.length}</b> MST edges connecting all ${nodeIds.length} vertices with minimum total weight <b>${totalWeight}</b>.`,
    { useSorted: true }
  );

  return { steps, mainLoopIdx };
}
