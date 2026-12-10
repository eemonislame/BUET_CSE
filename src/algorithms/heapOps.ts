import { CodeLine, PresetOption } from "./types";

export type HeapOpsMode = "max" | "min";
export type HeapOpsAction = "insert" | "remove";

export interface HeapOpsPreset {
  id: string;
  label: string;
  maxHeap: number[];
  minHeap: number[];
  insertValMax: number;
  insertValMin: number;
  note: string;
}

export interface HeapOpsStep {
  line: number;
  phase: string;
  exp: string;
  arr: number[]; // Current array state (length = active heapSize, or heapSize + 1 before shrink)
  heapSize: number; // Logical heap-size
  activeIdx: number | null; // Current pointer i (orange)
  compareIdx: number | null; // Compared parent or child (violet)
  childrenIndices: number[]; // Children inspected during sift-down
  swapPair: [number, number] | null; // [a, b] swapped indices (red)
  movePair: [number, number] | null; // [from, to] e.g. last leaf -> root (blue)
  newNodeIdx: number | null; // Newly appended leaf index (green)
  removedLastIdx: number | null; // Slot dropped after heap-size - 1
  extractedVal: number | null; // Saved max/min value being returned
}

export const HEAP_OPS_REF_BOX_HTML = `<strong>PARENT(i):</strong> <code>&lfloor;i / 2&rfloor;</code> &nbsp;&middot;&nbsp; <strong>LEFT(i):</strong> <code>2i</code> &nbsp;&middot;&nbsp; <strong>RIGHT(i):</strong> <code>2i + 1</code>`;

export const HEAP_OPS_PRESETS: Record<string, HeapOpsPreset> = {
  classic9: {
    id: "classic9",
    label: "Classic (9)",
    maxHeap: [16, 14, 10, 8, 7, 9, 3, 2, 4],
    minHeap: [2, 4, 3, 8, 7, 9, 10, 14, 16],
    insertValMax: 15,
    insertValMin: 1,
    note: "9-node valid heap: test adding a new key (bubbles up from index <code>10</code>) or removing the root (moves <code>A[9]</code> to root and sifts down).",
  },
  compact6: {
    id: "compact6",
    label: "Compact (6)",
    maxHeap: [20, 15, 18, 8, 10, 12],
    minHeap: [4, 9, 6, 15, 12, 10],
    insertValMax: 25,
    insertValMin: 2,
    note: "6-node heap: inserting <code>25</code> (Max) or <code>2</code> (Min) bubbles all the way to the root in 3 steps.",
  },
  complete7: {
    id: "complete7",
    label: "Complete (7)",
    maxHeap: [30, 22, 25, 10, 14, 18, 12],
    minHeap: [5, 10, 8, 20, 14, 12, 16],
    insertValMax: 19,
    insertValMin: 9,
    note: "Full 3-level heap (7 nodes): adding a node starts a fresh 4th level at index <code>8</code>.",
  },
};

export const HEAP_OPS_PRESET_LIST: PresetOption[] = Object.values(
  HEAP_OPS_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export function getHeapOpsCodeLines(
  mode: HeapOpsMode,
  action: HeapOpsAction
): CodeLine[] {
  const isMax = mode === "max";
  if (action === "insert") {
    const cmp = isMax ? "&lt;" : "&gt;";
    return [
      { num: "", html: `<strong>HEAP-INSERT(A, key)</strong>` },
      { num: 1, html: `A.heap-size = A.heap-size + 1` },
      { num: 2, html: `i = A.heap-size` },
      { num: 3, html: `A[i] = key` },
      {
        num: 4,
        html: `<span class="code-line-kw">while</span> i &gt; 1 <span class="code-line-kw">and</span> A[PARENT(i)] ${cmp} A[i]`,
      },
      { num: 5, html: `    exchange A[i] with A[PARENT(i)]` },
      { num: 6, html: `    i = PARENT(i)` },
    ];
  }

  const fnName = isMax ? "HEAP-EXTRACT-MAX(A)" : "HEAP-EXTRACT-MIN(A)";
  const varName = isMax ? "max" : "min";
  const helperName = isMax ? "MAX-HEAPIFY(A, 1)" : "MIN-HEAPIFY(A, 1)";
  return [
    { num: "", html: `<strong>${fnName}</strong>` },
    { num: 1, html: `${varName} = A[1]` },
    { num: 2, html: `A[1] = A[A.heap-size]` },
    { num: 3, html: `A.heap-size = A.heap-size - 1` },
    { num: 4, html: `${helperName}` },
    { num: 5, html: `<span class="code-line-kw">return</span> ${varName}` },
  ];
}

export function buildHeapOpsTrace(
  mode: HeapOpsMode,
  action: HeapOpsAction,
  initialHeap: number[],
  insertKey: number
): HeapOpsStep[] {
  const isMax = mode === "max";
  const heapWord = isMax ? "Max-Heap" : "Min-Heap";
  const better = (a: number, b: number) => (isMax ? a > b : a < b);
  const cmpSymbol = isMax ? "&lt;" : "&gt;";
  const steps: HeapOpsStep[] = [];

  if (action === "insert") {
    const A = [...initialHeap];
    const startN = A.length;

    const push = (
      line: number,
      phase: string,
      exp: string,
      heapSize: number,
      opts: Partial<HeapOpsStep> = {}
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
        newNodeIdx: opts.newNodeIdx ?? null,
        removedLastIdx: null,
        extractedVal: null,
      });
    };

    push(
      0,
      "Ready · Insert Node",
      `Start with a valid ${heapWord} of size <code>${startN}</code>. We will add key <code>${insertKey}</code> at the end and bubble it up.`,
      startN
    );

    // Lines 1 & 2: grow heap-size and set i = A.heap-size
    const newN = startN + 1;
    A.push(insertKey);
    push(
      1,
      `Expand heap-size → ${newN}`,
      `Increase <code>A.heap-size</code> from <code>${startN}</code> to <code>${newN}</code>, reserving slot <code>A[${newN}]</code> at the bottom level.`,
      newN,
      { newNodeIdx: newN }
    );

    let i = newN;
    push(
      2,
      `Set i = ${i}`,
      `Set pointer <code>i = ${i}</code> at the new leaf position (parent is <code>&lfloor;${i}/2&rfloor; = ${Math.floor(i / 2)}</code>).`,
      newN,
      { activeIdx: i, newNodeIdx: i }
    );

    push(
      3,
      `Place key ${insertKey} at A[${i}]`,
      `Write <code>A[${i}] = ${insertKey}</code> in both the tree and array.`,
      newN,
      { activeIdx: i, newNodeIdx: i }
    );

    // Lines 4-6: Bubble up loop
    while (i > 1) {
      const p = Math.floor(i / 2);
      const needsSwap = better(A[i - 1], A[p - 1]);

      push(
        4,
        `Compare A[${i}] with Parent A[${p}]`,
        `Check <code>i=${i} &gt; 1</code> and <code>A[${p}] (${A[p - 1]}) ${cmpSymbol} A[${i}] (${A[i - 1]})</code> &rarr; <strong>${
          needsSwap
            ? `TRUE (${A[i - 1]} beats parent ${A[p - 1]})`
            : `FALSE (${heapWord} order is satisfied!)`
        }</strong>.`,
        newN,
        { activeIdx: i, compareIdx: p }
      );

      if (!needsSwap) break;

      const vChild = A[i - 1];
      const vParent = A[p - 1];
      A[i - 1] = vParent;
      A[p - 1] = vChild;

      push(
        5,
        `Swap A[${i}] ↔ A[${p}]`,
        `Exchange <code>A[${i}] (${vChild})</code> and parent <code>A[${p}] (${vParent})</code>: <code>${vChild}</code> floats up to index <code>${p}</code>.`,
        newN,
        { swapPair: [i, p] }
      );

      const prevI = i;
      i = p;
      push(
        6,
        `Move i → ${i}`,
        `Update <code>i = PARENT(${prevI}) = ${i}</code> to continue checking upward${
          i === 1 ? " (reached the root!)." : "."
        }`,
        newN,
        { activeIdx: i }
      );
    }

    if (i === 1) {
      push(
        4,
        `At Root (i = 1)`,
        `Check <code>i &gt; 1</code> &rarr; <strong>FALSE</strong>: <code>A[1] = ${A[0]}</code> reached the root!`,
        newN,
        { activeIdx: 1 }
      );
    }

    push(
      0,
      `Insert Complete! · O(log n)`,
      `<strong>HEAP-INSERT Complete!</strong> Key <code>${insertKey}</code> settled at index <code>${i}</code>, and all <code>${newN}</code> nodes form a valid ${heapWord}.`,
      newN,
      { newNodeIdx: i }
    );

    return steps;
  }

  // ACTION = REMOVE (Extract Root)
  const A = [...initialHeap];
  const startN = A.length;
  const varName = isMax ? "max" : "min";
  const helperName = isMax ? "MAX-HEAPIFY(A, 1)" : "MIN-HEAPIFY(A, 1)";
  const extremeWord = isMax ? "largest" : "smallest";
  let heapSize = startN;

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: Partial<HeapOpsStep> = {}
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
      newNodeIdx: null,
      removedLastIdx: opts.removedLastIdx ?? null,
      extractedVal: opts.extractedVal ?? null,
    });
  };

  push(
    0,
    "Ready · Remove Root Node",
    `Start with a valid ${heapWord} of size <code>${startN}</code>. Removing the root extracts <code>A[1] = ${A[0]}</code> and restores the ${heapWord}.`,
    {}
  );

  const savedRoot = A[0];
  push(
    1,
    `Save ${varName} = A[1]`,
    `Save the ${extremeWord} element <code>${varName} = A[1] = ${savedRoot}</code> before removing it from the root.`,
    { activeIdx: 1, extractedVal: savedRoot }
  );

  const lastLeafVal = A[heapSize - 1];
  if (heapSize > 1) {
    A[0] = lastLeafVal;
    push(
      2,
      `Move Last Leaf A[${heapSize}] → A[1]`,
      `Copy the last element <code>A[${heapSize}] (${lastLeafVal})</code> into the root <code>A[1]</code> so the tree stays complete.`,
      {
        movePair: [heapSize, 1],
        activeIdx: 1,
        extractedVal: savedRoot,
      }
    );
  }

  heapSize = Math.max(0, heapSize - 1);
  push(
    3,
    `Shrink heap-size → ${heapSize}`,
    `Decrease <code>A.heap-size</code> to <code>${heapSize}</code>, detaching slot <code>${startN}</code> from the tree and active heap.`,
    {
      activeIdx: heapSize >= 1 ? 1 : null,
      removedLastIdx: startN,
      extractedVal: savedRoot,
    }
  );

  // Step-by-step HEAPIFY(A, 1)
  if (heapSize > 1) {
    let curr = 1;
    let swapped = false;
    while (true) {
      const l = 2 * curr;
      const r = 2 * curr + 1;
      const kids = [l <= heapSize ? l : null, r <= heapSize ? r : null].filter(
        (k): k is number => k !== null
      );

      let target = curr;
      if (l <= heapSize && better(A[l - 1], A[target - 1])) target = l;
      if (r <= heapSize && better(A[r - 1], A[target - 1])) target = r;

      if (target === curr) {
        if (!swapped) {
          push(
            4,
            `${helperName}`,
            `Check children of <code>A[${curr}] (${A[curr - 1]})</code>: already satisfies the ${heapWord} property!`,
            {
              activeIdx: curr,
              childrenIndices: kids,
              removedLastIdx: startN,
              extractedVal: savedRoot,
            }
          );
        }
        break;
      }

      push(
        4,
        `${helperName} · Compare Children`,
        `At index <code>${curr}</code> (<code>${A[curr - 1]}</code>), child <code>A[${target}] = ${A[target - 1]}</code> is the ${extremeWord} child and must move up.`,
        {
          activeIdx: curr,
          compareIdx: target,
          childrenIndices: kids,
          removedLastIdx: startN,
          extractedVal: savedRoot,
        }
      );

      const vCurr = A[curr - 1];
      const vTarget = A[target - 1];
      A[curr - 1] = vTarget;
      A[target - 1] = vCurr;
      swapped = true;

      push(
        4,
        `${helperName} · Swap A[${curr}] ↔ A[${target}]`,
        `Exchange <code>A[${curr}] (${vCurr})</code> with <code>A[${target}] (${vTarget})</code> so <code>${vCurr}</code> floats down to index <code>${target}</code>.`,
        {
          swapPair: [curr, target],
          removedLastIdx: startN,
          extractedVal: savedRoot,
        }
      );

      curr = target;
    }
  } else {
    push(
      4,
      `${helperName} · Base Case`,
      `Heap has size ${heapSize}, so no sift-down swaps are needed.`,
      {
        activeIdx: heapSize >= 1 ? 1 : null,
        removedLastIdx: startN,
        extractedVal: savedRoot,
      }
    );
  }

  push(
    5,
    `Return ${varName} = ${savedRoot} · O(log n)`,
    `<strong>Extract Complete!</strong> Return removed root <code>${varName} = ${savedRoot}</code>. The remaining <code>${heapSize}</code> nodes obey the ${heapWord} property.`,
    {
      removedLastIdx: startN,
      extractedVal: savedRoot,
    }
  );

  return steps;
}
