import { CodeLine, PresetOption } from "./types";

export interface QuickSortPreset {
  id: string;
  label: string;
  arr: number[];
  note: string;
}

export interface QuickSortFrame {
  p: number;
  r: number;
  kind: "qs" | "part";
  label: string;
}

export interface QuickSortStep {
  lines: number[];
  phase: string;
  exp: string;
  arr: number[]; // 1-based values at arr[0..n-1]
  p: number | null;
  r: number | null;
  i: number | null; // Lomuto boundary (can be p - 1, including 0)
  j: number | null; // Scan index p..r-1
  q: number | null; // Returned pivot index
  pivotVal: number | null; // Pivot value x = A[r]
  pivotIdx: number | null; // Where pivot currently sits
  compareIdx: number | null; // Index j currently compared against x
  swapPair: [number, number] | null; // 1-based indices [a, b] swapped
  sortedIndices: number[]; // 1-based indices permanently locked sorted
  callStack: QuickSortFrame[];
}

export const QUICK_SORT_REF_BOX_HTML = `<strong>Time Complexity:</strong> Best: <code>&Theta;(n log n)</code> &middot; Average: <code>&Theta;(n log n)</code> &middot; Worst: <code>&Theta;(n&sup2;)</code>`;

export const QUICK_SORT_PRESETS: Record<string, QuickSortPreset> = {
  clrs8: {
    id: "clrs8",
    label: "CLRS Classic (8)",
    arr: [2, 8, 7, 1, 3, 5, 6, 4],
    note: "Classic CLRS array <code>[2, 8, 7, 1, 3, 5, 6, 4]</code>: watch Lomuto partition split around pivot <code>4</code>, then recurse on each side.",
  },
  compact6: {
    id: "compact6",
    label: "Compact (6)",
    arr: [7, 2, 9, 4, 3, 6],
    note: "Balanced 6-element input <code>[7, 2, 9, 4, 3, 6]</code> showing quick partitioning and two-sided recursion.",
  },
  reversed6: {
    id: "reversed6",
    label: "Worst Case (Reversed)",
    arr: [6, 5, 4, 3, 2, 1],
    note: "Descending input <code>[6, 5, 4, 3, 2, 1]</code>: pivot is always the smallest element, creating unbalanced <code>O(n&sup2;)</code> splits.",
  },
};

export const QUICK_SORT_PRESET_LIST: PresetOption[] = Object.values(
  QUICK_SORT_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const QUICK_SORT_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>QUICKSORT(A, p, r)</strong>` },
  { num: 1, html: `<span class="code-line-kw">if</span> p &lt; r` },
  { num: 2, html: `    q = PARTITION(A, p, r)` },
  { num: 3, html: `    QUICKSORT(A, p, q &minus; 1)` },
  { num: 4, html: `    QUICKSORT(A, q + 1, r)` },
  { num: "", html: `<strong>PARTITION(A, p, r)</strong>` },
  { num: 5, html: `x = A[r]` },
  { num: 6, html: `i = p &minus; 1` },
  {
    num: 7,
    html: `<span class="code-line-kw">for</span> j = p <span class="code-line-kw">to</span> r &minus; 1`,
  },
  { num: 8, html: `    <span class="code-line-kw">if</span> A[j] &le; x` },
  { num: 9, html: `        i = i + 1` },
  { num: 10, html: `        exchange A[i] with A[j]` },
  { num: 11, html: `exchange A[i + 1] with A[r]` },
  { num: 12, html: `<span class="code-line-kw">return</span> i + 1` },
];

export function buildQuickSortTrace(initialArr: number[]): QuickSortStep[] {
  const A = [...initialArr];
  const n = A.length;
  const steps: QuickSortStep[] = [];
  const sortedSet = new Set<number>();
  const stack: QuickSortFrame[] = [];

  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<QuickSortStep> = {}
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      arr: [...A],
      p: opts.p ?? null,
      r: opts.r ?? null,
      i: opts.i ?? null,
      j: opts.j ?? null,
      q: opts.q ?? null,
      pivotVal: opts.pivotVal ?? null,
      pivotIdx: opts.pivotIdx ?? null,
      compareIdx: opts.compareIdx ?? null,
      swapPair: opts.swapPair ?? null,
      sortedIndices: Array.from(sortedSet).sort((a, b) => a - b),
      callStack: stack.map((f) => ({ ...f })),
    });
  };

  push(
    [],
    "START",
    `Start <strong>QUICKSORT(A, 1, ${n})</strong>. Pick the last element as the pivot, place smaller values left and larger values right, then repeat on each half.`,
    { p: 1, r: n }
  );

  function partition(p: number, r: number): number {
    stack.push({ p, r, kind: "part", label: `PART(${p},${r})` });
    const x = A[r - 1];
    let i = p - 1;

    push(
      [5, 6],
      "PICK PIVOT",
      `Pick pivot <code>x = A[${r}] = ${x}</code> (line 5) and start boundary <code>i = ${i}</code> just left of <code>p=${p}</code> (line 6). Everything in <code>A[${p}..i]</code> stays &le; ${x}.`,
      { p, r, i, pivotVal: x, pivotIdx: r }
    );

    for (let j = p; j <= r - 1; j++) {
      const val = A[j - 1];
      const isLeq = val <= x;

      push(
        [7, 8],
        `SCAN j = ${j}`,
        isLeq
          ? `Compare <code>A[${j}] (${val}) &le; pivot (${x})</code> &rarr; <strong>YES!</strong> Grow the &le; ${x} zone: advance <code>i</code> to <code>${i + 1}</code>.`
          : `Compare <code>A[${j}] (${val}) &le; pivot (${x})</code> &rarr; <strong>NO</strong> (${val} &gt; ${x}). Keep it in the &gt; ${x} zone and move <code>j</code> right.`,
        { p, r, i, j, pivotVal: x, pivotIdx: r, compareIdx: j }
      );

      if (isLeq) {
        i = i + 1;
        const prevAi = A[i - 1];
        const tmp = A[i - 1];
        A[i - 1] = A[j - 1];
        A[j - 1] = tmp;

        push(
          [9, 10],
          i === j ? `GROW ≤ ${x} ZONE` : `SWAP A[${i}] ↔ A[${j}]`,
          i === j
            ? `Advance <code>i = ${i}</code>. Since <code>i == j</code>, <code>${val}</code> is already on the &le; ${x} side (swap with itself).`
            : `Advance <code>i = ${i}</code> and swap <code>A[${i}] (${prevAi})</code> with <code>A[${j}] (${val})</code> so <code>${val}</code> moves into the &le; ${x} zone.`,
          {
            p,
            r,
            i,
            j,
            pivotVal: x,
            pivotIdx: r,
            swapPair: i === j ? null : [i, j],
          }
        );
      }
    }

    const q = i + 1;
    const displaced = A[q - 1];
    const tmp = A[q - 1];
    A[q - 1] = A[r - 1];
    A[r - 1] = tmp;

    push(
      [11],
      `PLACE PIVOT AT q = ${q}`,
      q === r
        ? `Loop finished! Pivot <code>${x}</code> is already at <code>A[${q}]</code> (no elements on its right were smaller).`
        : `Loop finished! Swap pivot <code>${x}</code> from <code>A[${r}]</code> into <code>A[${q}]</code> (moving <code>${displaced}</code> to the right).`,
      {
        p,
        r,
        i,
        pivotVal: x,
        pivotIdx: q,
        swapPair: q === r ? null : [q, r],
      }
    );

    sortedSet.add(q);
    push(
      [12],
      `LOCK PIVOT A[${q}] = ${x}`,
      `Return <code>q = ${q}</code>. Pivot <code>${x}</code> is now in its final sorted position — everything left is &le; ${x} and everything right is &gt; ${x}!`,
      { p, r, i, q, pivotVal: x, pivotIdx: q }
    );

    stack.pop();
    return q;
  }

  function quicksort(p: number, r: number) {
    stack.push({ p, r, kind: "qs", label: `QS(${p},${r})` });

    if (p < r) {
      push(
        [1, 2],
        `SORT A[${p}..${r}]`,
        `Range <code>A[${p}..${r}]</code> has ${r - p + 1} elements (<code>p &lt; r</code>). Call <code>PARTITION(A, ${p}, ${r})</code>.`,
        { p, r }
      );

      const q = partition(p, r);

      if (p <= q - 1) {
        push(
          [3],
          `LEFT SUBARRAY A[${p}..${q - 1}]`,
          `Pivot at <code>q=${q}</code> is locked. Now recurse on the left side: <code>QUICKSORT(A, ${p}, ${q - 1})</code>.`,
          { p, r, q }
        );
      } else {
        push(
          [3],
          `LEFT SIDE EMPTY`,
          `Left call <code>QUICKSORT(A, ${p}, ${q - 1})</code> has <code>p &gt; r</code> — nothing to sort on the left.`,
          { p, r, q }
        );
      }
      quicksort(p, q - 1);

      if (q + 1 <= r) {
        push(
          [4],
          `RIGHT SUBARRAY A[${q + 1}..${r}]`,
          `Left side of <code>q=${q}</code> is sorted. Now recurse on the right side: <code>QUICKSORT(A, ${q + 1}, ${r})</code>.`,
          { p, r, q }
        );
      } else {
        push(
          [4],
          `RIGHT SIDE EMPTY`,
          `Right call <code>QUICKSORT(A, ${q + 1}, ${r})</code> has <code>p &gt; r</code> — nothing to sort on the right.`,
          { p, r, q }
        );
      }
      quicksort(q + 1, r);
    } else if (p === r && p >= 1 && p <= n) {
      sortedSet.add(p);
      push(
        [1],
        `BASE CASE A[${p}]`,
        `Single element <code>A[${p}] = ${A[p - 1]}</code> (<code>p == r</code>) is trivially sorted! Lock it in green and return.`,
        { p, r }
      );
    }

    stack.pop();
  }

  quicksort(1, n);

  push(
    [],
    "DONE",
    `Sorted! Every pivot and base-case subarray has locked into its final position: <code>[${A.join(", ")}]</code>.`,
    {}
  );

  return steps;
}
