import { CodeLine, PresetOption } from "./types";

export interface RawActivity {
  tag: string;
  s: number;
  f: number;
}

export interface ActivityItem extends RawActivity {
  sortedIdx: number; // 1-based index after sorting by f
}

export interface ActivityPreset {
  id: string;
  label: string;
  activities: RawActivity[];
  note: string;
}

export type ActivityStatus = "pending" | "checking" | "picked" | "skipped";

export interface ActivityStep {
  lines: number[];
  phase: string;
  exp: string;
  isSorted: boolean;
  activities: ActivityItem[];
  statuses: ActivityStatus[];
  selectedIndices: number[]; // 1-based sorted indices in S
  lastFinish: number | null;
  currentIdx: number | null; // 1-based index in current display array
  maxTime: number;
  decision: "unsorted" | "sorted" | "pick-first" | "check-ok" | "check-fail" | "pick" | "skip" | "done";
}

export const ACTIVITY_PRESETS: Record<string, ActivityPreset> = {
  classic7: {
    id: "classic7",
    label: "Classic (7 activities)",
    activities: [
      { tag: "A", s: 3, f: 5 },
      { tag: "B", s: 0, f: 6 },
      { tag: "C", s: 1, f: 4 },
      { tag: "D", s: 5, f: 7 },
      { tag: "E", s: 3, f: 9 },
      { tag: "F", s: 6, f: 10 },
      { tag: "G", s: 8, f: 11 },
    ],
    note: '7 activities starting unsorted: after sorting by finish time <code>f</code>, picking earliest compatible finishers selects <code>{ a₁, a₄, a₇ }</code> (3 activities).',
  },
  backToBack8: {
    id: "backToBack8",
    label: "Back-to-Back (8 activities)",
    activities: [
      { tag: "A", s: 4, f: 6 },
      { tag: "B", s: 1, f: 5 },
      { tag: "C", s: 2, f: 4 },
      { tag: "D", s: 6, f: 9 },
      { tag: "E", s: 5, f: 8 },
      { tag: "F", s: 9, f: 12 },
      { tag: "G", s: 7, f: 11 },
      { tag: "H", s: 8, f: 10 },
    ],
    note: 'Shows boundary compatibility <code>sᵢ == last_finish</code>: selects 4 zero-gap activities <code>[2,4), [4,6), [6,9), [9,12)</code>.',
  },
  earliestTrap: {
    id: "earliestTrap",
    label: "Why Finish Time? (5 activities)",
    activities: [
      { tag: "A", s: 0, f: 10 },
      { tag: "B", s: 1, f: 3 },
      { tag: "C", s: 4, f: 6 },
      { tag: "D", s: 2, f: 8 },
      { tag: "E", s: 7, f: 9 },
    ],
    note: 'Sorting by <strong>start time</strong> would trap you in <code>[0, 10)</code> (only 1 activity), whereas sorting by <strong>finish time</strong> fits <code>3</code> activities: <code>[1,3), [4,6), [7,9)</code>!',
  },
};

export const ACTIVITY_PRESET_LIST: PresetOption[] = Object.values(
  ACTIVITY_PRESETS
).map((preset) => ({ id: preset.id, label: preset.label }));

export const ACTIVITY_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>GREEDY-ACTIVITY-SELECTOR(s, f, n)</strong>` },
  { num: 1, html: `sort by f<sub>1</sub> &le; f<sub>2</sub> &le; &hellip; &le; f<sub>n</sub>  <span class="code-line-comment">// O(n log n)</span>` },
  { num: 2, html: `S = { a<sub>1</sub> }                   <span class="code-line-comment">// always pick earliest finisher</span>` },
  { num: 3, html: `last_finish = f<sub>1</sub>` },
  { num: 4, html: `<span class="code-line-kw">for</span> i = 2 <span class="code-line-kw">to</span> n              <span class="code-line-comment">// O(n) single scan</span>` },
  { num: 5, html: `    <span class="code-line-kw">if</span> s<sub>i</sub> &ge; last_finish    <span class="code-line-comment">// compatible with last chosen?</span>` },
  { num: 6, html: `        S = S &cup; { a<sub>i</sub> }` },
  { num: 7, html: `        last_finish = f<sub>i</sub>` },
  { num: 8, html: `<span class="code-line-kw">return</span> S` },
];

export function buildActivitySelectionTrace(raw: RawActivity[]): ActivityStep[] {
  const maxTime = Math.max(...raw.map((a) => a.f), 10);

  const unsortedItems: ActivityItem[] = raw.map((a, idx) => ({
    ...a,
    sortedIdx: idx + 1,
  }));

  const sortedItems: ActivityItem[] = [...raw]
    .sort((a, b) => a.f - b.f || a.s - b.s)
    .map((a, idx) => ({
      ...a,
      sortedIdx: idx + 1,
    }));

  const n = sortedItems.length;
  const steps: ActivityStep[] = [];

  // Step 0: Unsorted input preview
  steps.push({
    lines: [],
    phase: "INPUT · UNSORTED ACTIVITIES",
    exp: `We have <b>${n}</b> activities with start/finish intervals <code>[s, f)</code>. Before scanning greedily, sort them by <b>earliest finish time</b> so the activity that frees the resource soonest always comes first.`,
    isSorted: false,
    activities: unsortedItems,
    statuses: Array<ActivityStatus>(n).fill("pending"),
    selectedIndices: [],
    lastFinish: null,
    currentIdx: null,
    maxTime,
    decision: "unsorted",
  });

  // Step 1: Sorted by finish time
  const statuses: ActivityStatus[] = Array<ActivityStatus>(n).fill("pending");
  steps.push({
    lines: [1],
    phase: "STEP 1 · SORT BY FINISH TIME f",
    exp: `Sorted all ${n} activities into non-decreasing finish order: <code>f₁ ≤ f₂ ≤ … ≤ f<sub>${n}</sub></code> (<code>O(n log n)</code>). Now each item is labeled <code>a₁…a<sub>${n}</sub></code>.`,
    isSorted: true,
    activities: sortedItems,
    statuses: [...statuses],
    selectedIndices: [],
    lastFinish: null,
    currentIdx: null,
    maxTime,
    decision: "sorted",
  });

  // Step 2: Always pick a_1 and set last_finish = f_1
  const first = sortedItems[0];
  statuses[0] = "picked";
  const selected: number[] = [1];
  let lastFinish = first.f;

  steps.push({
    lines: [2, 3],
    phase: "GREEDY START · PICK a₁",
    exp: `<b>Always pick <code>a₁</code></b> (<code>[${first.s}, ${first.f})</code>) because it finishes earliest at <code>f₁ = ${first.f}</code>, leaving the maximum remaining time for future activities! Set <code>S = { a₁ }</code> and <code>last_finish = <b>${lastFinish}</b></code>.`,
    isSorted: true,
    activities: sortedItems,
    statuses: [...statuses],
    selectedIndices: [...selected],
    lastFinish,
    currentIdx: 1,
    maxTime,
    decision: "pick-first",
  });

  // Loop i = 2..n
  for (let i = 2; i <= n; i++) {
    const act = sortedItems[i - 1];
    const compatible = act.s >= lastFinish;

    const checkStatuses = [...statuses];
    checkStatuses[i - 1] = "checking";

    steps.push({
      lines: [4, 5],
      phase: `CHECK a${i} · s${i} = ${act.s} vs last_finish = ${lastFinish}`,
      exp: compatible
        ? `Check <code>a<sub>${i}</sub> = [${act.s}, ${act.f})</code>: start <code>s<sub>${i}</sub> = ${act.s} &ge; last_finish (${lastFinish})</code>! No overlap—<code>a<sub>${i}</sub></code> is <b>compatible</b>.`
        : `Check <code>a<sub>${i}</sub> = [${act.s}, ${act.f})</code>: start <code>s<sub>${i}</sub> = ${act.s} &lt; last_finish (${lastFinish})</code>! It overlaps the current schedule.`,
      isSorted: true,
      activities: sortedItems,
      statuses: checkStatuses,
      selectedIndices: [...selected],
      lastFinish,
      currentIdx: i,
      maxTime,
      decision: compatible ? "check-ok" : "check-fail",
    });

    if (compatible) {
      statuses[i - 1] = "picked";
      selected.push(i);
      const prevFinish = lastFinish;
      lastFinish = act.f;

      steps.push({
        lines: [6, 7],
        phase: `PICK a${i} · UPDATE last_finish = ${lastFinish}`,
        exp: `Add <code>a<sub>${i}</sub></code> to <code>S</code> (now <code>{ ${selected.map((k) => `a${k}`).join(", ")} }</code>) and advance <code>last_finish</code> from <code>${prevFinish}</code> to <b><code>${lastFinish}</code></b>.`,
        isSorted: true,
        activities: sortedItems,
        statuses: [...statuses],
        selectedIndices: [...selected],
        lastFinish,
        currentIdx: i,
        maxTime,
        decision: "pick",
      });
    } else {
      statuses[i - 1] = "skipped";
      steps.push({
        lines: [5],
        phase: `SKIP a${i} · OVERLAPS`,
        exp: `<b>Skip <code>a<sub>${i}</sub></code></b> because it starts before <code>last_finish = ${lastFinish}</code>. Keep <code>S</code> and <code>last_finish = ${lastFinish}</code> unchanged.`,
        isSorted: true,
        activities: sortedItems,
        statuses: [...statuses],
        selectedIndices: [...selected],
        lastFinish,
        currentIdx: i,
        maxTime,
        decision: "skip",
      });
    }
  }

  // Final Done Step
  steps.push({
    lines: [8],
    phase: "DONE · MAXIMUM COMPATIBLE SET S",
    exp: `Done! Returning optimal set <code>S = { ${selected.map((k) => `a<sub>${k}</sub>`).join(", ")} }</code> with <b>${selected.length}</b> mutually compatible activities.`,
    isSorted: true,
    activities: sortedItems,
    statuses: [...statuses],
    selectedIndices: [...selected],
    lastFinish,
    currentIdx: null,
    maxTime,
    decision: "done",
  });

  return steps;
}
