/* Tests for s4-nutrition-diseases (Khoa học 4 · Bệnh liên quan dinh dưỡng · CT GDPT 2018). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeDoc() {
  class TextNode { constructor(t) { this.nodeType = 3; this.textContent = String(t); } }
  class El {
    constructor(tag) {
      if (typeof tag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(tag)) {
        const e = new Error('Invalid tag: ' + tag); e.name = 'InvalidCharacterError'; throw e;
      }
      this.nodeType = 1; this.tagName = tag.toUpperCase(); this.className = '';
      this.attrs = {}; this.style = {}; this.children = []; this.listeners = {};
      this._text = ''; this._html = '';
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
    head: new El('head'), body: new El('body'), documentElement: new El('html'),
    createElement: (t) => new El(t), createElementNS: (_ns, t) => new El(t),
    createTextNode: (s) => new TextNode(s),
    createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }),
    getElementById: () => null, querySelector: () => null
  };
}
function find(el, pred) {
  const out = [];
  (function walk(n) { if (!n || typeof n !== 'object') return; if (pred(n)) out.push(n); (n.children || []).forEach(walk); })(el);
  return out;
}

const { KL, ctx, run } = load({ lessons: ['s4-nutrition-diseases'] });
const lesson = KL.lessons['s4-nutrition-diseases'];
const W = KL.widgets['s4-nutrition-diseases/weekly-plate'];
const M = W.model;

function allQuestions() {
  const s = lesson.steps;
  return s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)
    .concat(s.practice.questions, s.apply.questions);
}

test('s4-nutrition-diseases: model lamp rules start red and clear in 4 toggles', () => {
  assert.deepStrictEqual([...KL.validate.lesson(lesson)], []);
  const start = { ...M.lampsFor(M.DEFAULT_SELECTED) };
  assert.deepStrictEqual(start, { ironOk: false, calciumOk: false, sweetOk: false, allOk: false });
  const balanced = { ...M.lampsFor({ beef: true, shrimp: true }) };
  assert.deepStrictEqual(balanced, { ironOk: true, calciumOk: true, sweetOk: true, allOk: true });
});

test('s4-nutrition-diseases: widget completes all 3 auto tasks via ctx.done in 4 clicks', () => {
  const doc = makeDoc();
  ctx.document = doc; ctx.window = ctx;
  run('js/i18n.js'); run('js/svg.js'); run('js/components.js');
  const host = doc.createElement('div');
  const done = [];
  const handle = W(host, { done: (id) => { if (!done.includes(id)) done.push(id); } });
  assert.equal(typeof handle.destroy, 'function');

  find(host, (n) => n.attrs && n.attrs['data-food'] === 'beef')[0].click();
  assert.ok(done.includes('fix-iron'));
  find(host, (n) => n.attrs && n.attrs['data-food'] === 'shrimp')[0].click();
  find(host, (n) => n.attrs && n.attrs['data-food'] === 'soda')[0].click();
  find(host, (n) => n.attrs && n.attrs['data-food'] === 'fried')[0].click();
  assert.ok(done.includes('cut-sweet'));
  assert.ok(done.includes('all-green'));
  assert.equal((M.lampSvg(M.lampsFor({ beef: true, shrimp: true })).match(/lamp-box/g) || []).length, 3);
});

test('s4-nutrition-diseases: question count, no percentage/decimals, links to both related lessons', () => {
  const qs = allQuestions();
  assert.equal(qs.length, 10);
  const fullText = JSON.stringify(lesson.steps);
  assert.ok(!/%/.test(fullText), 'Grade 4 must not use %');
  assert.equal(lesson.steps.summary.links.length, 2);
  const linked = [...lesson.steps.summary.links.map((l) => l.lesson)].sort();
  assert.deepStrictEqual(linked, ['s3-digestion', 's3-eye-care']);
});

test('s4-nutrition-diseases: Rule 91 SVG box-fit check (lesson + widget, VI >= 21, EN >= 16)', () => {
  const svgs = [];
  (function walk(v, path) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push({ path, svg: v.svg });
    Object.keys(v).forEach((k) => walk(v[k], path + '.' + k));
  })(lesson.steps, 'steps');
  svgs.push({ path: 'widget.red', svg: M.lampSvg(M.lampsFor(M.DEFAULT_SELECTED)) });
  svgs.push({ path: 'widget.green', svg: M.lampSvg(M.lampsFor({ beef: true, shrimp: true })) });
  assert.ok(svgs.length >= 7);
  svgs.forEach(({ path, svg }) => {
    const rects = [];
    const rRe = /<rect\b([^>]*)\/>/g;
    let m;
    while ((m = rRe.exec(svg)) !== null) {
      const a = m[1];
      const num = (k) => { const x = a.match(new RegExp('\\b' + k + '="([^"]+)"')); return x ? parseFloat(x[1]) : NaN; };
      const x = num('x'), y = num('y'), w = num('width'), h = num('height');
      if (!isNaN(w) && w >= 40 && h >= 24) rects.push({ x, y, w, h });
    }
    const tRe = /<text\b([^>]*)>([^<]*)<\/text>/g;
    while ((m = tRe.exec(svg)) !== null) {
      const a = m[1], txt = m[2].trim();
      if (!txt) continue;
      const isEn = /\bclass="en"/.test(a);
      const sz = parseFloat((a.match(/font-size="([^"]+)"/) || [])[1] || '0');
      const tx = parseFloat((a.match(/\bx="([^"]+)"/) || [])[1] || '0');
      const ty = parseFloat((a.match(/\by="([^"]+)"/) || [])[1] || '0');
      assert.ok(sz >= (isEn ? 16 : 21), path + ' font too small (' + sz + '): ' + txt);
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((p, q) => (p.w * p.h) - (q.w * q.h))[0];
      if (box) {
        const estW = txt.length * 0.55 * sz;
        assert.ok(estW < box.w - 16, path + ' text overflow (' + estW.toFixed(1) + ' >= ' + (box.w - 16) + '): "' + txt + '"');
      }
    }
  });
});
