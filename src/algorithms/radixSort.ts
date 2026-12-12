import { CodeLine, PresetOption } from "./types";

export interface RadixSortPreset {
  id: string;
  label: string;
  arr: number[];
  note: string;
}

export interface RadixSortStep {
  lines: number[];
  phase: string;
  exp: string;
  arr: number[];
  d: number;
  pass: number | null; // 1 = ones, 2 = tens, 3 = hundreds
  activeIdx: number | null; // 0-based index in arr during scatter
  buckets: number[][]; // 10 buckets (0..9)
  activeBucket: number | null;
  phaseKind: "init" | "extract" | "scatter" | "collect" | "done";
  formulaText: string | null;
}

export const RADIX_SORT_PRESETS: Record<string, RadixSortPreset> = {
  clrs7: {
    id: "clrs7",
    label: "CLRS 3-Digit (7 items)",
    arr: [329, 457, 657, 839, 436, 720, 355],
    note: 'Classic CLRS 3-digit example: sorts on the <b>Ones</b> digit first, then <b>Tens</b>, then <b>Hundreds</b>. Because each pass uses a stable bucket/counting sort, ties like <code>457</code> and <code>657</code> stay in sorted order.',
  },
  twoDigit6: {
    id: "twoDigit6",
    label: "2-Digit Ties (6 items)",
    arr: [42, 17, 47, 12, 85, 25],
    note: 'Quick 2-pass Radix Sort (<code>d = 2</code>): Pass 1 orders by Ones digit (<code>12, 42, 85, 25, 17, 47</code>); Pass 2 orders by Tens digit while preserving Ones ties (<code>12, 17, 25, 42, 47, 85</code>).',
  },
  mixed6: {
    id: "mixed6",
    label: "Mixed Lengths (6 items)",
    arr: [170, 45, 75, 90, 2, 802],
    note: 'Shorter numbers like <code>2</code> and <code>45</code> are treated with leading zeros (<code>002</code>, <code>045</code>) so every number aligns cleanly across <code>d = 3</code> passes.',
  },
};

export const RADIX_SORT_PRESET_LIST: PresetOption[] = Object.values(
  RADIX_SORT_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const RADIX_SORT_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>RADIX-SORT(A, d)</strong>` },
  { num: 1, html: `<span class="code-line-kw">for</span> pass = 1 <span class="code-line-kw">to</span> d            <span class="code-line-comment">// ones &rarr; tens &rarr; hundreds</span>` },
  { num: 2, html: `    read digit<sub>pass</sub> of each A[j]` },
  { num: 3, html: `    place A[j] stably into bucket 0..9` },
  { num: 4, html: `    collect buckets 0..9 back into A` },
  { num: 5, html: `<span class="code-line-kw">return</span> A` },
];

export function getDigitAtPass(num: number, pass: number): number {
  return Math.floor(num / Math.pow(10, pass - 1)) % 10;
}

export function passPlaceName(pass: number): string {
  if (pass === 1) return "Ones (10⁰)";
  if (pass === 2) return "Tens (10¹)";
  if (pass === 3) return "Hundreds (10²)";
  return `10^${pass - 1}`;
}

export function buildRadixSortTrace(input: number[]): RadixSortStep[] {
  let arr = [...input];
  const maxVal = Math.max(1, ...arr);
  const d = String(maxVal).length;

  const emptyBuckets = (): number[][] => Array.from({ length: 10 }, () => []);
  const cloneBuckets = (b: number[][]): number[][] => b.map((row) => [...row]);

  const steps: RadixSortStep[] = [];

  // Step 0: Initial array
  steps.push({
    lines: [],
    phase: "INPUT ARRAY · d = " + d + " DIGITS",
    exp: `Each key has up to <b>${d}</b> digits. Radix Sort works from the <b>least significant digit</b> (Ones) to the <b>most significant digit</b> using a stable bucket/counting pass each time.`,
    arr: [...arr],
    d,
    pass: null,
    activeIdx: null,
    buckets: emptyBuckets(),
    activeBucket: null,
    phaseKind: "init",
    formulaText: `Passes needed: d = ${d} (rightmost digit first)`,
  });

  for (let pass = 1; pass <= d; pass++) {
    const placeName = passPlaceName(pass);
    const buckets = emptyBuckets();

    // Pass start / extract digit view
    steps.push({
      lines: [1, 2],
      phase: `PASS ${pass} / ${d} · ${placeName.toUpperCase()}`,
      exp: `Start pass <b>${pass}</b>: inspect the <b>${placeName}</b> digit of each element while keeping earlier passes' relative order intact.`,
      arr: [...arr],
      d,
      pass,
      activeIdx: null,
      buckets: cloneBuckets(buckets),
      activeBucket: null,
      phaseKind: "extract",
      formulaText: `Inspecting ${placeName} digit`,
    });

    // Scatter elements into stable buckets 0..9 left-to-right
    for (let i = 0; i < arr.length; i++) {
      const val = arr[i];
      const digit = getDigitAtPass(val, pass);
      buckets[digit].push(val);

      steps.push({
        lines: [3],
        phase: `PASS ${pass} · BUCKET ${val} → [${digit}]`,
        exp: `Element <code>${val}</code> has <b>${placeName}</b> digit <code><b>${digit}</b></code>, so append it to the end of bucket <code>[${digit}]</code> (preserving FIFO stability).`,
        arr: [...arr],
        d,
        pass,
        activeIdx: i,
        buckets: cloneBuckets(buckets),
        activeBucket: digit,
        phaseKind: "scatter",
        formulaText: `digit(${val}, ${placeName.split(" ")[0]}) = ${digit}  →  Bucket[${digit}]`,
      });
    }

    // Collect buckets 0..9 in order
    arr = buckets.flat();
    steps.push({
      lines: [4],
      phase: `PASS ${pass} · COLLECT BUCKETS 0..9`,
      exp: `Concatenate buckets <code>0..9</code> in order back into <code>A</code>: <code>[${arr.join(", ")}]</code>. Elements are now sorted by their last <b>${pass}</b> digit${pass > 1 ? "s" : ""}!`,
      arr: [...arr],
      d,
      pass,
      activeIdx: null,
      buckets: cloneBuckets(buckets),
      activeBucket: null,
      phaseKind: "collect",
      formulaText: `Sorted by ${pass === 1 ? "last 1 digit" : `last ${pass} digits`}`,
    });
  }

  // Done
  steps.push({
    lines: [5],
    phase: "SORT COMPLETE · RETURN A",
    exp: `All <b>${d}</b> digit passes finished! Final sorted array: <code>[${arr.join(", ")}]</code> in <code>&Theta;(d(n + 10))</code> time.`,
    arr: [...arr],
    d,
    pass: null,
    activeIdx: null,
    buckets: emptyBuckets(),
    activeBucket: null,
    phaseKind: "done",
    formulaText: "All d passes complete!",
  });

  return steps;
}
