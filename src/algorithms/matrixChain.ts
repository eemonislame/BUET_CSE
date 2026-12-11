import { CodeLine, PresetOption } from "./types";

export interface MatrixChainPreset {
  id: string;
  label: string;
  p: number[]; // length n + 1; A_i has dimensions p[i-1] x p[i]
  note: string;
}

export interface MatrixChainStep {
  lines: number[];
  phase: string;
  exp: string;
  p: number[];
  n: number;
  m: (number | null)[][]; // 1-based [1..n][1..n], Infinity for ∞, null for uninitialized
  s: (number | null)[][]; // 1-based [1..n][1..n], null for empty
  l: number | null;
  i: number | null;
  j: number | null;
  k: number | null;
  q: number | null;
  leftCost: number | null; // m[i, k]
  rightCost: number | null; // m[k+1, j]
  multCost: number | null; // p[i-1] * p[k] * p[j]
  decision: "alloc" | "init-diag" | "loop-l" | "init-cell" | "eval" | "better" | "skip" | "done";
  optimalExpr: string | null;
}

export const MATRIX_CHAIN_PRESETS: Record<string, MatrixChainPreset> = {
  compact4: {
    id: "compact4",
    label: "Compact (4)",
    p: [5, 4, 6, 2, 7],
    note: "4 matrices <code>A₁(5×4), A₂(4×6), A₃(6×2), A₄(2×7)</code>: shows every diagonal and split comparison down to optimal cost <code>158</code>.",
  },
  order3: {
    id: "order3",
    label: "Order Matters (3)",
    p: [10, 30, 5, 60],
    note: "3 matrices <code>A₁(10×30), A₂(30×5), A₃(5×60)</code>: grouping <code>((A₁A₂)A₃)</code> costs <code>4,500</code> ops vs <code>27,000</code> ops for <code>(A₁(A₂A₃))</code>!",
  },
  clrs6: {
    id: "clrs6",
    label: "CLRS Classic (6)",
    p: [30, 35, 15, 5, 10, 20, 25],
    note: "Classic CLRS 6-matrix chain <code>p = [30, 35, 15, 5, 10, 20, 25]</code> yielding minimum cost <code>15,125</code> with split <code>((A₁(A₂A₃))((A₄A₅)A₆))</code>.",
  },
};

export const MATRIX_CHAIN_PRESET_LIST: PresetOption[] = Object.values(
  MATRIX_CHAIN_PRESETS
).map((preset) => ({ id: preset.id, label: preset.label }));

export const MATRIX_CHAIN_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>MATRIX-CHAIN-ORDER(p, n)</strong>` },
  { num: 1, html: `let m[1 : n, 1 : n] and s[1 : n &minus; 1, 2 : n] be new tables` },
  { num: 2, html: `<span class="code-line-kw">for</span> i = 1 <span class="code-line-kw">to</span> n &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// chain length 1` },
  { num: 3, html: `    m[i, i] = 0` },
  { num: 4, html: `<span class="code-line-kw">for</span> l = 2 <span class="code-line-kw">to</span> n &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// l is the chain length` },
  { num: 5, html: `    <span class="code-line-kw">for</span> i = 1 <span class="code-line-kw">to</span> n &minus; l + 1 &nbsp;&nbsp;// chain begins at A<sub>i</sub>` },
  { num: 6, html: `        j = i + l &minus; 1 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// chain ends at A<sub>j</sub>` },
  { num: 7, html: `        m[i, j] = &infin;` },
  { num: 8, html: `        <span class="code-line-kw">for</span> k = i <span class="code-line-kw">to</span> j &minus; 1 &nbsp;// try A<sub>i:k</sub>A<sub>k+1:j</sub>` },
  { num: 9, html: `            q = m[i, k] + m[k + 1, j] + p<sub>i&minus;1</sub>p<sub>k</sub>p<sub>j</sub>` },
  { num: 10, html: `            <span class="code-line-kw">if</span> q &lt; m[i, j]` },
  { num: 11, html: `                m[i, j] = q &nbsp;&nbsp;&nbsp;// remember this cost` },
  { num: 12, html: `                s[i, j] = k &nbsp;&nbsp;&nbsp;// remember this index` },
  { num: 13, html: `<span class="code-line-kw">return</span> m and s` },
];

const SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
function sub(num: number): string {
  return String(num)
    .split("")
    .map((d) => SUBSCRIPTS[Number(d)] ?? d)
    .join("");
}

export function formatChainRange(i: number, j: number): string {
  if (i === j) return `A${sub(i)}`;
  if (j === i + 1) return `A${sub(i)}·A${sub(j)}`;
  return `A${sub(i)}..A${sub(j)}`;
}

export function buildOptimalParenthesization(
  s: (number | null)[][],
  i: number,
  j: number
): string {
  if (i === j) return `A${sub(i)}`;
  const k = s[i]?.[j];
  if (k === null || k === undefined) {
    return formatChainRange(i, j);
  }
  const left = buildOptimalParenthesization(s, i, k);
  const right = buildOptimalParenthesization(s, k + 1, j);
  return `(${left}${right})`;
}

function cloneTable(t: (number | null)[][]): (number | null)[][] {
  return t.map((row) => [...row]);
}

export function buildMatrixChainTrace(p: number[]): MatrixChainStep[] {
  const n = p.length - 1;
  const m: (number | null)[][] = Array.from({ length: n + 1 }, () =>
    Array<number | null>(n + 1).fill(null)
  );
  const s: (number | null)[][] = Array.from({ length: n + 1 }, () =>
    Array<number | null>(n + 1).fill(null)
  );

  const steps: MatrixChainStep[] = [];

  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<MatrixChainStep> & { decision: MatrixChainStep["decision"] }
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      p: [...p],
      n,
      m: cloneTable(m),
      s: cloneTable(s),
      l: opts.l ?? null,
      i: opts.i ?? null,
      j: opts.j ?? null,
      k: opts.k ?? null,
      q: opts.q ?? null,
      leftCost: opts.leftCost ?? null,
      rightCost: opts.rightCost ?? null,
      multCost: opts.multCost ?? null,
      decision: opts.decision,
      optimalExpr: opts.optimalExpr ?? null,
    });
  };

  push(
    [1],
    "SETUP",
    `Create two tables for <b>${n} matrices</b>: <code>m</code> stores the cheapest multiplication cost, and <code>s</code> remembers where to cut each chain.`,
    { decision: "alloc" }
  );

  for (let i = 1; i <= n; i++) {
    m[i][i] = 0;
  }
  const chainList = Array.from({ length: Math.max(0, n - 1) }, (_, idx) => idx + 2).join(", then ");
  push(
    [2, 3],
    "START",
    `A single matrix needs no multiplication, so <b>m[i, i] = 0</b> (the diagonal, lines 2 to 3). We now fill the table by <b>chain length</b>: first chains of ${chainList || "2"}.`,
    { l: 1, decision: "init-diag" }
  );

  for (let l = 2; l <= n; l++) {
    push(
      [4],
      `CHAIN LENGTH l = ${l}`,
      `Now find the cheapest way to multiply chains of <b>${l} matrices</b>, reusing the smaller sub-chains already saved in <code>m</code>.`,
      { l, decision: "loop-l" }
    );

    for (let i = 1; i <= n - l + 1; i++) {
      const j = i + l - 1;
      m[i][j] = Number.POSITIVE_INFINITY;

      const maxStart = n - l + 1;
      push(
        [5, 6, 7],
        `PICK A${sub(i)}..A${sub(j)}`,
        `Why <code>i = 1..${maxStart}</code>? A length-<code>${l}</code> chain needs ${l} matrices, so it can't start past <code>n &minus; l + 1 = ${maxStart}</code> without running off <code>A<sub>${n}</sub></code>. ` +
          `Why <code>j = i + l &minus; 1</code>? Counting ${l} matrices starting from <b>A<sub>${i}</sub></b> lands at <code>${i} + ${l} &minus; 1 = ${j}</code> (<code>&minus;1</code> because A<sub>${i}</sub> counts as the 1st). ` +
          `So we solve <b>A<sub>${i}</sub>..A<sub>${j}</sub></b> (<code>${p[i - 1]}&times;${p[j]}</code>) and reset <code>m[${i},${j}] = &infin;</code>.`,
        { l, i, j, decision: "init-cell" }
      );

      for (let k = i; k <= j - 1; k++) {
        const leftCost = m[i][k] ?? 0;
        const rightCost = m[k + 1][j] ?? 0;
        const multCost = p[i - 1] * p[k] * p[j];
        const q = leftCost + rightCost + multCost;

        const formulaHtml =
          `<code>q = m[${i},${k}] + m[${k + 1},${j}] + p<sub>${i - 1}</sub>&middot;p<sub>${k}</sub>&middot;p<sub>${j}</sub></code><br/>` +
          `&nbsp;&nbsp;<code>= ${leftCost.toLocaleString()} + ${rightCost.toLocaleString()} + ${p[i - 1]}&middot;${p[k]}&middot;${p[j]} = <b>${q.toLocaleString()}</b></code>`;

        push(
          [8, 9],
          `TRY k = ${k}`,
          `Cheapest way to multiply <b>A<sub>${i}</sub> to A<sub>${j}</sub></b>? Cut after A<sub>${k}</sub>: the cost is (left part) + (right part) + (cost to join the two results).<br/>${formulaHtml}`,
          {
            l,
            i,
            j,
            k,
            q,
            leftCost,
            rightCost,
            multCost,
            decision: "eval",
          }
        );

        const prevBest = m[i][j] ?? Number.POSITIVE_INFINITY;
        if (q < prevBest) {
          m[i][j] = q;
          s[i][j] = k;
          const verdict =
            prevBest === Number.POSITIVE_INFINITY
              ? `This is the first option, so we keep it: <code>m[${i},${j}] = <b>${q.toLocaleString()}</b></code>, <code>s[${i},${j}] = <b>${k}</b></code>.`
              : `<b>${q.toLocaleString()} is smaller</b> than the old best (${prevBest.toLocaleString()}), so we keep it: <code>m[${i},${j}] = <b>${q.toLocaleString()}</b></code>, <code>s[${i},${j}] = <b>${k}</b></code>.`;

          push(
            [10, 11, 12],
            `KEEP k = ${k}`,
            `${formulaHtml}<br/>${verdict}`,
            {
              l,
              i,
              j,
              k,
              q,
              leftCost,
              rightCost,
              multCost,
              decision: "better",
              optimalExpr: buildOptimalParenthesization(s, i, j),
            }
          );
        } else {
          push(
            [10],
            `IGNORE k = ${k}`,
            `${formulaHtml}<br/>${q.toLocaleString()} is not smaller than ${prevBest.toLocaleString()}, so we ignore it and keep <code>m[${i},${j}] = ${prevBest.toLocaleString()}</code> (cut after A<sub>${s[i][j]}</sub>).`,
            {
              l,
              i,
              j,
              k,
              q,
              leftCost,
              rightCost,
              multCost,
              decision: "skip",
              optimalExpr: buildOptimalParenthesization(s, i, j),
            }
          );
        }
      }
    }
  }

  const finalExpr = buildOptimalParenthesization(s, 1, n);
  const rootSplit = s[1][n];
  push(
    [13],
    "DONE",
    `<code>m[1,${n}] = <b>${m[1][n]!.toLocaleString()}</b></code> is the cheapest cost. <code>s[1,${n}] = ${rootSplit}</code> says <b>cut after A<sub>${rootSplit}</sub></b> &mdash; following every saved cut gives <code>${finalExpr}</code>.`,
    {
      l: n,
      i: 1,
      j: n,
      k: rootSplit,
      decision: "done",
      optimalExpr: finalExpr,
    }
  );

  return steps;
}
