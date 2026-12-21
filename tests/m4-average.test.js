/* Unit tests for m4-average: pure widget model, real DOM interactions (San cột),
 * recalculated answers (whole-number averages, zero-counts, group comparisons), and SVG counts. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeDoc() {
  class TextNode {
    constructor(t) { this.nodeType = 3; this.textContent = String(t); }
  }
  class El {
    constructor(tag) {
      if (typeof tag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(tag)) {
        const e = new Error('Invalid tag: ' + tag);
        e.name = 'InvalidCharacterError';
        throw e;
      }
      this.nodeType = 1;
      this.tagName = tag.toUpperCase();
      this.className = '';
      this.attrs = {};
      this.style = {};
      this.children = [];
      this.listeners = {};
      this._text = '';
      this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c && c.nodeType === 11) { c.children.forEach((ch) => this.children.push(ch)); c.children = []; }
      else if (c) this.children.push(c);
      return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() {
      if (typeof this.onclick === 'function') this.onclick({ target: this });
      (this.listeners.click || []).forEach((fn) => fn({ target: this }));
    }
    set innerHTML(v) { this._html = String(v); this.children = []; }
    get innerHTML() { return this._html; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
  }
  return {
    head: new El('head'),
    body: new El('body'),
    documentElement: new El('html'),
    createElement: (t) => new El(t),
    createElementNS: (_ns, t) => new El(t),
    createTextNode: (s) => new TextNode(s),
    createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }),
    getElementById: () => null,
    querySelector: () => null
  };
}

function count(svg, cls) {
  return (String(svg || '').match(new RegExp('class="[^"]*\\b' + cls + '\\b', 'g')) || []).length;
}
function find(el, pred) {
  const out = [];
  (function walk(n) {
    if (!n || typeof n !== 'object') return;
    if (pred(n)) out.push(n);
    (n.children || []).forEach(walk);
  })(el);
  return out;
}

const { KL, ctx, run } = load({ lessons: ['m4-average'] });
const L = KL.lessons['m4-average'];
const W = KL.widgets['m4-average/level-bars'];
const M = W.model;

test('m4-average: lesson validates cleanly and pure model preserves sum across leveling', () => {
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(M.LEVELS.length, 3);

  M.LEVELS.forEach((lv) => {
    const startSum = M.sum(lv.start);
    const avg = M.average(lv.start);
    assert.ok(Number.isInteger(avg), lv.id + ' average must be integer');
    assert.ok(M.stepsToEven(lv.start) <= 5, lv.id + ' must finish within 5 clicks');

    let cur = lv.start.slice();
    while (!M.isEven(cur)) {
      const next = M.moveOne(cur);
      assert.equal(M.sum(next), startSum, 'sum stays constant');
      cur = next;
    }
    assert.ok(cur.every((v) => v === avg));
    // SVG block count matches sum
    assert.equal(count(M.barsSvg(lv.start), 'bar-block'), startSum);
    assert.equal(count(M.barsSvg(cur), 'bar-block'), startSum);
    assert.equal(count(M.barsSvg(cur), 'avg-line'), 1);
  });
});

test('m4-average: widget completes all 3 auto tasks via real clicks using ctx.done only', () => {
  const doc = makeDoc();
  ctx.document = doc;
  ctx.window = ctx;
  run('js/i18n.js');
  run('js/svg.js');
  run('js/components.js');

  const host = doc.createElement('div');
  const done = [];
  const handle = W(host, { done: (id) => { if (!done.includes(id)) done.push(id); } });
  assert.equal(typeof handle.destroy, 'function');

  // Level 1 ([2, 5, 5]) takes 2 clicks
  for (let i = 0; i < 2; i++) {
    const moveBtn = find(host, (n) => n.attrs && n.attrs['data-action'] === 'move')[0];
    assert.ok(moveBtn);
    moveBtn.click();
  }
  assert.ok(done.includes('move-one'));
  assert.ok(done.includes('level-one'));

  // Switch to Level 2 ([1, 3, 6, 6]), takes 4 clicks
  const lv2 = find(host, (n) => n.attrs && n.attrs['data-level'] === 'c4')[0];
  assert.ok(lv2);
  lv2.click();
  for (let i = 0; i < 4; i++) {
    const moveBtn = find(host, (n) => n.attrs && n.attrs['data-action'] === 'move')[0];
    assert.ok(moveBtn);
    moveBtn.click();
  }
  assert.ok(done.includes('level-two'));
});

test('m4-average: all lesson math answers, zero-count logic, SVG counts and related links', () => {
  // Hook: 15/3 = 5 > 20/5 = 4 -> answer 2
  assert.equal(L.steps.hook.answer, 2);
  assert.equal(15 / 3, 5);
  assert.equal(20 / 5, 4);
  assert.equal(count(L.steps.hook.figure.svg, 'obj-kid-a'), 3);
  assert.equal(count(L.steps.hook.figure.svg, 'obj-kid-b'), 5);

  // c2: (6+8+7+11)/4 = 8
  const c2 = L.steps.why.blocks.find((bl) => bl.type === 'check' && bl.question.id === 'm4av-c2').question;
  assert.equal(c2.answer, (6 + 8 + 7 + 11) / 4);

  // p2: (10+14+12+16)/4 = 13
  const p2 = L.steps.practice.questions.find((q) => q.id === 'm4av-p2');
  assert.equal(p2.answer, (10 + 14 + 12 + 16) / 4);

  // a1: (12+0+18+10)/4 = 10; 70/10 = 7
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm4av-a1');
  assert.equal(a1.answer, 70 / ((12 + 0 + 18 + 10) / 4));

  // Round 1 recalculated answers: p1 (missing number), a2 (goal check), a3 (letter expression)
  const p1 = L.steps.practice.questions.find((q) => q.id === 'm4av-p1');
  const p1Right = p1.options.find((o) => o.correct);
  assert.equal(9 * 4 - (8 + 10 + 7), 11);
  assert.ok(p1Right.text.vi.startsWith('11'));

  const a2 = L.steps.apply.questions.find((q) => q.id === 'm4av-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.equal((14 + 18 + 12 + 16) / 4, 15);
  assert.ok(15 < 16 && a2Right.text.vi.includes('15'));

  const a3 = L.steps.apply.questions.find((q) => q.id === 'm4av-a3');
  const a3Right = a3.options.find((o) => o.correct);
  assert.equal((13 + 21 + 23) / 3, 19);
  assert.ok(a3Right.text.vi.includes('(13 + 21 + a) : 3') && a3Right.text.vi.includes('19'));

  // Related links
  const linked = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linked.includes('m3-data-tables') && linked.includes('m4-expressions'));
});

function collectLessonSvgs(lesson) {
  const out = [];
  if (lesson.steps.hook && lesson.steps.hook.figure) out.push(['hook', lesson.steps.hook.figure.svg]);
  (lesson.steps.why.blocks || []).forEach((bl, i) => {
    (bl.items || []).forEach((it, j) => { if (it.svg) out.push(['why.' + i + '.' + j, it.svg]); });
  });
  if (lesson.steps.summary && lesson.steps.summary.figure) out.push(['summary', lesson.steps.summary.figure.svg]);
  (lesson.steps.summary.keyPoints || []).forEach((kp, i) => { if (kp.svg) out.push(['kp.' + i, kp.svg]); });
  (lesson.steps.practice.questions || []).forEach((q) => { if (q.figure && q.figure.svg) out.push([q.id, q.figure.svg]); });
  (lesson.steps.apply.questions || []).forEach((q) => { if (q.figure && q.figure.svg) out.push([q.id, q.figure.svg]); });
  return out;
}

test('m4-average: Rule 91 SVG text fits inside enclosing box in both VI and EN', () => {
  const svgs = collectLessonSvgs(L);
  assert.ok(svgs.length > 0);
  svgs.forEach(([name, svg]) => {
    const rects = [];
    String(svg).replace(/<rect\b([^>]*)\/>/g, (_, attrs) => {
      const num = (k) => { const m = attrs.match(new RegExp('\\b' + k + '="([0-9.]+)"')); return m ? Number(m[1]) : NaN; };
      const x = num('x'), y = num('y'), w = num('width'), h = num('height');
      if (!Number.isNaN(x) && !Number.isNaN(y) && w >= 20 && h >= 20) rects.push({ x, y, w, h });
    });
    const re = /<text\b([^>]*)>([\s\S]*?)<\/text>/g;
    let m;
    while ((m = re.exec(String(svg))) !== null) {
      const attrs = m[1];
      const txt = m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
      if (!txt) continue;
      const num = (k) => { const r = attrs.match(new RegExp('\\b' + k + '="([0-9.]+)"')); return r ? Number(r[1]) : NaN; };
      const tx = num('x'), ty = num('y'), size = num('font-size') || 22;
      const isEn = /\bclass="en"/.test(attrs);
      assert.ok(isEn ? size >= 16 : size >= 21, `${name}: font-size ${size} too small for "${txt}"`);
      const enclosing = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h);
      const boxW = enclosing.length ? Math.min(...enclosing.map((r) => r.w)) : 400;
      const est = txt.length * 0.55 * size;
      assert.ok(est < boxW - 16, `${name} (${isEn ? 'EN' : 'VI'}): "${txt}" est=${est.toFixed(1)} >= boxW-16=${boxW - 16}`);
    }
  });
});
