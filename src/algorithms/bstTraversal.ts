import { CodeLine, PresetOption } from "./types";

export type BstTraversalMode = "preorder" | "inorder" | "postorder";
export type BstTraversalTreeId = "balanced" | "mixed";

export interface BstTraversalNode {
  id: string;
  key: number;
  left: string | null;
  right: string | null;
  x: number;
  y: number;
}

export interface BstTraversalTreeDef {
  id: BstTraversalTreeId;
  label: string;
  rootId: string;
  nodes: Record<string, BstTraversalNode>;
  order: string[];
}

export interface BstTraversalCallFrame {
  nodeId: string | null;
  label: string;
  stage: "enter" | "left" | "visit" | "right" | "nil";
}

export interface BstTraversalStep {
  line: number;
  phase: string;
  exp: string;
  currentId: string | null;
  justVisitedId: string | null;
  visitedOrder: Record<string, number>;
  output: number[];
  callStack: BstTraversalCallFrame[];
  activeEdge: [string, string] | null;
  nilHint: { parentId: string; side: "left" | "right" } | null;
  traversedEdges: [string, string][];
}

export const BST_PREORDER_CODE_LINES: CodeLine[] = [
  {
    num: 0,
    html: `<strong>PREORDER-WALK(x)</strong> <span class="code-line-comment">// N &rarr; L &rarr; R</span>`,
  },
  { num: 1, html: `<span class="code-line-kw">if</span> x != NIL` },
  { num: 2, html: `    visit(x.key)` },
  { num: 3, html: `    PREORDER-WALK(x.left)` },
  { num: 4, html: `    PREORDER-WALK(x.right)` },
];

export const BST_INORDER_CODE_LINES: CodeLine[] = [
  {
    num: 0,
    html: `<strong>INORDER-WALK(x)</strong> <span class="code-line-comment">// L &rarr; N &rarr; R</span>`,
  },
  { num: 1, html: `<span class="code-line-kw">if</span> x != NIL` },
  { num: 2, html: `    INORDER-WALK(x.left)` },
  { num: 3, html: `    visit(x.key)` },
  { num: 4, html: `    INORDER-WALK(x.right)` },
];

export const BST_POSTORDER_CODE_LINES: CodeLine[] = [
  {
    num: 0,
    html: `<strong>POSTORDER-WALK(x)</strong> <span class="code-line-comment">// L &rarr; R &rarr; N</span>`,
  },
  { num: 1, html: `<span class="code-line-kw">if</span> x != NIL` },
  { num: 2, html: `    POSTORDER-WALK(x.left)` },
  { num: 3, html: `    POSTORDER-WALK(x.right)` },
  { num: 4, html: `    visit(x.key)` },
];

export function getBstTraversalCodeLines(mode: BstTraversalMode): CodeLine[] {
  if (mode === "preorder") return BST_PREORDER_CODE_LINES;
  if (mode === "inorder") return BST_INORDER_CODE_LINES;
  return BST_POSTORDER_CODE_LINES;
}

export function getBstTraversalCodeTitle(mode: BstTraversalMode): string {
  if (mode === "preorder") return "PREORDER-WALK(x)";
  if (mode === "inorder") return "INORDER-WALK(x)";
  return "POSTORDER-WALK(x)";
}

export const BST_TRAVERSAL_PRESETS: Record<
  BstTraversalMode,
  {
    id: BstTraversalMode;
    label: string;
    shortOrder: string;
    fnName: string;
    idea: string;
  }
> = {
  preorder: {
    id: "preorder",
    label: "Pre-order (N-L-R)",
    shortOrder: "Node → Left → Right",
    fnName: "PREORDER-WALK",
    idea: "<b>Pre-order (N-L-R):</b> Visit the node <b>first</b>, then recurse left, then recurse right. Ideal for cloning or prefix-serializing a BST.",
  },
  inorder: {
    id: "inorder",
    label: "In-order (L-N-R)",
    shortOrder: "Left → Node → Right",
    fnName: "INORDER-WALK",
    idea: "<b>In-order (L-N-R):</b> Recurse left, visit the node, then recurse right. Because left &lt; node &lt; right in a BST, the output is always <b>sorted ascending</b>.",
  },
  postorder: {
    id: "postorder",
    label: "Post-order (L-R-N)",
    shortOrder: "Left → Right → Node",
    fnName: "POSTORDER-WALK",
    idea: "<b>Post-order (L-R-N):</b> Recurse left and right <b>before</b> visiting the node. Both subtrees finish before their parent is processed.",
  },
};

export const BST_TRAVERSAL_PRESET_LIST: PresetOption[] = [
  { id: "preorder", label: BST_TRAVERSAL_PRESETS.preorder.label },
  { id: "inorder", label: BST_TRAVERSAL_PRESETS.inorder.label },
  { id: "postorder", label: BST_TRAVERSAL_PRESETS.postorder.label },
];

export const BST_TRAVERSAL_TREES: Record<BstTraversalTreeId, BstTraversalTreeDef> = {
  balanced: {
    id: "balanced",
    label: "Balanced (7)",
    rootId: "n8",
    order: ["n8", "n4", "n12", "n2", "n6", "n10", "n14"],
    nodes: {
      n8: { id: "n8", key: 8, left: "n4", right: "n12", x: 320, y: 46 },
      n4: { id: "n4", key: 4, left: "n2", right: "n6", x: 175, y: 132 },
      n12: { id: "n12", key: 12, left: "n10", right: "n14", x: 465, y: 132 },
      n2: { id: "n2", key: 2, left: null, right: null, x: 105, y: 222 },
      n6: { id: "n6", key: 6, left: null, right: null, x: 245, y: 222 },
      n10: { id: "n10", key: 10, left: null, right: null, x: 395, y: 222 },
      n14: { id: "n14", key: 14, left: null, right: null, x: 535, y: 222 },
    },
  },
  mixed: {
    id: "mixed",
    label: "Asymmetric (7)",
    rootId: "m10",
    order: ["m10", "m5", "m15", "m2", "m7", "m12", "m3"],
    nodes: {
      m10: { id: "m10", key: 10, left: "m5", right: "m15", x: 330, y: 38 },
      m5: { id: "m5", key: 5, left: "m2", right: "m7", x: 195, y: 112 },
      m15: { id: "m15", key: 15, left: "m12", right: null, x: 465, y: 112 },
      m2: { id: "m2", key: 2, left: null, right: "m3", x: 120, y: 184 },
      m7: { id: "m7", key: 7, left: null, right: null, x: 265, y: 184 },
      m12: { id: "m12", key: 12, left: null, right: null, x: 400, y: 184 },
      m3: { id: "m3", key: 3, left: null, right: null, x: 175, y: 254 },
    },
  },
};

export function buildBstTraversalTrace(
  mode: BstTraversalMode,
  treeId: BstTraversalTreeId
): BstTraversalStep[] {
  const tree = BST_TRAVERSAL_TREES[treeId];
  const preset = BST_TRAVERSAL_PRESETS[mode];
  const steps: BstTraversalStep[] = [];

  const visitedOrder: Record<string, number> = {};
  const output: number[] = [];
  const callStack: BstTraversalCallFrame[] = [];
  const traversedEdges: [string, string][] = [];

  const cloneStack = (): BstTraversalCallFrame[] =>
    callStack.map((f) => ({ ...f }));
  const cloneEdges = (): [string, string][] =>
    traversedEdges.map(([u, v]) => [u, v]);

  const root = tree.nodes[tree.rootId];
  steps.push({
    line: 0,
    phase: `${preset.label} · Start`,
    exp: `Start <b>${preset.fnName}(${root.key})</b> at the root. Order: <b>${preset.shortOrder}</b>.`,
    currentId: root.id,
    justVisitedId: null,
    visitedOrder: { ...visitedOrder },
    output: [...output],
    callStack: cloneStack(),
    activeEdge: null,
    nilHint: null,
    traversedEdges: cloneEdges(),
  });

  const lineVisit = mode === "preorder" ? 2 : mode === "inorder" ? 3 : 4;
  const lineLeft = mode === "preorder" ? 3 : 2;
  const lineRight = mode === "postorder" ? 3 : 4;

  const walkChild = (parent: BstTraversalNode, side: "left" | "right") => {
    const childId = side === "left" ? parent.left : parent.right;
    const lineNum = side === "left" ? lineLeft : lineRight;
    const dirLabel = side === "left" ? "left" : "right";
    const callExpr = `${preset.fnName}(${parent.key}.${dirLabel})`;

    callStack[callStack.length - 1].stage = side;

    if (!childId) {
      steps.push({
        line: lineNum,
        phase: `${preset.label} · Base Case`,
        exp: `Call <b>${callExpr}</b>: <code>${parent.key}.${dirLabel}</code> is <b>NIL</b>, so <code>if x != NIL</code> is false and the call returns immediately.`,
        currentId: parent.id,
        justVisitedId: null,
        visitedOrder: { ...visitedOrder },
        output: [...output],
        callStack: [
          ...cloneStack(),
          { nodeId: null, label: "NIL", stage: "nil" },
        ],
        activeEdge: null,
        nilHint: { parentId: parent.id, side },
        traversedEdges: cloneEdges(),
      });
      return;
    }

    const child = tree.nodes[childId];
    traversedEdges.push([parent.id, child.id]);
    steps.push({
      line: lineNum,
      phase: `${preset.label} · Descend ${side === "left" ? "Left" : "Right"}`,
      exp: `Call <b>${callExpr}</b> &rarr; follow ${dirLabel} link from <b>${parent.key}</b> to <b>${child.key}</b>.`,
      currentId: parent.id,
      justVisitedId: null,
      visitedOrder: { ...visitedOrder },
      output: [...output],
      callStack: cloneStack(),
      activeEdge: [parent.id, child.id],
      nilHint: null,
      traversedEdges: cloneEdges(),
    });

    walk(childId);
  };

  const visitNode = (node: BstTraversalNode) => {
    callStack[callStack.length - 1].stage = "visit";
    output.push(node.key);
    visitedOrder[node.id] = output.length;

    const note =
      mode === "inorder" && output.length > 1
        ? ` Notice the sorted BST output: [${output.join(", ")}].`
        : "";

    steps.push({
      line: lineVisit,
      phase: `${preset.label} · Visit #${output.length}`,
      exp: `<b>visit(${node.key})</b> &rarr; record <b>${node.key}</b> as visit <b>#${output.length}</b>.${note}`,
      currentId: node.id,
      justVisitedId: node.id,
      visitedOrder: { ...visitedOrder },
      output: [...output],
      callStack: cloneStack(),
      activeEdge: null,
      nilHint: null,
      traversedEdges: cloneEdges(),
    });
  };

  const walk = (nodeId: string) => {
    const node = tree.nodes[nodeId];
    callStack.push({ nodeId: node.id, label: String(node.key), stage: "enter" });

    steps.push({
      line: 1,
      phase: `${preset.label} · Enter ${node.key}`,
      exp: `Check <code>x != NIL</code> at node <b>${node.key}</b>: <b>true</b>, so run ${preset.shortOrder}.`,
      currentId: node.id,
      justVisitedId: null,
      visitedOrder: { ...visitedOrder },
      output: [...output],
      callStack: cloneStack(),
      activeEdge: null,
      nilHint: null,
      traversedEdges: cloneEdges(),
    });

    if (mode === "preorder") {
      visitNode(node);
      walkChild(node, "left");
      walkChild(node, "right");
    } else if (mode === "inorder") {
      walkChild(node, "left");
      visitNode(node);
      walkChild(node, "right");
    } else {
      walkChild(node, "left");
      walkChild(node, "right");
      visitNode(node);
    }

    callStack.pop();
  };

  walk(tree.rootId);

  steps.push({
    line: -1,
    phase: `${preset.label} · Complete`,
    exp: `<b>Done!</b> Visited all ${output.length} nodes in <b>${preset.label}</b> order: <b>[${output.join(", ")}]</b>.`,
    currentId: null,
    justVisitedId: null,
    visitedOrder: { ...visitedOrder },
    output: [...output],
    callStack: [],
    activeEdge: null,
    nilHint: null,
    traversedEdges: cloneEdges(),
  });

  return steps;
}
