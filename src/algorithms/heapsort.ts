import { CodeLine, PresetOption } from "./types";

export interface HeapsortPreset {
  id: string;
  label: string;
  arr: number[];
  note: string;
}

export interface HeapsortStep {
  line: number;
  phase: string;
  exp: string;
  arr: number[]; // 1-based values at arr[0..n-1]
  heapSize: number; // active heap covers indices 1..heapSize; (heapSize+1..n) are sorted!
  i: number | null; // loop variable i (or BuildHeap target node)
  swapPair: [number, number] | null; // [a, b] 1-based indices swapped
  heapifyPath: number[] | null; // 1-based nodes involved in Heapify sink
  highlightRoot: boolean; // highlight A[1] as max root
  mode: "ready" | "build" | "for" | "swap" | "shrink" | "heapify" | "done";
}

export const HEAPSORT_REF_BOX_HTML = `<strong>1. BuildHeap(A):</strong> builds a Max-Heap in <code>O(n)</code> &nbsp;&middot;&nbsp; <strong>2. Sort:</strong> swap max <code>A[1]</code> with <code>A[i]</code>, shrink <code>heap_size</code>, restore root with <code>Heapify(A, 1)</code>.`;

export const HEAPSORT_PRESETS: Record<string, HeapsortPreset> = {
  slide10: {
    id: "slide10",
    label: "Slide Classic (10)",
    arr: [4, 1, 3, 2, 16, 9, 10, 14, 8, 7],
    note: "Classic 10-element example: <code>BuildHeap(A)</code> produces <code>[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]</code>, then extracts the max 9 times.",
  },
  compact6: {
    id: "compact6",
    label: "Compact (6)",
    arr: [5, 12, 3, 18, 7, 9],
    note: "Quick 6-element walkthrough showing <code>BuildHeap(A)</code> followed by each swap, shrink, and <code>Heapify(A, 1)</code>.",
  },
  small7: {
    id: "small7",
    label: "Balanced (7)",
    arr: [3, 9, 1, 14, 6, 11, 5],
    note: "Complete 3-level binary tree of 7 numbers sorted in-place from right to left.",
  },
};

export const HEAPSORT_PRESET_LIST: PresetOption[] = Object.values(
  HEAPSORT_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const HEAPSORT_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>Heapsort(A) {</strong>` },
  { num: 1, html: `    BuildHeap(A);` },
  {
    num: 2,
    html: `    <span class="code-line-kw">for</span> (i = length(A) <span class="code-line-kw">downto</span> 2) {`,
  },
  { num: 3, html: `        Swap(A[1], A[i]);` },
  { num: 4, html: `        heap_size(A) = heap_size(A) - 1;` },
  { num: 5, html: `        Heapify(A, 1);` },
  { num: "", html: `    }` },
  { num: "", html: `}` },
];

function maxHeapifyWithPath(
  A: number[],
  rootIdx: number,
  heapSize: number
): number[] {
  const path = [rootIdx];
  let curr = rootIdx;
  while (true) {
    const l = 2 * curr;
    const r = 2 * curr + 1;
    let largest = curr;
    if (l <= heapSize && A[l - 1] > A[largest - 1]) largest = l;
    if (r <= heapSize && A[r - 1] > A[largest - 1]) largest = r;
    if (largest === curr) break;
    const tmp = A[curr - 1];
    A[curr - 1] = A[largest - 1];
    A[largest - 1] = tmp;
    path.push(largest);
    curr = largest;
  }
  return path;
}

export function buildHeapsortTrace(initialArr: number[]): HeapsortStep[] {
  const A = [...initialArr];
  const n = A.length;
  let heapSize = n;
  const steps: HeapsortStep[] = [];

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: {
      i?: number | null;
      swapPair?: [number, number] | null;
      heapifyPath?: number[] | null;
      highlightRoot?: boolean;
      mode: HeapsortStep["mode"];
    }
  ) => {
    steps.push({
      line,
      phase,
      exp,
      arr: [...A],
      heapSize,
      i: opts.i ?? null,
      swapPair: opts.swapPair ?? null,
      heapifyPath: opts.heapifyPath ?? null,
      highlightRoot: opts.highlightRoot ?? false,
      mode: opts.mode,
    });
  };

  push(
    0,
    "Ready",
    `Start <strong>Heapsort(A)</strong> on <code>A[1..${n}]</code>. Step 1 builds a <strong>Max-Heap</strong>; Step 2 repeatedly moves the largest element from root <code>A[1]</code> to the green sorted section on the right.`,
    { mode: "ready" }
  );

  // BuildHeap(A) bottom-up from floor(n/2) downto 1
  for (let node = Math.floor(n / 2); node >= 1; node--) {
    const beforeVal = A[node - 1];
    const path = maxHeapifyWithPath(A, node, heapSize);
    const moved = path.length > 1;
    push(
      1,
      `BuildHeap(A) · Subtree ${node}`,
      moved
        ? `Fix subtree at node <code>${node}</code> (<code>${beforeVal}</code> sinks along <code>${path.join(" → ")}</code>) so larger values bubble up toward the root.`
        : `Check subtree at node <code>${node}</code> (<code>${beforeVal}</code>): already satisfies the Max-Heap property.`,
      {
        i: node,
        heapifyPath: path,
        highlightRoot: node === 1,
        mode: "build",
      }
    );
  }

  push(
    1,
    "Max-Heap Built!",
    `<strong>BuildHeap(A)</strong> finished! Every parent is &ge; its children, and the overall maximum <code>A[1] = ${A[0]}</code> now sits at the root.`,
    { highlightRoot: true, mode: "build" }
  );

  // Main sorting loop: for i = n downto 2
  for (let i = n; i >= 2; i--) {
    push(
      2,
      `Loop Iteration i = ${i}`,
      `Loop index <code>i = ${i}</code>: extract current max <code>A[1] = ${A[0]}</code> and place it into sorted position <code>A[${i}]</code>.`,
      { i, highlightRoot: true, mode: "for" }
    );

    const maxVal = A[0];
    const tailVal = A[i - 1];
    A[0] = tailVal;
    A[i - 1] = maxVal;

    push(
      3,
      `Swap A[1] ↔ A[${i}]`,
      `Swap root <code>A[1] (${maxVal})</code> with last heap element <code>A[${i}] (${tailVal})</code>. Max value <code>${maxVal}</code> is now at its final sorted index <code>${i}</code>!`,
      { i, swapPair: [1, i], mode: "swap" }
    );

    heapSize -= 1;
    push(
      4,
      `Shrink heap_size → ${heapSize}`,
      `Decrease <code>heap_size</code> to <code>${heapSize}</code>. Node <code>${i}</code> (<code>${maxVal}</code>) locks into the <strong>green sorted tail</strong>; active heap is now <code>A[1..${heapSize}]</code>.`,
      { i, highlightRoot: true, mode: "shrink" }
    );

    if (heapSize > 1) {
      const sunkVal = A[0];
      const path = maxHeapifyWithPath(A, 1, heapSize);
      const moved = path.length > 1;
      push(
        5,
        `Heapify(A, 1)`,
        moved
          ? `Restore Max-Heap on <code>A[1..${heapSize}]</code>: <code>${sunkVal}</code> floats down along <code>${path.join(" → ")}</code>, bringing next max <code>${A[0]}</code> to the root.`
          : `Check <code>Heapify(A, 1)</code>: <code>${sunkVal}</code> is already &ge; its children inside <code>A[1..${heapSize}]</code>.`,
        {
          i,
          heapifyPath: path,
          highlightRoot: true,
          mode: "heapify",
        }
      );
    } else {
      push(
        5,
        `Heapify(A, 1) · Base Case`,
        `Only <code>A[1] = ${A[0]}</code> remains in the heap (size 1), which is trivially a Max-Heap.`,
        { i, highlightRoot: true, mode: "heapify" }
      );
    }
  }

  // Final element A[1] is now sorted
  heapSize = 0;
  push(
    0,
    "Sorted! · O(n log n)",
    `<strong>Heapsort Complete!</strong> All ${n} elements in <code>A[1..${n}]</code> are now sorted in ascending order: <code>[${A.join(", ")}]</code>.`,
    { mode: "done" }
  );

  return steps;
}
