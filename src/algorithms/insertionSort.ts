import { CodeLine, PresetOption } from "./types";

export interface InsertionSortPreset {
  id: string;
  label: string;
  arr: number[];
  note: string;
}

export interface InsertionSortStep {
  line: number;
  phase: string;
  exp: string;
  arr: number[]; // 1-based values at arr[0..n-1]
  i: number | null; // outer loop i (2..n)
  j: number | null; // inner loop j (can reach 0!)
  keyVal: number | null; // held key value while lifted
  gapIdx: number | null; // 1-based cell holding shifted/vacated slot (A[j+1] before drop)
  sortedEnd: number; // indices 1..sortedEnd belong to sorted subarray
  compareIdx: number | null; // index j being compared against key
  shiftPair: [number, number] | null; // [j, j+1] when A[j+1] = A[j]
  dropIdx: number | null; // index j+1 when key drops into place
}

export const INSERTION_REF_BOX_HTML = `<strong>Invariant:</strong> At each iteration <code>i</code>, subarray <code>A[1..i&minus;1]</code> stays sorted while <code>key = A[i]</code> slides left into place. &nbsp;&middot;&nbsp; <strong>Best:</strong> <code>&Theta;(n)</code> &middot; <strong>Worst:</strong> <code>&Theta;(n&sup2;)</code>`;

export const INSERTION_PRESETS: Record<string, InsertionSortPreset> = {
  clrs6: {
    id: "clrs6",
    label: "CLRS Classic (6)",
    arr: [5, 2, 4, 6, 1, 3],
    note: "Classic CLRS array <code>[5, 2, 4, 6, 1, 3]</code>: watch the green sorted prefix grow from index <code>1</code> to <code>6</code>.",
  },
  reversed6: {
    id: "reversed6",
    label: "Worst Case (Reversed)",
    arr: [9, 7, 6, 4, 3, 1],
    note: "Descending input <code>[9, 7, 6, 4, 3, 1]</code>: every <code>key</code> pushes all sorted elements right until <code>j = 0</code>.",
  },
  nearly7: {
    id: "nearly7",
    label: "Nearly Sorted (7)",
    arr: [2, 4, 5, 8, 6, 9, 10],
    note: "Nearly sorted input: inner <code>while</code> loop stops almost immediately, running near <code>O(n)</code>.",
  },
};

export const INSERTION_PRESET_LIST: PresetOption[] = Object.values(
  INSERTION_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const INSERTION_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>INSERTION-SORT(A, n)</strong>` },
  {
    num: 1,
    html: `<span class="code-line-kw">for</span> i = 2 <span class="code-line-kw">to</span> n`,
  },
  { num: 2, html: `    key = A[i]` },
  {
    num: 3,
    html: `    <span style="color: var(--red); font-style: italic;">// Insert A[i] into the sorted subarray A[1:i&minus;1].</span>`,
  },
  { num: 4, html: `    j = i &minus; 1` },
  {
    num: 5,
    html: `    <span class="code-line-kw">while</span> j &gt; 0 <span class="code-line-kw">and</span> A[j] &gt; key`,
  },
  { num: 6, html: `        A[j + 1] = A[j]` },
  { num: 7, html: `        j = j &minus; 1` },
  { num: 8, html: `    A[j + 1] = key` },
];

export function buildInsertionSortTrace(
  initialArr: number[]
): InsertionSortStep[] {
  const A = [...initialArr];
  const n = A.length;
  const steps: InsertionSortStep[] = [];

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: Partial<InsertionSortStep> & { sortedEnd: number }
  ) => {
    steps.push({
      line,
      phase,
      exp,
      arr: [...A],
      i: opts.i ?? null,
      j: opts.j ?? null,
      keyVal: opts.keyVal ?? null,
      gapIdx: opts.gapIdx ?? null,
      sortedEnd: opts.sortedEnd,
      compareIdx: opts.compareIdx ?? null,
      shiftPair: opts.shiftPair ?? null,
      dropIdx: opts.dropIdx ?? null,
    });
  };

  push(
    0,
    "START",
    `The first element (${A[0]}) is a sorted part of size 1. Now we insert the rest, one by one, into the sorted part.`,
    { sortedEnd: 1 }
  );

  for (let i = 2; i <= n; i++) {
    const key = A[i - 1];
    let j = i - 1;

    push(
      2,
      "PICK",
      `<code>i = ${i}</code>. Lift out <code>key = ${key}</code> (lines 2 and 4). It leaves a gap. Now compare it with the sorted numbers on its left, going right to left.`,
      { i, j, keyVal: key, gapIdx: i, sortedEnd: i - 1 }
    );

    while (j > 0 && A[j - 1] > key) {
      A[j] = A[j - 1];
      const shiftedVal = A[j];
      push(
        6,
        "SHIFT",
        `${shiftedVal} is bigger than <code>key ${key}</code>, so it moves one slot to the right (line 6). The gap moves left.`,
        {
          i,
          j,
          keyVal: key,
          gapIdx: j,
          shiftPair: [j, j + 1],
          sortedEnd: i,
        }
      );
      j = j - 1;
    }

    const moved = j !== i - 1;

    if (j > 0) {
      push(
        5,
        "STOP",
        `${A[j - 1]} is not bigger than ${key}, so stop (line 5 fails). Key belongs right after ${A[j - 1]}.`,
        {
          i,
          j,
          keyVal: key,
          gapIdx: j + 1,
          compareIdx: j,
          sortedEnd: moved ? i : i - 1,
        }
      );
    } else {
      push(
        5,
        "STOP",
        `We reached the front of the array, so ${key} is the smallest so far.`,
        {
          i,
          j: 0,
          keyVal: key,
          gapIdx: 1,
          sortedEnd: i,
        }
      );
    }

    A[j] = key;
    push(
      8,
      "INSERT",
      moved
        ? `Drop <code>key ${key}</code> into the gap (line 8). The sorted part is now one bigger.`
        : `<code>Key ${key}</code> was already in the right place, so nothing moved. The sorted part is now one bigger.`,
      {
        i,
        j,
        keyVal: null,
        dropIdx: j + 1,
        sortedEnd: i,
      }
    );
  }

  push(
    0,
    "DONE",
    `Sorted! Every element has been inserted into the sorted part.`,
    { sortedEnd: n }
  );

  return steps;
}
