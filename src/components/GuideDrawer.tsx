import React from "react";
import { BookOpen, Info, Keyboard, Palette, X } from "lucide-react";
import { AlgorithmMeta, VisualizerId } from "../algorithms/types";

interface GuideDrawerProps {
  open: boolean;
  onClose: () => void;
  activeView: "home" | "visualizer";
  activeMeta: AlgorithmMeta;
  contextNoteHtml?: string | null;
}

interface AlgoSidebarNote {
  quickSummary: string;
  complexity: { best: string; avg: string; worst: string; space: string };
  highlights: string[];
  referenceHtml?: string;
}

const ALGO_NOTES: Record<VisualizerId, AlgoSidebarNote> = {
  bfs: {
    quickSummary:
      "Start at the source node and put it in a queue. Keep popping the front node, discovering all its unvisited neighbors, recording their distance, and pushing them to the back—exploring the graph ring by ring.",
    complexity: { best: "Θ(V + E)", avg: "Θ(V + E)", worst: "Θ(V + E)", space: "O(V)" },
    highlights: [
      "Explores vertices in FIFO queue order, layer by layer from source <code>s</code>.",
      "<strong>White</strong> = unvisited, <strong>Green</strong> = discovered / in queue, <strong>Black</strong> = finished.",
      "Computes shortest-path edge distances <code>d[v]</code> and parent tree <code>π[v]</code>.",
    ],
    referenceHtml: "<strong>Tip:</strong> Click any vertex to change the source <code>s</code>, or drag vertices to rearrange the layout.",
  },
  dfs: {
    quickSummary:
      "Start at a node and keep following the first unvisited edge as deep as you can. When you hit a dead end, backtrack up the call stack, stamping each node's discovery and finish times along the way.",
    complexity: { best: "Θ(V + E)", avg: "Θ(V + E)", worst: "Θ(V + E)", space: "O(V)" },
    highlights: [
      "Dives along each branch before backtracking via the recursion call stack.",
      "Records discovery timestamp <code>d[u]</code> and finishing timestamp <code>f[u]</code>.",
      "Classifies edges into <strong>Tree</strong>, <strong>Back</strong>, <strong>Forward</strong>, and <strong>Cross</strong> edges.",
    ],
    referenceHtml: "<strong>Tip:</strong> Click any node to pick the start vertex, or switch between Undirected and Directed presets.",
  },
  "min-heapify": {
    quickSummary:
      "Compare a parent node with its left and right children. If a child is smaller, swap the parent down with the smallest child and repeat down that branch until every parent is smaller than its children.",
    complexity: { best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
    highlights: [
      "Assumes left and right subtrees of <code>i</code> are already valid Min-Heaps.",
      "Compares <code>A[i]</code> with its children and swaps down with the <strong>smallest</strong> child until the heap property holds.",
    ],
    referenceHtml: "<strong>LEFT(i):</strong> <code>return 2i</code> &nbsp;&middot;&nbsp; <strong>RIGHT(i):</strong> <code>return 2i + 1</code> &nbsp;(1-based array indexing)",
  },
  "max-heapify": {
    quickSummary:
      "Compare a parent node with its left and right children. If a child is bigger, swap the parent down with the largest child and repeat down that branch until every parent is bigger than its children.",
    complexity: { best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
    highlights: [
      "Assumes left and right subtrees of <code>i</code> are already valid Max-Heaps.",
      "Compares <code>A[i]</code> with its children and swaps down with the <strong>largest</strong> child until <code>A[i]</code> is ≥ both children.",
    ],
    referenceHtml: "<strong>LEFT(i):</strong> <code>return 2i</code> &nbsp;&middot;&nbsp; <strong>RIGHT(i):</strong> <code>return 2i + 1</code> &nbsp;(1-based array indexing)",
  },
  "build-heap": {
    quickSummary:
      "Skip all the leaf nodes at the bottom since single nodes are already valid heaps. Walk backward from the middle of the array up to index 1, fixing each subtree with Heapify so the whole array becomes a heap.",
    complexity: { best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(1)" },
    highlights: [
      "Runs <code>HEAPIFY(A, i)</code> bottom-up from <code>⌊n / 2⌋</code> down to <code>1</code>.",
      "Toggle between <strong>Max-Heap</strong> and <strong>Min-Heap</strong> directly inside the stage.",
    ],
    referenceHtml: "<strong>Why start at ⌊n / 2⌋?</strong> Indices <code>⌊n/2⌋ + 1 .. n</code> are <strong>leaves</strong> (already valid 1-node heaps), giving linear <code>O(n)</code> total work.",
  },
  "heap-ops": {
    quickSummary:
      "To add a node, append it to the end and bubble it up past any parent it beats. To remove the root, move the last leaf up to the top and sift it down until heap order holds again.",
    complexity: { best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
    highlights: [
      "<strong>Insert:</strong> appends the new key at the end of the array and bubbles upward using <code>PARENT(i)</code>.",
      "<strong>Extract Root:</strong> moves the last leaf <code>A[heap_size]</code> to root <code>A[1]</code> and sifts downward.",
    ],
    referenceHtml: "<strong>PARENT(i):</strong> <code>⌊i / 2⌋</code> &nbsp;&middot;&nbsp; <strong>LEFT(i):</strong> <code>2i</code> &nbsp;&middot;&nbsp; <strong>RIGHT(i):</strong> <code>2i + 1</code>",
  },
  "extract-max": {
    quickSummary:
      "Save the largest value sitting at the root, drop the last leaf into the root's empty spot, shrink the heap size by 1, and let the new root sink down with Max-Heapify.",
    complexity: { best: "O(log n)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
    highlights: [
      "Checks underflow (<code>heap-size &lt; 1</code>), then saves <code>max = A[1]</code>.",
      "Moves <code>A[heap-size]</code> to <code>A[1]</code>, decrements <code>heap-size</code>, and calls <code>MAX-HEAPIFY(A, 1)</code>.",
    ],
    referenceHtml: "<strong>Why move the last leaf?</strong> Replacing root with the last element preserves the complete binary tree shape in <code>O(1)</code> before sifting down.",
  },
  "increase-key": {
    quickSummary:
      "Raise a node's value to the new higher key, then compare it with its parent and keep swapping upward until its parent is bigger or it reaches the root.",
    complexity: { best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
    highlights: [
      "Validates <code>key ≥ A[i]</code>, updates <code>A[i] = key</code>, and walks upward while <code>A[PARENT(i)] &lt; A[i]</code>.",
      "Click any tree node or array cell on the stage to pick index <code>i</code>.",
    ],
    referenceHtml: "<strong>PARENT(i):</strong> <code>⌊i / 2⌋</code> &nbsp;&middot;&nbsp; Swaps bubble upward toward the root until Max-Heap order is restored.",
  },
  heapsort: {
    quickSummary:
      "First arrange the array into a Max-Heap so the biggest value sits at the root. Then keep swapping that root to the end, locking it in the sorted zone, shrinking the heap, and fixing the new root.",
    complexity: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)" },
    highlights: [
      "<strong>1. BuildHeap(A):</strong> turns the unsorted array into a Max-Heap in <code>O(n)</code>.",
      "<strong>2. Sort:</strong> swaps the largest element <code>A[1]</code> with tail <code>A[i]</code>, shrinks <code>heap_size</code>, and restores the root with <code>Heapify(A, 1)</code>.",
    ],
    referenceHtml: "<strong>In-Place:</strong> Sorted values lock from right to left at <code>A[heap_size + 1 .. n]</code> with <code>O(1)</code> extra memory.",
  },
  bst: {
    quickSummary:
      "Check how many children the node has. If zero or one, splice it straight out; if two, find the smallest node in its right subtree (its successor), slide it into place, and rewire the surrounding pointers.",
    complexity: { best: "O(log n)", avg: "O(log n)", worst: "O(n)", space: "O(1)" },
    highlights: [
      "Covers all CLRS <code>TREE-DELETE(T, z)</code> cases: no left child, no right child, immediate successor <code>y = z.right</code>, and deep successor.",
      "When <code>z</code> has two children, its in-order successor <code>y = TREE-MINIMUM(z.right)</code> takes <code>z</code>'s place.",
    ],
    referenceHtml: "<strong>TRANSPLANT(T, a, b):</strong> <code>a</code>&rsquo;s parent &rarr; <code>b</code>; <code>b-&gt;parent = a-&gt;parent</code> (if <code>b</code> exists); <code>b</code>&rsquo;s children do not change.",
  },
  "reverse-ll": {
    quickSummary:
      "Dive recursively to the tail node, which becomes the new head. As each call unwinds back up, flip the next node's arrow backward to point at the current node and clear the old forward link.",
    complexity: { best: "Θ(n)", avg: "Θ(n)", worst: "Θ(n)", space: "O(n)" },
    highlights: [
      "Recurses down to the last node (which becomes <code>newHead</code>).",
      "As each frame unwinds, flips <code>head-&gt;next-&gt;next = head</code> and clears <code>head-&gt;next = NULL</code>.",
    ],
    referenceHtml: "<strong>Stack Space:</strong> Recursion uses <code>O(n)</code> call stack frames before rewiring pointers on the way back up.",
  },
  "merge-sort": {
    quickSummary:
      "Keep halving the array down the tree until every piece has 1 element. Then climb back up, merging each sorted pair into a bigger sorted array by always taking the smaller front value.",
    complexity: { best: "Θ(n log n)", avg: "Θ(n log n)", worst: "Θ(n log n)", space: "O(n)" },
    highlights: [
      "<strong>Divide:</strong> recursively splits the array into halves down to single-element subarrays.",
      "<strong>Combine:</strong> merges two sorted halves using two pointers in linear time at each level.",
    ],
    referenceHtml: "<strong>Recursion Tree:</strong> Depth is <code>⌈log₂ n⌉</code> and each level performs <code>Θ(n)</code> merge comparisons.",
  },
  "insertion-sort": {
    quickSummary:
      "Build a sorted left side one card at a time. Lift the next item as a key, slide any bigger sorted items one slot right to make room, and drop the key into the open gap.",
    complexity: { best: "Θ(n)", avg: "Θ(n²)", worst: "Θ(n²)", space: "O(1)" },
    highlights: [
      "Maintains a sorted prefix <code>A[1 .. i − 1]</code> at the start of every iteration.",
      "Lifts <code>key = A[i]</code>, shifts elements larger than <code>key</code> one slot right, and inserts <code>key</code> at <code>A[j + 1]</code>.",
    ],
    referenceHtml: "<strong>Adaptive:</strong> Already-sorted inputs finish in linear <code>Θ(n)</code> time with zero shifts.",
  },
  "quick-sort": {
    quickSummary:
      "Pick the rightmost value as a pivot and scan across the range, swapping smaller values to the left. Drop the pivot between the smaller and larger groups so it's locked forever, then sort both sides.",
    complexity: { best: "Θ(n log n)", avg: "Θ(n log n)", worst: "Θ(n²)", space: "O(log n)" },
    highlights: [
      "<strong>PARTITION(A, p, r):</strong> picks pivot <code>x = A[r]</code>, places elements <code>≤ x</code> in <code>A[p..i]</code> and <code>&gt; x</code> in <code>A[i+1..j−1]</code>.",
      "Swaps pivot into its final sorted index <code>q = i + 1</code>, then recursively sorts <code>p..q−1</code> and <code>q+1..r</code>.",
    ],
    referenceHtml: "<strong>Worst Case:</strong> Already-sorted or reversed inputs produce <code>n−1</code> vs <code>0</code> splits unless pivot selection is randomized.",
  },
  "matrix-chain": {
    quickSummary:
      "Start with single matrices (cost 0), then solve chains of length 2, 3, and up to n. For each subchain, try every split k, pick the cheapest total cost, and save the cost in m and winning split in s.",
    complexity: { best: "Θ(n³)", avg: "Θ(n³)", worst: "Θ(n³)", space: "O(n²)" },
    highlights: [
      "Matrix <code>Aᵢ</code> has dimensions <code>pᵢ₋₁ × pᵢ</code>; multiplying an <code>(a × b)</code> matrix by a <code>(b × c)</code> matrix takes <code>a · b · c</code> scalar multiplications.",
      "Fills cost table <code>m[1..n, 1..n]</code> and split table <code>s[1..n−1, 2..n]</code> diagonal by diagonal (chain length <code>l = 2..n</code>).",
    ],
    referenceHtml: "<strong>Recurrence:</strong> <code>m[i, j] = min<sub>i ≤ k &lt; j</sub> (m[i, k] + m[k + 1, j] + p<sub>i−1</sub> · p<sub>k</sub> · p<sub>j</sub>)</code>",
  },
  lcs: {
    quickSummary:
      "Compare the last letters. If they match, take the diagonal and add 1. If they differ, take the better of above or left. Fill the whole table, then follow the arrows back from the corner to read off the letters.",
    complexity: { best: "Θ(m·n)", avg: "Θ(m·n)", worst: "Θ(m·n)", space: "Θ(m·n)" },
    highlights: [
      "<code>c[i, j]</code> stores the LCS length of prefixes <code>X<sub>i</sub></code> and <code>Y<sub>j</sub></code>; base row <code>0</code> and col <code>0</code> start at <code>0</code>.",
      "When <code>x<sub>i</sub> == y<sub>j</sub></code>, extend the top-left diagonal <code>c[i−1, j−1] + 1</code> and store <code>↖</code>.",
      "On mismatch, copy <code>max(c[i−1, j], c[i, j−1])</code> and mark <code>↑</code> (if Up ≥ Left) or <code>←</code>.",
    ],
    referenceHtml:
      "<strong>Recurrence:</strong><br/>" +
      "<code>c[i, j] = 0</code> &nbsp;if <code>i = 0</code> or <code>j = 0</code><br/>" +
      "<code>c[i, j] = c[i−1, j−1] + 1</code> &nbsp;if <code>i, j &gt; 0</code> and <code>x<sub>i</sub> = y<sub>j</sub></code><br/>" +
      "<code>c[i, j] = max(c[i, j−1], c[i−1, j])</code> &nbsp;if <code>i, j &gt; 0</code> and <code>x<sub>i</sub> &ne; y<sub>j</sub></code>",
  },
  "sequence-alignment": {
    quickSummary:
      "Fill the edge row and column with gap costs, then fill each grid cell by choosing the cheapest of three moves: pair the two current letters (diagonal plus mismatch penalty or 0 if equal), or leave one letter unmatched with a gap penalty above or left. Trace backward from the bottom-right corner to build the optimal alignment.",
    complexity: { best: "Θ(m·n)", avg: "Θ(m·n)", worst: "Θ(m·n)", space: "Θ(m·n)" },
    highlights: [
      "<code>M[i, j]</code> holds the minimum total penalty to align prefixes <code>x<sub>1</sub>…x<sub>i</sub></code> and <code>y<sub>1</sub>…y<sub>j</sub></code>.",
      "<strong>3 choices:</strong> match/mismatch <code>α<sub>x<sub>i</sub>y<sub>j</sub></sub> + M[i−1, j−1]</code>, gap in <code>Y</code> (<code>δ + M[i−1, j]</code>), or gap in <code>X</code> (<code>δ + M[i, j−1]</code>).",
      "Base cases <code>M[i, 0] = iδ</code> and <code>M[0, j] = jδ</code> penalize aligning against an empty prefix.",
    ],
    referenceHtml:
      "<strong>OPT(i, j) Recurrence:</strong><br/>" +
      "Case 1 (match <code>x<sub>i</sub>, y<sub>j</sub></code>): <code>α<sub>x<sub>i</sub>y<sub>j</sub></sub> + OPT(i−1, j−1)</code><br/>" +
      "Case 2 (leave <code>x<sub>i</sub></code> unmatched): <code>δ + OPT(i−1, j)</code><br/>" +
      "Case 3 (leave <code>y<sub>j</sub></code> unmatched): <code>δ + OPT(i, j−1)</code>",
  },
  "knapsack-01": {
    quickSummary:
      "Start row 0 at 0. For each item and weight limit w, copy the cell above if the item is too heavy; otherwise take the better of skipping (above cell) or picking (item value plus remaining weight w − wᵢ from the row above). At the end, start at the bottom-right corner and check each row up: if M[i, w] changed from M[i−1, w], pick item i and subtract wᵢ from w; if it stayed the same, skip item i.",
    complexity: { best: "Θ(n·W)", avg: "Θ(n·W)", worst: "Θ(n·W)", space: "Θ(n·W)" },
    highlights: [
      "<code>OPT(i, w)</code> is the max value using items <code>1…i</code> within weight limit <code>w</code>.",
      "<strong>Fill table:</strong> copy <code>M[i−1, w]</code> if <code>wᵢ &gt; w</code>, else <code>max(M[i−1, w], vᵢ + M[i−1, w−wᵢ])</code>.",
      "<strong>Select items:</strong> trace back from <code>M[n, W]</code>—whenever <code>M[i, w] ≠ M[i−1, w]</code>, pick item <code>i</code> and move to <code>w − wᵢ</code>.",
    ],
    referenceHtml:
      "<strong>OPT(i, w) Recurrence:</strong><br/>" +
      "<code>0</code> &nbsp;if <code>i = 0</code><br/>" +
      "<code>OPT(i−1, w)</code> &nbsp;if <code>w<sub>i</sub> &gt; w</code><br/>" +
      "<code>max { OPT(i−1, w), v<sub>i</sub> + OPT(i−1, w − w<sub>i</sub>) }</code> &nbsp;otherwise",
  },
};

const COMPLEXITY_CHEATSHEET = [
  { name: "Insertion Sort", best: "Θ(n)", avg: "Θ(n²)", worst: "Θ(n²)", space: "O(1)" },
  { name: "Merge Sort", best: "Θ(n log n)", avg: "Θ(n log n)", worst: "Θ(n log n)", space: "O(n)" },
  { name: "Quick Sort", best: "Θ(n log n)", avg: "Θ(n log n)", worst: "Θ(n²)", space: "O(log n)" },
  { name: "Heapsort", best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)" },
  { name: "Matrix Chain (DP)", best: "Θ(n³)", avg: "Θ(n³)", worst: "Θ(n³)", space: "O(n²)" },
  { name: "LCS (DP)", best: "Θ(m·n)", avg: "Θ(m·n)", worst: "Θ(m·n)", space: "Θ(m·n)" },
  { name: "Sequence Align (DP)", best: "Θ(m·n)", avg: "Θ(m·n)", worst: "Θ(m·n)", space: "Θ(m·n)" },
  { name: "0-1 Knapsack (DP)", best: "Θ(n·W)", avg: "Θ(n·W)", worst: "Θ(n·W)", space: "Θ(n·W)" },
  { name: "Build Heap", best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(1)" },
  { name: "Heapify / PQ Ops", best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
  { name: "BFS / DFS", best: "Θ(V + E)", avg: "Θ(V + E)", worst: "Θ(V + E)", space: "O(V)" },
  { name: "BST Delete", best: "O(log n)", avg: "O(log n)", worst: "O(n)", space: "O(h)" },
  { name: "Reverse Linked List", best: "Θ(n)", avg: "Θ(n)", worst: "Θ(n)", space: "O(n)" },
];

const COLOR_LEGEND = [
  { label: "Sorted / Valid / Done", bg: "var(--mint)", border: "var(--green)" },
  { label: "Pivot / Active Key / Target", bg: "var(--orange-soft)", border: "var(--orange)" },
  { label: "Left / ≤ Pivot / Compare", bg: "var(--blue-soft)", border: "var(--blue)" },
  { label: "Right / > Pivot / Child", bg: "var(--violet-soft)", border: "var(--violet)" },
  { label: "Swap / Violation / Cut", bg: "var(--red-soft)", border: "var(--red)" },
];

export const GuideDrawer: React.FC<GuideDrawerProps> = ({
  open,
  onClose,
  activeView,
  activeMeta,
  contextNoteHtml,
}) => {
  const algoNote = ALGO_NOTES[activeMeta.id];
  const isVisualizer = activeView === "visualizer";

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 transition-opacity duration-200 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          background: "rgba(35, 35, 35, 0.45)",
          backdropFilter: "blur(2px)",
        }}
      />
      <aside
        aria-label={isVisualizer ? "Algorithm notes and formulas" : "Complexity cheat sheet and keyboard shortcuts"}
        className={`fixed left-0 top-0 bottom-0 w-[440px] sm:w-[490px] lg:w-[540px] max-w-[94vw] z-50 border-r-2 flex flex-col p-4 sm:p-5 gap-3.5 transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--surface)",
          borderColor: "var(--edge)",
          boxShadow: open ? "6px 0 0 var(--shadow)" : "none",
          color: "var(--ink)",
        }}
      >
        {/* Drawer Header */}
        <div
          className="flex items-center justify-between pb-2.5 border-b-2"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {isVisualizer ? (
              <Info className="w-5 h-5 shrink-0" style={{ color: "var(--orange)" }} />
            ) : (
              <BookOpen className="w-5 h-5 shrink-0" style={{ color: "var(--orange)" }} />
            )}
            <div className="flex flex-col min-w-0">
              <span className="font-display text-xl leading-none truncate" style={{ color: "var(--ink)" }}>
                {isVisualizer ? "Algorithm Notes" : "CS Cheat Sheet"}
              </span>
              <span className="text-xs mt-0.5 truncate" style={{ color: "var(--soft)" }}>
                {isVisualizer ? activeMeta.title : "Big-O Reference · Colors · Shortcuts"}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="hlb-chip w-8 h-8 shrink-0 flex items-center justify-center cursor-pointer"
            title="Close Sidebar (Esc)"
            aria-label="Close Sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-4 pr-0.5">
          {isVisualizer ? (
            <>
              {/* Plain-English Quick Summary */}
              <section className="flex flex-col gap-1.5">
                <h3
                  className="font-mono-tabular text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--soft)" }}
                >
                  Quick Summary
                </h3>
                <div
                  className="rounded-xl border-2 px-3 py-2.5 text-[13px] leading-relaxed font-medium"
                  style={{
                    background: "var(--mint)",
                    borderColor: "var(--green)",
                    boxShadow: "3px 3px 0 var(--shadow)",
                    color: "var(--ink)",
                  }}
                >
                  {algoNote.quickSummary}
                </div>
              </section>

              {/* Active Preset / Case Note */}
              {contextNoteHtml && (
                <section className="flex flex-col gap-1.5">
                  <h3
                    className="font-mono-tabular text-xs font-bold uppercase tracking-wider"
                    style={{ color: "var(--soft)" }}
                  >
                    Active Example
                  </h3>
                  <div
                    className="rounded-xl border-2 px-3 py-2 text-[13px] leading-relaxed explanation-rich"
                    style={{
                      background: "var(--paper)",
                      borderColor: "var(--edge)",
                      boxShadow: "3px 3px 0 var(--shadow)",
                      color: "var(--ink)",
                    }}
                    dangerouslySetInnerHTML={{ __html: contextNoteHtml }}
                  />
                </section>
              )}

              {/* Time & Space Complexity */}
              <section className="flex flex-col gap-1.5">
                <h3
                  className="font-mono-tabular text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--soft)" }}
                >
                  Complexity
                </h3>
                <div
                  className="rounded-xl border-2 p-2.5 grid grid-cols-2 gap-2 font-mono-tabular text-xs"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--edge)",
                    boxShadow: "3px 3px 0 var(--shadow)",
                  }}
                >
                  <div>
                    <span style={{ color: "var(--soft)" }}>Best: </span>
                    <strong style={{ color: "var(--green)" }}>{algoNote.complexity.best}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--soft)" }}>Average: </span>
                    <strong style={{ color: "var(--blue)" }}>{algoNote.complexity.avg}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--soft)" }}>Worst: </span>
                    <strong style={{ color: "var(--red)" }}>{algoNote.complexity.worst}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--soft)" }}>Space: </span>
                    <strong style={{ color: "var(--ink)" }}>{algoNote.complexity.space}</strong>
                  </div>
                </div>
              </section>

              {/* How It Works */}
              <section className="flex flex-col gap-1.5">
                <h3
                  className="font-mono-tabular text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--soft)" }}
                >
                  Key Ideas
                </h3>
                <div
                  className="rounded-xl border-2 p-3 flex flex-col gap-2 text-[13px] leading-relaxed explanation-rich"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--edge)",
                    boxShadow: "3px 3px 0 var(--shadow)",
                  }}
                >
                  {algoNote.highlights.map((item, i) => (
                    <div
                      key={i}
                      className={i > 0 ? "pt-2 border-t" : ""}
                      style={{ borderColor: "var(--line)" }}
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  ))}
                </div>
              </section>

              {/* Formulas / Helper Procedures */}
              {algoNote.referenceHtml && (
                <section className="flex flex-col gap-1.5">
                  <h3
                    className="font-mono-tabular text-xs font-bold uppercase tracking-wider"
                    style={{ color: "var(--soft)" }}
                  >
                    Formulas &amp; Reference
                  </h3>
                  <div
                    className="rounded-xl border-2 px-3 py-2.5 text-[12.5px] leading-relaxed explanation-rich font-mono-tabular"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--edge)",
                      boxShadow: "3px 3px 0 var(--shadow)",
                      color: "var(--ink)",
                    }}
                    dangerouslySetInnerHTML={{ __html: algoNote.referenceHtml }}
                  />
                </section>
              )}
            </>
          ) : (
            /* Home View: Global CS Cheat Sheet */
            <section className="flex flex-col gap-2">
              <h3
                className="font-mono-tabular text-xs font-bold uppercase tracking-wider"
                style={{ color: "var(--soft)" }}
              >
                Time &amp; Space Complexity
              </h3>
              <div
                className="rounded-xl border-2 overflow-hidden"
                style={{
                  background: "var(--bg)",
                  borderColor: "var(--edge)",
                  boxShadow: "3px 3px 0 var(--shadow)",
                }}
              >
                {COMPLEXITY_CHEATSHEET.map((row, idx) => (
                  <div
                    key={row.name}
                    className="px-3 py-2 flex flex-col gap-0.5"
                    style={{
                      borderTop: idx > 0 ? "1.5px solid var(--line)" : "none",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold" style={{ color: "var(--ink)" }}>
                        {row.name}
                      </span>
                      <span
                        className="font-mono-tabular text-[11px] font-semibold px-1.5 py-0.5 rounded border"
                        style={{
                          background: "var(--surface)",
                          borderColor: "var(--edge)",
                          color: "var(--soft)",
                        }}
                      >
                        Space: {row.space}
                      </span>
                    </div>
                    <div
                      className="font-mono-tabular text-[11.5px] flex flex-wrap gap-x-2.5"
                      style={{ color: "var(--soft)" }}
                    >
                      <span>Best: <strong style={{ color: "var(--green)" }}>{row.best}</strong></span>
                      <span>Avg: <strong style={{ color: "var(--blue)" }}>{row.avg}</strong></span>
                      <span>Worst: <strong style={{ color: "var(--red)" }}>{row.worst}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Visual Color Language (helpful in both Home Cheat Sheet and Algorithm Notes) */}
          <section className="flex flex-col gap-2">
            <h3
              className="font-mono-tabular text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
              style={{ color: "var(--soft)" }}
            >
              <Palette className="w-3.5 h-3.5" />
              Diagram Color Guide
            </h3>
            <div
              className="rounded-xl border-2 p-2.5 flex flex-col gap-2"
              style={{
                background: "var(--bg)",
                borderColor: "var(--edge)",
                boxShadow: "3px 3px 0 var(--shadow)",
              }}
            >
              {COLOR_LEGEND.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5 text-[12.5px] font-semibold">
                  <span
                    className="w-4 h-4 rounded-md border-2 shrink-0"
                    style={{ background: item.bg, borderColor: item.border }}
                  />
                  <span style={{ color: "var(--ink)" }}>{item.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Keyboard Controls Footer */}
        <div
          className="pt-2.5 border-t-2 text-xs leading-relaxed flex flex-col gap-1.5"
          style={{ borderColor: "var(--line)", color: "var(--soft)" }}
        >
          <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Keyboard className="w-3.5 h-3.5" />
            Visualizer Shortcuts
          </div>
          <div>
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              &larr;
            </kbd>{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              &rarr;
            </kbd>{" "}
            Step &middot;{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              Space
            </kbd>{" "}
            Play / Pause
          </div>
          <div>
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              R
            </kbd>{" "}
            Reset &middot;{" "}
            <kbd
              className="font-mono-tabular px-1.5 py-0.5 rounded border text-[11px]"
              style={{ background: "var(--bg)", borderColor: "var(--edge)", color: "var(--ink)" }}
            >
              Esc
            </kbd>{" "}
            {isVisualizer ? "Toggle Notes" : "Toggle Cheat Sheet"}
          </div>
        </div>
      </aside>
    </>
  );
};
