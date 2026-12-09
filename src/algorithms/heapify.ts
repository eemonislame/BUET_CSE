import { CodeLine, PresetOption } from "./types";

export type HeapMode = "min" | "max";

export interface HeapPreset {
  id: string;
  label: string;
  arr: number[]; // 1-indexed values stored at arr[0..n-1] corresponding to A[1..n]
  startIndex: number; // 1-based index i
  note: string;
}

export interface HeapStep {
  line: number;
  phase: string;
  exp: string;
  arr: number[]; // length = heapSize, index k in JS = A[k+1]
  i: number; // current 1-based index
  l: number | null; // 2*i
  r: number | null; // 2*i + 1
  winner: number | null; // smallest or largest (1-based)
  compareIndices: [number, number] | null; // [child, target]
  violationIdx: number | null; // child violating heap property
  swapPair: [number, number] | null; // [i, winner] during exchange
  settledIndices: number[]; // indices confirmed in valid position
}

export const HEAP_REF_BOX_HTML = `<strong>LEFT(i):</strong> <code>return 2i</code> &nbsp;&middot;&nbsp; <strong>RIGHT(i):</strong> <code>return 2i + 1</code> &nbsp;(1-based array indexing)`;

export const MIN_HEAP_PRESETS: Record<string, HeapPreset> = {
  slide1: {
    id: "slide1",
    label: "Slide Example (i=1)",
    arr: [15, 9, 12, 10, 14, 26, 29, 23, 25, 19],
    startIndex: 1,
    note: "Call <code>MIN-HEAPIFY(A, 1)</code>: subtrees at <code>2</code> and <code>3</code> are min-heaps, while <code>A[1]=15</code> floats down.",
  },
  subtree2: {
    id: "subtree2",
    label: "Subtree (i=2)",
    arr: [4, 28, 7, 16, 11, 10, 13, 19, 22, 20],
    startIndex: 2,
    note: "Call <code>MIN-HEAPIFY(A, 2)</code>: right child <code>A[5]=11</code> is smaller than left child <code>A[4]=16</code>, so <code>28</code> swaps right.",
  },
  valid1: {
    id: "valid1",
    label: "Already Heap (i=1)",
    arr: [3, 8, 5, 12, 10, 9, 14],
    startIndex: 1,
    note: "Call <code>MIN-HEAPIFY(A, 1)</code>: <code>A[1]=3</code> is already smaller than both children, so it stops in O(1).",
  },
};

export const MAX_HEAP_PRESETS: Record<string, HeapPreset> = {
  clrs2: {
    id: "clrs2",
    label: "CLRS Classic (i=2)",
    arr: [16, 4, 10, 14, 7, 9, 3, 2, 8, 1],
    startIndex: 2,
    note: "Call <code>MAX-HEAPIFY(A, 2)</code>: subtrees at <code>4</code> and <code>5</code> are max-heaps, while <code>A[2]=4</code> floats down.",
  },
  root1: {
    id: "root1",
    label: "Root Float Down (i=1)",
    arr: [5, 29, 24, 18, 22, 12, 15, 9, 11, 14],
    startIndex: 1,
    note: "Call <code>MAX-HEAPIFY(A, 1)</code>: root <code>A[1]=5</code> is smaller than its children and sinks to restore the max-heap.",
  },
  rightWins: {
    id: "rightWins",
    label: "Right Child Wins (i=1)",
    arr: [6, 17, 25, 12, 14, 20, 22, 8, 10],
    startIndex: 1,
    note: "Call <code>MAX-HEAPIFY(A, 1)</code>: right child <code>A[3]=25</code> beats left child <code>A[2]=17</code>, so <code>6</code> floats right.",
  },
};

export const MIN_HEAP_PRESET_LIST: PresetOption[] = Object.values(
  MIN_HEAP_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const MAX_HEAP_PRESET_LIST: PresetOption[] = Object.values(
  MAX_HEAP_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const MIN_HEAPIFY_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>MIN-HEAPIFY(A, i)</strong>` },
  { num: 1, html: `l = LEFT(i)` },
  { num: 2, html: `r = RIGHT(i)` },
  { num: 3, html: `<span class="code-line-kw">if</span> l &le; A.heap-size <span class="code-line-kw">and</span> A[l] &lt; A[i]` },
  { num: 4, html: `    smallest = l` },
  { num: 5, html: `<span class="code-line-kw">else</span> smallest = i` },
  { num: 6, html: `<span class="code-line-kw">if</span> r &le; A.heap-size <span class="code-line-kw">and</span> A[r] &lt; A[smallest]` },
  { num: 7, html: `    smallest = r` },
  { num: 8, html: `<span class="code-line-kw">if</span> smallest &ne; i` },
  { num: 9, html: `    exchange A[i] with A[smallest]` },
  { num: 10, html: `    MIN-HEAPIFY(A, smallest)` },
];

export const MAX_HEAPIFY_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>MAX-HEAPIFY(A, i)</strong>` },
  { num: 1, html: `l = LEFT(i)` },
  { num: 2, html: `r = RIGHT(i)` },
  { num: 3, html: `<span class="code-line-kw">if</span> l &le; A.heap-size <span class="code-line-kw">and</span> A[l] &gt; A[i]` },
  { num: 4, html: `    largest = l` },
  { num: 5, html: `<span class="code-line-kw">else</span> largest = i` },
  { num: 6, html: `<span class="code-line-kw">if</span> r &le; A.heap-size <span class="code-line-kw">and</span> A[r] &gt; A[largest]` },
  { num: 7, html: `    largest = r` },
  { num: 8, html: `<span class="code-line-kw">if</span> largest &ne; i` },
  { num: 9, html: `    exchange A[i] with A[largest]` },
  { num: 10, html: `    MAX-HEAPIFY(A, largest)` },
];

export function buildHeapifyTrace(
  mode: HeapMode,
  initialArr: number[],
  startIndex: number
): HeapStep[] {
  const isMin = mode === "min";
  const fnName = isMin ? "MIN-HEAPIFY" : "MAX-HEAPIFY";
  const varName = isMin ? "smallest" : "largest";
  const cmpWord = isMin ? "smaller" : "larger";
  const cmpOp = isMin ? "&lt;" : "&gt;";
  const propName = isMin ? "min-heap" : "max-heap";

  const A = [...initialArr];
  const n = A.length;
  const val = (idx: number) => A[idx - 1];
  const better = (a: number, b: number) => (isMin ? a < b : a > b);

  const steps: HeapStep[] = [];
  const settled = new Set<number>();

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: {
      i: number;
      l?: number | null;
      r?: number | null;
      winner?: number | null;
      compareIndices?: [number, number] | null;
      violationIdx?: number | null;
      swapPair?: [number, number] | null;
    }
  ) => {
    steps.push({
      line,
      phase,
      exp,
      arr: [...A],
      i: opts.i,
      l: opts.l ?? null,
      r: opts.r ?? null,
      winner: opts.winner ?? null,
      compareIndices: opts.compareIndices ?? null,
      violationIdx: opts.violationIdx ?? null,
      swapPair: opts.swapPair ?? null,
      settledIndices: Array.from(settled),
    });
  };

  push(
    0,
    "Ready",
    `Call <strong>${fnName}(A, ${startIndex})</strong> on 1-based array <code>A[1..${n}]</code>. Both the <strong>tree</strong> and <strong>array</strong> stay synchronized as node <code>${startIndex}</code> (${val(startIndex)}) floats down to restore the ${propName} property.`,
    { i: startIndex }
  );

  const run = (i: number) => {
    const l = 2 * i;
    push(
      1,
      `Inspect Node i = ${i}`,
      `Compute left child index in tree &amp; array: <code>l = 2 &times; ${i} = ${l}</code>${
        l <= n
          ? ` (<code>A[${l}] = ${val(l)}</code>).`
          : ` (<code>${l} &gt; ${n}</code>, no left child in tree).`
      }`,
      { i, l }
    );

    const r = 2 * i + 1;
    push(
      2,
      `Inspect Node i = ${i}`,
      `Compute right child index in tree &amp; array: <code>r = 2 &times; ${i} + 1 = ${r}</code>${
        r <= n
          ? ` (<code>A[${r}] = ${val(r)}</code>).`
          : ` (<code>${r} &gt; ${n}</code>, no right child in tree).`
      }`,
      { i, l, r }
    );

    // Line 3: check left child
    const leftExists = l <= n;
    const leftWins = leftExists && better(val(l), val(i));
    push(
      3,
      `Compare Left Child A[${l}] vs A[${i}]`,
      leftExists
        ? `Check <code>l=${l} &le; ${n}</code> and <code>A[${l}] (${val(l)}) ${cmpOp} A[${i}] (${val(i)})</code> &rarr; <strong>${
            leftWins
              ? `TRUE (left child is ${cmpWord}, violates ${propName})`
              : `FALSE (parent A[${i}] is valid vs left)`
          }</strong>.`
        : `Check <code>l=${l} &le; ${n}</code> &rarr; <strong>FALSE</strong> (index <code>${l}</code> is outside the array/tree).`,
      {
        i,
        l,
        r,
        compareIndices: leftExists ? [l, i] : null,
        violationIdx: leftWins ? l : null,
      }
    );

    let winner: number;
    if (leftWins) {
      winner = l;
      push(
        4,
        `Update ${varName}`,
        `Set <code>${varName} = l = ${l}</code> (value <code>${val(l)}</code> in tree &amp; array).`,
        { i, l, r, winner, violationIdx: l }
      );
    } else {
      winner = i;
      push(
        5,
        `Keep ${varName} = i`,
        `Set <code>${varName} = i = ${i}</code> (value <code>${val(i)}</code> remains ${varName} so far).`,
        { i, l, r, winner }
      );
    }

    // Line 6: check right child
    const rightExists = r <= n;
    const rightWins = rightExists && better(val(r), val(winner));
    push(
      6,
      `Compare Right Child A[${r}] vs A[${winner}]`,
      rightExists
        ? `Check <code>r=${r} &le; ${n}</code> and <code>A[${r}] (${val(r)}) ${cmpOp} A[${winner}] (${val(winner)})</code> &rarr; <strong>${
            rightWins
              ? `TRUE (right child is ${cmpWord})`
              : `FALSE (A[${winner}] stays ${varName})`
          }</strong>.`
        : `Check <code>r=${r} &le; ${n}</code> &rarr; <strong>FALSE</strong> (no right child at index <code>${r}</code>).`,
      {
        i,
        l,
        r,
        winner,
        compareIndices: rightExists ? [r, winner] : null,
        violationIdx: rightWins ? r : null,
      }
    );

    if (rightWins) {
      winner = r;
      push(
        7,
        `Update ${varName}`,
        `Set <code>${varName} = r = ${r}</code> (value <code>${val(r)}</code> is the ${cmpWord} among node <code>${i}</code> and its children).`,
        { i, l, r, winner, violationIdx: r }
      );
    }

    // Line 8: if winner != i
    const needsSwap = winner !== i;
    push(
      8,
      `Check if Swap Needed`,
      needsSwap
        ? `Check <code>${varName} (${winner}) &ne; i (${i})</code> &rarr; <strong>TRUE</strong>: <code>A[${i}] = ${val(i)}</code> violates the ${propName} property and must swap with child <code>A[${winner}] = ${val(winner)}</code>.`
        : `Check <code>${varName} (${winner}) &ne; i (${i})</code> &rarr; <strong>FALSE</strong>: node <code>A[${i}] = ${val(i)}</code> already satisfies the ${propName} property!`,
      { i, l, r, winner }
    );

    if (needsSwap) {
      const vi = val(i);
      const vw = val(winner);
      A[i - 1] = vw;
      A[winner - 1] = vi;
      settled.add(i);

      push(
        9,
        `Exchange A[${i}] ↔ A[${winner}]`,
        `Swap <code>A[${i}] (${vi})</code> and <code>A[${winner}] (${vw})</code> in <strong>both the tree and array</strong>: <code>${vw}</code> moves up to index <code>${i}</code>, while <code>${vi}</code> floats down to index <code>${winner}</code>.`,
        {
          i,
          l,
          r,
          winner,
          swapPair: [i, winner],
        }
      );

      push(
        10,
        `Recurse into Subtree ${winner}`,
        `Call <strong>${fnName}(A, ${winner})</strong> to check whether <code>${vi}</code> at new index <code>${winner}</code> needs to float down further.`,
        {
          i,
          l,
          r,
          winner,
        }
      );

      run(winner);
    } else {
      settled.add(i);
    }
  };

  run(startIndex);

  push(
    11,
    "Complete · O(log n)",
    `<strong>${fnName} Complete!</strong> Subtree rooted at index <code>${startIndex}</code> now obeys the ${propName} property in both the tree and array <code>A[1..${n}]</code>.`,
    { i: startIndex }
  );

  return steps;
}
