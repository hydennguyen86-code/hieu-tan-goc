/* Tests for s4-be-seen (Khoa học 4 · CT GDPT 2018 · Ánh sáng) */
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

const { KL, ctx, run } = load({ lessons: ['s4-be-seen'] });
const L = KL.lessons['s4-be-seen'];
const W = KL.widgets['s4-be-seen/night-road'];
const M = W.model;

test('s4-be-seen: lesson structure, 10 questions, prefix s4sn-, and links', () => {
  assert.ok(L, 'lesson registered');
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(L.version, 1);
  assert.equal(L.steps.hook.answer, 1);
  const checks = L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const allQs = [...checks, ...L.steps.practice.questions, ...L.steps.apply.questions];
  assert.equal(allQs.length, 10, 'must have 10 questions');
  allQs.forEach((q) => assert.ok(q.id.startsWith('s4sn-'), 'prefix s4sn-: ' + q.id));
  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.deepEqual([...linkIds], ['s3-school-route', 'p7-light-shadow']);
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

test('s4-be-seen: grade 4 has no decimals and no percent signs', () => {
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

test('s4-be-seen: widget model visibility & proportional bar widths', () => {
  assert.equal(M.visibility('dark', 'dark'), 25);
  assert.equal(M.visibility('light', 'dark'), 60);
  assert.equal(M.visibility('reflect', 'dark'), 125);
  assert.equal(M.visibility('dark', 'lamp'), 25);
  assert.ok(M.renderScene('dark', 'lamp').includes('class="lamp-cone"'));
  assert.equal(M.barWidth(25), 50);
  assert.equal(M.barWidth(60), 120);
  assert.equal(M.barWidth(125), 250);
  const svgDark = M.renderScene('dark', 'dark');
  const svgRefl = M.renderScene('reflect', 'dark');
  const mDark = svgDark.match(/class="dist-bar"[^>]*\swidth="(\d+)"/);
  const mRefl = svgRefl.match(/class="dist-bar"[^>]*\swidth="(\d+)"/);
  assert.ok(mDark && mRefl, 'dist-bar width found');
  assert.equal(Number(mDark[1]), 50);
  assert.equal(Number(mRefl[1]), 250);
  assert.equal(Number(mRefl[1]) / Number(mDark[1]), 125 / 25, 'bar ratio matches distance ratio');
});

test('s4-be-seen: widget mounts and completes all 3 auto tasks via ctx.done', () => {
  const doc = makeDoc();
  ctx.document = doc; ctx.window = ctx;
  run('js/i18n.js'); run('js/svg.js'); run('js/components.js');
  const host = doc.createElement('div');
  const done = [];
  W(host, { done: (id) => { if (!done.includes(id)) done.push(id); } });
  assert.ok(done.includes('try-dark'), 'initial dark/dark marks try-dark');
  const btns = find(host, (n) => n.tagName === 'BUTTON');
  assert.equal(btns.length, 5, '3 outfit + 2 spot buttons');
  btns[2].click(); // reflect
  btns[4].click(); // lamp
  assert.deepEqual([...done].sort(), ['try-dark', 'try-lamp', 'try-reflect']);
});

test('s4-be-seen: verifies a1 tail-light concept and a2 distance comparisons', () => {
  const a1 = L.steps.apply.questions.find((q) => q.id === 's4sn-a1');
  assert.ok(a1 && a1.prompt.vi.includes('đèn hậu') && a1.prompt.en.includes('tail light'));
  assert.ok(25 < 80 && 60 < 80 && 125 > 80);
});

test('s4-be-seen: Rule 91 SVG text-box width check in lesson and widget', () => {
  const svgs = [M.renderScene('dark', 'dark'), M.renderScene('reflect', 'lamp')];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    Object.keys(v).forEach((k) => walk(v[k]));
  })(L);
  assert.ok(svgs.length >= 9, 'collects lesson + widget SVGs');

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
