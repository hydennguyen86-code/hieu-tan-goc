/* Unit tests for s4-drowning-safety: pure widget model, real DOM interactions (2 screens),
 * recalculated answers (vest weight tags, ILS flags, rescue order), and SVG object counts. */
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
  const head = new El('head');
  const body = new El('body');
  return {
    head,
    body,
    documentElement: new El('html'),
    createElement: (t) => new El(t),
    createElementNS: (_ns, t) => new El(t),
    createTextNode: (s) => new TextNode(s),
    createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }),
    getElementById: () => null,
    querySelector: () => null,
    El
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

const { KL, ctx, run } = load({ lessons: ['s4-drowning-safety'] });
const L = KL.lessons['s4-drowning-safety'];
const W = KL.widgets['s4-drowning-safety/water-safety'];
const M = W.model;

test('s4-drowning-safety: lesson validates cleanly and pure model covers 4 places + 4-step shore rescue', () => {
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(M.PLACES.length, 4);
  assert.equal(M.checkPlace('pond', 'no'), true);
  assert.equal(M.checkPlace('pond', 'ok'), false);
  assert.equal(M.checkPlace('river', 'no'), true);
  assert.equal(M.checkPlace('pool', 'ok'), true);
  assert.equal(M.checkPlace('beach', 'need'), true);
  assert.equal(M.allPlacesSolved({ pond: true, river: true, pool: true, beach: true }), true);
  assert.equal(M.allPlacesSolved({ pond: true, river: true }), false);

  assert.deepStrictEqual([...M.expectedOrder()], ['shout', 'throw', 'call', 'wait']);
  assert.equal(M.isOrderCorrect(['shout', 'throw', 'call', 'wait']), true);
  assert.equal(M.isOrderCorrect(['throw', 'shout', 'call', 'wait']), false);
});

test('s4-drowning-safety: widget completes all 3 auto tasks via real clicks using ctx.done only', () => {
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

  // Screen 1: solve all 4 places
  const plan = [['pond', 'no'], ['river', 'no'], ['pool', 'ok'], ['beach', 'need']];
  plan.forEach(([placeId, choice]) => {
    const pBtn = find(host, (n) => n.attrs && n.attrs['data-place'] === placeId)[0];
    assert.ok(pBtn, 'missing place button ' + placeId);
    pBtn.click();
    const cBtn = find(host, (n) => n.attrs && n.attrs['data-choice'] === choice)[0];
    assert.ok(cBtn, 'missing choice button ' + choice);
    cBtn.click();
  });
  assert.ok(done.includes('check-one'));
  assert.ok(done.includes('check-places'));

  // Screen 2: switch tab and tap 4 steps in order
  const tab2 = find(host, (n) => n.attrs && n.attrs['data-tab'] === 'rescue')[0];
  assert.ok(tab2);
  tab2.click();
  ['shout', 'throw', 'call', 'wait'].forEach((sid) => {
    const sBtn = find(host, (n) => n.attrs && n.attrs['data-step'] === sid)[0];
    assert.ok(sBtn, 'missing step button ' + sid);
    sBtn.click();
  });
  assert.ok(done.includes('order-rescue'));
});

test('s4-drowning-safety: vest weight calculation, SVG object counts and related links match lesson', () => {
  const tags = [
    { size: 'S', lo: 15, hi: 20 },
    { size: 'M', lo: 20, hi: 30 },
    { size: 'L', lo: 30, hi: 40 }
  ];
  const fit = (kg) => tags.find((t) => kg >= t.lo && kg <= t.hi).size;
  assert.equal(fit(34), 'L');
  assert.equal(fit(24), 'M');

  const a1 = L.steps.apply.questions.find((q) => q.id === 's4dr-a1');
  const rightA1 = a1.options.find((o) => o.correct);
  assert.ok(rightA1.text.vi.includes('cỡ L') && rightA1.text.vi.includes('cỡ M'));

  assert.equal(count(L.steps.hook.figure.svg, 'obj-kid'), 2);
  assert.equal(count(L.steps.hook.figure.svg, 'obj-sign'), 1);
  assert.equal(count(M.placeSvg('pond'), 'spot-warn'), 1);
  assert.equal(count(M.placeSvg('river'), 'spot-sign'), 1);
  assert.equal(count(M.placeSvg('pool'), 'spot-buoy'), 1);
  assert.equal(count(M.placeSvg('beach'), 'spot-flag'), 1);

  const linked = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linked.includes('s3-fire-safety') && linked.includes('s3-school-safety'));

  // Round 1 checks: a3 active supervision, warning callout exact 2021/2025 figures, non-leaking summary
  const a3 = L.steps.apply.questions.find((q) => q.id === 's4dr-a3');
  assert.ok(a3.prompt.vi.includes('điện thoại') && a3.points.some((p) => p.vi.includes('WHO')));
  const warn = L.steps.why.blocks.find((bl) => bl.type === 'callout' && bl.kind === 'warning');
  assert.ok(warn.text.vi.includes('300 000') && warn.text.vi.includes('4 019') && warn.text.vi.includes('25/7/2025'));
  assert.ok(!L.steps.summary.keyPoints.some((k) => /nhảy xuống|112/.test(k.text.vi)));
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

test('s4-drowning-safety: Rule 91 SVG text fits inside enclosing box in both VI and EN', () => {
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
