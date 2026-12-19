import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, FastForward, Home, Moon, Pause, Play, RotateCcw, Sun } from "lucide-react";
import {
  BFS_CODE_LINES,
  BFS_PRESETS,
  BFS_PRESET_LIST,
  BfsNode,
  buildBfsTrace,
} from "./algorithms/bfs";
import {
  DFS_CODE_LINES,
  DFS_PRESETS,
  DFS_PRESET_LIST,
  DfsNode,
  buildDfsTrace,
} from "./algorithms/dfs";
import {
  BST_CASES,
  BST_CODE_LINES,
  BST_PRESET_LIST,
} from "./algorithms/bst";
import {
  BST_PREORDER_CODE_LINES,
  BST_TRAVERSAL_PRESETS,
  BST_TRAVERSAL_PRESET_LIST,
  BstTraversalMode,
  BstTraversalTreeId,
  buildBstTraversalTrace,
  getBstTraversalCodeLines,
  getBstTraversalCodeTitle,
} from "./algorithms/bstTraversal";
import {
  MAX_HEAPIFY_CODE_LINES,
  MAX_HEAP_PRESETS,
  MAX_HEAP_PRESET_LIST,
  MIN_HEAPIFY_CODE_LINES,
  MIN_HEAP_PRESETS,
  MIN_HEAP_PRESET_LIST,
  buildHeapifyTrace,
} from "./algorithms/heapify";
import {
  BUILD_HEAP_PRESETS,
  BUILD_HEAP_PRESET_LIST,
  BuildHeapMode,
  buildBuildHeapTrace,
  getBuildHeapCodeLines,
} from "./algorithms/buildHeap";
import {
  HEAP_OPS_PRESETS,
  HEAP_OPS_PRESET_LIST,
  HeapOpsAction,
  HeapOpsMode,
  buildHeapOpsTrace,
  getHeapOpsCodeLines,
} from "./algorithms/heapOps";
import {
  EXTRACT_MAX_CODE_LINES,
  EXTRACT_MAX_PRESETS,
  EXTRACT_MAX_PRESET_LIST,
  INCREASE_KEY_CODE_LINES,
  INCREASE_KEY_PRESETS,
  INCREASE_KEY_PRESET_LIST,
  buildExtractMaxTrace,
  buildIncreaseKeyTrace,
} from "./algorithms/priorityQueue";
import {
  HEAPSORT_CODE_LINES,
  HEAPSORT_PRESETS,
  HEAPSORT_PRESET_LIST,
  buildHeapsortTrace,
} from "./algorithms/heapsort";
import {
  INSERTION_CODE_LINES,
  INSERTION_PRESETS,
  INSERTION_PRESET_LIST,
  buildInsertionSortTrace,
} from "./algorithms/insertionSort";
import {
  QUICK_SORT_CODE_LINES,
  QUICK_SORT_PRESETS,
  QUICK_SORT_PRESET_LIST,
  buildQuickSortTrace,
} from "./algorithms/quickSort";
import {
  MATRIX_CHAIN_CODE_LINES,
  MATRIX_CHAIN_PRESETS,
  MATRIX_CHAIN_PRESET_LIST,
  buildMatrixChainTrace,
} from "./algorithms/matrixChain";
import {
  LCS_CODE_LINES,
  LCS_PRESETS,
  LCS_PRESET_LIST,
  buildLcsTrace,
} from "./algorithms/lcs";
import {
  SEQUENCE_ALIGN_CODE_LINES,
  SEQUENCE_ALIGN_PRESETS,
  SEQUENCE_ALIGN_PRESET_LIST,
  buildSequenceAlignmentTrace,
} from "./algorithms/sequenceAlignment";
import {
  KNAPSACK_CODE_LINES,
  KNAPSACK_PRESETS,
  KNAPSACK_PRESET_LIST,
  buildKnapsackTrace,
} from "./algorithms/knapsack";
import {
  ACTIVITY_CODE_LINES,
  ACTIVITY_PRESETS,
  ACTIVITY_PRESET_LIST,
  buildActivitySelectionTrace,
} from "./algorithms/activitySelection";
import {
  DIJKSTRA_CODE_LINES,
  DIJKSTRA_PRESETS,
  DIJKSTRA_PRESET_LIST,
  DijkstraEdge,
  DijkstraNode,
  buildDijkstraTrace,
} from "./algorithms/dijkstra";
import {
  KRUSKAL_CODE_LINES,
  KRUSKAL_PRESETS,
  KRUSKAL_PRESET_LIST,
  KruskalEdge,
  KruskalNode,
  buildKruskalTrace,
} from "./algorithms/kruskalMst";
import {
  PRIM_CODE_LINES,
  PRIM_PRESETS,
  PRIM_PRESET_LIST,
  PrimEdge,
  PrimNode,
  buildPrimTrace,
} from "./algorithms/primMst";
import {
  COUNTING_SORT_CODE_LINES,
  COUNTING_SORT_PRESETS,
  COUNTING_SORT_PRESET_LIST,
  buildCountingSortTrace,
} from "./algorithms/countingSort";
import {
  RADIX_SORT_CODE_LINES,
  RADIX_SORT_PRESETS,
  RADIX_SORT_PRESET_LIST,
  buildRadixSortTrace,
} from "./algorithms/radixSort";
import {
  BUCKET_SORT_CODE_LINES,
  BUCKET_SORT_PRESETS,
  BUCKET_SORT_PRESET_LIST,
  buildBucketSortTrace,
} from "./algorithms/bucketSort";
import {
  COMPARISON_SORT_CODE_LINES,
  COMPARISON_SORT_PRESETS,
  COMPARISON_SORT_PRESET_LIST,
  buildComparisonSortTrace,
} from "./algorithms/comparisonSort";
import {
  MS_CODE_LINES,
  MS_PRESETS,
  MS_PRESET_LIST,
  buildDiamondTrace,
} from "./algorithms/mergeSort";
import { LL_CODE_LINES, LL_STEPS } from "./algorithms/reverseLinkedList";
import { AlgorithmMeta, TopicId, TopicMeta, VisualizerId } from "./algorithms/types";
import { ActivitySelectionStage } from "./components/ActivitySelectionStage";
import { BfsStage } from "./components/BfsStage";
import { BstStage } from "./components/BstStage";
import { BstTraversalStage } from "./components/BstTraversalStage";
import { BucketSortStage } from "./components/BucketSortStage";
import { BuildHeapStage } from "./components/BuildHeapStage";
import { CardZoomTransition } from "./components/CardZoomTransition";
import { ComparisonSortStage } from "./components/ComparisonSortStage";
import { CountingSortStage } from "./components/CountingSortStage";
import { DfsStage } from "./components/DfsStage";
import { DijkstraStage } from "./components/DijkstraStage";
import { HeapOpsStage } from "./components/HeapOpsStage";
import { HeapStage } from "./components/HeapStage";
import { HeapsortStage } from "./components/HeapsortStage";
import { CARD_ACCENTS, HomePage } from "./components/HomePage";
import { InsertionSortStage } from "./components/InsertionSortStage";
import { KnapsackStage } from "./components/KnapsackStage";
import { KruskalStage } from "./components/KruskalStage";
import { LcsStage } from "./components/LcsStage";
import { LinkedListStage } from "./components/LinkedListStage";
import { MatrixChainStage } from "./components/MatrixChainStage";
import { MergeSortStage } from "./components/MergeSortStage";
import { PrimStage } from "./components/PrimStage";
import { PriorityQueueStage } from "./components/PriorityQueueStage";
import { PseudocodePanel } from "./components/PseudocodePanel";
import { QuickSortStage } from "./components/QuickSortStage";
import { RadixSortStage } from "./components/RadixSortStage";
import { SequenceAlignmentStage } from "./components/SequenceAlignmentStage";
import { GuideDrawer } from "./components/GuideDrawer";

const TOPIC_LIST: TopicMeta[] = [
  {
    id: "sorting",
    title: "Sorting",
    description:
      "Compare comparison-based sorts and the Ω(n log n) Decision Tree lower bound with linear-time non-comparison sorts (Counting, Radix & Bucket Sort).",
    previewId: "quick-sort",
    accentBg: "#FBBF24",
    tilt: "sm:-rotate-[0.75deg]",
  },
  {
    id: "divide-conquer",
    title: "Divide & Conquer",
    description:
      "Split arrays recursively into smaller subproblems, solve each piece, and combine them with Merge Sort and Quick Sort.",
    previewId: "merge-sort",
    accentBg: "#7CA8FF",
    tilt: "sm:rotate-[0.65deg]",
  },
  {
    id: "dynamic-programming",
    title: "Dynamic Programming",
    description:
      "Solve overlapping subproblems once, fill DP tables bottom-up (Matrix Chain, LCS, Sequence Alignment & 0-1 Knapsack), and reconstruct optimal choices.",
    previewId: "matrix-chain",
    accentBg: "#FB7185",
    tilt: "sm:-rotate-[0.65deg]",
  },
  {
    id: "greedy",
    title: "Greedy",
    description:
      "Make the locally optimal choice at every step (Activity Selection, Dijkstra's, Prim's (MST) & Kruskal's (MST)) to build a global optimum.",
    previewId: "activity-selection",
    accentBg: "#FBBF24",
    tilt: "sm:rotate-[0.6deg]",
  },
  {
    id: "heap",
    title: "Heap",
    description:
      "Visualize binary tree and 1-based array heaps: Min/Max-Heapify, O(n) Build-Heap, add/remove nodes, and Heapsort.",
    previewId: "build-heap",
    accentBg: "#58D68D",
    tilt: "sm:-rotate-[0.6deg]",
  },
  {
    id: "priority-queue",
    title: "Priority Queue",
    description:
      "Step through O(log n) binary-heap priority queue operations: Extract-Max, Increase-Key, and dynamic insert/extract.",
    previewId: "extract-max",
    accentBg: "#38BDF8",
    tilt: "sm:rotate-[0.7deg]",
  },
  {
    id: "bfs",
    title: "BFS",
    description:
      "Breadth-First Search: explore graphs layer by layer from a source vertex using a color-coded FIFO queue.",
    previewId: "bfs",
    accentBg: "#63E2E0",
    tilt: "sm:-rotate-[0.8deg]",
  },
  {
    id: "dfs",
    title: "DFS",
    description:
      "Depth-First Search: dive deep along branches via recursion with discovery/finishing times (d / f) and a live call stack.",
    previewId: "dfs",
    accentBg: "#F249A6",
    tilt: "sm:rotate-[0.65deg]",
  },
  {
    id: "bst",
    title: "Binary Search Tree",
    description:
      "Master Pre-order, In-order, and Post-order BST traversals with live recursion stacks, plus CLRS TREE_DELETE pointer rewiring.",
    previewId: "bst",
    accentBg: "#FF8A1F",
    tilt: "sm:-rotate-[0.55deg]",
  },
  {
    id: "linked-list",
    title: "Singly Linked List",
    description:
      "Trace recursive call-stack unwinding and pointer reversal on a singly linked list in place.",
    previewId: "reverse-ll",
    accentBg: "#FFD21E",
    tilt: "sm:rotate-[0.75deg]",
  },
];

const ALGORITHM_LIST: AlgorithmMeta[] = [
  {
    id: "bfs",
    title: "BFS Traversal (CLRS)",
    subtitle: "Graph · CLRS 18 lines · Live Queue",
    description:
      "Explores a graph level by level from a source vertex using a color-coded FIFO queue to find shortest path distances.",
    complexity: "Θ(V + E)",
    tag: "BFS",
    topics: ["bfs"],
    codeTitle: "CLRS BFS Pseudocode",
    codeSub: "18 Lines",
    codeLines: BFS_CODE_LINES,
    presets: BFS_PRESET_LIST,
    hasSkipInit: true,
  },
  {
    id: "dfs",
    title: "DFS Traversal (CLRS)",
    subtitle: "Graph · CLRS 17 lines · Stack & Timestamps",
    description:
      "Dives deep along each branch via recursion, tracking White, Green, and Red states, call stack frames, and discovery/finishing times (d / f).",
    complexity: "Θ(V + E)",
    tag: "DFS",
    topics: ["dfs"],
    codeTitle: "CLRS DFS & DFS-VISIT",
    codeSub: "17 Lines",
    codeLines: DFS_CODE_LINES,
    presets: DFS_PRESET_LIST,
    hasSkipInit: true,
  },
  {
    id: "min-heapify",
    title: "Min-Heapify (Tree & Array)",
    subtitle: "Heap · CLRS 10 lines · 1-Based Array",
    description:
      "Fixes a single min-heap violation at index i by letting A[i] float down to its smallest child across both the binary tree and 1-based array.",
    complexity: "O(log n)",
    tag: "Heap",
    topics: ["heap"],
    codeTitle: "CLRS MIN-HEAPIFY(A, i)",
    codeSub: "10 Lines",
    codeLines: MIN_HEAPIFY_CODE_LINES,
    presets: MIN_HEAP_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "max-heapify",
    title: "Max-Heapify (Tree & Array)",
    subtitle: "Heap · CLRS 10 lines · 1-Based Array",
    description:
      "Restores the max-heap property when A[i] is smaller than its children by sinking A[i] toward the largest child in tree and array views.",
    complexity: "O(log n)",
    tag: "Heap",
    topics: ["heap"],
    codeTitle: "CLRS MAX-HEAPIFY(A, i)",
    codeSub: "10 Lines",
    codeLines: MAX_HEAPIFY_CODE_LINES,
    presets: MAX_HEAP_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "build-heap",
    title: "Build Max / Min Heap",
    subtitle: "Heap · Bottom-Up O(n) · Toggle Mode",
    description:
      "Turns any unsorted array into a Max-Heap or Min-Heap bottom-up from ⌊n/2⌋ down to 1, skipping leaf nodes that are already valid.",
    complexity: "O(n)",
    tag: "Heap",
    topics: ["heap"],
    codeTitle: "CLRS BUILD-MAX-HEAP(A)",
    codeSub: "3 Lines · Toggle Max/Min",
    codeLines: getBuildHeapCodeLines("max"),
    presets: BUILD_HEAP_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "heap-ops",
    title: "Heap Add & Remove Node",
    subtitle: "Heap · Insert & Extract · Max / Min",
    description:
      "Add a new node and bubble it up via PARENT(i), or remove the root by moving the last leaf to A[1] and sifting down.",
    complexity: "O(log n)",
    tag: "Heap",
    topics: ["heap", "priority-queue"],
    codeTitle: "HEAP-INSERT(A, key)",
    codeSub: "5–6 Lines · Interactive",
    codeLines: getHeapOpsCodeLines("max", "insert"),
    presets: HEAP_OPS_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "extract-max",
    title: "PQ: Heap-Extract-Max",
    subtitle: "Priority Queue · CLRS 7 lines · Underflow Guard",
    description:
      "Removes and returns the maximum element A[1] from a Max-Heap, moves A[heap-size] to root, and calls MAX-HEAPIFY(A, 1).",
    complexity: "O(log n)",
    tag: "Priority Queue",
    topics: ["priority-queue", "heap"],
    codeTitle: "CLRS HEAP-EXTRACT-MAX(A)",
    codeSub: "7 Lines",
    codeLines: EXTRACT_MAX_CODE_LINES,
    presets: EXTRACT_MAX_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "increase-key",
    title: "PQ: Heap-Increase-Key",
    subtitle: "Priority Queue · CLRS 6 lines · Bubble Up",
    description:
      "Raises the priority of node A[i] to key (checking key ≥ A[i]) and bubbles it upward via PARENT(i) swaps until the Max-Heap holds.",
    complexity: "O(log n)",
    tag: "Priority Queue",
    topics: ["priority-queue", "heap"],
    codeTitle: "CLRS HEAP-INCREASE-KEY(A, i, key)",
    codeSub: "6 Lines",
    codeLines: INCREASE_KEY_CODE_LINES,
    presets: INCREASE_KEY_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "heapsort",
    title: "Heapsort (Tree & Array)",
    subtitle: "Sorting · BuildHeap + Extract Max",
    description:
      "Builds a Max-Heap bottom-up, then repeatedly swaps the max root A[1] with the heap tail, shrinks heap_size, and runs Heapify(A, 1).",
    complexity: "O(n log n)",
    tag: "Sorting",
    topics: ["sorting", "heap"],
    codeTitle: "Heapsort(A) Pseudocode",
    codeSub: "5 Steps · In-Place",
    codeLines: HEAPSORT_CODE_LINES,
    presets: HEAPSORT_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "bst",
    title: "BST Node Deletion",
    subtitle: "Tree · CLRS 13 lines · 5 cases",
    description:
      "Steps through all five CLRS TREE_DELETE pointer rewiring cases—leaf, single child, immediate successor, and deep successor.",
    complexity: "O(h)",
    tag: "BST",
    topics: ["bst"],
    codeTitle: "TREE_DELETE Pseudocode",
    codeSub: "13 Lines · All Cases",
    codeLines: BST_CODE_LINES,
    presets: BST_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "bst-traversal",
    title: "BST Traversals (Pre / In / Post)",
    subtitle: "Tree · Recursive Walks · N-L-R / L-N-R / L-R-N",
    description:
      "Step through Pre-order, In-order (sorted BST output), and Post-order recursive traversals with mode-specific CLRS pseudocode and a live call stack.",
    complexity: "Θ(n)",
    tag: "BST",
    topics: ["bst"],
    codeTitle: "PREORDER-WALK(x)",
    codeSub: "5 Lines · Recursive",
    codeLines: BST_PREORDER_CODE_LINES,
    presets: BST_TRAVERSAL_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "reverse-ll",
    title: "Reverse Singly Linked List",
    subtitle: "Linked List · Recursive C++ · 5 lines",
    description:
      "Visualizes recursive stack unwinding and pointer rewiring as each node flips its next link to reverse a linked list in place.",
    complexity: "O(n)",
    tag: "Linked List",
    topics: ["linked-list"],
    codeTitle: "Recursive C++ Implementation",
    codeSub: "5 Lines",
    codeLines: LL_CODE_LINES,
    presets: [],
    hasSkipInit: false,
  },
  {
    id: "merge-sort",
    title: "Merge Sort (Divide & Merge Tree)",
    subtitle: "Sorting · CLRS Divide & Conquer",
    description:
      "Animates the top-down array split phase and bottom-up sorted merge comparisons across a full diamond recursion tree.",
    complexity: "Θ(n log n)",
    tag: "Sorting",
    topics: ["sorting", "divide-conquer"],
    codeTitle: "CLRS MERGE-SORT & MERGE",
    codeSub: "11 Lines",
    codeLines: MS_CODE_LINES,
    presets: MS_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "insertion-sort",
    title: "Insertion Sort (CLRS)",
    subtitle: "Sorting · CLRS 8 lines · Key Shift",
    description:
      "Lifts each key = A[i], shifts larger sorted items rightward while j > 0 and A[j] > key, and drops key into its sorted spot.",
    complexity: "Θ(n²)",
    tag: "Sorting",
    topics: ["sorting"],
    codeTitle: "CLRS INSERTION-SORT(A, n)",
    codeSub: "8 Lines",
    codeLines: INSERTION_CODE_LINES,
    presets: INSERTION_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "quick-sort",
    title: "Quick Sort (CLRS)",
    subtitle: "Sorting · Lomuto Partition · 12 lines",
    description:
      "Picks pivot x = A[r], partitions elements into ≤ x and > x regions, locks pivot q in place, and recurses on both halves.",
    complexity: "Θ(n log n)",
    tag: "Sorting",
    topics: ["sorting", "divide-conquer"],
    codeTitle: "QUICKSORT & PARTITION",
    codeSub: "12 Lines · In-Place",
    codeLines: QUICK_SORT_CODE_LINES,
    presets: QUICK_SORT_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "matrix-chain",
    title: "Matrix Chain Multiplication",
    subtitle: "DP · CLRS 13 lines · Cost & Split Tables",
    description:
      "Finds the cheapest parenthesization for multiplying a chain of matrices by filling DP cost table m[i,j] and split table s[i,j] diagonally.",
    complexity: "Θ(n³)",
    tag: "DP",
    topics: ["dynamic-programming"],
    codeTitle: "MATRIX-CHAIN-ORDER(p, n)",
    codeSub: "13 Lines · Bottom-Up DP",
    codeLines: MATRIX_CHAIN_CODE_LINES,
    presets: MATRIX_CHAIN_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "lcs",
    title: "Longest Common Subsequence",
    subtitle: "DP · CLRS 16 lines · Table & Backtrack",
    description:
      "Builds DP length table c[i,j] and direction arrows b[i,j] row by row, then traces backwards along ↖ matches to reconstruct the LCS.",
    complexity: "Θ(m·n)",
    tag: "DP",
    topics: ["dynamic-programming"],
    codeTitle: "LCS-LENGTH(X, Y, m, n)",
    codeSub: "16 Lines · Bottom-Up DP",
    codeLines: LCS_CODE_LINES,
    presets: LCS_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "sequence-alignment",
    title: "Sequence Alignment",
    subtitle: "DP · 10 lines · Gap δ & Mismatch α",
    description:
      "Finds the minimum-penalty alignment between two sequences by choosing between pairing (α) or inserting gaps (δ) at every cell M[i,j].",
    complexity: "Θ(m·n)",
    tag: "DP",
    topics: ["dynamic-programming"],
    codeTitle: "SEQUENCE-ALIGNMENT(m, n, ...)",
    codeSub: "10 Lines · Bottom-Up DP",
    codeLines: SEQUENCE_ALIGN_CODE_LINES,
    presets: SEQUENCE_ALIGN_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "knapsack-01",
    title: "0-1 Knapsack Problem",
    subtitle: "DP · 7 lines · Capacity & Value Table",
    description:
      "Maximizes total value within weight limit W by filling M[i,w] row by row, choosing whether to skip or pick each item.",
    complexity: "Θ(n·W)",
    tag: "DP",
    topics: ["dynamic-programming"],
    codeTitle: "KNAPSACK(n, W, w, v)",
    codeSub: "7 Lines · Bottom-Up DP",
    codeLines: KNAPSACK_CODE_LINES,
    presets: KNAPSACK_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "activity-selection",
    title: "Activity Selection",
    subtitle: "Greedy · 8 lines · Earliest Finish First",
    description:
      "Sorts activities by finish time fᵢ and greedily selects the maximum number of non-overlapping intervals in a single O(n) pass.",
    complexity: "O(n log n)",
    tag: "Greedy",
    topics: ["greedy"],
    codeTitle: "GREEDY-ACTIVITY-SELECTOR",
    codeSub: "8 Lines · Greedy Scan",
    codeLines: ACTIVITY_CODE_LINES,
    presets: ACTIVITY_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "dijkstra",
    title: "Dijkstra's Algorithm",
    subtitle: "Greedy · 16 lines · Min-Priority Queue & Relaxation",
    description:
      "Greedily extracts the closest unsettled vertex u from Q, settles it into S, and relaxes every outgoing edge (u, v) using v.d = min(v.d, u.d + w(u, v)).",
    complexity: "O((V+E) log V)",
    tag: "Greedy",
    topics: ["greedy"],
    codeTitle: "DIJKSTRA(G, w, s)",
    codeSub: "16 Lines · Greedy Shortest Paths",
    codeLines: DIJKSTRA_CODE_LINES,
    presets: DIJKSTRA_PRESET_LIST,
    hasSkipInit: true,
  },
  {
    id: "prim-mst",
    title: "Prim's Algorithm (MST)",
    subtitle: "Greedy · Minimum Spanning Tree (MST) · 14 lines",
    description:
      "Builds a Minimum Spanning Tree (MST) by growing one tree from root r, repeatedly extracting the lightest non-tree vertex from Min-Q and updating neighbor keys.",
    complexity: "O(E log V)",
    tag: "Greedy · MST",
    topics: ["greedy"],
    codeTitle: "MST-PRIM(G, w, r)",
    codeSub: "14 Lines · Greedy MST",
    codeLines: PRIM_CODE_LINES,
    presets: PRIM_PRESET_LIST,
    hasSkipInit: true,
  },
  {
    id: "kruskal-mst",
    title: "Kruskal's Algorithm (MST)",
    subtitle: "Greedy · Minimum Spanning Tree (MST) · 10 lines",
    description:
      "Builds a Minimum Spanning Tree (MST) by sorting all edges by weight ascending and greedily adding each edge that joins two distinct components via Union-Find.",
    complexity: "O(E log E)",
    tag: "Greedy · MST",
    topics: ["greedy"],
    codeTitle: "MST-KRUSKAL(G, w)",
    codeSub: "10 Lines · Greedy MST",
    codeLines: KRUSKAL_CODE_LINES,
    presets: KRUSKAL_PRESET_LIST,
    hasSkipInit: true,
  },
  {
    id: "counting-sort",
    title: "Counting Sort",
    subtitle: "Linear Sort · 14 lines · Frequency & Prefix Positions",
    description:
      "Counts frequencies in C[0..k], turns them into cumulative end-indices, and places elements backward into B[1..n] for a stable Θ(n + k) sort.",
    complexity: "Θ(n + k)",
    tag: "Sorting",
    topics: ["sorting"],
    codeTitle: "COUNTING-SORT(A, n, k)",
    codeSub: "14 Lines · Linear Stable Sort",
    codeLines: COUNTING_SORT_CODE_LINES,
    presets: COUNTING_SORT_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "radix-sort",
    title: "Radix Sort",
    subtitle: "Linear Sort · 5 lines · Digit-by-Digit Passes",
    description:
      "Sorts multi-digit integers from least significant digit (Ones) to most significant digit using stable 0..9 buckets at every pass.",
    complexity: "Θ(d(n+k))",
    tag: "Sorting",
    topics: ["sorting"],
    codeTitle: "RADIX-SORT(A, d)",
    codeSub: "5 Lines · LSD Stable Passes",
    codeLines: RADIX_SORT_CODE_LINES,
    presets: RADIX_SORT_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "bucket-sort",
    title: "Bucket Sort",
    subtitle: "Linear Sort · 9 lines · Scatter, Local Sort & Concat",
    description:
      "Scatters values in [0, 1) across n equal buckets B[⌊n·A[i]⌋], sorts each bucket with Insertion Sort, and concatenates B[0..n−1] in order.",
    complexity: "Θ(n) avg",
    tag: "Sorting",
    topics: ["sorting"],
    codeTitle: "BUCKET-SORT(A, n)",
    codeSub: "9 Lines · Scatter & Gather",
    codeLines: BUCKET_SORT_CODE_LINES,
    presets: BUCKET_SORT_PRESET_LIST,
    hasSkipInit: false,
  },
  {
    id: "comparison-sort",
    title: "Comparison Sort (Decision Tree)",
    subtitle: "Lower Bound · 7 lines · Binary Decision Tree",
    description:
      "Pairs an easy adjacent-compare/swap sort on [a₁, a₂, a₃] with its binary Decision Tree showing why n! leaves force Ω(n log n) comparisons.",
    complexity: "Ω(n log n)",
    tag: "Sorting",
    topics: ["sorting"],
    codeTitle: "COMPARISON-SORT(A, n)",
    codeSub: "7 Lines · Pairwise Compare",
    codeLines: COMPARISON_SORT_CODE_LINES,
    presets: COMPARISON_SORT_PRESET_LIST,
    hasSkipInit: false,
  },
];

export default function App() {
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeView, setActiveView] = useState<"home" | "visualizer">("home");
  const [expandedTopicId, setExpandedTopicId] = useState<TopicId | null>(null);
  const [activeId, setActiveId] = useState<VisualizerId>("bfs");
  const [cardTransition, setCardTransition] = useState<{
    id: VisualizerId;
    rect: DOMRect;
    phase: "expanding" | "revealing";
  } | null>(null);
  const transitionTimersRef = useRef<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playDelayMs, setPlayDelayMs] = useState(700);
  const [mobileTab, setMobileTab] = useState<"stage" | "code">("stage");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("hlb-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // ignore storage access errors
    }
    return "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("hlb-theme", theme);
    } catch {
      // ignore storage access errors
    }
  }, [theme]);

  // BFS State
  const [bfsPresetId, setBfsPresetId] = useState<string>("clrs");
  const [bfsNodes, setBfsNodes] = useState<BfsNode[]>(() =>
    BFS_PRESETS.clrs.nodes.map((n) => ({ ...n }))
  );
  const [bfsEdges, setBfsEdges] = useState<[string, string][]>(() =>
    BFS_PRESETS.clrs.edges.map((e) => [...e] as [string, string])
  );
  const [bfsSourceId, setBfsSourceId] = useState<string>(
    BFS_PRESETS.clrs.defaultSource
  );
  const [bfsStepIdx, setBfsStepIdx] = useState(0);

  const bfsTrace = useMemo(
    () => buildBfsTrace(bfsNodes, bfsEdges, bfsSourceId),
    [bfsNodes, bfsEdges, bfsSourceId]
  );

  // DFS State
  const [dfsPresetId, setDfsPresetId] = useState<string>("lecture");
  const [dfsNodes, setDfsNodes] = useState<DfsNode[]>(() =>
    DFS_PRESETS.lecture.nodes.map((n) => ({ ...n }))
  );
  const [dfsEdges, setDfsEdges] = useState<[string, string][]>(() =>
    DFS_PRESETS.lecture.edges.map((e) => [...e] as [string, string])
  );
  const [dfsDirected, setDfsDirected] = useState<boolean>(
    DFS_PRESETS.lecture.directed
  );
  const [dfsStartId, setDfsStartId] = useState<string>(
    DFS_PRESETS.lecture.defaultStart
  );
  const [dfsStepIdx, setDfsStepIdx] = useState(0);

  const dfsTrace = useMemo(
    () => buildDfsTrace(dfsNodes, dfsEdges, dfsDirected, dfsStartId),
    [dfsNodes, dfsEdges, dfsDirected, dfsStartId]
  );

  // Min-Heapify State
  const [minHeapPresetId, setMinHeapPresetId] = useState<string>("slide1");
  const [minHeapStepIdx, setMinHeapStepIdx] = useState(0);
  const currentMinHeapPreset = useMemo(
    () => MIN_HEAP_PRESETS[minHeapPresetId] || MIN_HEAP_PRESETS.slide1,
    [minHeapPresetId]
  );
  const minHeapTrace = useMemo(
    () =>
      buildHeapifyTrace(
        "min",
        currentMinHeapPreset.arr,
        currentMinHeapPreset.startIndex
      ),
    [currentMinHeapPreset]
  );

  // Max-Heapify State
  const [maxHeapPresetId, setMaxHeapPresetId] = useState<string>("clrs2");
  const [maxHeapStepIdx, setMaxHeapStepIdx] = useState(0);
  const currentMaxHeapPreset = useMemo(
    () => MAX_HEAP_PRESETS[maxHeapPresetId] || MAX_HEAP_PRESETS.clrs2,
    [maxHeapPresetId]
  );
  const maxHeapTrace = useMemo(
    () =>
      buildHeapifyTrace(
        "max",
        currentMaxHeapPreset.arr,
        currentMaxHeapPreset.startIndex
      ),
    [currentMaxHeapPreset]
  );

  // Build Max / Min Heap State
  const [buildHeapMode, setBuildHeapMode] = useState<BuildHeapMode>("max");
  const [buildHeapPresetId, setBuildHeapPresetId] = useState<string>("clrs10");
  const [buildHeapStepIdx, setBuildHeapStepIdx] = useState(0);
  const currentBuildHeapPreset = useMemo(
    () => BUILD_HEAP_PRESETS[buildHeapPresetId] || BUILD_HEAP_PRESETS.clrs10,
    [buildHeapPresetId]
  );
  const buildHeapCodeLines = useMemo(
    () => getBuildHeapCodeLines(buildHeapMode),
    [buildHeapMode]
  );
  const buildHeapTrace = useMemo(
    () => buildBuildHeapTrace(buildHeapMode, currentBuildHeapPreset.arr),
    [buildHeapMode, currentBuildHeapPreset]
  );

  // Heap Add / Remove Node State
  const [heapOpsMode, setHeapOpsMode] = useState<HeapOpsMode>("max");
  const [heapOpsAction, setHeapOpsAction] = useState<HeapOpsAction>("insert");
  const [heapOpsPresetId, setHeapOpsPresetId] = useState<string>("classic9");
  const [heapOpsInsertKey, setHeapOpsInsertKey] = useState<number>(
    HEAP_OPS_PRESETS.classic9.insertValMax
  );
  const [heapOpsStepIdx, setHeapOpsStepIdx] = useState(0);
  const currentHeapOpsPreset = useMemo(
    () => HEAP_OPS_PRESETS[heapOpsPresetId] || HEAP_OPS_PRESETS.classic9,
    [heapOpsPresetId]
  );
  const heapOpsCodeLines = useMemo(
    () => getHeapOpsCodeLines(heapOpsMode, heapOpsAction),
    [heapOpsMode, heapOpsAction]
  );
  const heapOpsTrace = useMemo(() => {
    const arr =
      heapOpsMode === "max"
        ? currentHeapOpsPreset.maxHeap
        : currentHeapOpsPreset.minHeap;
    return buildHeapOpsTrace(
      heapOpsMode,
      heapOpsAction,
      arr,
      heapOpsInsertKey
    );
  }, [heapOpsMode, heapOpsAction, currentHeapOpsPreset, heapOpsInsertKey]);

  // Priority Queue: Heap-Extract-Max State
  const [extractMaxPresetId, setExtractMaxPresetId] = useState<string>("slide10");
  const [extractMaxStepIdx, setExtractMaxStepIdx] = useState(0);
  const currentExtractMaxPreset = useMemo(
    () => EXTRACT_MAX_PRESETS[extractMaxPresetId] || EXTRACT_MAX_PRESETS.slide10,
    [extractMaxPresetId]
  );
  const extractMaxTrace = useMemo(
    () => buildExtractMaxTrace(currentExtractMaxPreset.arr),
    [currentExtractMaxPreset]
  );

  // Priority Queue: Heap-Increase-Key State
  const [increaseKeyPresetId, setIncreaseKeyPresetId] = useState<string>("slide9");
  const [increaseKeyI, setIncreaseKeyI] = useState<number>(
    INCREASE_KEY_PRESETS.slide9.defaultI
  );
  const [increaseKeyVal, setIncreaseKeyVal] = useState<number>(
    INCREASE_KEY_PRESETS.slide9.defaultKey
  );
  const [increaseKeyStepIdx, setIncreaseKeyStepIdx] = useState(0);
  const currentIncreaseKeyPreset = useMemo(
    () => INCREASE_KEY_PRESETS[increaseKeyPresetId] || INCREASE_KEY_PRESETS.slide9,
    [increaseKeyPresetId]
  );
  const increaseKeyTrace = useMemo(
    () =>
      buildIncreaseKeyTrace(
        currentIncreaseKeyPreset.arr,
        increaseKeyI,
        increaseKeyVal
      ),
    [currentIncreaseKeyPreset, increaseKeyI, increaseKeyVal]
  );

  // Heapsort State
  const [heapsortPresetId, setHeapsortPresetId] = useState<string>("slide10");
  const [heapsortStepIdx, setHeapsortStepIdx] = useState(0);
  const currentHeapsortPreset = useMemo(
    () => HEAPSORT_PRESETS[heapsortPresetId] || HEAPSORT_PRESETS.slide10,
    [heapsortPresetId]
  );
  const heapsortTrace = useMemo(
    () => buildHeapsortTrace(currentHeapsortPreset.arr),
    [currentHeapsortPreset]
  );

  // BST State
  const [bstCaseId, setBstCaseId] = useState<string>("leaf");
  const [bstStepIdx, setBstStepIdx] = useState(0);
  const currentBstCase = useMemo(
    () => BST_CASES.find((c) => c.id === bstCaseId) || BST_CASES[0],
    [bstCaseId]
  );

  // BST Traversal State
  const [bstTraversalMode, setBstTraversalMode] =
    useState<BstTraversalMode>("preorder");
  const [bstTraversalTreeId, setBstTraversalTreeId] =
    useState<BstTraversalTreeId>("balanced");
  const [bstTraversalStepIdx, setBstTraversalStepIdx] = useState(0);
  const bstTraversalTrace = useMemo(
    () => buildBstTraversalTrace(bstTraversalMode, bstTraversalTreeId),
    [bstTraversalMode, bstTraversalTreeId]
  );
  const bstTraversalCodeLines = useMemo(
    () => getBstTraversalCodeLines(bstTraversalMode),
    [bstTraversalMode]
  );
  const bstTraversalCodeTitle = useMemo(
    () => getBstTraversalCodeTitle(bstTraversalMode),
    [bstTraversalMode]
  );

  // Linked List State
  const [llStepIdx, setLlStepIdx] = useState(0);

  // Merge Sort State
  const [msPresetId, setMsPresetId] = useState<string>("classic8");
  const [msStepIdx, setMsStepIdx] = useState(0);
  const msModel = useMemo(
    () => buildDiamondTrace(MS_PRESETS[msPresetId].arr),
    [msPresetId]
  );

  // Insertion Sort State
  const [insertionPresetId, setInsertionPresetId] = useState<string>("clrs6");
  const [insertionStepIdx, setInsertionStepIdx] = useState(0);
  const currentInsertionPreset = useMemo(
    () => INSERTION_PRESETS[insertionPresetId] || INSERTION_PRESETS.clrs6,
    [insertionPresetId]
  );
  const insertionTrace = useMemo(
    () => buildInsertionSortTrace(currentInsertionPreset.arr),
    [currentInsertionPreset]
  );

  // Quick Sort State
  const [quickSortPresetId, setQuickSortPresetId] = useState<string>("clrs8");
  const [quickSortStepIdx, setQuickSortStepIdx] = useState(0);
  const currentQuickSortPreset = useMemo(
    () => QUICK_SORT_PRESETS[quickSortPresetId] || QUICK_SORT_PRESETS.clrs8,
    [quickSortPresetId]
  );
  const quickSortTrace = useMemo(
    () => buildQuickSortTrace(currentQuickSortPreset.arr),
    [currentQuickSortPreset]
  );

  // Matrix Chain Multiplication State
  const [matrixChainPresetId, setMatrixChainPresetId] = useState<string>("compact4");
  const [matrixChainStepIdx, setMatrixChainStepIdx] = useState(0);
  const currentMatrixChainPreset = useMemo(
    () => MATRIX_CHAIN_PRESETS[matrixChainPresetId] || MATRIX_CHAIN_PRESETS.compact4,
    [matrixChainPresetId]
  );
  const matrixChainTrace = useMemo(
    () => buildMatrixChainTrace(currentMatrixChainPreset.p),
    [currentMatrixChainPreset]
  );

  // Longest Common Subsequence State
  const [lcsPresetId, setLcsPresetId] = useState<string>("compact4");
  const [lcsStepIdx, setLcsStepIdx] = useState(0);
  const currentLcsPreset = useMemo(
    () => LCS_PRESETS[lcsPresetId] || LCS_PRESETS.compact4,
    [lcsPresetId]
  );
  const lcsTrace = useMemo(
    () => buildLcsTrace(currentLcsPreset.x, currentLcsPreset.y),
    [currentLcsPreset]
  );

  // Sequence Alignment State
  const [seqAlignPresetId, setSeqAlignPresetId] = useState<string>("compact4");
  const [seqAlignStepIdx, setSeqAlignStepIdx] = useState(0);
  const currentSeqAlignPreset = useMemo(
    () =>
      SEQUENCE_ALIGN_PRESETS[seqAlignPresetId] ||
      SEQUENCE_ALIGN_PRESETS.compact4,
    [seqAlignPresetId]
  );
  const seqAlignTrace = useMemo(
    () =>
      buildSequenceAlignmentTrace(
        currentSeqAlignPreset.x,
        currentSeqAlignPreset.y,
        currentSeqAlignPreset.delta,
        currentSeqAlignPreset.alpha
      ),
    [currentSeqAlignPreset]
  );

  // 0-1 Knapsack State
  const [knapsackPresetId, setKnapsackPresetId] = useState<string>("classic4");
  const [knapsackStepIdx, setKnapsackStepIdx] = useState(0);
  const currentKnapsackPreset = useMemo(
    () => KNAPSACK_PRESETS[knapsackPresetId] || KNAPSACK_PRESETS.classic4,
    [knapsackPresetId]
  );
  const knapsackTrace = useMemo(
    () =>
      buildKnapsackTrace(
        currentKnapsackPreset.items,
        currentKnapsackPreset.capacity
      ),
    [currentKnapsackPreset]
  );

  // Greedy Activity Selection State
  const [activityPresetId, setActivityPresetId] = useState<string>("classic7");
  const [activityStepIdx, setActivityStepIdx] = useState(0);
  const currentActivityPreset = useMemo(
    () => ACTIVITY_PRESETS[activityPresetId] || ACTIVITY_PRESETS.classic7,
    [activityPresetId]
  );
  const activityTrace = useMemo(
    () => buildActivitySelectionTrace(currentActivityPreset.activities),
    [currentActivityPreset]
  );

  // Greedy Dijkstra State
  const [dijkstraPresetId, setDijkstraPresetId] = useState<string>("clrs5");
  const [dijkstraNodes, setDijkstraNodes] = useState<DijkstraNode[]>(() =>
    DIJKSTRA_PRESETS.clrs5.nodes.map((n) => ({ ...n }))
  );
  const [dijkstraEdges, setDijkstraEdges] = useState<DijkstraEdge[]>(() =>
    DIJKSTRA_PRESETS.clrs5.edges.map((e) => ({ ...e }))
  );
  const [dijkstraSourceId, setDijkstraSourceId] = useState<string>(
    DIJKSTRA_PRESETS.clrs5.defaultSource
  );
  const [dijkstraStepIdx, setDijkstraStepIdx] = useState(0);
  const currentDijkstraPreset = useMemo(
    () => DIJKSTRA_PRESETS[dijkstraPresetId] || DIJKSTRA_PRESETS.clrs5,
    [dijkstraPresetId]
  );
  const dijkstraTrace = useMemo(
    () => buildDijkstraTrace(dijkstraNodes, dijkstraEdges, dijkstraSourceId),
    [dijkstraNodes, dijkstraEdges, dijkstraSourceId]
  );

  // Greedy Prim's MST State
  const [primPresetId, setPrimPresetId] = useState<string>("clrs6");
  const [primNodes, setPrimNodes] = useState<PrimNode[]>(() =>
    PRIM_PRESETS.clrs6.nodes.map((n) => ({ ...n }))
  );
  const [primEdges, setPrimEdges] = useState<PrimEdge[]>(() =>
    PRIM_PRESETS.clrs6.edges.map((e) => ({ ...e }))
  );
  const [primRootId, setPrimRootId] = useState<string>(
    PRIM_PRESETS.clrs6.defaultRoot
  );
  const [primStepIdx, setPrimStepIdx] = useState(0);
  const currentPrimPreset = useMemo(
    () => PRIM_PRESETS[primPresetId] || PRIM_PRESETS.clrs6,
    [primPresetId]
  );
  const primTrace = useMemo(
    () => buildPrimTrace(primNodes, primEdges, primRootId),
    [primNodes, primEdges, primRootId]
  );

  // Greedy Kruskal's MST State
  const [kruskalPresetId, setKruskalPresetId] = useState<string>("clrs6");
  const [kruskalNodes, setKruskalNodes] = useState<KruskalNode[]>(() =>
    KRUSKAL_PRESETS.clrs6.nodes.map((n) => ({ ...n }))
  );
  const [kruskalEdges, setKruskalEdges] = useState<KruskalEdge[]>(() =>
    KRUSKAL_PRESETS.clrs6.edges.map((e) => ({ ...e }))
  );
  const [kruskalStepIdx, setKruskalStepIdx] = useState(0);
  const currentKruskalPreset = useMemo(
    () => KRUSKAL_PRESETS[kruskalPresetId] || KRUSKAL_PRESETS.clrs6,
    [kruskalPresetId]
  );
  const kruskalTrace = useMemo(
    () => buildKruskalTrace(kruskalNodes, kruskalEdges),
    [kruskalNodes, kruskalEdges]
  );

  // Counting Sort State
  const [countingPresetId, setCountingPresetId] = useState<string>("clrs8");
  const [countingStepIdx, setCountingStepIdx] = useState(0);
  const currentCountingPreset = useMemo(
    () => COUNTING_SORT_PRESETS[countingPresetId] || COUNTING_SORT_PRESETS.clrs8,
    [countingPresetId]
  );
  const countingTrace = useMemo(
    () => buildCountingSortTrace(currentCountingPreset.arr),
    [currentCountingPreset]
  );

  // Radix Sort State
  const [radixPresetId, setRadixPresetId] = useState<string>("clrs7");
  const [radixStepIdx, setRadixStepIdx] = useState(0);
  const currentRadixPreset = useMemo(
    () => RADIX_SORT_PRESETS[radixPresetId] || RADIX_SORT_PRESETS.clrs7,
    [radixPresetId]
  );
  const radixTrace = useMemo(
    () => buildRadixSortTrace(currentRadixPreset.arr),
    [currentRadixPreset]
  );

  // Bucket Sort State
  const [bucketPresetId, setBucketPresetId] = useState<string>("clrs10");
  const [bucketStepIdx, setBucketStepIdx] = useState(0);
  const currentBucketPreset = useMemo(
    () => BUCKET_SORT_PRESETS[bucketPresetId] || BUCKET_SORT_PRESETS.clrs10,
    [bucketPresetId]
  );
  const bucketTrace = useMemo(
    () => buildBucketSortTrace(currentBucketPreset.arr),
    [currentBucketPreset]
  );

  // Comparison Sort (Decision Tree) State
  const [comparisonPresetId, setComparisonPresetId] = useState<string>("branch3");
  const [comparisonStepIdx, setComparisonStepIdx] = useState(0);
  const currentComparisonPreset = useMemo(
    () => COMPARISON_SORT_PRESETS[comparisonPresetId] || COMPARISON_SORT_PRESETS.branch3,
    [comparisonPresetId]
  );
  const comparisonTrace = useMemo(
    () => buildComparisonSortTrace(currentComparisonPreset.arr),
    [currentComparisonPreset]
  );

  const activeMeta = useMemo(
    () => ALGORITHM_LIST.find((a) => a.id === activeId) || ALGORITHM_LIST[0],
    [activeId]
  );

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Derive unified step state for controls & right panel
  const viewState = useMemo(() => {
    if (activeId === "bfs") {
      const step = bfsTrace.steps[bfsStepIdx] || bfsTrace.steps[0];
      return {
        presetId: bfsPresetId,
        sidebarNoteHtml: null,
        displayStep: `Step ${bfsStepIdx} / ${bfsTrace.steps.length - 1}`,
        activeLines: step.line > 0 && step.line <= 18 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: bfsStepIdx > 0,
        canNext: bfsStepIdx < bfsTrace.steps.length - 1,
        canSkipInit: bfsStepIdx < bfsTrace.mainLoopIdx,
        minPlayDelay: 250,
      };
    }
    if (activeId === "dfs") {
      const step = dfsTrace.steps[dfsStepIdx] || dfsTrace.steps[0];
      return {
        presetId: dfsPresetId,
        sidebarNoteHtml: null,
        displayStep: `Step ${dfsStepIdx} / ${dfsTrace.steps.length - 1}`,
        activeLines: step.line > 0 && step.line <= 17 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: dfsStepIdx > 0,
        canNext: dfsStepIdx < dfsTrace.steps.length - 1,
        canSkipInit: dfsStepIdx < dfsTrace.mainLoopIdx,
        minPlayDelay: 250,
      };
    }
    if (activeId === "min-heapify") {
      const step = minHeapTrace[minHeapStepIdx] || minHeapTrace[0];
      return {
        presetId: minHeapPresetId,
        sidebarNoteHtml: currentMinHeapPreset.note,
        displayStep: `Step ${minHeapStepIdx} / ${minHeapTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 10 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: minHeapStepIdx > 0,
        canNext: minHeapStepIdx < minHeapTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 450,
      };
    }
    if (activeId === "max-heapify") {
      const step = maxHeapTrace[maxHeapStepIdx] || maxHeapTrace[0];
      return {
        presetId: maxHeapPresetId,
        sidebarNoteHtml: currentMaxHeapPreset.note,
        displayStep: `Step ${maxHeapStepIdx} / ${maxHeapTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 10 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: maxHeapStepIdx > 0,
        canNext: maxHeapStepIdx < maxHeapTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 450,
      };
    }
    if (activeId === "build-heap") {
      const step = buildHeapTrace[buildHeapStepIdx] || buildHeapTrace[0];
      return {
        presetId: buildHeapPresetId,
        sidebarNoteHtml: currentBuildHeapPreset.note,
        displayStep: `Step ${buildHeapStepIdx} / ${buildHeapTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 3 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: buildHeapStepIdx > 0,
        canNext: buildHeapStepIdx < buildHeapTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 550,
      };
    }
    if (activeId === "heap-ops") {
      const step = heapOpsTrace[heapOpsStepIdx] || heapOpsTrace[0];
      const maxLine = heapOpsAction === "insert" ? 6 : 5;
      return {
        presetId: heapOpsPresetId,
        sidebarNoteHtml: currentHeapOpsPreset.note,
        displayStep: `Step ${heapOpsStepIdx} / ${heapOpsTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= maxLine ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: heapOpsStepIdx > 0,
        canNext: heapOpsStepIdx < heapOpsTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 550,
      };
    }
    if (activeId === "extract-max") {
      const step = extractMaxTrace[extractMaxStepIdx] || extractMaxTrace[0];
      return {
        presetId: extractMaxPresetId,
        sidebarNoteHtml: currentExtractMaxPreset.note,
        displayStep: `Step ${extractMaxStepIdx} / ${extractMaxTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 7 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: extractMaxStepIdx > 0,
        canNext: extractMaxStepIdx < extractMaxTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 550,
      };
    }
    if (activeId === "increase-key") {
      const step = increaseKeyTrace[increaseKeyStepIdx] || increaseKeyTrace[0];
      return {
        presetId: increaseKeyPresetId,
        sidebarNoteHtml: currentIncreaseKeyPreset.note,
        displayStep: `Step ${increaseKeyStepIdx} / ${increaseKeyTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 6 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: increaseKeyStepIdx > 0,
        canNext: increaseKeyStepIdx < increaseKeyTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 550,
      };
    }
    if (activeId === "heapsort") {
      const step = heapsortTrace[heapsortStepIdx] || heapsortTrace[0];
      return {
        presetId: heapsortPresetId,
        sidebarNoteHtml: currentHeapsortPreset.note,
        displayStep: `Step ${heapsortStepIdx} / ${heapsortTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 5 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: heapsortStepIdx > 0,
        canNext: heapsortStepIdx < heapsortTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 500,
      };
    }
    if (activeId === "bst") {
      const [line, , , text] = currentBstCase.steps[bstStepIdx];
      return {
        presetId: bstCaseId,
        sidebarNoteHtml: currentBstCase.idea,
        displayStep: `Step ${bstStepIdx + 1} / ${currentBstCase.steps.length}`,
        activeLines: line >= 0 ? [line] : [],
        phase: currentBstCase.label,
        explanation: text,
        canBack: bstStepIdx > 0,
        canNext: bstStepIdx < currentBstCase.steps.length - 1,
        canSkipInit: false,
        minPlayDelay: 950,
      };
    }
    if (activeId === "bst-traversal") {
      const step =
        bstTraversalTrace[bstTraversalStepIdx] || bstTraversalTrace[0];
      const preset = BST_TRAVERSAL_PRESETS[bstTraversalMode];
      return {
        presetId: bstTraversalMode,
        sidebarNoteHtml: preset.idea,
        displayStep: `Step ${bstTraversalStepIdx + 1} / ${bstTraversalTrace.length}`,
        activeLines: step.line >= 0 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: bstTraversalStepIdx > 0,
        canNext: bstTraversalStepIdx < bstTraversalTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 550,
      };
    }
    if (activeId === "reverse-ll") {
      const st = LL_STEPS[llStepIdx];
      return {
        presetId: null,
        sidebarNoteHtml: null,
        displayStep: `Step ${llStepIdx + 1} / ${LL_STEPS.length}`,
        activeLines: st.hl,
        phase:
          llStepIdx <= 4
            ? "Going down (Recursion)"
            : "Coming back up (Rewiring)",
        explanation: st.cap,
        canBack: llStepIdx > 0,
        canNext: llStepIdx < LL_STEPS.length - 1,
        canSkipInit: false,
        minPlayDelay: 600,
      };
    }
    if (activeId === "insertion-sort") {
      const step = insertionTrace[insertionStepIdx] || insertionTrace[0];
      return {
        presetId: insertionPresetId,
        sidebarNoteHtml: currentInsertionPreset.note,
        displayStep: `Step ${insertionStepIdx} / ${insertionTrace.length - 1}`,
        activeLines: step.line > 0 && step.line <= 8 ? [step.line] : [],
        phase: step.phase,
        explanation: step.exp,
        canBack: insertionStepIdx > 0,
        canNext: insertionStepIdx < insertionTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 500,
      };
    }
    if (activeId === "quick-sort") {
      const step = quickSortTrace[quickSortStepIdx] || quickSortTrace[0];
      return {
        presetId: quickSortPresetId,
        sidebarNoteHtml: currentQuickSortPreset.note,
        displayStep: `Step ${quickSortStepIdx} / ${quickSortTrace.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: quickSortStepIdx > 0,
        canNext: quickSortStepIdx < quickSortTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 480,
      };
    }
    if (activeId === "matrix-chain") {
      const step = matrixChainTrace[matrixChainStepIdx] || matrixChainTrace[0];
      return {
        presetId: matrixChainPresetId,
        sidebarNoteHtml: currentMatrixChainPreset.note,
        displayStep: `Step ${matrixChainStepIdx} / ${matrixChainTrace.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: matrixChainStepIdx > 0,
        canNext: matrixChainStepIdx < matrixChainTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 600,
      };
    }
    if (activeId === "lcs") {
      const step = lcsTrace[lcsStepIdx] || lcsTrace[0];
      return {
        presetId: lcsPresetId,
        sidebarNoteHtml: currentLcsPreset.note,
        displayStep: `Step ${lcsStepIdx} / ${lcsTrace.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: lcsStepIdx > 0,
        canNext: lcsStepIdx < lcsTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 500,
      };
    }
    if (activeId === "sequence-alignment") {
      const step = seqAlignTrace[seqAlignStepIdx] || seqAlignTrace[0];
      return {
        presetId: seqAlignPresetId,
        sidebarNoteHtml: currentSeqAlignPreset.note,
        displayStep: `Step ${seqAlignStepIdx} / ${seqAlignTrace.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: seqAlignStepIdx > 0,
        canNext: seqAlignStepIdx < seqAlignTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 520,
      };
    }
    if (activeId === "knapsack-01") {
      const step = knapsackTrace[knapsackStepIdx] || knapsackTrace[0];
      return {
        presetId: knapsackPresetId,
        sidebarNoteHtml: currentKnapsackPreset.note,
        displayStep: `Step ${knapsackStepIdx} / ${knapsackTrace.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: knapsackStepIdx > 0,
        canNext: knapsackStepIdx < knapsackTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 480,
      };
    }
    if (activeId === "activity-selection") {
      const step = activityTrace[activityStepIdx] || activityTrace[0];
      return {
        presetId: activityPresetId,
        sidebarNoteHtml: currentActivityPreset.note,
        displayStep: `Step ${activityStepIdx} / ${activityTrace.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: activityStepIdx > 0,
        canNext: activityStepIdx < activityTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 550,
      };
    }
    if (activeId === "dijkstra") {
      const step = dijkstraTrace.steps[dijkstraStepIdx] || dijkstraTrace.steps[0];
      return {
        presetId: dijkstraPresetId,
        sidebarNoteHtml: currentDijkstraPreset.note,
        displayStep: `Step ${dijkstraStepIdx} / ${dijkstraTrace.steps.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: dijkstraStepIdx > 0,
        canNext: dijkstraStepIdx < dijkstraTrace.steps.length - 1,
        canSkipInit: dijkstraStepIdx < dijkstraTrace.mainLoopIdx,
        minPlayDelay: 420,
      };
    }
    if (activeId === "prim-mst") {
      const step = primTrace.steps[primStepIdx] || primTrace.steps[0];
      return {
        presetId: primPresetId,
        sidebarNoteHtml: currentPrimPreset.note,
        displayStep: `Step ${primStepIdx} / ${primTrace.steps.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: primStepIdx > 0,
        canNext: primStepIdx < primTrace.steps.length - 1,
        canSkipInit: primStepIdx < primTrace.mainLoopIdx,
        minPlayDelay: 420,
      };
    }
    if (activeId === "kruskal-mst") {
      const step = kruskalTrace.steps[kruskalStepIdx] || kruskalTrace.steps[0];
      return {
        presetId: kruskalPresetId,
        sidebarNoteHtml: currentKruskalPreset.note,
        displayStep: `Step ${kruskalStepIdx} / ${kruskalTrace.steps.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: kruskalStepIdx > 0,
        canNext: kruskalStepIdx < kruskalTrace.steps.length - 1,
        canSkipInit: kruskalStepIdx < kruskalTrace.mainLoopIdx,
        minPlayDelay: 480,
      };
    }
    if (activeId === "counting-sort") {
      const step = countingTrace.steps[countingStepIdx] || countingTrace.steps[0];
      return {
        presetId: countingPresetId,
        sidebarNoteHtml: currentCountingPreset.note,
        displayStep: `Step ${countingStepIdx} / ${countingTrace.steps.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: countingStepIdx > 0,
        canNext: countingStepIdx < countingTrace.steps.length - 1,
        canSkipInit: false,
        minPlayDelay: 450,
      };
    }
    if (activeId === "radix-sort") {
      const step = radixTrace[radixStepIdx] || radixTrace[0];
      return {
        presetId: radixPresetId,
        sidebarNoteHtml: currentRadixPreset.note,
        displayStep: `Step ${radixStepIdx} / ${radixTrace.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: radixStepIdx > 0,
        canNext: radixStepIdx < radixTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 450,
      };
    }
    if (activeId === "bucket-sort") {
      const step = bucketTrace.steps[bucketStepIdx] || bucketTrace.steps[0];
      return {
        presetId: bucketPresetId,
        sidebarNoteHtml: currentBucketPreset.note,
        displayStep: `Step ${bucketStepIdx} / ${bucketTrace.steps.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: bucketStepIdx > 0,
        canNext: bucketStepIdx < bucketTrace.steps.length - 1,
        canSkipInit: false,
        minPlayDelay: 480,
      };
    }
    if (activeId === "comparison-sort") {
      const step = comparisonTrace[comparisonStepIdx] || comparisonTrace[0];
      return {
        presetId: comparisonPresetId,
        sidebarNoteHtml: currentComparisonPreset.note,
        displayStep: `Step ${comparisonStepIdx} / ${comparisonTrace.length - 1}`,
        activeLines: step.lines,
        phase: step.phase,
        explanation: step.exp,
        canBack: comparisonStepIdx > 0,
        canNext: comparisonStepIdx < comparisonTrace.length - 1,
        canSkipInit: false,
        minPlayDelay: 550,
      };
    }
    // merge-sort
    const st = msModel.trace[msStepIdx];
    return {
      presetId: msPresetId,
      sidebarNoteHtml: null,
      displayStep: `Step ${msStepIdx + 1} / ${msModel.trace.length}`,
      activeLines: st.activeLines,
      phase: st.phase,
      explanation: st.explanation,
      canBack: msStepIdx > 0,
      canNext: msStepIdx < msModel.trace.length - 1,
      canSkipInit: false,
      minPlayDelay: 450,
    };
  }, [
    activeId,
    bfsTrace,
    bfsStepIdx,
    bfsPresetId,
    dfsTrace,
    dfsStepIdx,
    dfsPresetId,
    minHeapTrace,
    minHeapStepIdx,
    minHeapPresetId,
    currentMinHeapPreset,
    maxHeapTrace,
    maxHeapStepIdx,
    maxHeapPresetId,
    currentMaxHeapPreset,
    buildHeapTrace,
    buildHeapStepIdx,
    buildHeapPresetId,
    currentBuildHeapPreset,
    heapOpsTrace,
    heapOpsStepIdx,
    heapOpsPresetId,
    heapOpsAction,
    currentHeapOpsPreset,
    extractMaxTrace,
    extractMaxStepIdx,
    extractMaxPresetId,
    currentExtractMaxPreset,
    increaseKeyTrace,
    increaseKeyStepIdx,
    increaseKeyPresetId,
    currentIncreaseKeyPreset,
    heapsortTrace,
    heapsortStepIdx,
    heapsortPresetId,
    currentHeapsortPreset,
    currentBstCase,
    bstStepIdx,
    bstCaseId,
    llStepIdx,
    insertionTrace,
    insertionStepIdx,
    insertionPresetId,
    currentInsertionPreset,
    quickSortTrace,
    quickSortStepIdx,
    quickSortPresetId,
    currentQuickSortPreset,
    matrixChainTrace,
    matrixChainStepIdx,
    matrixChainPresetId,
    currentMatrixChainPreset,
    lcsTrace,
    lcsStepIdx,
    lcsPresetId,
    currentLcsPreset,
    seqAlignTrace,
    seqAlignStepIdx,
    seqAlignPresetId,
    currentSeqAlignPreset,
    knapsackTrace,
    knapsackStepIdx,
    knapsackPresetId,
    currentKnapsackPreset,
    activityTrace,
    activityStepIdx,
    activityPresetId,
    currentActivityPreset,
    dijkstraTrace,
    dijkstraStepIdx,
    dijkstraPresetId,
    currentDijkstraPreset,
    primTrace,
    primStepIdx,
    primPresetId,
    currentPrimPreset,
    kruskalTrace,
    kruskalStepIdx,
    kruskalPresetId,
    currentKruskalPreset,
    countingTrace,
    countingStepIdx,
    countingPresetId,
    currentCountingPreset,
    radixTrace,
    radixStepIdx,
    radixPresetId,
    currentRadixPreset,
    bucketTrace,
    bucketStepIdx,
    bucketPresetId,
    currentBucketPreset,
    comparisonTrace,
    comparisonStepIdx,
    comparisonPresetId,
    currentComparisonPreset,
    bstTraversalMode,
    bstTraversalTrace,
    bstTraversalStepIdx,
    msModel,
    msStepIdx,
    msPresetId,
  ]);

  const stepForward = useCallback(() => {
    if (activeId === "bfs") {
      if (bfsStepIdx < bfsTrace.steps.length - 1) {
        setBfsStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "dfs") {
      if (dfsStepIdx < dfsTrace.steps.length - 1) {
        setDfsStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "min-heapify") {
      if (minHeapStepIdx < minHeapTrace.length - 1) {
        setMinHeapStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "max-heapify") {
      if (maxHeapStepIdx < maxHeapTrace.length - 1) {
        setMaxHeapStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "build-heap") {
      if (buildHeapStepIdx < buildHeapTrace.length - 1) {
        setBuildHeapStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "heap-ops") {
      if (heapOpsStepIdx < heapOpsTrace.length - 1) {
        setHeapOpsStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "extract-max") {
      if (extractMaxStepIdx < extractMaxTrace.length - 1) {
        setExtractMaxStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "increase-key") {
      if (increaseKeyStepIdx < increaseKeyTrace.length - 1) {
        setIncreaseKeyStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "heapsort") {
      if (heapsortStepIdx < heapsortTrace.length - 1) {
        setHeapsortStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "bst") {
      if (bstStepIdx < currentBstCase.steps.length - 1) {
        setBstStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "bst-traversal") {
      if (bstTraversalStepIdx < bstTraversalTrace.length - 1) {
        setBstTraversalStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "reverse-ll") {
      if (llStepIdx < LL_STEPS.length - 1) {
        setLlStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "insertion-sort") {
      if (insertionStepIdx < insertionTrace.length - 1) {
        setInsertionStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "quick-sort") {
      if (quickSortStepIdx < quickSortTrace.length - 1) {
        setQuickSortStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "matrix-chain") {
      if (matrixChainStepIdx < matrixChainTrace.length - 1) {
        setMatrixChainStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "lcs") {
      if (lcsStepIdx < lcsTrace.length - 1) {
        setLcsStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "sequence-alignment") {
      if (seqAlignStepIdx < seqAlignTrace.length - 1) {
        setSeqAlignStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "knapsack-01") {
      if (knapsackStepIdx < knapsackTrace.length - 1) {
        setKnapsackStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "activity-selection") {
      if (activityStepIdx < activityTrace.length - 1) {
        setActivityStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "dijkstra") {
      if (dijkstraStepIdx < dijkstraTrace.steps.length - 1) {
        setDijkstraStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "prim-mst") {
      if (primStepIdx < primTrace.steps.length - 1) {
        setPrimStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "kruskal-mst") {
      if (kruskalStepIdx < kruskalTrace.steps.length - 1) {
        setKruskalStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "counting-sort") {
      if (countingStepIdx < countingTrace.steps.length - 1) {
        setCountingStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "radix-sort") {
      if (radixStepIdx < radixTrace.length - 1) {
        setRadixStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "bucket-sort") {
      if (bucketStepIdx < bucketTrace.steps.length - 1) {
        setBucketStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (activeId === "comparison-sort") {
      if (comparisonStepIdx < comparisonTrace.length - 1) {
        setComparisonStepIdx((s) => s + 1);
        return true;
      }
      return false;
    }
    if (msStepIdx < msModel.trace.length - 1) {
      setMsStepIdx((s) => s + 1);
      return true;
    }
    return false;
  }, [
    activeId,
    bfsStepIdx,
    bfsTrace.steps.length,
    dfsStepIdx,
    dfsTrace.steps.length,
    minHeapStepIdx,
    minHeapTrace.length,
    maxHeapStepIdx,
    maxHeapTrace.length,
    buildHeapStepIdx,
    buildHeapTrace.length,
    heapOpsStepIdx,
    heapOpsTrace.length,
    extractMaxStepIdx,
    extractMaxTrace.length,
    increaseKeyStepIdx,
    increaseKeyTrace.length,
    heapsortStepIdx,
    heapsortTrace.length,
    bstStepIdx,
    currentBstCase.steps.length,
    bstTraversalStepIdx,
    bstTraversalTrace.length,
    llStepIdx,
    insertionStepIdx,
    insertionTrace.length,
    quickSortStepIdx,
    quickSortTrace.length,
    matrixChainStepIdx,
    matrixChainTrace.length,
    lcsStepIdx,
    lcsTrace.length,
    seqAlignStepIdx,
    seqAlignTrace.length,
    knapsackStepIdx,
    knapsackTrace.length,
    activityStepIdx,
    activityTrace.length,
    dijkstraStepIdx,
    dijkstraTrace.steps.length,
    primStepIdx,
    primTrace.steps.length,
    kruskalStepIdx,
    kruskalTrace.steps.length,
    countingStepIdx,
    countingTrace.steps.length,
    radixStepIdx,
    radixTrace.length,
    bucketStepIdx,
    bucketTrace.steps.length,
    comparisonStepIdx,
    comparisonTrace.length,
    msStepIdx,
    msModel.trace.length,
  ]);

  const stepBack = useCallback(() => {
    if (activeId === "bfs") {
      setBfsStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "dfs") {
      setDfsStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "min-heapify") {
      setMinHeapStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "max-heapify") {
      setMaxHeapStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "build-heap") {
      setBuildHeapStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "heap-ops") {
      setHeapOpsStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "extract-max") {
      setExtractMaxStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "increase-key") {
      setIncreaseKeyStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "heapsort") {
      setHeapsortStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "bst") {
      setBstStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "bst-traversal") {
      setBstTraversalStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "reverse-ll") {
      setLlStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "insertion-sort") {
      setInsertionStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "quick-sort") {
      setQuickSortStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "matrix-chain") {
      setMatrixChainStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "lcs") {
      setLcsStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "sequence-alignment") {
      setSeqAlignStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "knapsack-01") {
      setKnapsackStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "activity-selection") {
      setActivityStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "dijkstra") {
      setDijkstraStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "prim-mst") {
      setPrimStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "kruskal-mst") {
      setKruskalStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "counting-sort") {
      setCountingStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "radix-sort") {
      setRadixStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "bucket-sort") {
      setBucketStepIdx((s) => Math.max(0, s - 1));
    } else if (activeId === "comparison-sort") {
      setComparisonStepIdx((s) => Math.max(0, s - 1));
    } else {
      setMsStepIdx((s) => Math.max(0, s - 1));
    }
  }, [activeId]);

  const resetVisualizer = useCallback(() => {
    if (activeId === "bfs") setBfsStepIdx(0);
    else if (activeId === "dfs") setDfsStepIdx(0);
    else if (activeId === "min-heapify") setMinHeapStepIdx(0);
    else if (activeId === "max-heapify") setMaxHeapStepIdx(0);
    else if (activeId === "build-heap") setBuildHeapStepIdx(0);
    else if (activeId === "heap-ops") setHeapOpsStepIdx(0);
    else if (activeId === "extract-max") setExtractMaxStepIdx(0);
    else if (activeId === "increase-key") setIncreaseKeyStepIdx(0);
    else if (activeId === "heapsort") setHeapsortStepIdx(0);
    else if (activeId === "bst") setBstStepIdx(0);
    else if (activeId === "bst-traversal") setBstTraversalStepIdx(0);
    else if (activeId === "reverse-ll") setLlStepIdx(0);
    else if (activeId === "insertion-sort") setInsertionStepIdx(0);
    else if (activeId === "quick-sort") setQuickSortStepIdx(0);
    else if (activeId === "matrix-chain") setMatrixChainStepIdx(0);
    else if (activeId === "lcs") setLcsStepIdx(0);
    else if (activeId === "sequence-alignment") setSeqAlignStepIdx(0);
    else if (activeId === "knapsack-01") setKnapsackStepIdx(0);
    else if (activeId === "activity-selection") setActivityStepIdx(0);
    else if (activeId === "dijkstra") setDijkstraStepIdx(0);
    else if (activeId === "prim-mst") setPrimStepIdx(0);
    else if (activeId === "kruskal-mst") setKruskalStepIdx(0);
    else if (activeId === "counting-sort") setCountingStepIdx(0);
    else if (activeId === "radix-sort") setRadixStepIdx(0);
    else if (activeId === "bucket-sort") setBucketStepIdx(0);
    else if (activeId === "comparison-sort") setComparisonStepIdx(0);
    else setMsStepIdx(0);
  }, [activeId]);

  const skipInit = useCallback(() => {
    if (activeId === "bfs") {
      setBfsStepIdx(bfsTrace.mainLoopIdx);
    } else if (activeId === "dfs") {
      setDfsStepIdx(dfsTrace.mainLoopIdx);
    } else if (activeId === "dijkstra") {
      setDijkstraStepIdx(dijkstraTrace.mainLoopIdx);
    } else if (activeId === "prim-mst") {
      setPrimStepIdx(primTrace.mainLoopIdx);
    } else if (activeId === "kruskal-mst") {
      setKruskalStepIdx(kruskalTrace.mainLoopIdx);
    }
  }, [
    activeId,
    bfsTrace.mainLoopIdx,
    dfsTrace.mainLoopIdx,
    dijkstraTrace.mainLoopIdx,
    primTrace.mainLoopIdx,
    kruskalTrace.mainLoopIdx,
  ]);

  const selectPreset = useCallback(
    (presetId: string) => {
      stopPlayback();
      if (activeId === "bfs") {
        const p = BFS_PRESETS[presetId];
        setBfsPresetId(presetId);
        setBfsNodes(p.nodes.map((n) => ({ ...n })));
        setBfsEdges(p.edges.map((e) => [...e] as [string, string]));
        setBfsSourceId(p.defaultSource);
        setBfsStepIdx(0);
      } else if (activeId === "dfs") {
        const p = DFS_PRESETS[presetId];
        setDfsPresetId(presetId);
        setDfsNodes(p.nodes.map((n) => ({ ...n })));
        setDfsEdges(p.edges.map((e) => [...e] as [string, string]));
        setDfsDirected(p.directed);
        setDfsStartId(p.defaultStart);
        setDfsStepIdx(0);
      } else if (activeId === "min-heapify") {
        setMinHeapPresetId(presetId);
        setMinHeapStepIdx(0);
      } else if (activeId === "max-heapify") {
        setMaxHeapPresetId(presetId);
        setMaxHeapStepIdx(0);
      } else if (activeId === "build-heap") {
        setBuildHeapPresetId(presetId);
        setBuildHeapStepIdx(0);
      } else if (activeId === "heap-ops") {
        const p = HEAP_OPS_PRESETS[presetId];
        setHeapOpsPresetId(presetId);
        setHeapOpsInsertKey(
          heapOpsMode === "max" ? p.insertValMax : p.insertValMin
        );
        setHeapOpsStepIdx(0);
      } else if (activeId === "extract-max") {
        setExtractMaxPresetId(presetId);
        setExtractMaxStepIdx(0);
      } else if (activeId === "increase-key") {
        const p = INCREASE_KEY_PRESETS[presetId];
        setIncreaseKeyPresetId(presetId);
        setIncreaseKeyI(p.defaultI);
        setIncreaseKeyVal(p.defaultKey);
        setIncreaseKeyStepIdx(0);
      } else if (activeId === "heapsort") {
        setHeapsortPresetId(presetId);
        setHeapsortStepIdx(0);
      } else if (activeId === "bst") {
        setBstCaseId(presetId);
        setBstStepIdx(0);
      } else if (activeId === "bst-traversal") {
        setBstTraversalMode(presetId as BstTraversalMode);
        setBstTraversalStepIdx(0);
      } else if (activeId === "insertion-sort") {
        setInsertionPresetId(presetId);
        setInsertionStepIdx(0);
      } else if (activeId === "quick-sort") {
        setQuickSortPresetId(presetId);
        setQuickSortStepIdx(0);
      } else if (activeId === "matrix-chain") {
        setMatrixChainPresetId(presetId);
        setMatrixChainStepIdx(0);
      } else if (activeId === "lcs") {
        setLcsPresetId(presetId);
        setLcsStepIdx(0);
      } else if (activeId === "sequence-alignment") {
        setSeqAlignPresetId(presetId);
        setSeqAlignStepIdx(0);
      } else if (activeId === "knapsack-01") {
        setKnapsackPresetId(presetId);
        setKnapsackStepIdx(0);
      } else if (activeId === "activity-selection") {
        setActivityPresetId(presetId);
        setActivityStepIdx(0);
      } else if (activeId === "dijkstra") {
        const p = DIJKSTRA_PRESETS[presetId];
        setDijkstraPresetId(presetId);
        setDijkstraNodes(p.nodes.map((n) => ({ ...n })));
        setDijkstraEdges(p.edges.map((e) => ({ ...e })));
        setDijkstraSourceId(p.defaultSource);
        setDijkstraStepIdx(0);
      } else if (activeId === "prim-mst") {
        const p = PRIM_PRESETS[presetId];
        setPrimPresetId(presetId);
        setPrimNodes(p.nodes.map((n) => ({ ...n })));
        setPrimEdges(p.edges.map((e) => ({ ...e })));
        setPrimRootId(p.defaultRoot);
        setPrimStepIdx(0);
      } else if (activeId === "kruskal-mst") {
        const p = KRUSKAL_PRESETS[presetId];
        setKruskalPresetId(presetId);
        setKruskalNodes(p.nodes.map((n) => ({ ...n })));
        setKruskalEdges(p.edges.map((e) => ({ ...e })));
        setKruskalStepIdx(0);
      } else if (activeId === "counting-sort") {
        setCountingPresetId(presetId);
        setCountingStepIdx(0);
      } else if (activeId === "radix-sort") {
        setRadixPresetId(presetId);
        setRadixStepIdx(0);
      } else if (activeId === "bucket-sort") {
        setBucketPresetId(presetId);
        setBucketStepIdx(0);
      } else if (activeId === "comparison-sort") {
        setComparisonPresetId(presetId);
        setComparisonStepIdx(0);
      } else if (activeId === "merge-sort") {
        setMsPresetId(presetId);
        setMsStepIdx(0);
      }
    },
    [activeId, heapOpsMode, stopPlayback]
  );

  // Playback interval
  const stepForwardRef = useRef(stepForward);
  stepForwardRef.current = stepForward;

  useEffect(() => {
    if (!isPlaying) return;
    const delay = Math.max(playDelayMs, viewState.minPlayDelay);
    const timer = window.setInterval(() => {
      const advanced = stepForwardRef.current();
      if (!advanced) {
        setIsPlaying(false);
      }
    }, delay);
    return () => window.clearInterval(timer);
  }, [isPlaying, playDelayMs, viewState.minPlayDelay]);

  const togglePlayback = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (!viewState.canNext) {
      resetVisualizer();
    }
    setIsPlaying(true);
  }, [isPlaying, viewState.canNext, resetVisualizer]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (document.activeElement as HTMLElement | null)?.tagName;
      if (tag && ["INPUT", "SELECT", "TEXTAREA"].includes(tag)) return;

      if (e.code === "Escape") {
        e.preventDefault();
        setGuideOpen((o) => !o);
        return;
      }

      if (activeView !== "visualizer") return;

      if (e.code === "ArrowRight") {
        e.preventDefault();
        stopPlayback();
        stepForward();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        stopPlayback();
        stepBack();
      } else if (e.code === "Space") {
        e.preventDefault();
        togglePlayback();
      } else if (e.code === "KeyR") {
        e.preventDefault();
        stopPlayback();
        resetVisualizer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeView, stopPlayback, stepForward, stepBack, togglePlayback, resetVisualizer]);

  const handleMoveBfsNode = useCallback((id: string, x: number, y: number) => {
    setBfsNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x, y } : n))
    );
  }, []);

  const handleSelectBfsSource = useCallback(
    (id: string) => {
      stopPlayback();
      setBfsSourceId(id);
      setBfsStepIdx(0);
    },
    [stopPlayback]
  );

  const handleMoveDfsNode = useCallback((id: string, x: number, y: number) => {
    setDfsNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x, y } : n))
    );
  }, []);

  const handleSelectDfsStart = useCallback(
    (id: string) => {
      stopPlayback();
      setDfsStartId(id);
      setDfsStepIdx(0);
    },
    [stopPlayback]
  );

  const handleMoveDijkstraNode = useCallback(
    (id: string, x: number, y: number) => {
      setDijkstraNodes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, x, y } : n))
      );
    },
    []
  );

  const handleSelectDijkstraSource = useCallback(
    (id: string) => {
      stopPlayback();
      setDijkstraSourceId(id);
      setDijkstraStepIdx(0);
    },
    [stopPlayback]
  );

  const handleMovePrimNode = useCallback(
    (id: string, x: number, y: number) => {
      setPrimNodes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, x, y } : n))
      );
    },
    []
  );

  const handleSelectPrimRoot = useCallback(
    (id: string) => {
      stopPlayback();
      setPrimRootId(id);
      setPrimStepIdx(0);
    },
    [stopPlayback]
  );

  const handleMoveKruskalNode = useCallback(
    (id: string, x: number, y: number) => {
      setKruskalNodes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, x, y } : n))
      );
    },
    []
  );

  const clearTransitionTimers = useCallback(() => {
    for (const tid of transitionTimersRef.current) {
      window.clearTimeout(tid);
    }
    transitionTimersRef.current = [];
  }, []);

  useEffect(() => clearTransitionTimers, [clearTransitionTimers]);

  const openVisualizer = useCallback(
    (id: VisualizerId, sourceRect?: DOMRect) => {
      stopPlayback();
      clearTransitionTimers();

      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!sourceRect || reduceMotion) {
        setCardTransition(null);
        setActiveId(id);
        setMobileTab("stage");
        setActiveView("visualizer");
        return;
      }

      setCardTransition({ id, rect: sourceRect, phase: "expanding" });

      const t1 = window.setTimeout(() => {
        setActiveId(id);
        setMobileTab("stage");
        setActiveView("visualizer");
        setCardTransition((prev) =>
          prev ? { ...prev, phase: "revealing" } : null
        );
      }, 255);

      const t2 = window.setTimeout(() => {
        setCardTransition(null);
      }, 435);

      transitionTimersRef.current = [t1, t2];
    },
    [stopPlayback, clearTransitionTimers]
  );

  const goHome = useCallback(() => {
    stopPlayback();
    clearTransitionTimers();
    setCardTransition(null);
    setActiveView("home");
  }, [stopPlayback, clearTransitionTimers]);

  const toggleTopic = useCallback((topicId: TopicId) => {
    setExpandedTopicId((prev) => (prev === topicId ? null : topicId));
  }, []);

  return (
    <div
      className="w-screen h-dvh flex flex-col overflow-hidden"
      style={{ background: "var(--bg)", color: "var(--ink)" }}
    >
      <GuideDrawer
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        activeView={activeView}
        activeMeta={activeMeta}
        contextNoteHtml={viewState.sidebarNoteHtml}
      />

      {/* SLIM TOP BAR — FROSTED GLASS ON HOME, CARD-MATCHED ON VISUALIZER */}
      <header
        className={`shrink-0 px-2.5 lg:px-4 flex items-center justify-between gap-2 lg:gap-3 ${
          activeView === "home"
            ? "absolute top-0 inset-x-0 z-20 h-[50px] sm:h-[54px] lg:h-[58px] border-b-[1.5px]"
            : "relative h-[44px] sm:h-[46px] lg:h-[50px] border-b-2 comic-halftone overflow-hidden"
        }`}
        style={{
          backgroundColor:
            activeView === "visualizer"
              ? CARD_ACCENTS[activeId].bg
              : theme === "light"
                ? "rgba(233, 230, 221, 0.72)"
                : "rgba(29, 28, 25, 0.72)",
          borderColor:
            activeView === "visualizer"
              ? "var(--edge)"
              : theme === "light"
                ? "rgba(35, 35, 35, 0.18)"
                : "rgba(220, 215, 203, 0.16)",
          backdropFilter:
            activeView === "home" ? "blur(14px) saturate(150%)" : undefined,
          WebkitBackdropFilter:
            activeView === "home" ? "blur(14px) saturate(150%)" : undefined,
          boxShadow:
            activeView === "home"
              ? theme === "light"
                ? "inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 4px 16px rgba(0, 0, 0, 0.06)"
                : "inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 4px 16px rgba(0, 0, 0, 0.28)"
              : undefined,
        }}
      >
        <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 lg:gap-3 min-w-0">
          {activeView === "visualizer" && (
            <button
              onClick={() => setGuideOpen(true)}
              className="hlb-chip text-xs lg:text-[13px] font-semibold px-2 py-1 sm:px-2.5 lg:px-3 lg:py-1 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              title="Open Algorithm Notes & Formulas (Esc)"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Algo Notes</span>
            </button>
          )}

          {activeView === "visualizer" && (
            <button
              onClick={goHome}
              className="hlb-chip text-[11px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              title="Back to Topics Homepage"
              aria-label="Back to Topics Homepage"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Home</span>
            </button>
          )}

          {activeView === "home" ? (
            <h1 className="comic-brand-box inline-flex items-center gap-2 sm:gap-3 min-w-0 leading-none -rotate-[0.9deg] hover:rotate-0">
              <span className="comic-brand-yellow comic-halftone shrink-0 inline-flex items-center px-2 sm:px-3.5 py-1 sm:py-1.5">
                <span className="comic-brand-unskew inline-flex items-center gap-1.5 sm:gap-2 font-display text-[15px] sm:text-[21px] lg:text-[24px] font-normal uppercase tracking-[0.04em] whitespace-nowrap">
                  <svg
                    viewBox="0 0 20 18"
                    className="hidden sm:block w-[18px] h-[16px] lg:w-[22px] lg:h-[19px] shrink-0"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line x1="10" y1="4" x2="4" y2="14" stroke="#181818" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="10" y1="4" x2="16" y2="14" stroke="#181818" strokeWidth="2.4" strokeLinecap="round" />
                    <circle cx="10" cy="4" r="3" fill="#FF8A1F" stroke="#181818" strokeWidth="2" />
                    <circle cx="4" cy="14" r="2.7" fill="#FFFFFF" stroke="#181818" strokeWidth="1.9" />
                    <circle cx="16" cy="14" r="2.7" fill="#63E2E0" stroke="#181818" strokeWidth="1.9" />
                  </svg>
                  <span>Visual CS</span>
                </span>
              </span>
              <span className="comic-brand-title font-display text-[17px] sm:text-[24px] lg:text-[28px] font-normal uppercase tracking-[0.03em] truncate pr-1">
                Algorithm Visualizer
              </span>
            </h1>
          ) : (
            <h1
              className="flex items-center gap-2 min-w-0 font-display text-[16px] sm:text-[18px] lg:text-[21px] font-normal uppercase tracking-wide leading-none"
              style={{ color: "#181818" }}
            >
              <span
                className="shrink-0 hidden sm:inline-block font-mono-tabular text-[11px] font-bold px-2 py-0.5 border-[1.5px] leading-tight"
                style={{
                  background: "#FFFFFF",
                  color: "#181818",
                  borderColor: "#181818",
                }}
              >
                {activeMeta.tag}
              </span>
              <span className="truncate">{activeMeta.title}</span>
            </h1>
          )}
        </div>

        <div className="relative z-10 flex items-center gap-1.5 lg:gap-2.5 shrink-0">
          {activeView === "visualizer" && activeMeta.presets.length > 0 && (
            <div className="hidden sm:flex landscape:flex items-center gap-1 lg:gap-1.5 max-w-[54vw] lg:max-w-none overflow-x-auto py-0.5 pr-0.5">
              {activeMeta.presets.map((p) => {
                const active = p.id === viewState.presetId;
                return (
                  <button
                    key={p.id}
                    onClick={() => selectPreset(p.id)}
                    className={`${active ? "hlb-chip-active" : "hlb-chip"} text-[10.5px] lg:text-xs px-2.5 py-0.5 lg:px-3 lg:py-1 whitespace-nowrap cursor-pointer`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Theme Switch (Light Warm Paper / Dark Warm Slate) */}
          <button
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            className="hlb-chip h-7 lg:h-8 px-2 lg:px-2.5 shrink-0 inline-flex items-center justify-center gap-1.5 cursor-pointer text-[11px] font-semibold"
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? (
              <Moon className="w-3.5 h-3.5" />
            ) : (
              <Sun className="w-3.5 h-3.5" />
            )}
            {activeView === "home" && (
              <span className="hidden sm:inline capitalize">
                {theme === "light" ? "Dark" : "Light"}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* MOBILE-ONLY PRESET STRIP (keeps top header uncluttered on <640px portrait) */}
      {activeView === "visualizer" && activeMeta.presets.length > 0 && (
        <div
          className="sm:hidden landscape:hidden shrink-0 border-b-2 px-2 py-1 flex items-center gap-1.5 overflow-x-auto"
          style={{ background: "var(--bg)", borderColor: "var(--edge)" }}
        >
          {activeMeta.presets.map((p) => {
            const active = p.id === viewState.presetId;
            return (
              <button
                key={`m-${p.id}`}
                onClick={() => selectPreset(p.id)}
                className={`${active ? "hlb-chip-active" : "hlb-chip"} text-[11px] px-2.5 py-0.5 whitespace-nowrap cursor-pointer`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      )}

      {activeView === "home" ? (
        <HomePage
          topics={TOPIC_LIST}
          items={ALGORITHM_LIST}
          expandedTopicId={expandedTopicId}
          onToggleTopic={toggleTopic}
          onSelectAlgorithm={openVisualizer}
        />
      ) : (
        /* WORKSPACE: SIDE-BY-SIDE ON HORIZONTAL (LANDSCAPE) SCREENS, TABBED STAGE/CODE ON SMALL PORTRAIT MOBILE */
        <main
          key={`visualizer-${activeId}`}
          className="visualizer-enter flex-1 min-h-0 flex flex-col landscape:grid landscape:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-1.5 sm:gap-2 lg:gap-3 p-1.5 sm:p-2 lg:p-3"
        >
          {/* MOBILE-ONLY STAGE / PSEUDOCODE TAB BAR */}
          <div
            className="sm:hidden landscape:hidden shrink-0 grid grid-cols-2 gap-1.5"
            role="tablist"
            aria-label="Mobile workspace view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "stage"}
              onClick={() => setMobileTab("stage")}
              className={`${mobileTab === "stage" ? "hlb-chip-active" : "hlb-chip"} text-xs font-bold py-1 px-2.5 flex items-center justify-center gap-1.5 cursor-pointer`}
            >
              <span>Visual Stage</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "code"}
              onClick={() => setMobileTab("code")}
              className={`${mobileTab === "code" ? "hlb-chip-active" : "hlb-chip"} text-xs font-bold py-1 px-2.5 flex items-center justify-center gap-1.5 cursor-pointer`}
            >
              <span>Pseudocode</span>
              {viewState.activeLines.length > 0 && (
                <span
                  className="font-mono-tabular text-[10px] font-bold px-1.5 rounded border"
                  style={{
                    background: "var(--surface)",
                    color: "var(--ink)",
                    borderColor: "var(--edge)",
                  }}
                >
                  L{viewState.activeLines[0]}
                </span>
              )}
            </button>
          </div>

        {/* LEFT / TOP COLUMN: INTERACTIVE STAGE + PLAYBACK CONTROLS */}
        <div
          className={`flex flex-col gap-1.5 sm:gap-2 lg:gap-2.5 min-h-0 min-w-0 ${
            mobileTab === "stage" ? "flex-1" : "shrink-0"
          } sm:flex-[1.25] landscape:flex-none`}
        >
          <section
            className={`${
              mobileTab === "stage" ? "flex" : "hidden sm:flex landscape:flex"
            } hlb-card flex-1 min-h-0 relative stage-grid-bg flex-col overflow-hidden select-none`}
          >
            {activeId === "bfs" && (
              <BfsStage
                nodes={bfsNodes}
                edges={bfsEdges}
                step={bfsTrace.steps[bfsStepIdx] || bfsTrace.steps[0]}
                sourceId={bfsSourceId}
                onMoveNode={handleMoveBfsNode}
                onSelectSource={handleSelectBfsSource}
              />
            )}
            {activeId === "dfs" && (
              <DfsStage
                nodes={dfsNodes}
                edges={dfsEdges}
                directed={dfsDirected}
                step={dfsTrace.steps[dfsStepIdx] || dfsTrace.steps[0]}
                startId={dfsStartId}
                onMoveNode={handleMoveDfsNode}
                onSelectStart={handleSelectDfsStart}
              />
            )}
            {activeId === "min-heapify" && (
              <HeapStage
                mode="min"
                step={minHeapTrace[minHeapStepIdx] || minHeapTrace[0]}
              />
            )}
            {activeId === "max-heapify" && (
              <HeapStage
                mode="max"
                step={maxHeapTrace[maxHeapStepIdx] || maxHeapTrace[0]}
              />
            )}
            {activeId === "build-heap" && (
              <BuildHeapStage
                mode={buildHeapMode}
                step={buildHeapTrace[buildHeapStepIdx] || buildHeapTrace[0]}
                onChangeMode={(nextMode) => {
                  stopPlayback();
                  setBuildHeapMode(nextMode);
                  setBuildHeapStepIdx(0);
                }}
              />
            )}
            {activeId === "heap-ops" && (
              <HeapOpsStage
                mode={heapOpsMode}
                action={heapOpsAction}
                insertKey={heapOpsInsertKey}
                step={heapOpsTrace[heapOpsStepIdx] || heapOpsTrace[0]}
                onChangeMode={(nextMode) => {
                  stopPlayback();
                  setHeapOpsMode(nextMode);
                  setHeapOpsInsertKey(
                    nextMode === "max"
                      ? currentHeapOpsPreset.insertValMax
                      : currentHeapOpsPreset.insertValMin
                  );
                  setHeapOpsStepIdx(0);
                }}
                onChangeAction={(nextAction) => {
                  stopPlayback();
                  setHeapOpsAction(nextAction);
                  setHeapOpsStepIdx(0);
                }}
                onChangeInsertKey={(val) => {
                  stopPlayback();
                  setHeapOpsInsertKey(val);
                  setHeapOpsStepIdx(0);
                }}
              />
            )}
            {activeId === "extract-max" && (
              <PriorityQueueStage
                kind="extract-max"
                step={extractMaxTrace[extractMaxStepIdx] || extractMaxTrace[0]}
              />
            )}
            {activeId === "increase-key" && (
              <PriorityQueueStage
                kind="increase-key"
                step={increaseKeyTrace[increaseKeyStepIdx] || increaseKeyTrace[0]}
                selectedI={increaseKeyI}
                selectedKey={increaseKeyVal}
                onChangeI={(nextI) => {
                  stopPlayback();
                  setIncreaseKeyI(nextI);
                  setIncreaseKeyStepIdx(0);
                }}
                onChangeKey={(nextKey) => {
                  stopPlayback();
                  setIncreaseKeyVal(nextKey);
                  setIncreaseKeyStepIdx(0);
                }}
              />
            )}
            {activeId === "heapsort" && (
              <HeapsortStage
                step={heapsortTrace[heapsortStepIdx] || heapsortTrace[0]}
              />
            )}
            {activeId === "bst" && (
              <BstStage bstCase={currentBstCase} stepIdx={bstStepIdx} />
            )}
            {activeId === "bst-traversal" && (
              <BstTraversalStage
                mode={bstTraversalMode}
                treeId={bstTraversalTreeId}
                step={
                  bstTraversalTrace[bstTraversalStepIdx] ||
                  bstTraversalTrace[0]
                }
                onChangeTree={(nextTreeId) => {
                  stopPlayback();
                  setBstTraversalTreeId(nextTreeId);
                  setBstTraversalStepIdx(0);
                }}
              />
            )}
            {activeId === "reverse-ll" && (
              <LinkedListStage stepIdx={llStepIdx} />
            )}
            {activeId === "merge-sort" && (
              <MergeSortStage model={msModel} stepIdx={msStepIdx} />
            )}
            {activeId === "insertion-sort" && (
              <InsertionSortStage
                step={insertionTrace[insertionStepIdx] || insertionTrace[0]}
              />
            )}
            {activeId === "quick-sort" && (
              <QuickSortStage
                step={quickSortTrace[quickSortStepIdx] || quickSortTrace[0]}
              />
            )}
            {activeId === "matrix-chain" && (
              <MatrixChainStage
                step={matrixChainTrace[matrixChainStepIdx] || matrixChainTrace[0]}
              />
            )}
            {activeId === "lcs" && (
              <LcsStage step={lcsTrace[lcsStepIdx] || lcsTrace[0]} />
            )}
            {activeId === "sequence-alignment" && (
              <SequenceAlignmentStage
                step={seqAlignTrace[seqAlignStepIdx] || seqAlignTrace[0]}
              />
            )}
            {activeId === "knapsack-01" && (
              <KnapsackStage
                step={knapsackTrace[knapsackStepIdx] || knapsackTrace[0]}
              />
            )}
            {activeId === "activity-selection" && (
              <ActivitySelectionStage
                step={activityTrace[activityStepIdx] || activityTrace[0]}
              />
            )}
            {activeId === "dijkstra" && (
              <DijkstraStage
                nodes={dijkstraNodes}
                edges={dijkstraEdges}
                step={
                  dijkstraTrace.steps[dijkstraStepIdx] ||
                  dijkstraTrace.steps[0]
                }
                sourceId={dijkstraSourceId}
                onMoveNode={handleMoveDijkstraNode}
                onSelectSource={handleSelectDijkstraSource}
              />
            )}
            {activeId === "prim-mst" && (
              <PrimStage
                nodes={primNodes}
                edges={primEdges}
                step={primTrace.steps[primStepIdx] || primTrace.steps[0]}
                rootId={primRootId}
                onMoveNode={handleMovePrimNode}
                onSelectRoot={handleSelectPrimRoot}
              />
            )}
            {activeId === "kruskal-mst" && (
              <KruskalStage
                nodes={kruskalNodes}
                edges={kruskalEdges}
                step={
                  kruskalTrace.steps[kruskalStepIdx] || kruskalTrace.steps[0]
                }
                onMoveNode={handleMoveKruskalNode}
              />
            )}
            {activeId === "counting-sort" && (
              <CountingSortStage
                step={
                  countingTrace.steps[countingStepIdx] || countingTrace.steps[0]
                }
              />
            )}
            {activeId === "radix-sort" && (
              <RadixSortStage
                step={radixTrace[radixStepIdx] || radixTrace[0]}
              />
            )}
            {activeId === "bucket-sort" && (
              <BucketSortStage
                step={bucketTrace.steps[bucketStepIdx] || bucketTrace.steps[0]}
              />
            )}
            {activeId === "comparison-sort" && (
              <ComparisonSortStage
                step={comparisonTrace[comparisonStepIdx] || comparisonTrace[0]}
              />
            )}
          </section>

          {/* PLAYBACK CONTROLS BAR */}
          <section className="hlb-card-sm shrink-0 flex items-center justify-between gap-1 lg:gap-2 px-2 py-1.5 sm:px-2.5 lg:px-3 lg:py-2 flex-nowrap">
            <div className="flex items-center gap-1 lg:gap-1.5 shrink-0">
              <button
                onClick={() => {
                  stopPlayback();
                  stepBack();
                }}
                disabled={!viewState.canBack}
                className="hlb-chip text-[11px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:shadow-none"
                title="Previous Step (Left Arrow)"
                aria-label="Previous Step"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back</span>
              </button>

              <button
                onClick={togglePlayback}
                className="hlb-chip-active text-[11px] lg:text-xs font-bold px-2.5 py-1 lg:px-3.5 lg:py-1 inline-flex items-center gap-1 lg:gap-1.5 whitespace-nowrap cursor-pointer"
                title="Play / Pause (Space)"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  stopPlayback();
                  stepForward();
                }}
                disabled={!viewState.canNext}
                className="hlb-chip text-[11px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:shadow-none"
                title="Next Step (Right Arrow)"
                aria-label="Next Step"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              {activeMeta.hasSkipInit && (
                <button
                  onClick={() => {
                    stopPlayback();
                    skipInit();
                  }}
                  disabled={!viewState.canSkipInit}
                  className="hlb-chip text-[10.5px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:shadow-none"
                  title="Jump directly to main while loop"
                >
                  <FastForward className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                  <span className="sm:hidden">Skip</span>
                  <span className="hidden sm:inline">Skip Init</span>
                </button>
              )}

              <button
                onClick={() => {
                  stopPlayback();
                  resetVisualizer();
                }}
                className="hlb-chip text-[11px] lg:text-xs font-semibold px-2 py-1 lg:px-2.5 lg:py-1 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                title="Reset (R)"
                aria-label="Reset"
              >
                <RotateCcw className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>

            <div
              className="flex items-center gap-1.5 sm:gap-2 lg:gap-3 text-[10.5px] lg:text-xs font-mono-tabular min-w-0"
              style={{ color: "var(--soft)" }}
            >
              <button
                type="button"
                onClick={() =>
                  setPlayDelayMs((d) =>
                    d <= 450 ? 1100 : d <= 750 ? 400 : 700
                  )
                }
                className="sm:hidden landscape:hidden hlb-chip text-[10px] font-bold px-1.5 py-0.5 whitespace-nowrap cursor-pointer"
                title="Cycle playback speed"
              >
                {playDelayMs <= 450 ? "1.5×" : playDelayMs >= 950 ? "0.6×" : "1×"}
              </button>
              <label className="hidden sm:flex landscape:flex items-center gap-1 lg:gap-2 cursor-pointer">
                <span>Speed</span>
                <input
                  type="range"
                  min={250}
                  max={1500}
                  step={50}
                  value={playDelayMs}
                  onChange={(e) => setPlayDelayMs(Number(e.target.value))}
                  className="w-[60px] lg:w-[72px] cursor-pointer"
                  style={{ accentColor: "var(--blue)" }}
                  aria-label="Playback delay in milliseconds"
                />
                <span className="text-[11px] w-11">
                  {playDelayMs}ms
                </span>
              </label>

              <span
                className="font-bold sm:min-w-[82px] lg:min-w-[88px] text-right whitespace-nowrap"
                style={{ color: "var(--ink)" }}
              >
                <span className="sm:hidden">
                  {viewState.displayStep.replace("Step ", "")}
                </span>
                <span className="hidden sm:inline">{viewState.displayStep}</span>
              </span>
            </div>
          </section>
        </div>

        {/* RIGHT / BOTTOM COLUMN: PSEUDOCODE + STEP EXPLANATION */}
        <div
          className={`flex flex-col gap-1.5 sm:gap-2 lg:gap-2.5 min-h-0 min-w-0 ${
            mobileTab === "code" ? "flex-1" : "shrink-0"
          } sm:flex-1 landscape:flex-none`}
        >
          <PseudocodePanel
            className={mobileTab === "code" ? "flex" : "hidden sm:flex landscape:flex"}
            title={
              activeId === "build-heap"
                ? buildHeapMode === "max"
                  ? "CLRS BUILD-MAX-HEAP(A)"
                  : "CLRS BUILD-MIN-HEAP(A)"
                : activeId === "heap-ops"
                  ? heapOpsAction === "insert"
                    ? `HEAP-INSERT(A, ${heapOpsInsertKey})`
                    : heapOpsMode === "max"
                      ? "HEAP-EXTRACT-MAX(A)"
                      : "HEAP-EXTRACT-MIN(A)"
                  : activeId === "bst-traversal"
                    ? bstTraversalCodeTitle
                    : activeMeta.codeTitle
            }
            subtitle={
              activeId === "heap-ops"
                ? heapOpsAction === "insert"
                  ? "6 Lines · Bubble Up"
                  : "5 Lines · Sift Down"
                : activeMeta.codeSub
            }
            codeLines={
              activeId === "build-heap"
                ? buildHeapCodeLines
                : activeId === "heap-ops"
                  ? heapOpsCodeLines
                  : activeId === "bst-traversal"
                    ? bstTraversalCodeLines
                    : activeMeta.codeLines
            }
            activeLines={viewState.activeLines}
          />

          <section
            aria-live="polite"
            className="hlb-card-sm shrink-0 min-h-[54px] max-h-[96px] sm:min-h-[60px] sm:max-h-[104px] lg:min-h-[92px] lg:max-h-[156px] overflow-y-auto px-2.5 py-1.5 sm:py-2 lg:px-3.5 lg:py-2.5 text-[12px] lg:text-[13.5px] leading-snug lg:leading-relaxed flex flex-col justify-start gap-0.5 lg:gap-1"
            style={{
              background: "var(--paper)",
              color: "var(--ink)",
            }}
          >
            {viewState.phase && (
              <div
                className="font-mono-tabular text-[10px] lg:text-[11px] font-bold uppercase tracking-wider shrink-0"
                style={{ color: "var(--soft)" }}
              >
                {viewState.phase}
              </div>
            )}
            <div
              className="explanation-rich my-auto"
              dangerouslySetInnerHTML={{ __html: viewState.explanation }}
            />
          </section>
        </div>
      </main>
      )}

      {cardTransition && (() => {
        const meta = ALGORITHM_LIST.find((a) => a.id === cardTransition.id);
        if (!meta) return null;
        return (
          <CardZoomTransition
            key={`zoom-${cardTransition.id}`}
            meta={meta}
            accentBg={CARD_ACCENTS[cardTransition.id].bg}
            sourceRect={cardTransition.rect}
            phase={cardTransition.phase}
          />
        );
      })()}
    </div>
  );
}
