'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const DIR = __dirname;

function makeFakeDoc() {
  function mkEl(tag) {
    const el = {
      tagName: tag.toUpperCase(),
      className: '',
      attributes: {},
      children: [],
      listeners: {},
      _text: '',
      _html: '',
      get textContent() {
        if (this.children.length) return this.children.map((c) => c.textContent || '').join('');
        return this._text;
      },
      set textContent(v) {
        this._text = String(v);
        this.children = [];
      },
      get innerHTML() { return this._html; },
      set innerHTML(v) { this._html = String(v); },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k]; },
      appendChild(c) { this.children.push(c); return c; },
      addEventListener(ev, fn) { this.listeners[ev] = fn; },
      click() { if (this.listeners.click) this.listeners.click({}); }
    };
    return el;
  }
  return { createElement: mkEl, createElementNS: (_ns, tag) => mkEl(tag) };
}

function loadLessonAndWidget() {
  const lessons = {};
  const widgets = {};
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const KL = {
    i18n: {
      node(b) {
        return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' };
      }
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
    : path.join(DIR, '..', 'lessons', 'b7-sweat-refill');
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'widgets.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'lesson.js'), 'utf8'), sandbox);
  return {
    L: lessons['b7-sweat-refill'],
    mount: widgets['b7-sweat-refill/hydration-pace'],
    model: KL.models['b7-sweat-refill/hydration-pace'],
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
    const viSize = sizes[i];
    const px = viSize * 340 / w;
    assert.ok(px >= 17.5, `${label}: VI font ${viSize} at vb ${w} => ${px.toFixed(2)}px < 17.5px`);
  }
}

function assertOptionBalance(L) {
  const mcqs = [
    { id: 'hook', options: L.steps.hook.options, answer: L.steps.hook.answer },
    ...L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => ({
      id: b.question.id,
      options: b.question.options,
      answer: b.question.options.findIndex((o) => o.correct)
    })),
    ...L.steps.practice.questions.filter((q) => q.type === 'mcq').map((q) => ({
      id: q.id,
      options: q.options,
      answer: q.options.findIndex((o) => o.correct)
    })),
    ...L.steps.apply.questions.filter((q) => q.type === 'mcq').map((q) => ({
      id: q.id,
      options: q.options,
      answer: q.options.findIndex((o) => o.correct)
    }))
  ];
  for (const lang of ['vi', 'en']) {
    let shortestCorrect = 0;
    let longestCorrect = 0;
    for (const q of mcqs) {
      const lens = q.options.map((o) => o.text[lang].trim().length);
      const minL = Math.min(...lens);
      const maxL = Math.max(...lens);
      assert.ok(maxL / minL <= 1.35 || maxL - minL <= 16, `${q.id} (${lang}): length imbalance ${minL}..${maxL}`);
      const cLen = lens[q.answer];
      if (lens.filter((l) => l === minL).length === 1 && cLen === minL) shortestCorrect++;
      if (lens.filter((l) => l === maxL).length === 1 && cLen === maxL) longestCorrect++;
    }
    assert.ok(shortestCorrect / mcqs.length <= 0.4, `${lang}: correct is strictly shortest ${shortestCorrect}/${mcqs.length}`);
    assert.ok(longestCorrect / mcqs.length <= 0.4, `${lang}: correct is strictly longest ${longestCorrect}/${mcqs.length}`);
  }
}

test('b7-sweat-refill (v3): refill widget ctx.done (Rule 81), Rule 77 fonts, math & Rule 72', () => {
  const { L, mount, model, doc } = loadLessonAndWidget();
  assert.ok(L && mount && model);
  assert.equal(L.version, 3);
  assert.equal(L.steps.practice.questions.length, 6);
  assert.equal(L.steps.apply.questions.length, 4);
  assert.equal(L.steps.hook.answer, 1);

  // Independent math verification
  assert.equal(Math.round(((50.0 - 48.8) / 50.0) * 1000) / 10, 2.4);
  assert.equal(Math.round((50.0 - 49.3 + 0.5) * 10) / 10, 1.2);
  assert.equal(1000 / 200, 5);
  assert.equal(L.steps.practice.questions[4].answer, 5);
  assert.equal(Math.round(((1.1 + 0.5) * 1000) / 2), 800);
  assert.equal(L.steps.practice.questions[5].answer, 800);
  assert.equal(Math.round((0.8 * 1.5 * 1000) / 4), 300);

  // Widget model & real DOM interaction (Rule 81: ctx only provides done)
  assert.equal(model.CASES.short.targetMl, 900);
  assert.equal(model.CASES.long.targetMl, 1500);

  const tasks = {};
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  mount(host, { done(id) { tasks[id] = true; } });
  const wrap = host.children[0];
  const svg = wrap.children[1];
  const caseRow = wrap.children[2];
  const ctrlRow = wrap.children[3];
  const btnMinus100 = ctrlRow.children[0];
  const btnPlus100 = ctrlRow.children[1];
  const btnPlus500 = ctrlRow.children[2];
  const btnCheck = ctrlRow.children[3];

  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-initial');
  assert.equal(tasks['refill-short'], undefined);

  // Wrong check at 500 mL should NOT complete task
  btnPlus500.click();
  btnCheck.click();
  assert.equal(tasks['refill-short'], undefined);

  // Dial to 900 mL (+500, +100x4) and check => refill-short done
  btnPlus100.click();
  btnPlus100.click();
  btnPlus100.click();
  btnPlus100.click();
  btnCheck.click();
  assert.equal(tasks['refill-short'], true);
  assert.equal(tasks['refill-long'], undefined);

  // Switch to long match (target 1500 mL): +500 x 3, test -100 +100, check => refill-long done
  caseRow.children[1].click();
  btnPlus500.click();
  btnPlus500.click();
  btnPlus500.click();
  btnMinus100.click();
  btnPlus100.click();
  btnCheck.click();
  assert.equal(tasks['refill-long'], true);
  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-solved');

  // Rule 77: Hook, Why, Connect, Summary map, KeyPoints
  assertPhoneViFontSize(L.steps.hook.figure.svg, 'hook');
  L.steps.why.blocks[0].items.forEach((it, idx) => assertPhoneViFontSize(it.svg, `why-${idx}`));
  assertPhoneViFontSize(L.steps.practice.questions[0].figure.svg, 'connect-p1');
  assertPhoneViFontSize(L.steps.summary.figure.svg, 'summary-map');
  L.steps.summary.keyPoints.forEach((kp, idx) => assertPhoneViFontSize(kp.svg, `kp-${idx}`));

  // Rule 72: Option balance
  assertOptionBalance(L);

  // Related links cover both
  const links = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(links.includes('b7-water-nutrients'));
  assert.ok(links.includes('m7-proportion'));
});
