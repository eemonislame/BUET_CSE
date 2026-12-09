import { CodeLine, PresetOption } from "./types";

export const MS_PRESETS: Record<string, { id: string; label: string; arr: number[] }> = {
  classic8: { id: "classic8", label: "Classic (8)", arr: [5, 2, 4, 7, 1, 3, 2, 6] },
  reversed8: { id: "reversed8", label: "Reversed (8)", arr: [8, 7, 6, 5, 4, 3, 2, 1] },
  simple4: { id: "simple4", label: "Simple (4)", arr: [5, 2, 4, 1] },
};

export const MS_PRESET_LIST: PresetOption[] = Object.values(MS_PRESETS).map((p) => ({
  id: p.id,
  label: p.label,
}));

export const MS_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>MERGE-SORT(A, p, r)</strong>` },
  { num: 1, html: `<span class="code-line-kw">if</span> p &lt; r` },
  { num: 2, html: `    q = &lfloor;(p + r) / 2&rfloor;` },
  { num: 3, html: `    MERGE-SORT(A, p, q)` },
  { num: 4, html: `    MERGE-SORT(A, q + 1, r)` },
  { num: 5, html: `    MERGE(A, p, q, r)` },
  { num: "", html: `<strong>MERGE(A, p, q, r)</strong>` },
  { num: 6, html: `L = A[p..q],  R = A[q+1..r]` },
  { num: 7, html: `i = 1,  j = 1` },
  { num: 8, html: `<span class="code-line-kw">for</span> k = p <span class="code-line-kw">to</span> r` },
  { num: 9, html: `    <span class="code-line-kw">if</span> L[i] &le; R[j]` },
  { num: 10, html: `        A[k] = L[i];  i = i + 1` },
  { num: 11, html: `    <span class="code-line-kw">else</span> A[k] = R[j];  j = j + 1` },
];

export interface MsTreeNode {
  id: string;
  row: number;
  col: number;
  depth: number;
  cx: number;
  cy: number;
  lo: number;
  hi: number;
  size: number;
  w: number;
  h: number;
  cellW: number;
}

export interface MsNodeState {
  visible: boolean;
  vals: (number | null)[];
  status: "idle" | "active" | "sorted";
}

export interface MsMergeFocus {
  leftId: string;
  rightId: string;
  targetId: string;
  i: number;
  j: number;
  placedIdx: number;
}

export interface MsStep {
  nodes: Record<string, MsNodeState>;
  splitEdges: { from: string; to: string }[];
  mergeEdges: { from: string; to: string }[];
  activeLines: number[];
  phase: string;
  badgeType: "divide" | "merge" | "done";
  badgeText: string;
  summary: string;
  explanation: string;
  splitFocus: string | null;
  mergeFocus: MsMergeFocus | null;
}

export interface MsModel {
  treeNodes: Record<string, MsTreeNode>;
  topY: number;
  botY: number;
  trace: MsStep[];
}

export function buildDiamondTrace(inputArr: number[]): MsModel {
  const n = inputArr.length;
  const levels = Math.log2(n);
  const totalRows = 2 * levels + 1;

  const startX = 64;
  const endX = 660;
  const usableW = endX - startX;
  const topY = 58;
  const botY = 390;
  const rowGap = (botY - topY) / (totalRows - 1);
  const boxH = 28;
  const cellW = n === 8 ? 30 : 44;

  const treeNodes: Record<string, MsTreeNode> = {};
  for (let r = 0; r < totalRows; r++) {
    const depth = r <= levels ? r : totalRows - 1 - r;
    const count = 1 << depth;
    const size = n / count;
    const slotW = usableW / count;
    for (let c = 0; c < count; c++) {
      const cx = startX + slotW * (c + 0.5);
      const cy = topY + r * rowGap;
      const lo = c * size;
      const hi = lo + size - 1;
      const id = `r${r}-c${c}`;
      treeNodes[id] = {
        id,
        row: r,
        col: c,
        depth,
        cx,
        cy,
        lo,
        hi,
        size,
        w: size * cellW,
        h: boxH,
        cellW,
      };
    }
  }

  const state: Record<string, MsNodeState> = {};
  for (const id of Object.keys(treeNodes)) {
    const nd = treeNodes[id];
    state[id] = {
      visible: nd.row === 0,
      vals: nd.row === 0 ? inputArr.slice() : Array(nd.size).fill(null),
      status: "idle",
    };
  }

  const splitEdges: { from: string; to: string }[] = [];
  const mergeEdges: { from: string; to: string }[] = [];
  const trace: MsStep[] = [];

  const snap = (opts: {
    lines?: number[];
    phase?: string;
    badgeType?: "divide" | "merge" | "done";
    badgeText?: string;
    summary?: string;
    explanation?: string;
    splitFocus?: string | null;
    mergeFocus?: MsMergeFocus | null;
  }) => {
    const nodesCopy: Record<string, MsNodeState> = {};
    for (const k of Object.keys(state)) {
      nodesCopy[k] = {
        visible: state[k].visible,
        vals: state[k].vals.slice(),
        status: state[k].status,
      };
    }
    trace.push({
      nodes: nodesCopy,
      splitEdges: splitEdges.map((e) => ({ ...e })),
      mergeEdges: mergeEdges.map((e) => ({ ...e })),
      activeLines: opts.lines || [],
      phase: opts.phase || "Ready",
      badgeType: opts.badgeType || "divide",
      badgeText: opts.badgeText || "DIVIDE",
      summary: opts.summary || "",
      explanation: opts.explanation || "",
      splitFocus: opts.splitFocus || null,
      mergeFocus: opts.mergeFocus || null,
    });
  };

  snap({
    lines: [1],
    phase: "Ready",
    badgeType: "divide",
    badgeText: "START",
    summary: `Input A[1..${n}] = [${inputArr.join(", ")}]`,
    explanation: `Start <code>MERGE-SORT(A, 1, ${n})</code> on <code>[${inputArr.join(", ")}]</code>. Top half splits into single elements; bottom half merges them back in sorted order.`,
  });

  for (let r = 0; r < levels; r++) {
    const count = 1 << r;
    for (let c = 0; c < count; c++) {
      const pid = `r${r}-c${c}`;
      const lid = `r${r + 1}-c${c * 2}`;
      const rid = `r${r + 1}-c${c * 2 + 1}`;
      const pNode = treeNodes[pid];
      const pVals = state[pid].vals;
      const mid = pVals.length / 2;

      state[pid].status = "active";
      state[lid].visible = true;
      state[lid].vals = pVals.slice(0, mid);
      state[rid].visible = true;
      state[rid].vals = pVals.slice(mid);
      splitEdges.push({ from: pid, to: lid }, { from: pid, to: rid });

      snap({
        lines: [2, 3, 4],
        phase: `Divide · Level ${r + 1}`,
        badgeType: "divide",
        badgeText: "DIVIDE",
        summary: `Split [${pVals.join(", ")}] → [${state[lid].vals.join(", ")}] & [${state[rid].vals.join(", ")}]`,
        explanation: `Split <code>A[${pNode.lo + 1}..${pNode.hi + 1}]</code> at <code>q = ${pNode.lo + mid}</code> into left half <code>[${state[lid].vals.join(", ")}]</code> and right half <code>[${state[rid].vals.join(", ")}]</code>.`,
        splitFocus: pid,
      });
      state[pid].status = "idle";
    }
  }

  for (let c = 0; c < n; c++) {
    state[`r${levels}-c${c}`].status = "sorted";
  }

  snap({
    lines: [1],
    phase: "Base Case Reached",
    badgeType: "merge",
    badgeText: "BASE CASE",
    summary: `All ${n} single-element subarrays are trivially sorted`,
    explanation: `Every subarray has size 1 (<code>p == r</code>). Now begin the <strong>MERGE</strong> phase from bottom to top.`,
  });

  for (let r = levels + 1; r < totalRows; r++) {
    const depth = totalRows - 1 - r;
    const count = 1 << depth;
    for (let c = 0; c < count; c++) {
      const tid = `r${r}-c${c}`;
      const lid = `r${r - 1}-c${c * 2}`;
      const rid = `r${r - 1}-c${c * 2 + 1}`;
      const L = state[lid].vals.slice() as number[];
      const R = state[rid].vals.slice() as number[];
      const tNode = treeNodes[tid];

      state[tid].visible = true;
      state[tid].vals = Array(tNode.size).fill(null);
      state[tid].status = "active";
      mergeEdges.push({ from: lid, to: tid }, { from: rid, to: tid });

      snap({
        lines: [5, 6, 7],
        phase: `Merge · Size ${tNode.size}`,
        badgeType: "merge",
        badgeText: "MERGE",
        summary: `L = [${L.join(", ")}]  +  R = [${R.join(", ")}]`,
        explanation: `Begin <code>MERGE(A, ${tNode.lo + 1}, ${tNode.lo + L.length}, ${tNode.hi + 1})</code> combining sky-blue <code>L = [${L.join(", ")}]</code> and violet <code>R = [${R.join(", ")}]</code>.`,
        mergeFocus: { leftId: lid, rightId: rid, targetId: tid, i: 0, j: 0, placedIdx: -1 },
      });

      let i = 0;
      let j = 0;
      let k = 0;
      while (i < L.length || j < R.length) {
        if (i < L.length && j < R.length) {
          const takeLeft = L[i] <= R[j];
          if (takeLeft) {
            state[tid].vals[k] = L[i];
            snap({
              lines: [9, 10],
              phase: "Merge · Compare & Place",
              badgeType: "merge",
              badgeText: "COMPARE",
              summary: `Compare L[${i + 1}]=${L[i]} ≤ R[${j + 1}]=${R[j]} → place ${L[i]}`,
              explanation: `Compare <code>L[${i + 1}] = ${L[i]}</code> and <code>R[${j + 1}] = ${R[j]}</code>: <strong>${L[i]} &le; ${R[j]}</strong>, so place <code>${L[i]}</code> into sorted slot ${k + 1}.`,
              mergeFocus: { leftId: lid, rightId: rid, targetId: tid, i, j, placedIdx: k },
            });
            i++;
          } else {
            state[tid].vals[k] = R[j];
            snap({
              lines: [9, 11],
              phase: "Merge · Compare & Place",
              badgeType: "merge",
              badgeText: "COMPARE",
              summary: `Compare L[${i + 1}]=${L[i]} > R[${j + 1}]=${R[j]} → place ${R[j]}`,
              explanation: `Compare <code>L[${i + 1}] = ${L[i]}</code> and <code>R[${j + 1}] = ${R[j]}</code>: <strong>${R[j]} &lt; ${L[i]}</strong>, so place <code>${R[j]}</code> into sorted slot ${k + 1}.`,
              mergeFocus: { leftId: lid, rightId: rid, targetId: tid, i, j, placedIdx: k },
            });
            j++;
          }
        } else if (i < L.length) {
          state[tid].vals[k] = L[i];
          snap({
            lines: [10],
            phase: "Merge · Copy Remaining L",
            badgeType: "merge",
            badgeText: "COPY L",
            summary: `R exhausted → copy remaining L[${i + 1}] = ${L[i]}`,
            explanation: `Right half <code>R</code> is exhausted; copy remaining <code>L[${i + 1}] = ${L[i]}</code> into slot ${k + 1}.`,
            mergeFocus: { leftId: lid, rightId: rid, targetId: tid, i, j: -1, placedIdx: k },
          });
          i++;
        } else {
          state[tid].vals[k] = R[j];
          snap({
            lines: [11],
            phase: "Merge · Copy Remaining R",
            badgeType: "merge",
            badgeText: "COPY R",
            summary: `L exhausted → copy remaining R[${j + 1}] = ${R[j]}`,
            explanation: `Left half <code>L</code> is exhausted; copy remaining <code>R[${j + 1}] = ${R[j]}</code> into slot ${k + 1}.`,
            mergeFocus: { leftId: lid, rightId: rid, targetId: tid, i: -1, j, placedIdx: k },
          });
          j++;
        }
        k++;
      }

      state[tid].status = "sorted";
    }
  }

  const finalVals = state[`r${totalRows - 1}-c0`].vals;
  snap({
    lines: [],
    phase: "Merge Sort Complete",
    badgeType: "done",
    badgeText: "SORTED",
    summary: `Final sorted array: [${finalVals.join(", ")}]`,
    explanation: `<strong>Done!</strong> The entire array is sorted in <code>O(n log n)</code> time: <code>[${finalVals.join(", ")}]</code>.`,
  });

  return { treeNodes, topY, botY, trace };
}
