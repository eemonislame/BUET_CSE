import { CodeLine, PresetOption } from "./types";

export interface BucketSortPreset {
  id: string;
  label: string;
  arr: number[];
  note: string;
}

export interface BucketSortStep {
  lines: number[];
  phase: string;
  exp: string;
  A: number[];
  n: number;
  buckets: number[][];
  activeAIdx: number | null; // 0-based index in A while scattering
  activeBucket: number | null;
  sortedBuckets: number[]; // indices of buckets sorted so far
  output: number[];
  phaseKind: "init" | "scatter" | "sort-bucket" | "concat" | "done";
  formulaText: string | null;
}

export const BUCKET_SORT_PRESETS: Record<string, BucketSortPreset> = {
  clrs10: {
    id: "clrs10",
    label: "CLRS Classic (10 items)",
    arr: [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68],
    note: 'Classic CLRS example with <code>n = 10</code> decimals in <code>[0, 1)</code>. Each value drops into bucket <code>⌊10 · A[i]⌋</code>, then small buckets like <code>B[2] = [0.26, 0.21, 0.23]</code> are sorted quickly by Insertion Sort.',
  },
  compact6: {
    id: "compact6",
    label: "Compact (6 items)",
    arr: [0.42, 0.32, 0.23, 0.52, 0.25, 0.47],
    note: 'With <code>n = 6</code>, bucket index is <code>⌊6 · A[i]⌋</code> (<code>0..5</code>). Values cluster cleanly into <code>B[1]</code>, <code>B[2]</code>, and <code>B[3]</code> before concatenating left to right.',
  },
  spread8: {
    id: "spread8",
    label: "Spread (8 items)",
    arr: [0.89, 0.14, 0.65, 0.11, 0.38, 0.61, 0.05, 0.34],
    note: 'Evenly spread keys across <code>[0, 1)</code> yield tiny buckets of size 0–2, giving <code>&Theta;(n)</code> average-case sorting performance!',
  },
};

export const BUCKET_SORT_PRESET_LIST: PresetOption[] = Object.values(
  BUCKET_SORT_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const BUCKET_SORT_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>BUCKET-SORT(A, n)</strong>` },
  { num: 1, html: `let B[0 : n - 1] be a new array` },
  { num: 2, html: `<span class="code-line-kw">for</span> i = 0 <span class="code-line-kw">to</span> n - 1` },
  { num: 3, html: `    make B[i] an empty list` },
  { num: 4, html: `<span class="code-line-kw">for</span> i = 1 <span class="code-line-kw">to</span> n` },
  { num: 5, html: `    insert A[i] into list B[&lfloor;n &middot; A[i]&rfloor;]` },
  { num: 6, html: `<span class="code-line-kw">for</span> i = 0 <span class="code-line-kw">to</span> n - 1` },
  { num: 7, html: `    sort list B[i] with insertion sort` },
  { num: 8, html: `concatenate B[0], B[1], &hellip;, B[n - 1] in order` },
  { num: 9, html: `<span class="code-line-kw">return</span> the concatenated lists` },
];

export function buildBucketSortTrace(input: number[]): {
  steps: BucketSortStep[];
  mainLoopIdx: number;
} {
  const A = [...input];
  const n = A.length;
  const buckets: number[][] = Array.from({ length: n }, () => []);
  const sortedBuckets: number[] = [];
  let output: number[] = [];

  const cloneBuckets = () => buckets.map((b) => [...b]);
  const steps: BucketSortStep[] = [];

  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<BucketSortStep> = {}
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      A: [...A],
      n,
      buckets: cloneBuckets(),
      activeAIdx: opts.activeAIdx ?? null,
      activeBucket: opts.activeBucket ?? null,
      sortedBuckets: [...sortedBuckets],
      output: [...output],
      phaseKind: opts.phaseKind ?? "init",
      formulaText: opts.formulaText ?? null,
    });
  };

  // Step 0: Create n empty buckets B[0..n-1] (lines 1-3)
  push(
    [1, 2, 3],
    "INIT EMPTY BUCKETS B[0..n−1]",
    `Create <b>${n}</b> empty bucket lists <code>B[0]</code> through <code>B[${n - 1}]</code>, each covering an equal slice of <code>[0, 1)</code>.`,
    { phaseKind: "init", formulaText: `Bucket index = ⌊${n} · A[i]⌋` }
  );
  const mainLoopIdx = 0;

  // Phase 1: Scatter A[i] into B[floor(n * A[i])] (lines 4-5)
  for (let i = 0; i < n; i++) {
    const val = A[i];
    const bIdx = Math.min(n - 1, Math.floor(n * val));
    buckets[bIdx].push(val);
    push(
      [4, 5],
      `SCATTER A[${i + 1}] = ${val.toFixed(2)} → B[${bIdx}]`,
      `Compute bucket index <code>&lfloor;${n} &middot; ${val.toFixed(2)}&rfloor; = &lfloor;${(n * val).toFixed(2)}&rfloor; = <b>${bIdx}</b></code> and insert <code>${val.toFixed(2)}</code> into list <code>B[${bIdx}]</code>.`,
      {
        activeAIdx: i,
        activeBucket: bIdx,
        phaseKind: "scatter",
        formulaText: `⌊${n} · ${val.toFixed(2)}⌋ = ${bIdx}  →  B[${bIdx}]`,
      }
    );
  }

  // Phase 2: Sort each non-empty bucket with insertion sort (lines 6-7)
  for (let b = 0; b < n; b++) {
    const before = [...buckets[b]];
    buckets[b].sort((x, y) => x - y);
    sortedBuckets.push(b);

    // Emit step for every non-empty bucket (or skip empty silently so steps stay crisp!)
    if (before.length > 0) {
      const changed = before.some((v, idx) => v !== buckets[b][idx]);
      push(
        [6, 7],
        `SORT BUCKET B[${b}]`,
        before.length === 1
          ? `Bucket <code>B[${b}]</code> has only <b>1</b> item (<code>${buckets[b][0].toFixed(2)}</code>), so it is already sorted.`
          : changed
            ? `Run Insertion Sort on <code>B[${b}]</code>: reorder <code>[${before.map((v) => v.toFixed(2)).join(", ")}]</code> into <code>[<b>${buckets[b].map((v) => v.toFixed(2)).join(", ")}</b>]</code>.`
            : `Run Insertion Sort on <code>B[${b}]</code>: <code>[${buckets[b].map((v) => v.toFixed(2)).join(", ")}]</code> is already in order.`,
        {
          activeBucket: b,
          phaseKind: "sort-bucket",
          formulaText: `InsertionSort(B[${b}]) → [${buckets[b].map((v) => v.toFixed(2)).join(", ")}]`,
        }
      );
    }
  }

  // Phase 3: Concatenate B[0..n-1] (lines 8-9)
  output = buckets.flat();
  push(
    [8, 9],
    "CONCATENATE & RETURN SORTED LIST",
    `Concatenate all buckets <code>B[0]..B[${n - 1}]</code> in order to get the sorted array: <code>[${output.map((v) => v.toFixed(2)).join(", ")}]</code>!`,
    {
      phaseKind: "done",
      formulaText: `Concatenated B[0..${n - 1}] (${n} items)`,
    }
  );

  return { steps, mainLoopIdx };
}
