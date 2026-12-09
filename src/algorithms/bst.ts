import { CodeLine, PresetOption } from "./types";

export type BstPosMap = Record<string, [number, number]>;
export type BstEdge = [string, string] | [string, string, string];
export type BstStepTuple = [number, BstPosMap, BstEdge[], string];

export interface BstCase {
  id: string;
  label: string;
  idea: string;
  steps: BstStepTuple[];
}

export const BST_CODE_LINES: CodeLine[] = [
  { num: 0, html: `<strong>TREE_DELETE(T, u)</strong>` },
  { num: 1, html: `<span class="code-line-kw">if</span> u-&gt;left == NULL` },
  { num: 2, html: `    TRANSPLANT(T, u, u-&gt;right)` },
  { num: 3, html: `<span class="code-line-kw">elseif</span> u-&gt;right == NULL` },
  { num: 4, html: `    TRANSPLANT(T, u, u-&gt;left)` },
  { num: 5, html: `<span class="code-line-kw">else</span> y = TREE_MINIMUM(u-&gt;right)` },
  { num: 6, html: `    <span class="code-line-kw">if</span> y-&gt;parent != u` },
  { num: 7, html: `        TRANSPLANT(T, y, y-&gt;right)` },
  { num: 8, html: `        y-&gt;right = u-&gt;right` },
  { num: 9, html: `        y-&gt;right-&gt;parent = y` },
  { num: 10, html: `    TRANSPLANT(T, u, y)` },
  { num: 11, html: `    y-&gt;left = u-&gt;left` },
  { num: 12, html: `    y-&gt;left-&gt;parent = y` },
];

export const BST_BASE_POS: BstPosMap = {
  q: [300, 60],
  u: [300, 150],
  l: [160, 245],
  r: [430, 245],
  y: [350, 360],
  x: [440, 450],
};

const B: BstPosMap = { ...BST_BASE_POS, y: [560, 360], x: [350, 360] };
const C: BstPosMap = { ...B, y: [450, 150] };
const D: BstPosMap = { ...C, u: [90, 120], y: [300, 150] };

const E0: BstEdge[] = [["q", "u"], ["u", "l"], ["u", "r"], ["r", "y", "d"], ["y", "x"]];
const E7: BstEdge[] = [["q", "u"], ["u", "l"], ["u", "r"], ["r", "x", "d"]];
const E8: BstEdge[] = [["q", "u"], ["u", "l"], ["u", "r", "g"], ["y", "r", "o"], ["r", "x", "d"]];
const E9: BstEdge[] = [["q", "u"], ["u", "l"], ["y", "r"], ["r", "x", "d"]];
const E10: BstEdge[] = [["q", "y"], ["u", "l", "g"], ["y", "r"], ["r", "x", "d"]];
const E11: BstEdge[] = [["q", "y"], ["u", "l", "g"], ["y", "l", "o"], ["y", "r"], ["r", "x", "d"]];
const E12: BstEdge[] = [["q", "y"], ["y", "l"], ["y", "r"], ["r", "x", "d"]];

const CB: BstStepTuple[] = [
  [0, BST_BASE_POS, E0, "<b>Start.</b> We want to delete <b>u</b>. q is its parent, l and r are its children."],
  [1, BST_BASE_POS, E0, "Is u’s left child NULL? <b>No</b>, it is l."],
  [3, BST_BASE_POS, E0, "Is u’s right child NULL? <b>No</b>, it is r. So u has two children."],
  [5, BST_BASE_POS, E0, "<b>y</b> is the minimum of the right side: start at r and keep going left. y has <b>no left child</b>, but may have a right child x."],
  [6, BST_BASE_POS, E0, "Is y’s parent different from u? <b>Yes.</b> y is deeper down, so we must first free it."],
  [7, B, E7, "<b>x takes y’s old place.</b> y is now free. Nothing is lost, because y had no left child."],
  [8, C, E8, "<b>y adopts r</b> as its right child. y moves above r."],
  [9, C, E9, "<b>r now says “my parent is y”.</b> The link works both ways. y has a right side and no left child: this is now <b>Case A</b>."],
  [10, D, E10, "<b>y takes u’s place</b> under q. u is out of the main tree, but we still use it to find l."],
  [11, D, E11, "<b>y adopts l</b> as its left child."],
  [12, D, E12, "<b>l now says “my parent is y”.</b> u is completely disconnected."],
  [-1, D, E12, "<b>Done!</b> The BST order still holds: everything under l &lt; y, and everything under r &gt; y."],
];

const q = BST_BASE_POS.q;
const u = BST_BASE_POS.u;
const gone: [number, number] = [90, 120];
const at150: [number, number] = [300, 150];
const leaf: BstPosMap = { q, u };
const leaf2: BstPosMap = { q, u: gone };
const one: BstPosMap = { q, u, r: BST_BASE_POS.r };
const one2: BstPosMap = { q, u: gone, r: at150 };
const lft: BstPosMap = { q, u, l: BST_BASE_POS.l };
const lft2: BstPosMap = { q, u: gone, l: at150 };
const a1: BstPosMap = { q, u, l: BST_BASE_POS.l, y: BST_BASE_POS.r, x: [520, 360] };
const a2: BstPosMap = { q, u: gone, l: BST_BASE_POS.l, y: at150, x: BST_BASE_POS.r };
const AE: BstEdge[] = [["q", "u"], ["u", "l"], ["u", "y"], ["y", "x"]];
const done = (P: BstPosMap, E: BstEdge[]): BstStepTuple => [
  -1,
  P,
  E,
  "<b>Done!</b> The BST rule still holds.",
];

export const BST_CASES: BstCase[] = [
  {
    id: "leaf",
    label: "No child",
    idea: "<b>u is a leaf.</b> Replace it with NULL.",
    steps: [
      [0, leaf, [["q", "u"]], "u has no children."],
      [1, leaf, [["q", "u"]], "Is u’s left child NULL? <b>Yes.</b>"],
      [2, leaf2, [], "Put u-&gt;right in u’s place. It is NULL, so q now points to nothing."],
      done(leaf2, []),
    ],
  },
  {
    id: "right",
    label: "Only right",
    idea: "<b>u has only a right child r.</b> r moves up.",
    steps: [
      [0, one, [["q", "u"], ["u", "r"]], "u has one child, r."],
      [1, one, [["q", "u"], ["u", "r"]], "Is u’s left child NULL? <b>Yes.</b>"],
      [2, one2, [["q", "r"]], "<b>r takes u’s place.</b> Everything under r comes with it."],
      done(one2, [["q", "r"]]),
    ],
  },
  {
    id: "left",
    label: "Only left",
    idea: "<b>u has only a left child l.</b> l moves up.",
    steps: [
      [0, lft, [["q", "u"], ["u", "l"]], "u has one child, l."],
      [1, lft, [["q", "u"], ["u", "l"]], "Is u’s left child NULL? <b>No.</b>"],
      [3, lft, [["q", "u"], ["u", "l"]], "Is u’s right child NULL? <b>Yes.</b>"],
      [4, lft2, [["q", "l"]], "<b>l takes u’s place.</b>"],
      done(lft2, [["q", "l"]]),
    ],
  },
  {
    id: "caseA",
    label: "2 children: Case A",
    idea: "<b>Case A: successor y is the immediate right child of u.</b> y moves up and adopts l.",
    steps: [
      [0, a1, AE, "u has two children. y is u’s right child and has no left child."],
      [1, a1, AE, "Is u’s left child NULL? <b>No.</b>"],
      [3, a1, AE, "Is u’s right child NULL? <b>No.</b>"],
      [5, a1, AE, "The minimum of the right side is <b>y</b>, because y has no left child."],
      [6, a1, AE, "Is y’s parent different from u? <b>No.</b> So skip lines 7 to 9."],
      [10, a2, [["q", "y"], ["u", "l", "g"], ["y", "x"]], "<b>y takes u’s place</b> and keeps its own child x."],
      [11, a2, [["q", "y"], ["u", "l", "g"], ["y", "l", "o"], ["y", "x"]], "<b>y adopts l</b> as its left child."],
      [12, a2, [["q", "y"], ["y", "l"], ["y", "x"]], "<b>l now says “my parent is y”.</b>"],
      done(a2, [["q", "y"], ["y", "l"], ["y", "x"]]),
    ],
  },
  {
    id: "caseB",
    label: "2 children: Case B",
    idea: "<b>Case B: successor y is deeper down.</b> Free y, give it the right side, then it becomes Case A.",
    steps: CB,
  },
];

export const BST_PRESET_LIST: PresetOption[] = BST_CASES.map((c) => ({
  id: c.id,
  label: c.label,
}));

export const BST_REF_BOX_HTML =
  `<strong>TRANSPLANT(T, a, b):</strong> a&rsquo;s parent &rarr; b; b-&gt;parent = a-&gt;parent (if b exists); b&rsquo;s children do not change.`;
