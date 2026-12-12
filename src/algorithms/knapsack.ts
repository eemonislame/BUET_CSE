import { CodeLine, PresetOption } from "./types";

export interface KnapsackItem {
  id: number;
  label: string;
  weight: number;
  value: number;
}

export interface KnapsackPreset {
  id: string;
  label: string;
  capacity: number;
  items: KnapsackItem[];
  note: string;
}

export interface KnapsackStep {
  lines: number[];
  phase: string;
  exp: string;
  capacity: number;
  items: KnapsackItem[];
  M: (number | null)[][]; // [0..n][0..W]
  pickedGrid: (boolean | null)[][]; // true if item i chosen for cell (i, w)
  i: number | null;
  w: number | null;
  skipOpt: number | null;
  pickBase: number | null;
  pickOpt: number | null;
  decision:
    | "init-row0"
    | "too-heavy"
    | "skip"
    | "pick"
    | "backtrack-pick"
    | "backtrack-skip"
    | "done";
  nextW: number | null; // during backtrack: remaining capacity after step
  chosenIds: number[];
  backtrackPath: Array<{ i: number; w: number; picked: boolean }>;
}

export const KNAPSACK_PRESETS: Record<string, KnapsackPreset> = {
  classic4: {
    id: "classic4",
    label: "Classic 4 (W = 6)",
    capacity: 6,
    items: [
      { id: 1, label: "1", weight: 2, value: 12 },
      { id: 2, label: "2", weight: 1, value: 10 },
      { id: 3, label: "3", weight: 3, value: 20 },
      { id: 4, label: "4", weight: 2, value: 15 },
    ],
    note: 'Capacity <code>W = 6</code> with weights <code>[2, 1, 3, 2]</code> and values <code>[12, 10, 20, 15]</code>: picking items <code>2, 3, 4</code> (weight <code>6</code>) achieves optimal value <code>45</code>.',
  },
  textbook4: {
    id: "textbook4",
    label: "Textbook (W = 7)",
    capacity: 7,
    items: [
      { id: 1, label: "1", weight: 1, value: 1 },
      { id: 2, label: "2", weight: 3, value: 4 },
      { id: 3, label: "3", weight: 4, value: 5 },
      { id: 4, label: "4", weight: 5, value: 7 },
    ],
    note: 'Classic <code>W = 7</code> instance with weights <code>[1, 3, 4, 5]</code> and values <code>[1, 4, 5, 7]</code>: items <code>2 + 3</code> combine for optimal value <code>9</code>.',
  },
  greedyTrap: {
    id: "greedyTrap",
    label: "Greedy Trap (W = 5)",
    capacity: 5,
    items: [
      { id: 1, label: "1", weight: 3, value: 50 },
      { id: 2, label: "2", weight: 2, value: 35 },
      { id: 3, label: "3", weight: 4, value: 72 },
    ],
    note: 'Capacity <code>W = 5</code> with weights <code>[3, 2, 4]</code> and values <code>[50, 35, 72]</code>: greedy takes item <code>3</code> (<code>72</code>), whereas DP picks items <code>1 + 2</code> for <code>85</code>.',
  },
};

export const KNAPSACK_PRESET_LIST: PresetOption[] = Object.values(
  KNAPSACK_PRESETS
).map((preset) => ({ id: preset.id, label: preset.label }));

export const KNAPSACK_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>KNAPSACK(n, W, w<sub>1</sub>…w<sub>n</sub>, v<sub>1</sub>…v<sub>n</sub>)</strong>` },
  { num: 1, html: `<span class="code-line-kw">FOR</span> w = 0 <span class="code-line-kw">TO</span> W` },
  { num: 2, html: `    M[0, w] &larr; 0` },
  { num: 3, html: `<span class="code-line-kw">FOR</span> i = 1 <span class="code-line-kw">TO</span> n` },
  { num: 4, html: `    <span class="code-line-kw">FOR</span> w = 0 <span class="code-line-kw">TO</span> W` },
  { num: 5, html: `        <span class="code-line-kw">IF</span> (w<sub>i</sub> &gt; w)  M[i, w] &larr; M[i &minus; 1, w]` },
  { num: 6, html: `        <span class="code-line-kw">ELSE</span>  M[i, w] &larr; max { M[i &minus; 1, w], v<sub>i</sub> + M[i &minus; 1, w &minus; w<sub>i</sub>] }` },
  { num: 7, html: `<span class="code-line-kw">RETURN</span> M[n, W]` },
];

function cloneNumTable(t: (number | null)[][]): (number | null)[][] {
  return t.map((row) => [...row]);
}

function cloneBoolTable(t: (boolean | null)[][]): (boolean | null)[][] {
  return t.map((row) => [...row]);
}

export function buildKnapsackTrace(
  items: KnapsackItem[],
  capacity: number
): KnapsackStep[] {
  const n = items.length;
  const W = capacity;

  const M: (number | null)[][] = Array.from({ length: n + 1 }, () =>
    Array<number | null>(W + 1).fill(null)
  );
  const pickedGrid: (boolean | null)[][] = Array.from({ length: n + 1 }, () =>
    Array<boolean | null>(W + 1).fill(null)
  );

  const steps: KnapsackStep[] = [];
  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<KnapsackStep> & { decision: KnapsackStep["decision"] }
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      capacity: W,
      items,
      M: cloneNumTable(M),
      pickedGrid: cloneBoolTable(pickedGrid),
      i: opts.i ?? null,
      w: opts.w ?? null,
      skipOpt: opts.skipOpt ?? null,
      pickBase: opts.pickBase ?? null,
      pickOpt: opts.pickOpt ?? null,
      decision: opts.decision,
      nextW: opts.nextW ?? null,
      chosenIds: opts.chosenIds ? [...opts.chosenIds] : [],
      backtrackPath: opts.backtrackPath ? [...opts.backtrackPath] : [],
    });
  };

  for (let w = 0; w <= W; w++) {
    M[0][w] = 0;
  }
  push(
    [1, 2],
    "BASE ROW (i = 0)",
    `With <code>0</code> items available, every weight limit <code>w = 0…${W}</code> has value <code>M[0, w] = 0</code>. Next, fill row by row for items <code>1…${n}</code>.`,
    { decision: "init-row0" }
  );

  for (let i = 1; i <= n; i++) {
    const item = items[i - 1];
    for (let w = 0; w <= W; w++) {
      const skipVal = M[i - 1][w] ?? 0;

      if (item.weight > w) {
        M[i][w] = skipVal;
        pickedGrid[i][w] = false;
        push(
          [3, 4, 5],
          `FILL M[${i}, ${w}] · TOO HEAVY`,
          `Item <code>${i}</code> weighs <code>w[${i}] = ${item.weight} &gt; ${w}</code>, so it does not fit. Copy the value directly above: <code>M[${i - 1}, ${w}] = <b>${skipVal}</b></code>.`,
          {
            i,
            w,
            skipOpt: skipVal,
            decision: "too-heavy",
          }
        );
      } else {
        const remW = w - item.weight;
        const pickBase = M[i - 1][remW] ?? 0;
        const pickVal = item.value + pickBase;

        if (pickVal > skipVal) {
          M[i][w] = pickVal;
          pickedGrid[i][w] = true;
          push(
            [3, 4, 6],
            `FILL M[${i}, ${w}] · PICK ITEM ${i}`,
            `Skip = <code>M[${i - 1}, ${w}] = ${skipVal}</code> vs Pick = <code>v[${i}] + M[${i - 1}, ${remW}] = ${item.value} + ${pickBase} = <b>${pickVal}</b></code>. Pick is larger, so save <b>${pickVal}</b>.`,
            {
              i,
              w,
              skipOpt: skipVal,
              pickBase,
              pickOpt: pickVal,
              decision: "pick",
            }
          );
        } else {
          M[i][w] = skipVal;
          pickedGrid[i][w] = false;
          push(
            [3, 4, 6],
            `FILL M[${i}, ${w}] · SKIP ITEM ${i}`,
            `Skip = <code>M[${i - 1}, ${w}] = <b>${skipVal}</b></code> vs Pick = <code>${item.value} + ${pickBase} = ${pickVal}</code>. Skip is at least as good, so keep <b>${skipVal}</b>.`,
            {
              i,
              w,
              skipOpt: skipVal,
              pickBase,
              pickOpt: pickVal,
              decision: "skip",
            }
          );
        }
      }
    }
  }

  // Step-by-step backtracking from (n, W) up to row 0 so user sees HOW items are selected
  const chosenSoFar: number[] = [];
  const pathSoFar: Array<{ i: number; w: number; picked: boolean }> = [];
  let curW = W;

  for (let i = n; i >= 1; i--) {
    const item = items[i - 1];
    const curVal = M[i][curW] ?? 0;
    const aboveVal = M[i - 1][curW] ?? 0;
    const wasPicked = curVal !== aboveVal;

    if (wasPicked) {
      const nextW = curW - item.weight;
      chosenSoFar.push(item.id);
      pathSoFar.push({ i, w: curW, picked: true });

      push(
        [7],
        `BACKTRACK (${i}, ${curW}) · PICK ITEM ${i}`,
        `Compare <code>M[${i}, ${curW}] = ${curVal}</code> with above cell <code>M[${i - 1}, ${curW}] = ${aboveVal}</code>. ` +
          `They differ (<code>${curVal} &ne; ${aboveVal}</code>), so <b>item ${i} WAS picked</b>! Subtract its weight (<code>${curW} &minus; ${item.weight} = ${nextW}</code>) and jump to row <code>${i - 1}, w = ${nextW}</code>.`,
        {
          i,
          w: curW,
          nextW,
          skipOpt: aboveVal,
          pickBase: M[i - 1][nextW] ?? 0,
          pickOpt: curVal,
          decision: "backtrack-pick",
          chosenIds: [...chosenSoFar].sort((a, b) => a - b),
          backtrackPath: [...pathSoFar],
        }
      );

      curW = nextW;
    } else {
      pathSoFar.push({ i, w: curW, picked: false });

      push(
        [7],
        `BACKTRACK (${i}, ${curW}) · SKIP ITEM ${i}`,
        `Compare <code>M[${i}, ${curW}] = ${curVal}</code> with above cell <code>M[${i - 1}, ${curW}] = ${aboveVal}</code>. ` +
          `They are equal (<code>${curVal} == ${aboveVal}</code>), so item <code>${i}</code> added nothing—<b>skip item ${i}</b> and move straight up to <code>(${i - 1}, ${curW})</code>.`,
        {
          i,
          w: curW,
          nextW: curW,
          skipOpt: aboveVal,
          decision: "backtrack-skip",
          chosenIds: [...chosenSoFar].sort((a, b) => a - b),
          backtrackPath: [...pathSoFar],
        }
      );
    }
  }

  pathSoFar.push({ i: 0, w: curW, picked: false });
  const finalChosen = [...chosenSoFar].sort((a, b) => a - b);
  const chosenNames = items
    .filter((it) => finalChosen.includes(it.id))
    .map((it) => `Item ${it.id}`)
    .join(" + ");
  const totalWeight = items
    .filter((it) => finalChosen.includes(it.id))
    .reduce((sum, it) => sum + it.weight, 0);
  const optVal = M[n][W] ?? 0;

  push(
    [7],
    "DONE · OPTIMAL KNAPSACK",
    `Done! Maximum value is <code>M[${n}, ${W}] = <b>${optVal}</b></code>. Backtracking picked <b>${chosenNames || "∅"}</b> (total weight <code>${totalWeight} / ${W}</code>).`,
    {
      i: n,
      w: W,
      decision: "done",
      chosenIds: finalChosen,
      backtrackPath: pathSoFar,
    }
  );

  return steps;
}
