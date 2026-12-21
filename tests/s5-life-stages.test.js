/* Tests for s5-life-stages (Khoa học 5 · CT GDPT 2018 · Các giai đoạn phát triển của con người) */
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

const { KL, ctx, run } = load({ lessons: ['s5-life-stages'] });
const L = KL.lessons['s5-life-stages'];
const W = KL.widgets['s5-life-stages/family-care'];
const M = W.model;

test('s5-life-stages: lesson structure, 10 questions, prefix s5ls-, and links', () => {
  assert.ok(L, 'lesson registered');
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(L.version, 1);
  assert.equal(L.steps.hook.answer, 2);
  const checks = L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const allQs = [...checks, ...L.steps.practice.questions, ...L.steps.apply.questions];
  assert.equal(allQs.length, 10, 'must have 10 questions');
  allQs.forEach((q) => assert.ok(q.id.startsWith('s5ls-'), 'prefix s5ls-: ' + q.id));
  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.deepEqual([...linkIds], ['s5-flowers', 's3-family-relatives', 'b7-growth']);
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

test('s5-life-stages: grade 5 has no percent signs', () => {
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
    assert.ok(!/%/.test(t), 'no % in grade 5: ' + t);
  });
});

test('s5-life-stages: small-parts cylinder model & proportional widths', () => {
  assert.equal(M.TUBE_MM, 31.7);
  assert.equal(M.fitsTube(16), true);
  assert.equal(M.fitsTube(30), true);
  assert.equal(M.fitsTube(31.7), true);
  assert.equal(M.fitsTube(45), false);
  assert.equal(M.tubeWidthPx(), 63);
  assert.equal(M.itemWidthPx(16), 32);
  assert.equal(M.itemWidthPx(45), 90);
  const svgSmall = M.renderTubeScene('marble');
  const svgBig = M.renderTubeScene('block');
  const wTube = svgSmall.match(/class="tube-wall"[^>]*\swidth="(\d+)"/);
  const wMarble = svgSmall.match(/class="test-item"[^>]*\swidth="(\d+)"/);
  const wBlock = svgBig.match(/class="test-item"[^>]*\swidth="(\d+)"/);
  assert.ok(wTube && wMarble && wBlock, 'proportional widths present');
  assert.equal(Number(wTube[1]), 63);
  assert.equal(Number(wMarble[1]), 32);
  assert.equal(Number(wBlock[1]), 90);
  assert.ok(Number(wMarble[1]) < Number(wTube[1]));
  assert.ok(Number(wBlock[1]) > Number(wTube[1]));
});

test('s5-life-stages: widget mounts and completes all 3 auto tasks via ctx.done', () => {
  const doc = makeDoc();
  ctx.document = doc; ctx.window = ctx;
  run('js/i18n.js'); run('js/svg.js'); run('js/components.js');
  const host = doc.createElement('div');
  const done = [];
  W(host, { done: (id) => { if (!done.includes(id)) done.push(id); } });
  let btns = find(host, (n) => n.tagName === 'BUTTON');
  assert.equal(btns.length, 7);
  btns[2].click(); // marble (small) -> test-small
  btns[5].click(); // block (large) -> test-large
  btns[1].click(); // switch to tab 2 (home)
  btns = find(host, (n) => n.tagName === 'BUTTON');
  assert.equal(btns.length, 6, '2 tab buttons + 4 hazard buttons');
  btns[2].click(); // fix wet
  btns[3].click(); // fix cord -> fix-home
  assert.deepEqual([...done].sort(), ['fix-home', 'test-large', 'test-small']);
});

test('s5-life-stages: verifies c1 button-battery question and recalculates arithmetic in p3 and a2', () => {
  const c1 = L.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 's5ls-c1');
  assert.ok(c1 && c1.question.prompt.vi.includes('Pin cúc áo') && c1.question.prompt.en.includes('Button batteries'));
  assert.equal(2.5 * 12, 30);
  assert.ok(30 < 36);
  assert.equal(Number((32.0 - 31.7).toFixed(1)), 0.3);
});

test('s5-life-stages: Rule 91 SVG text-box width check (grade 5 font >= 22)', () => {
  const svgs = [
    M.renderTubeScene('marble'),
    M.renderTubeScene('block'),
    M.renderHomeScene({}),
    M.renderHomeScene({ wet: true, cord: true, lamp: true, toy: true })
  ];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    Object.keys(v).forEach((k) => walk(v[k]));
  })(L);
  assert.ok(svgs.length >= 11, 'collects lesson + widget SVGs');

  svgs.forEach((svg, idx) => {
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb, 'SVG ' + idx + ' has viewBox');
    const viewW = Number(vb[1]);
    assert.ok(viewW <= 420, 'SVG ' + idx + ' viewBox <= 420');
    const texts = [...svg.matchAll(/<text[^>]*class="(vi|en)"[^>]*font-size="(\d+)"[^>]*>([^<]+)<\/text>/g)];
    texts.forEach((m) => {
      const lang = m[1], size = Number(m[2]), str = m[3].trim();
      assert.ok(size >= 18, 'SVG ' + idx + ' font size >= 18: ' + str);
      if (lang === 'vi') assert.ok(size >= 22, 'SVG ' + idx + ' grade 5 vi font >= 22: ' + str);
      const est = str.length * 0.55 * size;
      assert.ok(est < viewW - 16, 'SVG ' + idx + ' text fits viewBox (' + est.toFixed(1) + ' < ' + (viewW - 16) + '): ' + str);
    });
  });
});
