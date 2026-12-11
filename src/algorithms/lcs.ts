import { CodeLine, PresetOption } from "./types";

export interface LcsPreset {
  id: string;
  label: string;
  x: string;
  y: string;
  note: string;
}

export type LcsArrow = "↖" | "↑" | "←";

export interface LcsStep {
  lines: number[];
  phase: string;
  exp: string;
  x: string;
  y: string;
  m: number;
  n: number;
  c: (number | null)[][]; // [0..m][0..n]
  b: (LcsArrow | null)[][]; // [0..m][0..n] (entries [1..m][1..n] hold arrows)
  i: number | null;
  j: number | null;
  decision:
    | "alloc"
    | "init-col0"
    | "init-row0"
    | "match"
    | "take-up"
    | "take-left"
    | "done";
  lcsResult: string;
  backtrackPath: Array<[number, number]>;
  matchedCells: Array<[number, number]>;
}

export const LCS_PRESETS: Record<string, LcsPreset> = {
  compact4: {
    id: "compact4",
    label: "Compact (4×4)",
    x: "ABCD",
    y: "ACBD",
    note: 'Strings <code>X = "ABCD"</code> and <code>Y = "ACBD"</code>: quick 4&times;4 grid reaching LCS length <code>3</code> (<code>"ABD"</code> or <code>"ACD"</code>).',
  },
  short5: {
    id: "short5",
    label: "Short (5×5)",
    x: "ABCBD",
    y: "BDCAB",
    note: 'Strings <code>X = "ABCBD"</code> and <code>Y = "BDCAB"</code>: shows multiple tie-breaks (<code>↑</code> vs <code>←</code>) yielding LCS <code>"BCB"</code> (length <code>3</code>).',
  },
  clrs7: {
    id: "clrs7",
    label: "CLRS Classic (7×6)",
    x: "ABCBDAB",
    y: "BDCABA",
    note: 'Classic CLRS textbook pair <code>X = "ABCBDAB"</code> and <code>Y = "BDCABA"</code> giving optimal LCS <code>"BCBA"</code> of length <code>4</code>.',
  },
};

export const LCS_PRESET_LIST: PresetOption[] = Object.values(LCS_PRESETS).map(
  (preset) => ({ id: preset.id, label: preset.label })
);

export const LCS_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>LCS-LENGTH(X, Y, m, n)</strong>` },
  { num: 1, html: `let b[1 : m, 1 : n] and c[0 : m, 0 : n] be new tables` },
  { num: 2, html: `<span class="code-line-kw">for</span> i = 1 <span class="code-line-kw">to</span> m` },
  { num: 3, html: `    c[i, 0] = 0` },
  { num: 4, html: `<span class="code-line-kw">for</span> j = 0 <span class="code-line-kw">to</span> n` },
  { num: 5, html: `    c[0, j] = 0` },
  { num: 6, html: `<span class="code-line-kw">for</span> i = 1 <span class="code-line-kw">to</span> m &nbsp;&nbsp;// compute table entries in row-major order` },
  { num: 7, html: `    <span class="code-line-kw">for</span> j = 1 <span class="code-line-kw">to</span> n` },
  { num: 8, html: `        <span class="code-line-kw">if</span> x<sub>i</sub> == y<sub>j</sub>` },
  { num: 9, html: `            c[i, j] = c[i &minus; 1, j &minus; 1] + 1` },
  { num: 10, html: `            b[i, j] = &ldquo;&#8598;&rdquo;` },
  { num: 11, html: `        <span class="code-line-kw">elseif</span> c[i &minus; 1, j] &ge; c[i, j &minus; 1]` },
  { num: 12, html: `            c[i, j] = c[i &minus; 1, j]` },
  { num: 13, html: `            b[i, j] = &ldquo;&uarr;&rdquo;` },
  { num: 14, html: `        <span class="code-line-kw">else</span> c[i, j] = c[i, j &minus; 1]` },
  { num: 15, html: `            b[i, j] = &ldquo;&larr;&rdquo;` },
  { num: 16, html: `<span class="code-line-kw">return</span> c and b` },
];

function cloneNumTable(t: (number | null)[][]): (number | null)[][] {
  return t.map((row) => [...row]);
}

function cloneArrowTable(t: (LcsArrow | null)[][]): (LcsArrow | null)[][] {
  return t.map((row) => [...row]);
}

function reconstructLcs(
  b: (LcsArrow | null)[][],
  x: string,
  m: number,
  n: number
): {
  lcsResult: string;
  backtrackPath: Array<[number, number]>;
  matchedCells: Array<[number, number]>;
} {
  const chars: string[] = [];
  const backtrackPath: Array<[number, number]> = [];
  const matchedCells: Array<[number, number]> = [];
  let r = m;
  let col = n;
  while (r > 0 && col > 0) {
    backtrackPath.push([r, col]);
    const dir = b[r][col];
    if (dir === "↖") {
      chars.push(x[r - 1]);
      matchedCells.push([r, col]);
      r -= 1;
      col -= 1;
    } else if (dir === "↑") {
      r -= 1;
    } else {
      col -= 1;
    }
  }
  chars.reverse();
  backtrackPath.reverse();
  matchedCells.reverse();
  return {
    lcsResult: chars.join(""),
    backtrackPath,
    matchedCells,
  };
}

export function buildLcsTrace(x: string, y: string): LcsStep[] {
  const m = x.length;
  const n = y.length;

  const c: (number | null)[][] = Array.from({ length: m + 1 }, () =>
    Array<number | null>(n + 1).fill(null)
  );
  const b: (LcsArrow | null)[][] = Array.from({ length: m + 1 }, () =>
    Array<LcsArrow | null>(n + 1).fill(null)
  );

  const steps: LcsStep[] = [];
  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<LcsStep> & { decision: LcsStep["decision"] }
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      x,
      y,
      m,
      n,
      c: cloneNumTable(c),
      b: cloneArrowTable(b),
      i: opts.i ?? null,
      j: opts.j ?? null,
      decision: opts.decision,
      lcsResult: opts.lcsResult ?? "",
      backtrackPath: opts.backtrackPath ?? [],
      matchedCells: opts.matchedCells ?? [],
    });
  };

  push(
    [1],
    "SETUP TABLES",
    `Allocate <code>c[0..${m}, 0..${n}]</code> for LCS lengths and <code>b[1..${m}, 1..${n}]</code> for backtrack arrows (<code>↖</code>, <code>↑</code>, <code>←</code>) comparing <b>"${x}"</b> and <b>"${y}"</b>.`,
    { decision: "alloc" }
  );

  for (let i = 1; i <= m; i++) {
    c[i][0] = 0;
  }
  push(
    [2, 3],
    "BASE CASE (COLUMN 0)",
    `When <code>Y</code> is empty (<code>j = 0</code>), no characters can match. Set column <code>c[1..${m}, 0] = 0</code>.`,
    { decision: "init-col0" }
  );

  for (let j = 0; j <= n; j++) {
    c[0][j] = 0;
  }
  push(
    [4, 5],
    "BASE CASE (ROW 0)",
    `When <code>X</code> is empty (<code>i = 0</code>), no characters can match either. Set row <code>c[0, 0..${n}] = 0</code>. We are ready to fill row by row!`,
    { decision: "init-row0" }
  );

  for (let i = 1; i <= m; i++) {
    const xi = x[i - 1];
    for (let j = 1; j <= n; j++) {
      const yj = y[j - 1];
      if (xi === yj) {
        const diag = c[i - 1][j - 1] ?? 0;
        const val = diag + 1;
        c[i][j] = val;
        b[i][j] = "↖";
        push(
          [6, 7, 8, 9, 10],
          `MATCH at (${i}, ${j})`,
          `<b>Match!</b> <code>x<sub>${i}</sub> = '${xi}'</code> equals <code>y<sub>${j}</sub> = '${yj}'</code>. ` +
            `Take the top-left diagonal <code>c[${i - 1},${j - 1}] = ${diag}</code> and add <code>+1</code> &rarr; <b><code>c[${i},${j}] = ${val}</code></b>, and save <b><code>↖</code></b> so backtracking picks '${xi}'.`,
          { i, j, decision: "match" }
        );
      } else {
        const up = c[i - 1][j] ?? 0;
        const left = c[i][j - 1] ?? 0;
        if (up >= left) {
          c[i][j] = up;
          b[i][j] = "↑";
          push(
            [6, 7, 11, 12, 13],
            `MISMATCH (${i}, ${j}) → UP`,
            `<b>No match:</b> <code>x<sub>${i}</sub>='${xi}' &ne; y<sub>${j}</sub>='${yj}'</code>. Compare Up <code>c[${i - 1},${j}]=${up}</code> vs Left <code>c[${i},${j - 1}]=${left}</code>. ` +
              `Since <code>${up} &ge; ${left}</code>, copy Up: <b><code>c[${i},${j}] = ${up}</code></b> with <b><code>↑</code></b>.`,
            { i, j, decision: "take-up" }
          );
        } else {
          c[i][j] = left;
          b[i][j] = "←";
          push(
            [6, 7, 14, 15],
            `MISMATCH (${i}, ${j}) → LEFT`,
            `<b>No match:</b> <code>x<sub>${i}</sub>='${xi}' &ne; y<sub>${j}</sub>='${yj}'</code>. Compare Up <code>c[${i - 1},${j}]=${up}</code> vs Left <code>c[${i},${j - 1}]=${left}</code>. ` +
              `Since Left is larger (<code>${left} &gt; ${up}</code>), copy Left: <b><code>c[${i},${j}] = ${left}</code></b> with <b><code>←</code></b>.`,
            { i, j, decision: "take-left" }
          );
        }
      }
    }
  }

  const { lcsResult, backtrackPath, matchedCells } = reconstructLcs(b, x, m, n);
  const ansLen = c[m][n] ?? 0;
  push(
    [16],
    "DONE · TRACE BACK",
    `Finished! Longest Common Subsequence length is <code>c[${m},${n}] = <b>${ansLen}</b></code>. ` +
      `Follow arrows backwards from <code>(${m},${n})</code>: every <code>↖</code> adds a matched letter, giving <b>"${lcsResult}"</b>.`,
    {
      i: m,
      j: n,
      decision: "done",
      lcsResult,
      backtrackPath,
      matchedCells,
    }
  );

  return steps;
}
