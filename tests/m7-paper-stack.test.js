'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = fs.existsSync(path.join(__dirname, 'lesson.js'))
  ? __dirname
  : path.join(__dirname, '..', 'lessons', 'm7-paper-stack');
const lessonSrc = fs.readFileSync(path.join(dir, 'lesson.js'), 'utf8');
const widgetSrc = fs.readFileSync(path.join(dir, 'widgets.js'), 'utf8');

function makeMiniDom() {
  function El(tag) {
    this.tagName = String(tag).toUpperCase();
    this.className = '';
    this.attrs = {};
    this.style = {};
    this.hidden = false;
    this.children = [];
    this.listeners = {};
    this._text = '';
    this._html = '';
  }
  El.prototype = {
    get textContent() {
      if (this.children.length) return this.children.map((c) => c.textContent).join('');
      return this._text;
    },
    set textContent(v) { this._text = String(v); this.children = []; },
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = String(v); },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k] ?? null; },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    click() { (this.listeners.click || []).forEach((fn) => fn({ target: this, currentTarget: this })); },
    findAll(pred, out = []) {
      if (pred(this)) out.push(this);
      for (const c of this.children) if (c && c.findAll) c.findAll(pred, out);
      return out;
    }
  };
  const doc = {
    createElement(tag) { return new El(tag); },
    createElementNS(_ns, tag) { return new El(tag); },
    createTextNode(t) { const n = new El('#text'); n._text = String(t); return n; }
  };
  const host = new El('div');
  host.ownerDocument = doc;
  return { doc, host };
}

test('m7-paper-stack: proportionality vs fixed covers, measurement error, missing data counterexample p5, 2-book diff p6, strict 4-stage DOM gating', () => {
  const registered = {};
  const widgets = {};
  const KL = {
    i18n: {
      node(bi) { return { textContent: bi.vi, bi }; }
    },
    svg: {
      t(x, y, vi, en, opts = {}) {
        return `<text x="${x}" y="${y}" font-size="${opts.size || 21}" text-anchor="${opts.anchor || 'start'}">${vi}</text>`;
      }
    },
    registerLesson(l) { registered[l.id] = l; },
    registerWidget(id, fn) { widgets[id] = fn; },
    models: {}
  };
  const ctx = { window: { KL }, KL, Math, Number, String, Array, Object, Boolean, Set, encodeURIComponent };
  vm.runInNewContext(lessonSrc, ctx);
  vm.runInNewContext(widgetSrc, ctx);

  const lesson = registered['m7-paper-stack'];
  assert.ok(lesson, 'Lesson registered');
  assert.equal(lesson.grade, 7);
  assert.equal(lesson.steps.hook.answer, 2, 'Hook answer at index 2');

  const { stackThickness, estimatePerSheet, diffEstimate } = KL.models['m7-paper-stack/stack-gauge'];

  // Pure stack is directly proportional: H/n constant
  const pure50 = stackThickness(50, 0.10, 0);
  const pure100 = stackThickness(100, 0.10, 0);
  const pure200 = stackThickness(200, 0.10, 0);
  assert.equal(pure50.totalMm, 5.0);
  assert.equal(pure100.totalMm, 10.0);
  assert.equal(pure200.totalMm, 20.0);
  assert.equal(pure50.ratioPerSheet, 0.10);
  assert.equal(pure100.ratioPerSheet, 0.10);
  assert.equal(pure200.ratioPerSheet, 0.10);
  assert.equal(pure100.isProportional, true);

  // Stack + 2 fixed covers (4.0 mm) is NOT directly proportional: H/n varies with n
  const cov50 = stackThickness(50, 0.10, 4.0);
  const cov100 = stackThickness(100, 0.10, 4.0);
  const cov200 = stackThickness(200, 0.10, 4.0);
  assert.equal(cov50.totalMm, 9.0);
  assert.equal(cov100.totalMm, 14.0);
  assert.equal(cov200.totalMm, 24.0);
  assert.equal(cov50.ratioPerSheet, 0.18);
  assert.equal(cov100.ratioPerSheet, 0.14);
  assert.equal(cov200.ratioPerSheet, 0.12);
  assert.equal(cov100.isProportional, false);

  // Lesson numerical checks: hook (12/100=0.12), p1 (39/300=0.13), p3 ((15-3)/100=0.12), widget s4 ((11-3)/80=0.10), a1 (55/500=0.11 -> 120*0.11+3.2=16.4)
  assert.equal(estimatePerSheet(12, 100, 0), 0.12);
  assert.equal(estimatePerSheet(39, 300, 0), 0.13);
  assert.equal(estimatePerSheet(15, 100, 3), 0.12);
  assert.equal(estimatePerSheet(11, 80, 3), 0.10);
  assert.equal(stackThickness(120, estimatePerSheet(55, 500, 0), 3.2).totalMm, 16.4);

  // Measurement error p4 & a2: ±0.5 mm divided by n
  assert.equal(+(0.5 / 20).toFixed(4), 0.025);
  assert.equal(+(0.5 / 200).toFixed(4), 0.0025);
  assert.equal(+(0.5 / 100).toFixed(4), 0.005);
  assert.equal(+(11.5 / 100).toFixed(4), 0.115);

  // Counterexample p5 (missing cover thickness): 100 sheets + 2 covers = 16 mm -> different cover values yield different sheet thicknesses
  assert.equal(estimatePerSheet(16, 100, 4), 0.12);
  assert.equal(estimatePerSheet(16, 100, 6), 0.10);
  assert.notEqual(estimatePerSheet(16, 100, 4), estimatePerSheet(16, 100, 6));

  // Two matching books p6: (16.2 - 9.8) / (140 - 60) = 6.4 / 80 = 0.08 mm/sheet (covers cancel out = 5.0 mm)
  assert.equal(diffEstimate(9.8, 60, 16.2, 140), 0.08);
  assert.equal(+(9.8 - 60 * 0.08).toFixed(2), 5.0);
  assert.equal(+(16.2 - 140 * 0.08).toFixed(2), 5.0);

  // DOM 4-stage widget test (only ctx.done, Rule 81)
  const { host } = makeMiniDom();
  const doneIds = [];
  widgets['m7-paper-stack/stack-gauge'](host, { done(id) { doneIds.push(id); } });

  const stages = host.findAll((el) => el.className && el.className.includes('kl-stage '));
  assert.equal(stages.length, 4);
  const [s1, s2, s3, s4] = stages;

  // Initially stages 2, 3, 4 hidden
  assert.equal(s1.hidden, false);
  assert.equal(s2.hidden, true);
  assert.equal(s3.hidden, true);
  assert.equal(s4.hidden, true);

  // Premature clicks blocked
  s2.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  s3.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  s4.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  assert.deepEqual(doneIds, []);

  // Stage 1: accepts any prediction (even index 0)
  s1.findAll((e) => e.tagName === 'BUTTON')[0].click();
  assert.deepEqual(doneIds, ['predict']);
  assert.equal(s2.hidden, false);
  assert.equal(s3.hidden, true);

  // Stage 2: switch to 100 sheets AND turn on 2 covers -> unlocks Stage 3
  const s2Btns = s2.findAll((e) => e.tagName === 'BUTTON');
  const b100 = s2Btns.find((b) => b.textContent === '100 tờ');
  const bCov = s2Btns.find((b) => b.textContent.includes('Thêm 2 bìa cứng'));
  assert.ok(b100 && bCov, 'Stage 2 sheet and cover buttons exist');
  b100.click();
  assert.equal(s3.hidden, true, 'Need cover toggle too');
  bCov.click();
  assert.deepEqual(doneIds, ['predict', 'try']);
  assert.equal(s3.hidden, false);
  assert.equal(s4.hidden, true);

  // Stage 3: wrong option keeps Stage 4 locked; right option unlocks Stage 4
  const s3Btns = s3.findAll((e) => e.tagName === 'BUTTON');
  s3Btns[0].click();
  assert.equal(s4.hidden, true);
  s3Btns[1].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  assert.equal(s4.hidden, false);

  // Stage 4: solve 80 sheets + 3.0 mm covers = 11.0 mm -> 0.10 mm
  const s4Btns = s4.findAll((e) => e.tagName === 'BUTTON');
  s4Btns[0].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  s4Btns[1].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain', 'solve']);
});
