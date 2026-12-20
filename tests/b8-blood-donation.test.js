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
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/b8-blood-donation/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/b8-blood-donation/lesson.js'), 'utf8'), ctx);
  return ctx;
}

function makeFakeDoc() {
  function makeEl(tag) {
    const attrs = {}, listeners = {}, children = [], cls = new Set();
    let _text = '';
    return {
      tagName: tag, attrs, children, style: {}, disabled: false, value: '', _html: '',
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

test('b8-blood-donation: pure 3-month calendar model checks 5/1 + 84 days = 30/3 (Rule 74)', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['b8-blood-donation/recovery-tracker'];
  const st = M.createModel();

  const dEarly = M.selectDate(st, '12/1');
  assert.equal(dEarly.rec.plasma, 100);
  assert.ok(dEarly.rec.rbc < 100);
  assert.equal(dEarly.rec.eligible, false);
  assert.equal(M.getTaskStates(st)['compare-speeds'], true);
  assert.equal(M.confirmEarliest(st).ok, false);

  M.selectDate(st, '29/3');
  assert.equal(M.confirmEarliest(st).ok, false);

  M.selectDate(st, '31/3');
  assert.equal(M.confirmEarliest(st).ok, false, '31/3 is eligible but not the earliest');

  const dExact = M.selectDate(st, '30/3');
  assert.equal(dExact.rec.days, 26 + 28 + 30);
  assert.equal(dExact.rec.rbc, 100);
  assert.equal(dExact.rec.earliest, true);
  assert.equal(M.confirmEarliest(st).ok, true);
  assert.equal(M.getTaskStates(st)['confirm-eligible'], true);
});

test('b8-blood-donation: widget uses KL.i18n.node (Rule 78) and ctx.done (Rule 81), button-driven calendar, Rule 77 font', () => {
  const ctx = loadLessonEnv();
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const done = {};
  ctx.KL.widgets['b8-blood-donation/recovery-tracker'](host, { done(id) { done[id] = true; } });

  const all = walk(host, []);
  const btnEarly = all.find((e) => e.tagName === 'button' && e.getAttribute('data-date') === '12/1');
  const btn30 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-date') === '30/3');
  const confirmBtn = all.find((e) => e.tagName === 'button' && e.getAttribute('data-action') === 'confirm');
  const svgEl = all.find((e) => e.tagName === 'svg');

  btnEarly.dispatch('click');
  assert.equal(done['compare-speeds'], true);
  assert.ok(svgEl.innerHTML.includes('data-confirmed="0"'));

  btn30.dispatch('click');
  confirmBtn.dispatch('click');
  assert.equal(done['confirm-eligible'], true);
  assert.ok(svgEl.innerHTML.includes('data-confirmed="1"'));
  assertPhoneViFontSize(`<svg viewBox="${svgEl.getAttribute('viewBox')}">${svgEl.innerHTML}</svg>`, 'widget-svg');
});

test('b8-blood-donation: no ABO, no "(nhầm với", Rule 72 balance, Rule 76/77 fonts incl. hook/connect/summary/kp, Rule 79 Art 4.2a', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['b8-blood-donation'];
  assert.ok(L);
  assert.equal(L.steps.hook.answer, 2);

  const blob = JSON.stringify(L);
  assert.ok(!/nhóm máu|\bABO\b|\bRh[+-]\b/i.test(blob), 'Must not ask blood-group questions');
  assert.ok(!/dưới 10%|chưa tới 10%|< 10%/i.test(blob), 'Rule 79: must use 9 mL/kg & 500 mL cap, not "< 10%"');
  assert.ok(!/\(nhầm với/i.test(blob), 'Rule 72: distractors must not self-label as wrong');

  assertOptionBalance(L);

  const p1 = L.steps.practice.questions.find((x) => x.id === 'b8bd-p1');
  const p6 = L.steps.practice.questions.find((x) => x.id === 'b8bd-p6');
  assert.equal(p1.answer, 50 * 70);
  assert.equal(46 * 9, 414);
  const d0 = new Date(Date.UTC(2026, 2, 1));
  const dNext = new Date(d0.getTime() + 12 * 7 * 86400000);
  assert.equal(dNext.getUTCMonth(), 4);
  assert.equal(p6.answer, dNext.getUTCDate());

  const svgs = [
    ['hook', L.steps.hook.figure.svg],
    ['why-0', L.steps.why.blocks[0].items[0].svg],
    ['why-1', L.steps.why.blocks[0].items[1].svg],
    ['summary', L.steps.summary.figure.svg],
    ['connect', L.steps.practice.questions.find((x) => x.id === 'b8bd-p3').figure.svg]
  ];
  L.steps.summary.keyPoints.forEach((kp, i) => svgs.push(['kp-' + i, kp.svg]));
  svgs.forEach(([name, svg]) => {
    assertMinViFontSize(svg, name, 18);
    assertPhoneViFontSize(svg, name);
  });
  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});
