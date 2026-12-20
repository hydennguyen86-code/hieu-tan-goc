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
      value: '',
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
      click() { if (this.listeners.click) this.listeners.click({}); },
      setInput(val) { this.value = String(val); if (this.listeners.input) this.listeners.input({}); }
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
    : path.join(DIR, '..', 'lessons', 'b7-dragonfruit-lights');
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'widgets.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'lesson.js'), 'utf8'), sandbox);
  return {
    L: lessons['b7-dragonfruit-lights'],
    mount: widgets['b7-dragonfruit-lights/night-dial'],
    model: KL.models['b7-dragonfruit-lights/night-dial'],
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

test('b7-dragonfruit-lights: pure model, widget ctx.done (Rule 81), Rule 77 fonts, math & Rule 72', () => {
  const { L, mount, model, doc } = loadLessonAndWidget();
  assert.ok(L && mount && model);
  assert.equal(L.version, 3);
  assert.equal(L.steps.practice.questions.length, 6);
  assert.equal(L.steps.apply.questions.length, 4);
  assert.equal(L.steps.hook.answer, 1);

  // Independent math verification (Rule 79: Nov 4 = night 1 => night 15 = 4 + 15 - 1 = 18)
  assert.equal(4 + 15 - 1, 18);
  assert.equal(L.steps.practice.questions[0].answer, 18);
  assert.equal(model.evaluateSchedule(18, 6).longestDark - model.evaluateSchedule(21, 6).longestDark, 3);
  assert.equal(8 - 0.5, 7.5);
  assert.equal(L.steps.practice.questions[3].answer, 7.5);
  assert.equal((60 - 20) / 60, 2 / 3);
  assert.equal(15 * 9, 135);
  assert.equal(L.steps.practice.questions[5].kind, 'find-error');
  assert.equal(model.evaluateSchedule(21, 6).blooms, false);
  assert.equal(model.evaluateSchedule(18, 8).blooms, false);
  assert.equal(model.evaluateSchedule(20, 8).blooms, true);
  assert.equal(model.evaluateSchedule(19, 10).longestDark, 1);
  assert.equal(model.evaluateSchedule(19, 10).blooms, true);

  // Widget real DOM interaction (Luật 81: ctx chỉ có done)
  const doneIds = new Set();
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  mount(host, { done(id) { doneIds.add(id); } });
  const wrap = host.children[0];
  const svg = wrap.children[1];
  const sliderRow = wrap.children[2];
  const btnRow = wrap.children[3];
  const slider = sliderRow.children[1];

  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-initial');
  assert.equal(doneIds.size, 0);

  // Click 8 h button + slide to 20 => center-8h done
  btnRow.children[1].click();
  slider.setInput(20);
  assert.ok(doneIds.has('center-8h'));
  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-bloom-8h');

  // Click 10 h button + slide to 19 => test-10h done
  btnRow.children[2].click();
  slider.setInput(19);
  assert.ok(doneIds.has('test-10h'));

  // Rule 77: Hook, Why, Connect, Data, Summary map, KeyPoints
  assertPhoneViFontSize(L.steps.hook.figure.svg, 'hook');
  L.steps.why.blocks[0].items.forEach((it, idx) => assertPhoneViFontSize(it.svg, `why-${idx}`));
  assertPhoneViFontSize(L.steps.practice.questions[1].figure.svg, 'connect-p2');
  assertPhoneViFontSize(L.steps.practice.questions[2].figure.svg, 'data-p3');
  assertPhoneViFontSize(L.steps.summary.figure.svg, 'summary-map');
  L.steps.summary.keyPoints.forEach((kp, idx) => assertPhoneViFontSize(kp.svg, `kp-${idx}`));

  // Rule 72: Option balance
  assertOptionBalance(L);

  // Related links cover both
  const links = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(links.includes('b7-responses'));
  assert.ok(links.includes('b7-reproduction'));
});
