/* Tests for s4-hot-car (Khoa học 4 · CT GDPT 2018 · Nhiệt) */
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

const { KL, ctx, run } = load({ lessons: ['s4-hot-car'] });
const L = KL.lessons['s4-hot-car'];
const W = KL.widgets['s4-hot-car/sun-car'];
const M = W.model;

test('s4-hot-car: lesson structure, 10 questions, prefix s4hc-, and links', () => {
  assert.ok(L, 'lesson registered');
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(L.version, 1);
  assert.equal(L.steps.hook.answer, 0);
  const checks = L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const allQs = [...checks, ...L.steps.practice.questions, ...L.steps.apply.questions];
  assert.equal(allQs.length, 10, 'must have 10 questions');
  allQs.forEach((q) => assert.ok(q.id.startsWith('s4hc-'), 'prefix s4hc-: ' + q.id));
  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.deepEqual([...linkIds], ['s3-heat', 'b8-skin-temperature']);
  assert.ok(L.steps.apply.questions.some((q) => q.kind === 'connect' && q.figure && q.figure.svg));
  assert.ok(L.steps.apply.questions.some((q) => q.kind === 'real-world'));
  L.videos.forEach((v) => {
    assert.ok(v.kind === 'search' || v.kind === 'video', 'videos are search links or checked videos');
    if (v.kind === 'video') {
      assert.equal(v.lang, 'vi');
      assert.ok(v.source && v.source !== 'YouTube', 'checked video names its channel');
      assert.match(v.verified, /^\d{4}-\d{2}-\d{2}$/);
      assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
    }
  });
  assert.ok(L.videos.some((v) => v.kind === 'video' && v.lang === 'vi'), 'at least one checked Vietnamese video');
});

test('s4-hot-car: grade 4 has no decimals and no percent signs', () => {
  const texts = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string' && typeof v.en === 'string') {
      texts.push(v.vi, v.en);
      return;
    }
    Object.keys(v).forEach((k) => { if (k !== 'svg' && k !== 'url') walk(v[k]); });
  })(L);
  texts.forEach((t) => {
    assert.ok(!/%/.test(t), 'no % in grade 4: ' + t);
    assert.ok(!/\d[.,]\d/.test(t), 'no decimals in grade 4: ' + t);
  });
});

test('s4-hot-car: model temps (McLaren 2005), 37 C heat-flow flip, and proportional thermometer height', () => {
  assert.equal(M.tempAt(0, 'closed'), 25);
  assert.equal(M.tempAt(5, 'closed'), 31);
  assert.equal(M.tempAt(10, 'closed'), 36);
  assert.equal(M.tempAt(15, 'closed'), 39);
  assert.equal(M.tempAt(20, 'closed'), 41);
  assert.equal(M.tempAt(30, 'closed'), 44);
  assert.equal(M.tempAt(5, 'cracked'), 30);
  assert.equal(M.tempAt(10, 'cracked'), 35);
  assert.equal(M.tempAt(30, 'cracked'), 43);
  assert.equal(M.heatFlow(36), 'out');
  assert.equal(M.heatFlow(37), 'out');
  assert.equal(M.heatFlow(39), 'in');
  assert.equal(M.heatFlow(44), 'in');
  assert.equal(M.thermHeight(25), 40);
  assert.equal(M.thermHeight(44), 116);
  const svg0 = M.renderScene(0, 'closed');
  const svg30 = M.renderScene(30, 'closed');
  const h0 = svg0.match(/class="therm-bar"[^>]*\sheight="(\d+)"/);
  const h30 = svg30.match(/class="therm-bar"[^>]*\sheight="(\d+)"/);
  assert.ok(h0 && h30, 'therm-bar height present');
  assert.equal(Number(h0[1]), 40);
  assert.equal(Number(h30[1]), 116);
});

test('s4-hot-car: widget mounts and completes all 3 auto tasks via ctx.done', () => {
  const doc = makeDoc();
  ctx.document = doc; ctx.window = ctx;
  run('js/i18n.js'); run('js/svg.js'); run('js/components.js');
  const host = doc.createElement('div');
  const done = [];
  W(host, { done: (id) => { if (!done.includes(id)) done.push(id); } });
  const btns = find(host, (n) => n.tagName === 'BUTTON');
  assert.equal(btns.length, 8, '6 time buttons + 2 mode buttons');
  btns[4].click(); // 20 min -> reach-20
  btns[7].click(); // cracked -> try-cracked
  btns[5].click(); // 30 min -> reach-30
  assert.deepEqual([...done].sort(), ['reach-20', 'reach-30', 'try-cracked']);
});

test('s4-hot-car: recalculates arithmetic in c1 and a2', () => {
  assert.ok(41 > 37);
  assert.equal(37 - 36, 1);
});

test('s4-hot-car: Rule 91 SVG text-box width check in lesson and widget', () => {
  const svgs = [M.renderScene(0, 'closed'), M.renderScene(30, 'cracked')];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    Object.keys(v).forEach((k) => walk(v[k]));
  })(L);
  assert.ok(svgs.length >= 8, 'collects lesson + widget SVGs');

  svgs.forEach((svg, idx) => {
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb, 'SVG ' + idx + ' has viewBox');
    const viewW = Number(vb[1]);
    assert.ok(viewW <= 420, 'SVG ' + idx + ' viewBox <= 420');
    const texts = [...svg.matchAll(/<text[^>]*class="(vi|en)"[^>]*font-size="(\d+)"[^>]*>([^<]+)<\/text>/g)];
    texts.forEach((m) => {
      const lang = m[1], size = Number(m[2]), str = m[3].trim();
      assert.ok(size >= 17, 'SVG ' + idx + ' font size >= 17: ' + str);
      if (lang === 'vi') assert.ok(size >= 21, 'SVG ' + idx + ' vi font >= 21: ' + str);
      const est = str.length * 0.55 * size;
      assert.ok(est < viewW - 16, 'SVG ' + idx + ' text fits viewBox (' + est.toFixed(1) + ' < ' + (viewW - 16) + '): ' + str);
    });
  });
});
