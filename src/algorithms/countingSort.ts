import { CodeLine, PresetOption } from "./types";

export interface CountingSortPreset {
  id: string;
  label: string;
  arr: number[];
  note: string;
}

export interface CountingSortStep {
  lines: number[];
  phase: string;
  exp: string;
  A: number[];
  C: number[] | null;
  B: Array<number | null>;
  k: number;
  activeAIdx: number | null; // 1-based index in A
  activeCIdx: number | null; // 0-based index in C
  prevCIdx: number | null;   // i-1 during prefix sum
  activeBIdx: number | null; // 1-based index in B
  formulaText: string | null;
  done: boolean;
  isMainLoopStart: boolean;
}

export const COUNTING_SORT_PRESETS: Record<string, CountingSortPreset> = {
  clrs8: {
    id: "clrs8",
    label: "CLRS Classic (8 items)",
    arr: [2, 5, 3, 0, 2, 3, 0, 3],
    note: 'Classic CLRS example with <code>k = 5</code> and repeated keys (<code>0</code>, <code>2</code>, <code>3</code>). Watch how scanning <code>A</code> backwards from <code>j = 8</code> down to <code>1</code> and decrementing <code>C[A[j]]</code> keeps equal keys in their original order (stable sort).',
  },
  small6: {
    id: "small6",
    label: "Compact (6 items)",
    arr: [4, 1, 3, 4, 2, 1],
    note: 'Values range from <code>0</code> to <code>k = 4</code>. First <code>C</code> counts frequencies, then cumulative sums find exact ending slots in <code>B</code>, and finally each item lands cleanly without any key comparisons.',
  },
  zeros6: {
    id: "zeros6",
    label: "With Zeros (6 items)",
    arr: [3, 0, 2, 5, 0, 2],
    note: 'Notice how <code>C[0]</code> starts the prefix sum at <code>2</code>, reserving slots <code>B[1]</code> and <code>B[2]</code> for the two zeros before placing larger values.',
  },
};

export const COUNTING_SORT_PRESET_LIST: PresetOption[] = Object.values(
  COUNTING_SORT_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const COUNTING_SORT_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>COUNTING-SORT(A, n, k)</strong>` },
  { num: 1, html: `let B[1..n] and C[0..k] be new arrays` },
  { num: 2, html: `<span class="code-line-kw">for</span> i = 0 <span class="code-line-kw">to</span> k` },
  { num: 3, html: `    C[i] = 0` },
  { num: 4, html: `<span class="code-line-kw">for</span> j = 1 <span class="code-line-kw">to</span> n` },
  { num: 5, html: `    C[A[j]] = C[A[j]] + 1` },
  { num: 6, html: `<span class="code-line-comment">// C[i] = count of elements equal to i</span>` },
  { num: 7, html: `<span class="code-line-kw">for</span> i = 1 <span class="code-line-kw">to</span> k` },
  { num: 8, html: `    C[i] = C[i] + C[i - 1]` },
  { num: 9, html: `<span class="code-line-comment">// C[i] = count of elements &le; i</span>` },
  { num: 10, html: `<span class="code-line-comment">// Copy A to B backwards for stability</span>` },
  { num: 11, html: `<span class="code-line-kw">for</span> j = n <span class="code-line-kw">downto</span> 1` },
  { num: 12, html: `    B[C[A[j]]] = A[j]` },
  { num: 13, html: `    C[A[j]] = C[A[j]] - 1   <span class="code-line-comment">// handle duplicates</span>` },
  { num: 14, html: `<span class="code-line-kw">return</span> B` },
];

export function buildCountingSortTrace(input: number[]): {
  steps: CountingSortStep[];
  mainLoopIdx: number;
} {
  const A = [...input];
  const n = A.length;
  const k = Math.max(0, ...A);
  const C = Array<number>(k + 1).fill(0);
  const B: Array<number | null> = Array<number | null>(n).fill(null);

  const steps: CountingSortStep[] = [];
  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<CountingSortStep> = {}
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      A: [...A],
      C: opts.C === null ? null : [...C],
      B: [...B],
      k,
      activeAIdx: opts.activeAIdx ?? null,
      activeCIdx: opts.activeCIdx ?? null,
      prevCIdx: opts.prevCIdx ?? null,
      activeBIdx: opts.activeBIdx ?? null,
      formulaText: opts.formulaText ?? null,
      done: opts.done ?? false,
      isMainLoopStart: opts.isMainLoopStart ?? false,
    });
  };

  // Step 0: Allocate & zero C[0..k] (lines 1-3)
  push(
    [1, 2, 3],
    "INIT ARRAYS B[1..n] & C[0..k]",
    `Allocate output array <code>B[1..${n}]</code> and frequency array <code>C[0..${k}]</code>, initializing all <b>${k + 1}</b> counters in <code>C</code> to <code>0</code>.`,
    { isMainLoopStart: true }
  );
  const mainLoopIdx = 0;

  // Phase 1: Count occurrences (lines 4-6)
  for (let j = 1; j <= n; j++) {
    const val = A[j - 1];
    C[val] += 1;
    push(
      [4, 5],
      `COUNT FREQUENCY · j = ${j}`,
      `Read <code>A[${j}] = <b>${val}</b></code> and increment <code>C[${val}]</code> to <b>${C[val]}</b>.`,
      {
        activeAIdx: j,
        activeCIdx: val,
        formulaText: `A[${j}] = ${val}  →  C[${val}] ← ${C[val]}`,
      }
    );
  }

  push(
    [6],
    "FREQUENCIES READY",
    `Counting pass complete: each <code>C[i]</code> now stores exactly how many times value <code>i</code> appears in <code>A</code>.`,
    { formulaText: "C[i] = # of elements == i" }
  );

  // Phase 2: Prefix sums (lines 7-9)
  for (let i = 1; i <= k; i++) {
    const oldVal = C[i];
    const prevVal = C[i - 1];
    C[i] = oldVal + prevVal;
    push(
      [7, 8],
      `PREFIX SUM · i = ${i}`,
      `Add previous count: <code>C[${i}] = ${oldVal} + C[${i - 1}] (${prevVal}) = <b>${C[i]}</b></code>. Now <b>${C[i]}</b> items are &le; ${i}.`,
      {
        activeCIdx: i,
        prevCIdx: i - 1,
        formulaText: `C[${i}] = ${oldVal} + ${prevVal} = ${C[i]}`,
      }
    );
  }

  push(
    [9, 10],
    "POSITIONS COMPUTED",
    `Prefix sums complete! Each <code>C[v]</code> tells us the exact index in <code>B</code> where the last copy of value <code>v</code> belongs. Next, scan <code>A</code> backwards to copy items stably.`,
    { formulaText: "C[v] = final 1-based slot for v" }
  );

  // Phase 3: Build output B from j = n downto 1 (lines 11-13)
  for (let j = n; j >= 1; j--) {
    const val = A[j - 1];
    const targetPos = C[val];
    B[targetPos - 1] = val;
    C[val] = targetPos - 1;
    push(
      [11, 12, 13],
      `PLACE A[${j}] = ${val} → B[${targetPos}]`,
      `Read <code>A[${j}] = <b>${val}</b></code>. Look up <code>C[${val}] = <b>${targetPos}</b></code>, write <code>B[${targetPos}] = ${val}</code>, and decrement <code>C[${val}]</code> to <code>${C[val]}</code> for any earlier duplicate.`,
      {
        activeAIdx: j,
        activeCIdx: val,
        activeBIdx: targetPos,
        formulaText: `B[${targetPos}] = ${val}, then C[${val}] ← ${C[val]}`,
      }
    );
  }

  // Done (line 14)
  push(
    [14],
    "SORT COMPLETE · RETURN B",
    `Returned sorted array <code>B = [${B.join(", ")}]</code> in <code>&Theta;(n + k)</code> linear time with zero element comparisons!`,
    { done: true }
  );

  return { steps, mainLoopIdx };
}
