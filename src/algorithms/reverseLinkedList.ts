import { CodeLine } from "./types";

export const LL_VALS = [15, 5, 10, 32, 12];
export const LL_X = [44, 168, 292, 416, 540];

export const LL_CODE_LINES: CodeLine[] = [
  { num: 1, html: `<span class="code-line-kw">if</span> (head == nullptr || head-&gt;next == nullptr) <span class="code-line-kw">return</span> head;` },
  { num: 2, html: `Node* newHead = reverse(head-&gt;next);` },
  { num: 3, html: `head-&gt;next-&gt;next = head;` },
  { num: 4, html: `head-&gt;next = nullptr;` },
  { num: 5, html: `<span class="code-line-kw">return</span> newHead;` },
];

export interface LlStep {
  n: number[];
  h: number;
  st: number;
  d: number[];
  hl: number[];
  ch: number;
  nx: number;
  cap: string;
}

const L = [1, 2, 3, 4, -1];

export const LL_STEPS: LlStep[] = [
  {
    n: L, h: 0, st: 1, d: [], hl: [2], ch: -1, nx: 1,
    cap: "Start: <code>reverse(15)</code> is called. 15 isn't the last node, so it calls <code>reverse</code> on <code>head->next</code> (5) and waits.",
  },
  {
    n: L, h: 1, st: 2, d: [], hl: [2], ch: -1, nx: 2,
    cap: "<code>reverse(5)</code> runs. <code>head</code> is 5 and <code>head->next</code> is 10. It calls <code>reverse(10)</code> and waits.",
  },
  {
    n: L, h: 2, st: 3, d: [], hl: [2], ch: -1, nx: 3,
    cap: "<code>reverse(10)</code> runs. <code>head</code> is 10 and <code>head->next</code> is 32. It calls <code>reverse(32)</code> and waits.",
  },
  {
    n: L, h: 3, st: 4, d: [], hl: [2], ch: -1, nx: 4,
    cap: "<code>reverse(32)</code> runs. <code>head</code> is 32 and <code>head->next</code> is 12. It calls <code>reverse(12)</code> and waits.",
  },
  {
    n: L, h: 4, st: 5, d: [], hl: [1], ch: -1, nx: -1,
    cap: "<code>reverse(12)</code> hits the <strong>base case</strong> (<code>head->next == nullptr</code>) and returns 12 as <code>newHead</code>.",
  },
  {
    n: [1, 2, 3, 4, 3], h: 3, st: 5, d: [4], hl: [3], ch: 4, nx: 4,
    cap: "Unwinding into <code>reverse(32)</code>: <code>head->next->next = head</code> makes 12 point back to 32 (emerald curve).",
  },
  {
    n: [1, 2, 3, -1, 3], h: 3, st: 5, d: [4], hl: [4], ch: 3, nx: -1,
    cap: "<code>head->next = nullptr</code> cuts 32's old forward link (coral red dashed). Now <strong>12 &rarr; 32 &rarr; null</strong>.",
  },
  {
    n: [1, 2, 3, 2, 3], h: 2, st: 5, d: [4, 3], hl: [3], ch: 3, nx: 3,
    cap: "Back in <code>reverse(10)</code>: <code>head->next->next = head</code> draws an emerald curve from 32 back to 10.",
  },
  {
    n: [1, 2, -1, 2, 3], h: 2, st: 5, d: [4, 3], hl: [4], ch: 2, nx: -1,
    cap: "Cut 10's old forward link to 32. The reversed list is now <strong>12 &rarr; 32 &rarr; 10 &rarr; null</strong>.",
  },
  {
    n: [1, 2, 1, 2, 3], h: 1, st: 5, d: [4, 3, 2], hl: [3], ch: 2, nx: 2,
    cap: "Back in <code>reverse(5)</code>: <code>head->next->next = head</code> points 10 back to 5.",
  },
  {
    n: [1, -1, 1, 2, 3], h: 1, st: 5, d: [4, 3, 2], hl: [4], ch: 1, nx: -1,
    cap: "Cut 5's old forward link to 10. The reversed list is now <strong>12 &rarr; 32 &rarr; 10 &rarr; 5 &rarr; null</strong>.",
  },
  {
    n: [1, 0, 1, 2, 3], h: 0, st: 5, d: [4, 3, 2, 1], hl: [3], ch: 1, nx: 1,
    cap: "Back in <code>reverse(15)</code>: <code>head->next->next = head</code> points 5 back to 15.",
  },
  {
    n: [-1, 0, 1, 2, 3], h: 0, st: 5, d: [0, 1, 2, 3, 4], hl: [4, 5], ch: 0, nx: -1,
    cap: "Cut 15's forward link to 5 and <code>return newHead</code> (12). Final list: <strong>12 &rarr; 32 &rarr; 10 &rarr; 5 &rarr; 15 &rarr; null</strong>.",
  },
];
