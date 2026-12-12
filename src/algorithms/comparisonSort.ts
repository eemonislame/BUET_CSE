import { CodeLine, PresetOption } from "./types";

export interface ComparisonSortPreset {
  id: string;
  label: string;
  arr: [number, number, number];
  note: string;
}

export interface ComparisonItem {
  val: number;
  origLabel: string; // "a₁" | "a₂" | "a₃"
}

export interface NodeComparisonInfo {
  index: number; // 1, 2, 3...
  leftLabel: string;
  rightLabel: string;
  leftVal: number;
  rightVal: number;
  op: ">" | "≤";
}

export interface EdgeComparisonInfo {
  index: number;
  text: string;
  op: ">" | "≤";
}

export interface ComparisonSortStep {
  lines: number[];
  phase: string;
  exp: string;
  items: ComparisonItem[];
  activeTreeNodeId: string | null;
  activeEdgeId: string | null;
  visitedNodeIds: string[];
  visitedEdgeIds: string[]; // committed edges taken so far
  nodeComparisons: Record<string, NodeComparisonInfo>;
  edgeComparisons: Record<string, EdgeComparisonInfo>;
  compareIndices: [number, number] | null; // 0-based adjacent indices in current array
  lastBranch: "left" | "right" | null;
  swapped: boolean;
  reachedLeafId: string | null;
  sortedValues: number[] | null;
  comparisonsCount: number;
  formulaText: string | null;
}

export const COMPARISON_SORT_PRESETS: Record<string, ComparisonSortPreset> = {
  branch3: {
    id: "branch3",
    label: "Branch Path [6, 2, 4]",
    arr: [6, 2, 4],
    note: 'C1: <code>a₁(6) &gt; a₂(2)</code> (Right) &rarr; C2: <code>a₁(6) &gt; a₃(4)</code> (Right) &rarr; C3: <code>a₂(2) &le; a₃(4)</code> (Left) to reach leaf <code>&langle;a₂, a₃, a₁&rangle; = [2, 4, 6]</code>.',
  },
  reverse3: {
    id: "reverse3",
    label: "Worst Case [9, 5, 1]",
    arr: [9, 5, 1],
    note: 'Reverse-sorted input takes all 3 Right (&gt;) branches (<code>9&gt;5</code>, <code>9&gt;1</code>, <code>5&gt;1</code>) down to the deepest leaf <code>&langle;a₃, a₂, a₁&rangle; = [1, 5, 9]</code>.',
  },
  mid3: {
    id: "mid3",
    label: "Early Left [3, 8, 5]",
    arr: [3, 8, 5],
    note: 'C1 goes Left on <code>a₁(3) &le; a₂(8)</code> without swapping, then C2 swaps <code>a₂(8) &gt; a₃(5)</code> (Right), and C3 takes <code>a₁(3) &le; a₃(5)</code> (Left) to <code>&langle;a₁, a₃, a₂&rangle;</code>.',
  },
  sorted3: {
    id: "sorted3",
    label: "Already Sorted [2, 5, 8]",
    arr: [2, 5, 8],
    note: 'Already sorted input needs only 2 Left (&le;) comparisons (<code>2 &le; 5</code> and <code>5 &le; 8</code>) to reach depth-2 leaf <code>&langle;a₁, a₂, a₃&rangle;</code>.',
  },
};

export const COMPARISON_SORT_PRESET_LIST: PresetOption[] = Object.values(
  COMPARISON_SORT_PRESETS
).map((p) => ({ id: p.id, label: p.label }));

export const COMPARISON_SORT_CODE_LINES: CodeLine[] = [
  { num: "", html: `<strong>COMPARISON-SORT(A, n)</strong>` },
  { num: 1, html: `<span class="code-line-kw">for</span> i = 1 <span class="code-line-kw">to</span> n - 1             <span class="code-line-comment">// grow sorted prefix</span>` },
  { num: 2, html: `    <span class="code-line-kw">for</span> j = i <span class="code-line-kw">downto</span> 1` },
  { num: 3, html: `        <span class="code-line-kw">if</span> A[j] &gt; A[j + 1]     <span class="code-line-comment">// &gt; goes Right, &le; Left</span>` },
  { num: 4, html: `            swap(A[j], A[j + 1])` },
  { num: 5, html: `        <span class="code-line-kw">else</span> <span class="code-line-kw">break</span>             <span class="code-line-comment">// element in place</span>` },
  { num: 6, html: `<span class="code-line-comment">// n! leaves &rArr; height &ge; log₂(n!) = &Omega;(n log n)</span>` },
  { num: 7, html: `<span class="code-line-kw">return</span> A` },
];

const LEAF_NODES = new Set(["LL", "LRL", "LRR", "RL", "RRL", "RRR"]);

export function buildComparisonSortTrace(
  input: [number, number, number]
): ComparisonSortStep[] {
  const items: ComparisonItem[] = [
    { val: input[0], origLabel: "a₁" },
    { val: input[1], origLabel: "a₂" },
    { val: input[2], origLabel: "a₃" },
  ];

  let treeCursor = "root";
  const visitedNodes: string[] = ["root"];
  const visitedEdges: string[] = [];
  const nodeComparisons: Record<string, NodeComparisonInfo> = {};
  const edgeComparisons: Record<string, EdgeComparisonInfo> = {};
  let comparisons = 0;

  const cloneItems = () => items.map((it) => ({ ...it }));
  const cloneNodeMap = () => ({ ...nodeComparisons });
  const cloneEdgeMap = () => ({ ...edgeComparisons });

  const steps: ComparisonSortStep[] = [];
  steps.push({
    lines: [],
    phase: "DECISION TREE · 3! = 6 PERMUTATIONS",
    exp: `Every comparison sort maps each input to a root-to-leaf path in a binary Decision Tree. With <b>n = 3</b> inputs (<code>a₁=${input[0]}, a₂=${input[1]}, a₃=${input[2]}</code>), the tree begins at root <code>a₁ : a₂</code> and has <b>3! = 6</b> permutation leaves.`,
    items: cloneItems(),
    activeTreeNodeId: "root",
    activeEdgeId: null,
    visitedNodeIds: [...visitedNodes],
    visitedEdgeIds: [...visitedEdges],
    nodeComparisons: cloneNodeMap(),
    edgeComparisons: cloneEdgeMap(),
    compareIndices: null,
    lastBranch: null,
    swapped: false,
    reachedLeafId: null,
    sortedValues: null,
    comparisonsCount: 0,
    formulaText: "Root test: compare a₁ : a₂",
  });

  const n = 3;
  for (let i = 1; i <= n - 1; i++) {
    for (let j = i; j >= 1; j--) {
      const left = items[j - 1];
      const right = items[j];
      const currentNode = treeCursor;
      const isGreater = left.val > right.val;
      const op: ">" | "≤" = isGreater ? ">" : "≤";
      comparisons += 1;

      const prefix = currentNode === "root" ? "" : currentNode;
      const nextNode = isGreater ? `${prefix}R` : `${prefix}L`;
      const edgeKey = `${currentNode}->${nextNode}`;

      nodeComparisons[currentNode] = {
        index: comparisons,
        leftLabel: left.origLabel,
        rightLabel: right.origLabel,
        leftVal: left.val,
        rightVal: right.val,
        op,
      };
      edgeComparisons[edgeKey] = {
        index: comparisons,
        text: `${left.val} ${op} ${right.val}`,
        op,
      };

      // Step A: Visualize the comparison at `currentNode` and highlight the chosen outgoing branch
      steps.push({
        lines: [1, 2, 3],
        phase: `COMPARE #${comparisons} · ${left.origLabel} (${left.val}) ${op} ${right.origLabel} (${right.val})`,
        exp: isGreater
          ? `Comparison <b>#${comparisons}</b> at node <code>${left.origLabel} : ${right.origLabel}</code> checks <code>A[${j}] &gt; A[${j + 1}]</code>: since <code>${left.val} &gt; ${right.val}</code>, take the <b>Right (&gt;)</b> branch.`
          : `Comparison <b>#${comparisons}</b> at node <code>${left.origLabel} : ${right.origLabel}</code> checks <code>A[${j}] &gt; A[${j + 1}]</code>: since <code>${left.val} &le; ${right.val}</code>, take the <b>Left (&le;)</b> branch.`,
        items: cloneItems(),
        activeTreeNodeId: currentNode,
        activeEdgeId: edgeKey,
        visitedNodeIds: [...visitedNodes],
        visitedEdgeIds: [...visitedEdges],
        nodeComparisons: cloneNodeMap(),
        edgeComparisons: cloneEdgeMap(),
        compareIndices: [j - 1, j],
        lastBranch: isGreater ? "right" : "left",
        swapped: false,
        reachedLeafId: null,
        sortedValues: null,
        comparisonsCount: comparisons,
        formulaText: `C${comparisons}: ${left.val} ${op} ${right.val}  →  ${isGreater ? "Right (>)" : "Left (≤)"}`,
      });

      visitedEdges.push(edgeKey);
      visitedNodes.push(nextNode);
      treeCursor = nextNode;
      const isLeaf = LEAF_NODES.has(nextNode);

      if (isGreater) {
        const tmp = items[j - 1];
        items[j - 1] = items[j];
        items[j] = tmp;

        steps.push({
          lines: [4],
          phase: `SWAP ${left.origLabel} ↔ ${right.origLabel}`,
          exp: `Swapped <code>${left.val}</code> and <code>${right.val}</code> in place (<code>[${items.map((x) => x.val).join(", ")}]</code>) and moved down the <b>${left.val} &gt; ${right.val}</b> edge${isLeaf ? ` to leaf <code>&langle;${items.map((x) => x.origLabel).join(", ")}&rangle;</code>` : " to the next comparison node"}.`,
          items: cloneItems(),
          activeTreeNodeId: nextNode,
          activeEdgeId: null,
          visitedNodeIds: [...visitedNodes],
          visitedEdgeIds: [...visitedEdges],
          nodeComparisons: cloneNodeMap(),
          edgeComparisons: cloneEdgeMap(),
          compareIndices: [j - 1, j],
          lastBranch: "right",
          swapped: true,
          reachedLeafId: isLeaf ? nextNode : null,
          sortedValues: isLeaf ? items.map((x) => x.val) : null,
          comparisonsCount: comparisons,
          formulaText: `Swapped → [${items.map((x) => x.val).join(", ")}]`,
        });
      } else {
        steps.push({
          lines: [5],
          phase: isLeaf ? `BREAK → LEAF REACHED` : `BREAK → NEXT NODE`,
          exp: `No swap needed—execute <code>break</code> and follow the <b>${left.val} &le; ${right.val}</b> edge${isLeaf ? ` directly to sorted leaf <code>&langle;${items.map((x) => x.origLabel).join(", ")}&rangle;</code>` : " to the next comparison node"}.`,
          items: cloneItems(),
          activeTreeNodeId: nextNode,
          activeEdgeId: null,
          visitedNodeIds: [...visitedNodes],
          visitedEdgeIds: [...visitedEdges],
          nodeComparisons: cloneNodeMap(),
          edgeComparisons: cloneEdgeMap(),
          compareIndices: null,
          lastBranch: "left",
          swapped: false,
          reachedLeafId: isLeaf ? nextNode : null,
          sortedValues: isLeaf ? items.map((x) => x.val) : null,
          comparisonsCount: comparisons,
          formulaText: isLeaf
            ? `Leaf ⟨${items.map((x) => x.origLabel).join(", ")}⟩ = [${items.map((x) => x.val).join(", ")}]`
            : `In place → advance in tree`,
        });
        break;
      }
    }
  }

  const orderLabels = items.map((x) => x.origLabel).join(", ");
  steps.push({
    lines: [6, 7],
    phase: `SORTED IN ${comparisons} COMPARISONS`,
    exp: `Finished at leaf <code>&langle;${orderLabels}&rangle; = [${items.map((x) => x.val).join(", ")}]</code> after <b>${comparisons}</b> comparisons! Because a binary tree of height <code>h</code> has at most <code>2ʰ</code> leaves and must cover all <code>n!</code> permutations, comparison sorts need <code>&Omega;(n log n)</code> comparisons.`,
    items: cloneItems(),
    activeTreeNodeId: treeCursor,
    activeEdgeId: null,
    visitedNodeIds: [...visitedNodes],
    visitedEdgeIds: [...visitedEdges],
    nodeComparisons: cloneNodeMap(),
    edgeComparisons: cloneEdgeMap(),
    compareIndices: null,
    lastBranch: null,
    swapped: false,
    reachedLeafId: treeCursor,
    sortedValues: items.map((x) => x.val),
    comparisonsCount: comparisons,
    formulaText: `${comparisons} comparisons · 2^h ≥ n! ⇒ Ω(n log n)`,
  });

  return steps;
}
