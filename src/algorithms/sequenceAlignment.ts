import { CodeLine, PresetOption } from "./types";

export interface SequenceAlignPreset {
  id: string;
  label: string;
  x: string;
  y: string;
  delta: number;
  alpha: number;
  note: string;
}

export type AlignArrow = "↖" | "↑" | "←";

export interface AlignPair {
  xChar: string;
  yChar: string;
  kind: "match" | "mismatch" | "gap-x" | "gap-y";
}

export interface SequenceAlignStep {
  lines: number[];
  phase: string;
  exp: string;
  x: string;
  y: string;
  m: number;
  n: number;
  delta: number;
  alpha: number;
  M: (number | null)[][]; // [0..m][0..n]
  dir: (AlignArrow | null)[][]; // winning direction for [0..m][0..n]
  i: number | null;
  j: number | null;
  diagOpt: number | null;
  upOpt: number | null;
  leftOpt: number | null;
  pairCost: number | null; // 0 if match, alpha if mismatch
  decision:
    | "init-col0"
    | "init-row0"
    | "diag-match"
    | "diag-mismatch"
    | "up-gap"
    | "left-gap"
    | "done";
  backtrackPath: Array<[number, number]>;
  alignment: AlignPair[];
}

export const SEQUENCE_ALIGN_PRESETS: Record<string, SequenceAlignPreset> = {
  compact4: {
    id: "compact4",
    label: "Compact (STOP / TOPS)",
    x: "STOP",
    y: "TOPS",
    delta: 2,
    alpha: 3,
    note: 'Strings <code>"STOP"</code> and <code>"TOPS"</code> with gap <code>δ = 2</code>, mismatch <code>α = 3</code>: shifting beats 4 mismatches, giving optimal cost <code>4</code>.',
  },
  dna5: {
    id: "dna5",
    label: "DNA (ACGTC / AGTC)",
    x: "ACGTC",
    y: "AGTC",
    delta: 2,
    alpha: 3,
    note: 'DNA alignment <code>"ACGTC"</code> vs <code>"AGTC"</code> (<code>δ = 2, α = 3</code>): inserts one gap at <code>C</code> for minimum cost <code>2</code>.',
  },
  swap4: {
    id: "swap4",
    label: "Cheap Swap (PALM / PLAY)",
    x: "PALM",
    y: "PLAY",
    delta: 2,
    alpha: 1,
    note: 'Strings <code>"PALM"</code> vs <code>"PLAY"</code> where mismatch <code>α = 1</code> is cheaper than gap <code>δ = 2</code>, yielding minimum cost <code>3</code>.',
  },
};

export const SEQUENCE_ALIGN_PRESET_LIST: PresetOption[] = Object.values(
  SEQUENCE_ALIGN_PRESETS
).map((preset) => ({ id: preset.id, label: preset.label }));

export const SEQUENCE_ALIGN_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>SEQUENCE-ALIGNMENT(m, n, x<sub>1</sub>…x<sub>m</sub>, y<sub>1</sub>…y<sub>n</sub>, &delta;, &alpha;)</strong>` },
  { num: 1, html: `<span class="code-line-kw">FOR</span> i = 0 <span class="code-line-kw">TO</span> m` },
  { num: 2, html: `    M[i, 0] &larr; i&delta;` },
  { num: 3, html: `<span class="code-line-kw">FOR</span> j = 0 <span class="code-line-kw">TO</span> n` },
  { num: 4, html: `    M[0, j] &larr; j&delta;` },
  { num: 5, html: `<span class="code-line-kw">FOR</span> i = 1 <span class="code-line-kw">TO</span> m` },
  { num: 6, html: `    <span class="code-line-kw">FOR</span> j = 1 <span class="code-line-kw">TO</span> n` },
  { num: 7, html: `        M[i, j] &larr; min { &alpha;<sub>x<sub>i</sub> y<sub>j</sub></sub> + M[i &minus; 1, j &minus; 1],` },
  { num: 8, html: `                        &delta; + M[i &minus; 1, j],` },
  { num: 9, html: `                        &delta; + M[i, j &minus; 1] }` },
  { num: 10, html: `<span class="code-line-kw">RETURN</span> M[m, n]` },
];

function cloneNumTable(t: (number | null)[][]): (number | null)[][] {
  return t.map((row) => [...row]);
}

function cloneArrowTable(t: (AlignArrow | null)[][]): (AlignArrow | null)[][] {
  return t.map((row) => [...row]);
}

function reconstructAlignment(
  dir: (AlignArrow | null)[][],
  x: string,
  y: string,
  m: number,
  n: number
): { backtrackPath: Array<[number, number]>; alignment: AlignPair[] } {
  const path: Array<[number, number]> = [[m, n]];
  const pairs: AlignPair[] = [];
  let r = m;
  let col = n;

  while (r > 0 || col > 0) {
    const arrow = dir[r][col];
    if (r > 0 && col > 0 && arrow === "↖") {
      const xi = x[r - 1];
      const yj = y[col - 1];
      pairs.push({
        xChar: xi,
        yChar: yj,
        kind: xi === yj ? "match" : "mismatch",
      });
      r -= 1;
      col -= 1;
    } else if (r > 0 && (col === 0 || arrow === "↑")) {
      pairs.push({
        xChar: x[r - 1],
        yChar: "–",
        kind: "gap-y",
      });
      r -= 1;
    } else {
      pairs.push({
        xChar: "–",
        yChar: y[col - 1],
        kind: "gap-x",
      });
      col -= 1;
    }
    path.push([r, col]);
  }

  path.reverse();
  pairs.reverse();
  return { backtrackPath: path, alignment: pairs };
}

export function buildSequenceAlignmentTrace(
  x: string,
  y: string,
  delta: number,
  alpha: number
): SequenceAlignStep[] {
  const m = x.length;
  const n = y.length;

  const M: (number | null)[][] = Array.from({ length: m + 1 }, () =>
    Array<number | null>(n + 1).fill(null)
  );
  const dir: (AlignArrow | null)[][] = Array.from({ length: m + 1 }, () =>
    Array<AlignArrow | null>(n + 1).fill(null)
  );

  const steps: SequenceAlignStep[] = [];
  const push = (
    lines: number[],
    phase: string,
    exp: string,
    opts: Partial<SequenceAlignStep> & { decision: SequenceAlignStep["decision"] }
  ) => {
    steps.push({
      lines,
      phase,
      exp,
      x,
      y,
      m,
      n,
      delta,
      alpha,
      M: cloneNumTable(M),
      dir: cloneArrowTable(dir),
      i: opts.i ?? null,
      j: opts.j ?? null,
      diagOpt: opts.diagOpt ?? null,
      upOpt: opts.upOpt ?? null,
      leftOpt: opts.leftOpt ?? null,
      pairCost: opts.pairCost ?? null,
      decision: opts.decision,
      backtrackPath: opts.backtrackPath ?? [],
      alignment: opts.alignment ?? [],
    });
  };

  for (let i = 0; i <= m; i++) {
    M[i][0] = i * delta;
    if (i > 0) dir[i][0] = "↑";
  }
  push(
    [1, 2],
    "BASE COLUMN (j = 0)",
    `Aligning <code>i</code> characters of <b>"${x}"</b> against an empty <code>Y</code> needs <code>i</code> gaps, each costing <code>&delta; = ${delta}</code>. Fill column <code>0</code> with <code>M[i, 0] = i&delta;</code> (<code>0, ${delta}, ${2 * delta}…</code>).`,
    { decision: "init-col0" }
  );

  for (let j = 0; j <= n; j++) {
    M[0][j] = j * delta;
    if (j > 0) dir[0][j] = "←";
  }
  push(
    [3, 4],
    "BASE ROW (i = 0)",
    `Aligning an empty <code>X</code> against <code>j</code> characters of <b>"${y}"</b> needs <code>j</code> gaps. Fill row <code>0</code> with <code>M[0, j] = j&delta;</code>. Now fill the grid row by row!`,
    { decision: "init-row0" }
  );

  for (let i = 1; i <= m; i++) {
    const xi = x[i - 1];
    for (let j = 1; j <= n; j++) {
      const yj = y[j - 1];
      const isMatch = xi === yj;
      const pairCost = isMatch ? 0 : alpha;

      const diagPrev = M[i - 1][j - 1] ?? 0;
      const upPrev = M[i - 1][j] ?? 0;
      const leftPrev = M[i][j - 1] ?? 0;

      const diagOpt = pairCost + diagPrev;
      const upOpt = delta + upPrev;
      const leftOpt = delta + leftPrev;

      const best = Math.min(diagOpt, upOpt, leftOpt);
      M[i][j] = best;

      let decision: SequenceAlignStep["decision"];
      let phase: string;
      let exp: string;

      if (diagOpt <= upOpt && diagOpt <= leftOpt) {
        dir[i][j] = "↖";
        decision = isMatch ? "diag-match" : "diag-mismatch";
        phase = isMatch
          ? `CELL (${i}, ${j}) · MATCH ↖`
          : `CELL (${i}, ${j}) · PAIR (α) ↖`;
        exp = isMatch
          ? `<b>Match!</b> <code>x<sub>${i}</sub>='${xi}' == y<sub>${j}</sub>='${yj}'</code> so pairing adds <code>0</code>: ` +
            `<code>↖ ${diagPrev}+0=${diagOpt}</code> beats gaps <code>↑ ${upOpt}</code> &amp; <code>← ${leftOpt}</code> &rarr; save <b><code>M[${i},${j}] = ${best}</code></b>.`
          : `<b>Compare 3 paths</b> for <code>('${xi}', '${yj}')</code>: ` +
            `Diagonal mismatch <code>${alpha}+${diagPrev}=${diagOpt}</code> &le; Up gap <code>${delta}+${upPrev}=${upOpt}</code> &amp; Left gap <code>${delta}+${leftPrev}=${leftOpt}</code> &rarr; save <b><code>${best}</code> (↖)</b>.`;
      } else if (upOpt <= leftOpt) {
        dir[i][j] = "↑";
        decision = "up-gap";
        phase = `CELL (${i}, ${j}) · GAP IN Y ↑`;
        exp =
          `<b>Up gap wins!</b> Diagonal <code>${pairCost}+${diagPrev}=${diagOpt}</code>, Left <code>${delta}+${leftPrev}=${leftOpt}</code>, while Up gap gives <code>${delta}+${upPrev}=<b>${upOpt}</b></code>. ` +
          `Leave <code>x<sub>${i}</sub>='${xi}'</code> unmatched (&uarr;) and save <b><code>M[${i},${j}] = ${best}</code></b>.`;
      } else {
        dir[i][j] = "←";
        decision = "left-gap";
        phase = `CELL (${i}, ${j}) · GAP IN X ←`;
        exp =
          `<b>Left gap wins!</b> Diagonal <code>${pairCost}+${diagPrev}=${diagOpt}</code>, Up <code>${delta}+${upPrev}=${upOpt}</code>, while Left gap gives <code>${delta}+${leftPrev}=<b>${leftOpt}</b></code>. ` +
          `Leave <code>y<sub>${j}</sub>='${yj}'</code> unmatched (&larr;) and save <b><code>M[${i},${j}] = ${best}</code></b>.`;
      }

      push([5, 6, 7, 8, 9], phase, exp, {
        i,
        j,
        diagOpt,
        upOpt,
        leftOpt,
        pairCost,
        decision,
      });
    }
  }

  const { backtrackPath, alignment } = reconstructAlignment(dir, x, y, m, n);
  const totalCost = M[m][n] ?? 0;
  const alignedXStr = alignment.map((p) => p.xChar).join("");
  const alignedYStr = alignment.map((p) => p.yChar).join("");

  push(
    [10],
    "DONE · OPTIMAL ALIGNMENT",
    `Done! Minimum alignment cost is <code>M[${m},${n}] = <b>${totalCost}</b></code>. ` +
      `Tracing arrows back from <code>(${m},${n})</code> to <code>(0,0)</code> aligns <code>${alignedXStr}</code> with <code>${alignedYStr}</code>.`,
    {
      i: m,
      j: n,
      decision: "done",
      backtrackPath,
      alignment,
    }
  );

  return steps;
}
