'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const DIR = __dirname;

function makeFakeDoc() {
  function mkEl(tag) {
    return {
      tagName: tag.toUpperCase(),
      className: '',
      hidden: false,
      style: {},
      attributes: {},
      children: [],
      listeners: {},
      _text: '',
      _html: '',
      get textContent() {
        if (this.children.length) return this.children.map((c) => c.textContent || '').join('');
        return this._text;
      },
      set textContent(v) { this._text = String(v); this.children = []; },
      get innerHTML() { return this._html; },
      set innerHTML(v) { this._html = String(v); },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k]; },
      appendChild(c) { this.children.push(c); return c; },
      addEventListener(ev, fn) { this.listeners[ev] = fn; },
      click() { if (this.listeners.click) this.listeners.click({}); }
    };
  }
  return { createElement: mkEl, createElementNS: (_ns, tag) => mkEl(tag) };
}

function loadLessonAndWidget() {
  const lessons = {};
  const widgets = {};
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const KL = {
    i18n: {
      node(b) { return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' }; }
    },
    svg: {
      t(x, y, vi, en, o = {}) {
        const sz = o.size || 16;
        return `<text x="${x}" y="${y}" font-size="${sz}">${esc(vi)}</text><text x="${x}" y="${y + sz}" font-size="${+(sz * 0.8).toFixed(1)}">${esc(en)}</text>`;
      }
    },
    models: {},
    registerLesson(L) { lessons[L.id] = L; },
    registerWidget(name, fn) { widgets[name] = fn; }
  };

  const doc = makeFakeDoc();
  const sandbox = { KL, document: doc };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  const baseDir = fs.existsSync(path.join(DIR, 'widgets.js'))
    ? DIR
    : path.join(DIR, '..', 'lessons', 'b7-water-budget');
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'widgets.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'lesson.js'), 'utf8'), sandbox);
  return {
    L: lessons['b7-water-budget'],
    mount: widgets['b7-water-budget/pot-balance'],
    model: KL.models['b7-water-budget/pot-balance'],
    doc
  };
}

function assertPhoneViFontSize(svgStr, label) {
  const vb = svgStr.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  assert.ok(vb, `${label}: missing viewBox`);
  const w = Number(vb[1]);
  assert.ok(w <= 420, `${label}: viewBox width ${w} > 420`);
  const sizes = [...svgStr.matchAll(/font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(sizes.length > 0, `${label}: no text nodes`);
  for (let i = 0; i < sizes.length; i += 2) {
    const px = sizes[i] * 340 / w;
    assert.ok(px >= 17.5, `${label}: VI font ${sizes[i]} at vb ${w} => ${px.toFixed(2)}px < 17.5px`);
  }
}

test('b7-water-budget: scientific invariants, strict stage gating, ungraded hypothesis, skills & variants', () => {
  const { L, mount, model, doc } = loadLessonAndWidget();
  assert.ok(L && mount && model);
  assert.equal(L.grade, 7);
  assert.equal(L.steps.hook.answer, 2);
  assert.equal(L.steps.practice.questions.length, 5);
  assert.ok(!L.steps.practice.questions.some((q) => q.id === 'b7wb-p6'), 'p6 was removed');
  assert.equal(L.steps.apply.questions.length, 3);
  assert.ok(L.steps.review.cards.length >= 5);

  // Scientific guard: never claim "luôn được giữ lại" for 1-3%
  const p3VarExplain = L.steps.practice.questions[2].variants[0].explain.vi;
  assert.ok(!/luôn được giữ lại/.test(p3VarExplain), 'Must not assert 1-3% is always retained as a constant');
  // Explicit simplifying assumption in p2 and its variant
  assert.ok(/giả định/i.test(L.steps.practice.questions[1].prompt.vi), 'p2 prompt must state simplifying assumption');
  assert.ok(/giả định/i.test(L.steps.practice.questions[1].variants[0].prompt.vi), 'p2 variant prompt must state simplifying assumption');

  // Skills & variants checks
  const withVariants = L.steps.practice.questions.filter((q) => Array.isArray(q.variants) && q.variants.length > 0);
  assert.ok(withVariants.length >= 2, 'Need >= 2 practice questions with variants');
  for (const q of [...L.steps.practice.questions, ...L.steps.apply.questions]) {
    assert.ok(Array.isArray(q.skills) && q.skills.length >= 1, `${q.id}: missing skills`);
  }

  // Independent math verification
  const p1 = L.steps.practice.questions[0];
  assert.equal(p1.id, 'b7wb-p1');
  assert.equal(p1.type, 'numeric');
  assert.equal((1250 - 1190) / 8, p1.answer);
  assert.equal(p1.answer, 7.5);
  assert.equal(p1.tolerance, 0.1);
  assert.equal(Math.round(((80 - 20) / 80) * 100), 75);

  // Widget pure model checks
  const m1 = model.evaluateBalance({ condition: 'mild', weighed: true });
  assert.equal(m1.p1.loss + m1.p2.loss, m1.p3.loss);
  assert.equal(m1.p1.loss, 32);
  assert.equal(m1.p2.loss, 12);
  const m2 = model.evaluateBalance({ condition: 'windy', weighed: true });
  assert.equal(m2.p1.loss + m2.p2.loss, m2.p3.loss);
  assert.ok(m2.p1.loss > m1.p1.loss && m2.p2.loss > m1.p2.loss);

  // 4-stage widget DOM interaction with strict ordering & ctx.done only (Rule 81)
  const doneIds = new Set();
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  mount(host, { done(id) { doneIds.add(id); } });
  const wrap = host.children[0];
  const [s1, s2, s3, s4] = wrap.children;

  // Initial state: s1 visible; s2, s3, s4 hidden
  assert.equal(s1.hidden, false);
  assert.equal(s2.hidden, true);
  assert.equal(s3.hidden, true);
  assert.equal(s4.hidden, true);

  // Out-of-order clicks BEFORE Step 1 must be blocked
  const condRow = s2.children[2];
  const weighBtn = s2.children[3].children[0];
  weighBtn.click();
  condRow.children[1].click();
  weighBtn.click();
  s3.children[1].children[1].click();
  s4.children[1].children[1].click();
  assert.equal(doneIds.size, 0, 'No stage callback may fire before Step 1 prediction is recorded');

  // Step 1: selecting "Pot 2 loses more" (bare moist soil) must NOT be graded wrong; it records hypothesis & unlocks Step 2
  s1.children[1].children[1].click(); // Pot 2 loses more
  assert.equal(doneIds.has('predict'), true, 'Any unmeasured prediction must be recorded without grading wrong');
  assert.equal(s2.hidden, false);
  assert.equal(s3.hidden, true);

  // Out-of-order click on s3 before weighing both conditions must be blocked
  s3.children[1].children[1].click();
  assert.equal(doneIds.has('explain'), false);

  // Step 2: test both conditions -> unlocks Step 3 & compares recorded prediction
  const svg = s2.children[1];
  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-init');
  weighBtn.click(); // mild
  assert.equal(doneIds.has('test'), false);
  assert.equal(s3.hidden, true);
  assert.ok(/Đối chiếu/.test(s2.children[4].textContent), 'Step 2 must compare measurement against recorded prediction');
  condRow.children[1].click(); // switch to windy
  weighBtn.click(); // windy
  assert.equal(doneIds.has('test'), true);
  assert.equal(s3.hidden, false);
  assert.equal(s4.hidden, true);
  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-weighed');

  // Out-of-order click on s4 before s3 must be blocked
  s4.children[1].children[1].click();
  assert.equal(doneIds.has('solve'), false);

  // Step 3: Why Pot 3 (plant + bare soil) loses the most -> unlocks Step 4
  assert.ok(m1.p3.loss > m1.p1.loss && m1.p3.loss > m1.p2.loss, 'Pot 3 must lose the most');
  s3.children[1].children[0].click(); // wrong
  assert.equal(doneIds.has('explain'), false);
  assert.equal(s4.hidden, true);
  s3.children[1].children[1].click(); // right
  assert.equal(doneIds.has('explain'), true);
  assert.equal(s4.hidden, false);

  // Step 4: Solve new (60 - 18 = 42 g, graded after measurement)
  s4.children[1].children[0].click(); // 18 g wrong
  assert.equal(doneIds.has('solve'), false);
  s4.children[1].children[1].click(); // 42 g right
  assert.equal(doneIds.has('solve'), true);

  // Rule 77 SVG font checks
  assertPhoneViFontSize(L.steps.hook.figure.svg, 'hook');
  L.steps.why.blocks[0].items.forEach((it, i) => assertPhoneViFontSize(it.svg, `why-${i}`));
  assertPhoneViFontSize(L.steps.practice.questions[1].figure.svg, 'connect-p2');
  assertPhoneViFontSize(L.steps.summary.figure.svg, 'summary');
  L.steps.summary.keyPoints.forEach((kp, i) => assertPhoneViFontSize(kp.svg, `kp-${i}`));
});
