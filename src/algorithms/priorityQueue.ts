import { CodeLine, PresetOption } from "./types";

/* ============================================================================
 * 1. PRIORITY QUEUE: HEAP-EXTRACT-MAX(A)
 * ============================================================================ */

export interface ExtractMaxPreset {
  id: string;
  label: string;
  arr: number[];
  note: string;
}

export interface ExtractMaxStep {
  line: number;
  phase: string;
  exp: string;
  arr: number[];
  heapSize: number;
  activeIdx: number | null; // Orange highlight (e.g. A[1] or sifting node)
  compareIdx: number | null; // Violet highlight (larger child)
  childrenIndices: number[]; // Inspected children
  swapPair: [number, number] | null; // Red double-arrow swap
  movePair: [number, number] | null; // Blue move arrow A[last] -> A[1]
  extractedVal: number | null; // Floating max badge popped from root
  removedLastIdx: number | null; // Dropped last slot after heap-size - 1
  isError: boolean;
}

export const EXTRACT_MAX_REF_BOX_HTML = `<strong>Complexity:</strong> <code>O(log n)</code> &nbsp;&middot;&nbsp; Moves last leaf to root so the tree stays complete, then runs <code>MAX-HEAPIFY(A, 1)</code>.`;

export const EXTRACT_MAX_PRESETS: Record<string, ExtractMaxPreset> = {
  slide10: {
    id: "slide10",
    label: "Slide Classic (10)",
    arr: [16, 14, 10, 8, 7, 9, 3, 2, 4, 1],
    note: "Slide example: pops <code>max = 16</code>, moves <code>A[10] = 1</code> to root, shrinks heap to 9, and runs <code>MAX-HEAPIFY(A, 1)</code>.",
  },
  compact6: {
    id: "compact6",
    label: "Compact (6)",
    arr: [25, 18, 20, 9, 12, 14],
    note: "6-node Max-Heap: extracts root <code>25</code> and sifts <code>14</code> down right through <code>20</code>.",
  },
  underflow: {
    id: "underflow",
    label: "Underflow (Empty)",
    arr: [],
    note: "Empty heap (<code>A.heap-size = 0</code>): triggers guard lines 1–2 (<code>error &ldquo;heap underflow&rdquo;</code>).",
  },
};

export const EXTRACT_MAX_PRESET_LIST: PresetOption[] = Object.values(
  EXTRACT_MAX_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const EXTRACT_MAX_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>HEAP-EXTRACT-MAX(A)</strong>` },
  { num: 1, html: `<span class="code-line-kw">if</span> A.heap-size &lt; 1` },
  { num: 2, html: `    <span class="code-line-kw">error</span> &ldquo;heap underflow&rdquo;` },
  { num: 3, html: `max = A[1]` },
  { num: 4, html: `A[1] = A[A.heap-size]` },
  { num: 5, html: `A.heap-size = A.heap-size &minus; 1` },
  { num: 6, html: `MAX-HEAPIFY(A, 1)` },
  { num: 7, html: `<span class="code-line-kw">return</span> max` },
];

export function buildExtractMaxTrace(initialArr: number[]): ExtractMaxStep[] {
  const A = [...initialArr];
  const n = A.length;
  let heapSize = n;
  const steps: ExtractMaxStep[] = [];

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: Partial<ExtractMaxStep> = {}
  ) => {
    steps.push({
      line,
      phase,
      exp,
      arr: [...A],
      heapSize,
      activeIdx: opts.activeIdx ?? null,
      compareIdx: opts.compareIdx ?? null,
      childrenIndices: opts.childrenIndices ?? [],
      swapPair: opts.swapPair ?? null,
      movePair: opts.movePair ?? null,
      extractedVal: opts.extractedVal ?? null,
      removedLastIdx: opts.removedLastIdx ?? null,
      isError: opts.isError ?? false,
    });
  };

  push(
    0,
    "Ready · Priority Queue",
    n > 0
      ? `Start <strong>HEAP-EXTRACT-MAX(A)</strong> on a Max-Heap of size <code>${n}</code>. The maximum element sits at root <code>A[1] = ${A[0]}</code>.`
      : `Start <strong>HEAP-EXTRACT-MAX(A)</strong> on an empty heap (<code>A.heap-size = 0</code>).`
  );

  // Line 1: check underflow
  const isEmpty = heapSize < 1;
  push(
    1,
    "Check Heap Underflow",
    isEmpty
      ? `Check <code>A.heap-size (${heapSize}) &lt; 1</code> &rarr; <strong>TRUE</strong> (the heap is empty!).`
      : `Check <code>A.heap-size (${heapSize}) &lt; 1</code> &rarr; <strong>FALSE</strong> (heap has elements to extract).`,
    { activeIdx: isEmpty ? null : 1 }
  );

  if (isEmpty) {
    push(
      2,
      "Error · Heap Underflow",
      `Raise <strong>error &ldquo;heap underflow&rdquo;</strong> and abort immediately because there is no root element to remove.`,
      { isError: true }
    );
    return steps;
  }

  // Line 3: max = A[1]
  const savedMax = A[0];
  push(
    3,
    `Save max = A[1] (${savedMax})`,
    `Pop &amp; save the maximum root value <code>max = A[1] = ${savedMax}</code> aside before overwriting index <code>1</code>.`,
    { activeIdx: 1, extractedVal: savedMax }
  );

  // Line 4: A[1] = A[A.heap-size]
  const lastVal = A[heapSize - 1];
  if (heapSize > 1) {
    A[0] = lastVal;
    push(
      4,
      `Move A[${heapSize}] → A[1]`,
      `Copy the last element <code>A[${heapSize}] = ${lastVal}</code> into root <code>A[1]</code> so the binary tree stays complete.`,
      {
        activeIdx: 1,
        movePair: [heapSize, 1],
        extractedVal: savedMax,
      }
    );
  } else {
    push(
      4,
      `Single Element`,
      `<code>A[1]</code> was the only element in the heap.`,
      { activeIdx: 1, extractedVal: savedMax }
    );
  }

  // Line 5: A.heap-size = A.heap-size - 1
  heapSize -= 1;
  push(
    5,
    `Shrink heap-size → ${heapSize}`,
    `Decrement <code>A.heap-size</code> to <code>${heapSize}</code>, removing the old last slot <code>A[${n}]</code> from the tree.`,
    {
      activeIdx: heapSize >= 1 ? 1 : null,
      removedLastIdx: n,
      extractedVal: savedMax,
    }
  );

  // Line 6: MAX-HEAPIFY(A, 1)
  if (heapSize > 1) {
    let curr = 1;
    let swappedAny = false;
    while (true) {
      const l = 2 * curr;
      const r = 2 * curr + 1;
      const kids = [l <= heapSize ? l : null, r <= heapSize ? r : null].filter(
        (k): k is number => k !== null
      );

      let largest = curr;
      if (l <= heapSize && A[l - 1] > A[largest - 1]) largest = l;
      if (r <= heapSize && A[r - 1] > A[largest - 1]) largest = r;

      if (largest === curr) {
        if (!swappedAny) {
          push(
            6,
            `MAX-HEAPIFY(A, 1)`,
            `Check children of <code>A[${curr}] = ${A[curr - 1]}</code>: Max-Heap property already holds!`,
            {
              activeIdx: curr,
              childrenIndices: kids,
              removedLastIdx: n,
              extractedVal: savedMax,
            }
          );
        }
        break;
      }

      push(
        6,
        `MAX-HEAPIFY(A, 1) · Compare at ${curr}`,
        `At index <code>${curr}</code> (<code>${A[curr - 1]}</code>), largest child is <code>A[${largest}] = ${A[largest - 1]}</code> — needs swap to restore Max-Heap.`,
        {
          activeIdx: curr,
          compareIdx: largest,
          childrenIndices: kids,
          removedLastIdx: n,
          extractedVal: savedMax,
        }
      );

      const vCurr = A[curr - 1];
      const vChild = A[largest - 1];
      A[curr - 1] = vChild;
      A[largest - 1] = vCurr;
      swappedAny = true;

      push(
        6,
        `MAX-HEAPIFY(A, 1) · Swap A[${curr}] ↔ A[${largest}]`,
        `Swap <code>A[${curr}] (${vCurr})</code> down with <code>A[${largest}] (${vChild})</code>.`,
        {
          swapPair: [curr, largest],
          removedLastIdx: n,
          extractedVal: savedMax,
        }
      );

      curr = largest;
    }
  } else {
    push(
      6,
      `MAX-HEAPIFY(A, 1) · Base Case`,
      `Remaining heap size is <code>${heapSize}</code>, so no sift-down swaps are needed.`,
      {
        activeIdx: heapSize >= 1 ? 1 : null,
        removedLastIdx: n,
        extractedVal: savedMax,
      }
    );
  }

  // Line 7: return max
  push(
    7,
    `Return max = ${savedMax} · O(log n)`,
    `<strong>Done!</strong> Return extracted maximum <code>${savedMax}</code>. Remaining Max-Heap <code>A[1..${heapSize}]</code> = <code>[${A.slice(0, heapSize).join(", ")}]</code>.`,
    {
      removedLastIdx: n,
      extractedVal: savedMax,
    }
  );

  return steps;
}

/* ============================================================================
 * 2. PRIORITY QUEUE: HEAP-INCREASE-KEY(A, i, key)
 * ============================================================================ */

export interface IncreaseKeyPreset {
  id: string;
  label: string;
  arr: number[];
  defaultI: number;
  defaultKey: number;
  note: string;
}

export interface IncreaseKeyStep {
  line: number;
  phase: string;
  exp: string;
  arr: number[];
  i: number; // Current pointer i (orange)
  parentIdx: number | null; // PARENT(i) (violet)
  swapPair: [number, number] | null; // Red swap [i, PARENT(i)]
  updatedIdx: number | null; // Newly written A[i] = key (green)
  isError: boolean;
}

export const INCREASE_KEY_REF_BOX_HTML = `<strong>Complexity:</strong> <code>O(log n)</code> &nbsp;&middot;&nbsp; <strong>PARENT(i):</strong> <code>&lfloor;i / 2&rfloor;</code> &nbsp;(click any tree/array node to pick index <code>i</code>).`;

export const INCREASE_KEY_PRESETS: Record<string, IncreaseKeyPreset> = {
  slide9: {
    id: "slide9",
    label: "Slide (i=9, key=15)",
    arr: [16, 14, 10, 8, 7, 9, 3, 2, 4, 1],
    defaultI: 9,
    defaultKey: 15,
    note: "Slide example: increases <code>A[9]</code> from <code>4</code> to <code>15</code>, then bubbles up past <code>A[4]=8</code> and <code>A[2]=14</code>.",
  },
  toRoot: {
    id: "toRoot",
    label: "To Root (i=8, key=20)",
    arr: [16, 14, 10, 8, 7, 9, 3, 2, 4, 1],
    defaultI: 8,
    defaultKey: 20,
    note: "Increases <code>A[8]</code> from <code>2</code> to <code>20</code> — bubbles all the way up along path <code>8 → 4 → 2 → 1</code>.",
  },
  errSmaller: {
    id: "errSmaller",
    label: "Error (key < A[i])",
    arr: [16, 14, 10, 8, 7, 9, 3, 2, 4, 1],
    defaultI: 4,
    defaultKey: 5,
    note: "Attempts <code>key = 5</code> on <code>A[4] = 8</code>: triggers lines 1–2 error guard because <code>5 &lt; 8</code>.",
  },
};

export const INCREASE_KEY_PRESET_LIST: PresetOption[] = Object.values(
  INCREASE_KEY_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const INCREASE_KEY_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>HEAP-INCREASE-KEY(A, i, key)</strong>` },
  { num: 1, html: `<span class="code-line-kw">if</span> key &lt; A[i]` },
  { num: 2, html: `    <span class="code-line-kw">error</span> &ldquo;new key is smaller than current key&rdquo;` },
  { num: 3, html: `A[i] = key` },
  {
    num: 4,
    html: `<span class="code-line-kw">while</span> i &gt; 1 <span class="code-line-kw">and</span> A[PARENT(i)] &lt; A[i]`,
  },
  { num: 5, html: `    exchange A[i] with A[PARENT(i)]` },
  { num: 6, html: `    i = PARENT(i)` },
];

export function buildIncreaseKeyTrace(
  initialArr: number[],
  startI: number,
  key: number
): IncreaseKeyStep[] {
  const A = [...initialArr];
  const n = A.length;
  const safeI = Math.max(1, Math.min(n, startI));
  const steps: IncreaseKeyStep[] = [];

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: Partial<IncreaseKeyStep> & { i: number }
  ) => {
    steps.push({
      line,
      phase,
      exp,
      arr: [...A],
      i: opts.i,
      parentIdx: opts.parentIdx ?? null,
      swapPair: opts.swapPair ?? null,
      updatedIdx: opts.updatedIdx ?? null,
      isError: opts.isError ?? false,
    });
  };

  push(
    0,
    "Ready · Priority Queue",
    `Call <strong>HEAP-INCREASE-KEY(A, ${safeI}, ${key})</strong> on Max-Heap <code>A[1..${n}]</code>. Current value at index <code>${safeI}</code> is <code>${A[safeI - 1]}</code>.`,
    { i: safeI }
  );

  // Line 1: if key < A[i]
  const isSmaller = key < A[safeI - 1];
  push(
    1,
    "Validate New Key",
    `Check <code>key (${key}) &lt; A[${safeI}] (${A[safeI - 1]})</code> &rarr; <strong>${
      isSmaller
        ? `TRUE (cannot decrease a key in HEAP-INCREASE-KEY)`
        : `FALSE (${key} &ge; ${A[safeI - 1]}, valid increase!)`
    }</strong>.`,
    { i: safeI }
  );

  if (isSmaller) {
    push(
      2,
      "Error · Invalid Key",
      `Raise <strong>error &ldquo;new key is smaller than current key&rdquo;</strong> because <code>${key} &lt; ${A[safeI - 1]}</code>.`,
      { i: safeI, isError: true }
    );
    return steps;
  }

  // Line 3: A[i] = key
  const oldVal = A[safeI - 1];
  A[safeI - 1] = key;
  push(
    3,
    `Set A[${safeI}] = ${key}`,
    `Update <code>A[${safeI}]</code> from <code>${oldVal}</code> to <code>${key}</code> in both the tree and array.`,
    { i: safeI, updatedIdx: safeI }
  );

  // Lines 4-6: while i > 1 and A[PARENT(i)] < A[i]
  let i = safeI;
  while (i > 1) {
    const p = Math.floor(i / 2);
    const parentSmaller = A[p - 1] < A[i - 1];
    push(
      4,
      `Compare Parent A[${p}] vs A[${i}]`,
      `Check <code>i=${i} &gt; 1</code> and <code>A[${p}] (${A[p - 1]}) &lt; A[${i}] (${A[i - 1]})</code> &rarr; <strong>${
        parentSmaller
          ? `TRUE (parent ${A[p - 1]} is smaller — must bubble up!)`
          : `FALSE (parent ${A[p - 1]} &ge; ${A[i - 1]}, Max-Heap restored!)`
      }</strong>.`,
      { i, parentIdx: p }
    );

    if (!parentSmaller) break;

    const vChild = A[i - 1];
    const vParent = A[p - 1];
    A[i - 1] = vParent;
    A[p - 1] = vChild;

    push(
      5,
      `Exchange A[${i}] ↔ A[${p}]`,
      `Swap <code>A[${i}] (${vChild})</code> and parent <code>A[${p}] (${vParent})</code> in both tree and array.`,
      { i, parentIdx: p, swapPair: [i, p] }
    );

    const prevI = i;
    i = p;
    push(
      6,
      `Move i → PARENT(${prevI}) = ${i}`,
      `Set <code>i = &lfloor;${prevI}/2&rfloor; = ${i}</code>${
        i === 1 ? " (reached the root!)." : " to continue checking upward."
      }`,
      { i }
    );
  }

  if (i === 1) {
    push(
      4,
      "At Root (i = 1)",
      `Check <code>i &gt; 1</code> &rarr; <strong>FALSE</strong>: <code>A[1] = ${A[0]}</code> is now the root of the Max-Heap!`,
      { i: 1 }
    );
  }

  push(
    0,
    "Complete · O(log n)",
    `<strong>HEAP-INCREASE-KEY Complete!</strong> Key <code>${key}</code> settled at index <code>${i}</code>, and <code>A[1..${n}]</code> obeys the Max-Heap property.`,
    { i, updatedIdx: i }
  );

  return steps;
}
