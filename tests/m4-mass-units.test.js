/* Unit tests for m4-mass-units: pure widget model, real DOM interactions (Chất hàng lên xe),
 * recalculated answers (conversions, 61 ta/ha trips, P.115 bridge limit), and SVG counts. */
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

const { KL, ctx, run } = load({ lessons: ['m4-mass-units'] });
const L = KL.lessons['m4-mass-units'];
const W = KL.widgets['m4-mass-units/load-truck'];
const M = W.model;

test('m4-mass-units: lesson validates cleanly and pure model decomposes kg and checks overload', () => {
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(M.TRUCKS.length, 2);

  assert.deepStrictEqual(JSON.parse(JSON.stringify(M.decompose(1200))), { tan: 1, ta: 2, yen: 0, kg: 0, totalKg: 1200 });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(M.decompose(340))), { tan: 0, ta: 3, yen: 4, kg: 0, totalKg: 340 });
  assert.equal(M.status(1100, 1200), 'under');
  assert.equal(M.status(1200, 1200), 'exact');
  assert.equal(M.status(1210, 1200), 'over');
  assert.equal(count(M.truckSvg(1200, 1200, 3), 'cargo-box'), 3);
  assert.equal(count(M.truckSvg(1200, 1200, 3), 'cap-fill'), 1);
});

test('m4-mass-units: widget completes all 3 auto tasks via real clicks using ctx.done only', () => {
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

  // Truck 1 (1200 kg): +1 tan, +1 ta, +1 ta (3 clicks)
  ['tan1', 'ta1', 'ta1'].forEach((id) => {
    const btn = find(host, (n) => n.attrs && n.attrs['data-add'] === id)[0];
    assert.ok(btn);
    btn.click();
  });
  assert.ok(done.includes('fit-truck-1'));

  // Overload once (+1 yen)
  find(host, (n) => n.attrs && n.attrs['data-add'] === 'yen1')[0].click();
  assert.ok(done.includes('test-over'));

  // Switch to Truck 2 (340 kg): +1 ta x3, +2 yen x2 (5 clicks)
  find(host, (n) => n.attrs && n.attrs['data-truck'] === 't2')[0].click();
  ['ta1', 'ta1', 'ta1', 'yen2', 'yen2'].forEach((id) => {
    find(host, (n) => n.attrs && n.attrs['data-add'] === id)[0].click();
  });
  assert.ok(done.includes('fit-truck-2'));
});

test('m4-mass-units: recalculated math answers, SVG counts and related links match lesson', () => {
  // Hook: 18 ta + 3 yen = 1830 kg <= 2000 kg -> answer 0
  assert.equal(L.steps.hook.answer, 0);
  assert.ok(18 * 100 + 3 * 10 <= 2 * 1000);
  assert.equal(count(L.steps.hook.figure.svg, 'obj-bed'), 1);
  assert.equal(count(L.steps.hook.figure.svg, 'obj-bag'), 1);
  assert.equal(count(L.steps.summary.figure.svg, 'step-tier'), 4);

  // p2: 70 kg / 10 = 7 yen
  const p2 = L.steps.practice.questions.find((q) => q.id === 'm4ms-p2');
  assert.equal(p2.answer, 70 / 10);

  // a1: ceil(61 / 20) = 4 trips
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm4ms-a1');
  assert.equal(a1.answer, Math.ceil(61 / 20));

  // a3: find-error "2 tan 5 yen = 2 500 kg" -> true value 2*1000 + 5*10 = 2050 kg
  const a3 = L.steps.apply.questions.find((q) => q.id === 'm4ms-a3');
  assert.equal(a3.kind, 'find-error');
  assert.equal(2 * 1000 + 5 * 10, 2050);
  assert.ok(a3.model.vi.includes('2 050'));

  // Non-leaking summary keyPoints (no P.115)
  assert.ok(!L.steps.summary.keyPoints.some((k) => /P\.115/.test(k.text.vi)));

  // Related links
  const linked = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linked.includes('m3-measure') && linked.includes('m2-kg-litre'));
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

test('m4-mass-units: Rule 91 SVG text fits inside enclosing box in both VI and EN', () => {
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
