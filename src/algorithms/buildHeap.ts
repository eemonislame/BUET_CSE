import { CodeLine, PresetOption } from "./types";

export type BuildHeapMode = "max" | "min";

export interface BuildHeapPreset {
  id: string;
  label: string;
  arr: number[];
  note: string;
}

export interface BuildHeapStep {
  line: number;
  phase: string;
  exp: string;
  arr: number[]; // 1-based values at arr[0..n-1]
  i: number | null; // loop variable i
  activeIdx: number | null; // currently sinking index inside HEAPIFY(A, i)
  childrenIndices: number[]; // [l, r] currently inspected
  swapPair: [number, number] | null; // [a, b] swapped indices (1-based)
  validIndices: number[]; // nodes already satisfying heap property (leaves + completed subtrees)
  showLeafBoundary: boolean;
}

export const BUILD_HEAP_REF_BOX_HTML = `<strong>Why start at &lfloor;n / 2&rfloor;?</strong> Indices <code>&lfloor;n/2&rfloor; + 1 .. n</code> are <strong>leaves</strong> (already valid 1-node heaps), so bottom-up building runs in <code>O(n)</code> time.`;

export const BUILD_HEAP_PRESETS: Record<string, BuildHeapPreset> = {
  clrs10: {
    id: "clrs10",
    label: "CLRS Classic (10)",
    arr: [4, 1, 3, 2, 16, 9, 10, 14, 8, 7],
    note: "Input <code>[4, 1, 3, 2, 16, 9, 10, 14, 8, 7]</code>: leaves <code>6..10</code> are trivial heaps, so the loop runs from <code>i = 5</code> down to <code>1</code>.",
  },
  sample7: {
    id: "sample7",
    label: "Balanced (7)",
    arr: [10, 5, 18, 2, 14, 7, 12],
    note: "Complete 3-level tree (7 elements): leaves <code>4..7</code> start green while internal nodes <code>3, 2, 1</code> sink as needed.",
  },
  unsorted8: {
    id: "unsorted8",
    label: "Unsorted (8)",
    arr: [3, 12, 7, 19, 1, 15, 9, 22],
    note: "8-element unsorted array: toggle between Max-Heap and Min-Heap to compare how values settle.",
  },
};

export const BUILD_HEAP_PRESET_LIST: PresetOption[] = Object.values(
  BUILD_HEAP_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export function getBuildHeapCodeLines(mode: BuildHeapMode): CodeLine[] {
  const fnTitle = mode === "max" ? "BUILD-MAX-HEAP(A)" : "BUILD-MIN-HEAP(A)";
  const helperCall = mode === "max" ? "MAX-HEAPIFY(A, i)" : "MIN-HEAPIFY(A, i)";
  return [
    { num: "", html: `<strong>${fnTitle}</strong>` },
    { num: 1, html: `A.heap-size = A.length` },
    {
      num: 2,
      html: `<span class="code-line-kw">for</span> i = &lfloor;A.length / 2&rfloor; <span class="code-line-kw">downto</span> 1`,
    },
    { num: 3, html: `    ${helperCall}` },
  ];
}

function collectSubtree(root: number, n: number, target: Set<number>) {
  if (root > n) return;
  target.add(root);
  collectSubtree(2 * root, n, target);
  collectSubtree(2 * root + 1, n, target);
}

export function buildBuildHeapTrace(
  mode: BuildHeapMode,
  initialArr: number[]
): BuildHeapStep[] {
  const isMax = mode === "max";
  const fnName = isMax ? "BUILD-MAX-HEAP" : "BUILD-MIN-HEAP";
  const helperName = isMax ? "MAX-HEAPIFY" : "MIN-HEAPIFY";
  const heapWord = isMax ? "Max-Heap" : "Min-Heap";
  const extremeWord = isMax ? "largest" : "smallest";
  const better = (a: number, b: number) => (isMax ? a > b : a < b);

  const A = [...initialArr];
  const n = A.length;
  const firstInternal = Math.floor(n / 2);
  const validSet = new Set<number>();
  const steps: BuildHeapStep[] = [];

  const push = (
    line: number,
    phase: string,
    exp: string,
    opts: {
      i?: number | null;
      activeIdx?: number | null;
      childrenIndices?: number[];
      swapPair?: [number, number] | null;
      showLeafBoundary?: boolean;
    }
  ) => {
    steps.push({
      line,
      phase,
      exp,
      arr: [...A],
      i: opts.i ?? null,
      activeIdx: opts.activeIdx ?? null,
      childrenIndices: opts.childrenIndices ?? [],
      swapPair: opts.swapPair ?? null,
      validIndices: Array.from(validSet),
      showLeafBoundary: opts.showLeafBoundary ?? true,
    });
  };

  push(
    0,
    "Ready",
    `Start <strong>${fnName}(A)</strong> on <code>A[1..${n}]</code>. We will turn this unsorted array into a <strong>${heapWord}</strong> bottom-up in both the tree and array.`,
    { showLeafBoundary: false }
  );

  // Leaves floor(n/2)+1 .. n are already valid 1-node heaps
  for (let leaf = firstInternal + 1; leaf <= n; leaf++) {
    validSet.add(leaf);
  }

  push(
    1,
    `Initialize heap-size = ${n}`,
    `Set <code>A.heap-size = ${n}</code>. Notice indices <code>${firstInternal + 1}..${n}</code> (green) are all <strong>leaves</strong>—each is already a valid 1-node ${heapWord}!`,
    { showLeafBoundary: true }
  );

  for (let i = firstInternal; i >= 1; i--) {
    const l = 2 * i;
    const r = 2 * i + 1;
    const kids = [l <= n ? l : null, r <= n ? r : null].filter(
      (k): k is number => k !== null
    );

    push(
      2,
      `Loop Iteration i = ${i}`,
      `Visit internal node <code>i = ${i}</code> (<code>A[${i}] = ${A[i - 1]}</code>). Both its child subtrees are already valid ${heapWord}s.`,
      {
        i,
        activeIdx: i,
        childrenIndices: kids,
      }
    );

    // Run heapify step-by-step from curr = i
    let curr = i;
    let swappedAny = false;
    while (true) {
      const cl = 2 * curr;
      const cr = 2 * curr + 1;
      const cKids = [cl <= n ? cl : null, cr <= n ? cr : null].filter(
        (k): k is number => k !== null
      );

      let target = curr;
      if (cl <= n && better(A[cl - 1], A[target - 1])) target = cl;
      if (cr <= n && better(A[cr - 1], A[target - 1])) target = cr;

      if (target === curr) {
        if (!swappedAny) {
          push(
            3,
            `${helperName}(A, ${i})`,
            `Check children of <code>A[${curr}] (${A[curr - 1]})</code>: already ${
              isMax ? "&ge;" : "&le;"
            } its children (${cKids
              .map((k) => `<code>A[${k}]=${A[k - 1]}</code>`)
              .join(", ")}), so no swap needed!`,
            {
              i,
              activeIdx: curr,
              childrenIndices: cKids,
            }
          );
        }
        break;
      }

      const vCurr = A[curr - 1];
      const vTarget = A[target - 1];
      A[curr - 1] = vTarget;
      A[target - 1] = vCurr;
      swappedAny = true;

      push(
        3,
        `${helperName}(A, ${i}) · Swap A[${curr}] ↔ A[${target}]`,
        `Child <code>A[${target}] (${vTarget})</code> is ${extremeWord} than <code>A[${curr}] (${vCurr})</code> — swap them in both tree &amp; array so <code>${vCurr}</code> floats down to index <code>${target}</code>.`,
        {
          i,
          activeIdx: curr,
          childrenIndices: cKids,
          swapPair: [curr, target],
        }
      );

      curr = target;
    }

    // Mark entire subtree rooted at i as valid heap!
    collectSubtree(i, n, validSet);
    push(
      3,
      `Subtree ${i} is a ${heapWord}`,
      `Subtree rooted at index <code>${i}</code> (new root <code>A[${i}] = ${A[i - 1]}</code>) now obeys the ${heapWord} property.`,
      { i }
    );
  }

  push(
    0,
    `${heapWord} Complete! · O(n)`,
    `<strong>${fnName}(A) Complete!</strong> Root <code>A[1] = ${A[0]}</code> is the ${extremeWord} element, and all <code>${n}</code> nodes satisfy the ${heapWord} property.`,
    {}
  );

  return steps;
}
