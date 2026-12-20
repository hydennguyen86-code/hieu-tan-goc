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
      attributes: {},
      children: [],
      listeners: {},
      value: '70',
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
      click() { if (this.listeners.click) this.listeners.click({}); },
      setSlider(v) { this.value = String(v); if (this.listeners.input) this.listeners.input({}); }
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
    : path.join(DIR, '..', 'lessons', 'b8-herd-immunity');
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'widgets.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'lesson.js'), 'utf8'), sandbox);
  return {
    L: lessons['b8-herd-immunity'],
    mount: widgets['b8-herd-immunity/herd-grid'],
    model: KL.models['b8-herd-immunity/herd-grid'],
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

function assertOptionBalance(L) {
  const mcqs = [
    { id: 'hook', options: L.steps.hook.options, answer: L.steps.hook.answer },
    ...L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => ({
      id: b.question.id, options: b.question.options, answer: b.question.options.findIndex((o) => o.correct)
    })),
    ...L.steps.practice.questions.filter((q) => q.type === 'mcq').map((q) => ({
      id: q.id, options: q.options, answer: q.options.findIndex((o) => o.correct)
    })),
    ...L.steps.apply.questions.filter((q) => q.type === 'mcq').map((q) => ({
      id: q.id, options: q.options, answer: q.options.findIndex((o) => o.correct)
    }))
  ];
  for (const lang of ['vi', 'en']) {
    let shortest = 0, longest = 0;
    for (const q of mcqs) {
      const lens = q.options.map((o) => o.text[lang].trim().length);
      const minL = Math.min(...lens), maxL = Math.max(...lens);
      assert.ok(maxL / minL <= 1.35 || maxL - minL <= 16, `${q.id} (${lang}): imbalance ${minL}..${maxL}`);
      const cLen = lens[q.answer];
      if (lens.filter((l) => l === minL).length === 1 && cLen === minL) shortest++;
      if (lens.filter((l) => l === maxL).length === 1 && cLen === maxL) longest++;
    }
    assert.ok(shortest / mcqs.length <= 0.4, `${lang}: shortest ${shortest}/${mcqs.length}`);
    assert.ok(longest / mcqs.length <= 0.4, `${lang}: longest ${longest}/${mcqs.length}`);
  }
}

test('b8-herd-immunity: model, widget ctx.done (Rule 81), Rule 77 fonts, math & Rule 72', () => {
  const { L, mount, model, doc } = loadLessonAndWidget();
  assert.ok(L && mount && model);
  assert.equal(L.version, 1);
  assert.equal(L.steps.hook.answer, 3);
  assert.equal(L.steps.practice.questions.length, 6);
  assert.equal(L.steps.apply.questions.length, 4);

  // Independent math verification (including R0 range 12..18 and unrounded vs rounded p5)
  const hit12 = Number((((12 - 1) / 12) * 100).toFixed(1));
  const hit15 = Number((((15 - 1) / 15) * 100).toFixed(1));
  const hit18 = Number((((18 - 1) / 18) * 100).toFixed(1));
  assert.equal(hit12, 91.7);
  assert.equal(hit15, 93.3);
  assert.equal(hit18, 94.4);
  assert.ok(hit12 < 93, 'At R0 = 12, immunity threshold is 91.7% (< 93%)');
  assert.equal(L.steps.practice.questions[2].answer, 93.3);
  assert.equal(Number((93.3 / 0.97).toFixed(1)), 96.2);
  assert.equal(Number((((14 / 15) / 0.97) * 100).toFixed(1)), 96.2);
  assert.equal(L.steps.practice.questions[4].answer, 96.2);
  assert.equal(Number((((2 - 1) / 2) * 100).toFixed(1)), 50.0);
  assert.equal(Number((((6 - 1) / 6) * 100).toFixed(1)), 83.3);
  assert.ok(L.steps.practice.questions[2].explain.vi.includes('91,7%') && L.steps.practice.questions[2].explain.vi.includes('94,4%'));
  assert.ok(!L.steps.practice.questions[4].explain.vi.includes('lý giải vì sao WHO'));
  assert.ok(L.steps.practice.questions[5].options[0].feedback.vi.includes('7%') && L.steps.practice.questions[5].options[0].feedback.vi.includes('1/R₀'));
  assert.ok(L.steps.apply.questions[1].prompt.vi.includes('81 691 ca nghi trong năm 2025 (WHO/UNICEF/Gavi, 28/05/2025)'));
  assert.ok(L.steps.apply.questions[1].prompt.vi.includes('18/03/2025'));

  // Widget pure model (50 dots, step 2%) including exact boundary Reff = 1 and measles 94-96% (Rule 70)
  assert.equal(model.evaluateHerdGrid({ disease: 'r2', coverage: 50 }).reff, 1);
  assert.equal(model.evaluateHerdGrid({ disease: 'r2', coverage: 50 }).stopped, false);
  assert.equal(model.evaluateHerdGrid({ disease: 'r2', coverage: 52 }).stopped, true);
  assert.equal(model.evaluateHerdGrid({ disease: 'r6', coverage: 82 }).stopped, false);
  assert.equal(model.evaluateHerdGrid({ disease: 'r6', coverage: 84 }).stopped, true);
  assert.equal(model.evaluateHerdGrid({ disease: 'r15', coverage: 92 }).stopped, false);
  assert.equal(model.evaluateHerdGrid({ disease: 'r15', coverage: 94 }).stopped, true);
  assert.equal(model.evaluateHerdGrid({ disease: 'r15', coverage: 96 }).stopped, true);
  assert.equal(model.evaluateHerdGrid({ disease: 'r15', coverage: -20 }).coverage, 0);
  assert.equal(model.evaluateHerdGrid({ disease: 'r15', coverage: 140 }).coverage, 100);

  // Real DOM interaction with ctx.done only (Rule 81)
  const doneIds = new Set();
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  mount(host, { done(id) { doneIds.add(id); } });
  const wrap = host.children[0];
  const svg = wrap.children[1];
  const disRow = wrap.children[2];
  const sliderRow = wrap.children[3];
  const slider = sliderRow.children[1];

  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-init');
  assert.equal(doneIds.size, 0);
  assert.equal((svg.innerHTML.match(/<circle /g) || []).length, 50);

  // Default is r6, 70% -> slide to 86% => herd-r6 done
  slider.setSlider(86);
  assert.ok(doneIds.has('herd-r6'));

  // Switch to r15 (index 2), slide to 92% (still spreads), then 94% => herd-r15 done without needing 100%
  disRow.children[2].click();
  slider.setSlider(92);
  assert.equal(doneIds.has('herd-r15'), false);
  slider.setSlider(94);
  assert.ok(doneIds.has('herd-r15'));
  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-r15');

  // Rule 77 checks on all SVGs
  assertPhoneViFontSize(L.steps.hook.figure.svg, 'hook');
  L.steps.why.blocks[0].items.forEach((it, i) => assertPhoneViFontSize(it.svg, `why-${i}`));
  assertPhoneViFontSize(L.steps.practice.questions[1].figure.svg, 'connect-p2');
  assertPhoneViFontSize(L.steps.summary.figure.svg, 'summary');
  L.steps.summary.keyPoints.forEach((kp, i) => assertPhoneViFontSize(kp.svg, `kp-${i}`));

  // Table numbers verified in SVG
  const tbl = L.steps.practice.questions[1].figure.svg;
  ['50%', '83,3%', '? %'].forEach((n) => assert.ok(tbl.includes(n), `missing ${n}`));

  assertOptionBalance(L);
  const links = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(links.includes('b6-viruses'));
  assert.ok(links.includes('m8-fractions-alg'));
});
