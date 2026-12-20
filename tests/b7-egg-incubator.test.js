'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

/* Luật 78: KL.i18n giả chỉ chứa hàm có thật trong REPO-GOC/js/i18n.js (KHÔNG có set) */
function loadLessonEnv() {
  const ctx = {
    window: null,
    globalThis: null,
    KL: {
      lessons: {},
      widgets: {},
      models: {},
      registerLesson(l) { this.lessons[l.id] = l; },
      registerWidget(id, fn) { this.widgets[id] = fn; },
      i18n: {
        plain(b) { return typeof b === 'string' ? b : (b && (b.vi || b.en)) || ''; },
        strip(s) { return String(s || ''); },
        node(b) { return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' }; }
      }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  ctx.document = {
    createElementNS(ns, tag) {
      const attrs = {};
      return { tagName: tag, attrs, children: [], style: {}, setAttribute(k, v) { attrs[k] = String(v); }, getAttribute(k) { return attrs[k]; }, appendChild(c) { this.children.push(c); return c; } };
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/svg.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/b7-egg-incubator/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/b7-egg-incubator/lesson.js'), 'utf8'), ctx);
  return ctx;
}

function makeFakeDoc() {
  function makeEl(tag) {
    const attrs = {}, listeners = {}, children = [], cls = new Set();
    let _text = '';
    return {
      tagName: tag, attrs, children, style: {}, disabled: false, _html: '',
      set innerHTML(v) { this._html = String(v); },
      get innerHTML() { return this._html; },
      set textContent(v) { _text = String(v); children.length = 0; },
      get textContent() { return children.length ? children.map((c) => c.textContent || '').join('') : _text; },
      set className(v) { cls.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => cls.add(c)); },
      get className() { return Array.from(cls).join(' '); },
      classList: { toggle(c, f) { if (f) cls.add(c); else cls.delete(c); } },
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { children.push(c); return c; },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatch(ev) { (listeners[ev] || []).forEach((fn) => fn({ target: this })); }
    };
  }
  return { createElement: makeEl, createElementNS: (ns, tag) => makeEl(tag) };
}

function walk(node, out) {
  out.push(node);
  (node.children || []).forEach((c) => walk(c, out));
  return out;
}

function assertMinViFontSize(svg, label, minSize) {
  const re = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let m;
  while ((m = re.exec(svg)) !== null) {
    if (/class="[^"]*\ben\b/.test(m[1])) continue;
    const fm = m[1].match(/font-size="(\d+(?:\.\d+)?)"/);
    if (fm) assert.ok(parseFloat(fm[1]) >= minSize, `${label}: font-size ${fm[1]} < ${minSize}`);
  }
}

function assertPhoneViFontSize(svg, label) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, `${label}: missing viewBox`);
  const vbW = parseFloat(vb[1]);
  const re = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let m;
  while ((m = re.exec(svg)) !== null) {
    if (/class="[^"]*\ben\b/.test(m[1])) continue;
    const fm = m[1].match(/font-size="(\d+(?:\.\d+)?)"/);
    if (fm) {
      const rendered = (parseFloat(fm[1]) * 340) / vbW;
      assert.ok(rendered >= 17.5, `${label}: rendered VI font ${rendered.toFixed(2)}px < 17.5px (fs=${fm[1]}, vbW=${vbW})`);
    }
  }
}

/* Luật 72: kiểm cân bằng độ dài lựa chọn */
function assertOptionBalance(L) {
  const mcqs = [];
  if (L.steps.hook && L.steps.hook.options) {
    mcqs.push({ id: 'hook', opts: L.steps.hook.options, ans: L.steps.hook.answer });
  }
  L.steps.why.blocks.forEach((b) => {
    if (b.type === 'check' && b.question.type === 'mcq') {
      mcqs.push({ id: b.question.id, opts: b.question.options, ans: b.question.options.findIndex((o) => o.correct) });
    }
  });
  [...L.steps.practice.questions, ...L.steps.apply.questions].forEach((q) => {
    if (q.type === 'mcq') {
      mcqs.push({ id: q.id, opts: q.options, ans: q.options.findIndex((o) => o.correct) });
    }
  });
  ['vi', 'en'].forEach((lang) => {
    let shortest = 0, longest = 0;
    mcqs.forEach((m) => {
      const lens = m.opts.map((o) => o.text[lang].length);
      const ansLen = lens[m.ans];
      const minL = Math.min(...lens), maxL = Math.max(...lens);
      assert.ok(maxL / minL <= 1.35, `${m.id} (${lang}): option length spread too wide (${minL}..${maxL})`);
      if (ansLen === minL && lens.filter((x) => x === minL).length === 1) shortest++;
      if (ansLen === maxL && lens.filter((x) => x === maxL).length === 1) longest++;
    });
    assert.ok(shortest / mcqs.length <= 0.4, `${lang}: correct is strictly shortest too often (${shortest}/${mcqs.length})`);
    assert.ok(longest / mcqs.length <= 0.4, `${lang}: correct is strictly longest too often (${longest}/${mcqs.length})`);
  });
}

test('b7-egg-incubator: pure model lets learner candle and decide Keep/Remove without leaking Day-14 answer', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['b7-egg-incubator/candling-lab'];
  const st = M.createModel();

  M.candleEgg(st, 1);
  assert.equal(M.decideEgg(st, 1, 'remove').correct, false);
  assert.equal(M.decideEgg(st, 1, 'keep').correct, true);

  M.candleEgg(st, 2);
  assert.equal(M.decideEgg(st, 2, 'keep').correct, false);
  assert.equal(M.decideEgg(st, 2, 'remove').correct, true);

  M.candleEgg(st, 3);
  assert.equal(M.decideEgg(st, 3, 'keep').correct, true);

  M.candleEgg(st, 5);
  assert.equal(M.decideEgg(st, 5, 'remove').correct, true);

  M.setDay(st, 14);
  assert.equal(M.getTaskStates(st)['inspect-days'], true);
  assert.equal(M.getTaskStates(st)['sort-bad-eggs'], true);
});

test('b7-egg-incubator: widget uses KL.i18n.node (Rule 78) and ctx.done (Rule 81), separates candle & decision, Rule 77 font', () => {
  const ctx = loadLessonEnv();
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const done = {};
  ctx.KL.widgets['b7-egg-incubator/candling-lab'](host, { done(id) { done[id] = true; } });

  const all = walk(host, []);
  const keepBtn = all.find((e) => e.tagName === 'button' && e.getAttribute('data-action') === 'keep');
  const removeBtn = all.find((e) => e.tagName === 'button' && e.getAttribute('data-action') === 'remove');
  assert.equal(keepBtn.disabled, true);

  // Candle egg #1 and keep it
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === '1').dispatch('click');
  assert.equal(keepBtn.disabled, false);
  keepBtn.dispatch('click');

  // Candle egg #2 (clear) and remove, #3 (healthy) keep, #5 (ring) remove
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === '2').dispatch('click');
  removeBtn.dispatch('click');
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === '3').dispatch('click');
  keepBtn.dispatch('click');
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === '5').dispatch('click');
  removeBtn.dispatch('click');

  all.find((e) => e.tagName === 'button' && e.getAttribute('data-day') === '14').dispatch('click');
  assert.equal(done['inspect-days'], true);
  assert.equal(done['sort-bad-eggs'], true);

  const svgEl = all.find((e) => e.tagName === 'svg');
  assertPhoneViFontSize(`<svg viewBox="${svgEl.getAttribute('viewBox')}">${svgEl.innerHTML}</svg>`, 'widget-svg');
});

test('b7-egg-incubator: no %, Rule 72 option balance, Rule 76/77 fonts incl. hook/connect/summary/kp, Rule 79 day-0 arithmetic', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['b7-egg-incubator'];
  assert.ok(L);
  assert.equal(L.steps.hook.answer, 1);

  const blob = JSON.stringify({ summary: L.summary, terms: L.terms, steps: L.steps });
  assert.ok(!blob.includes('%'), 'b7-egg-incubator text must not use %');

  assertOptionBalance(L);

  const p3 = L.steps.practice.questions.find((x) => x.id === 'b7ei-p3');
  const p5 = L.steps.practice.questions.find((x) => x.id === 'b7ei-p5');
  assert.equal(p3.answer, 3 + 14);
  assert.equal(p5.answer, 22 - 7);

  const svgs = [
    ['hook', L.steps.hook.figure.svg],
    ['why-0', L.steps.why.blocks[0].items[0].svg],
    ['why-1', L.steps.why.blocks[0].items[1].svg],
    ['summary', L.steps.summary.figure.svg],
    ['connect', L.steps.practice.questions.find((x) => x.id === 'b7ei-p1').figure.svg]
  ];
  L.steps.summary.keyPoints.forEach((kp, i) => svgs.push(['kp-' + i, kp.svg]));
  svgs.forEach(([name, svg]) => {
    assertMinViFontSize(svg, name, 18);
    assertPhoneViFontSize(svg, name);
  });
  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});
