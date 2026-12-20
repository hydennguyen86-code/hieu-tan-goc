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
    : path.join(DIR, '..', 'lessons', 'p9-rooftop-solar');
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'widgets.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'lesson.js'), 'utf8'), sandbox);
  return {
    L: lessons['p9-rooftop-solar'],
    mount: widgets['p9-rooftop-solar/roof-sizer'],
    model: KL.models['p9-rooftop-solar/roof-sizer'],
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

test('p9-rooftop-solar: model, widget ctx.done (Rule 81), Rule 77 fonts, math & Rule 72', () => {
  const { L, mount, model, doc } = loadLessonAndWidget();
  assert.ok(L && mount && model);
  assert.equal(L.version, 1);
  assert.equal(L.steps.hook.answer, 2);
  assert.equal(L.steps.practice.questions.length, 6);
  assert.equal(L.steps.apply.questions.length, 4);

  // Independent math verification using unrounded annual PVout / 365 before rounding panels
  const hcmDaily = 1426 / 365;
  const hnDaily = 912 / 365;
  assert.equal(Number(hcmDaily.toFixed(1)), 3.9);
  assert.equal(L.steps.practice.questions[0].answer, 3.9);
  assert.equal(Number((0.55 * hcmDaily).toFixed(2)), 2.15);
  assert.equal(L.steps.practice.questions[3].answer, 2.15);
  assert.equal(Math.ceil(10 / (0.55 * hcmDaily)), 5);
  assert.equal(Number((4 * 0.55 * hcmDaily).toFixed(2)), 8.6);
  assert.equal(Math.ceil(10 / (0.55 * hnDaily)), 8);
  assert.equal(Number((7 * 0.55 * hnDaily).toFixed(2)), 9.62);
  assert.equal(Number((8 * 0.55 * hnDaily).toFixed(2)), 10.99);
  assert.equal(8 - 5, 3);

  // Widget pure model (400 W panels) using unrounded annual PVout / 365
  assert.equal(model.evaluateRoof({ city: 'lamdong', panels: 5 }).met, false);
  assert.equal(model.evaluateRoof({ city: 'lamdong', panels: 6 }).met, true);
  assert.equal(model.evaluateRoof({ city: 'lamdong', panels: 6 }).minNeeded, 6);
  assert.equal(model.evaluateRoof({ city: 'hcm', panels: 6 }).met, false);
  assert.equal(model.evaluateRoof({ city: 'hcm', panels: 7 }).met, true);
  assert.equal(model.evaluateRoof({ city: 'hcm', panels: 7 }).minNeeded, 7);
  // Crucial unrounded edge case for Hanoi (912/365): 10 panels = 299.84 kWh < 300 -> needs 11 panels!
  const hn10 = model.evaluateRoof({ city: 'hanoi', panels: 10 });
  assert.equal(hn10.monthly, 299.8);
  assert.equal(hn10.met, false);
  assert.equal(hn10.minNeeded, 11);
  assert.equal(model.evaluateRoof({ city: 'hanoi', panels: 11 }).met, true);

  // Real DOM interaction with ctx.done only (Rule 81)
  const doneIds = new Set();
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  mount(host, { done(id) { doneIds.add(id); } });
  const wrap = host.children[0];
  const svg = wrap.children[1];
  const cityRow = wrap.children[2];
  const ctrlRow = wrap.children[3];
  const plusBtn = ctrlRow.children[1];

  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-init');
  assert.equal(doneIds.size, 0);

  // Tap + twice in Lam Dong (4 -> 6) => size-lam-dong done
  plusBtn.click();
  plusBtn.click();
  assert.ok(doneIds.has('size-lam-dong'));

  // Switch to Hanoi + tap + from 6 to 10 (299.8 kWh < 300 => not done), then 11 => size-hcm done
  cityRow.children[2].click();
  for (let k = 0; k < 4; k++) plusBtn.click();
  assert.equal(doneIds.has('size-hcm'), false);
  plusBtn.click();
  assert.ok(doneIds.has('size-hcm'));
  assertPhoneViFontSize(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-hanoi');

  // Rule 77 checks on all SVGs
  assertPhoneViFontSize(L.steps.hook.figure.svg, 'hook');
  L.steps.why.blocks[0].items.forEach((it, i) => assertPhoneViFontSize(it.svg, `why-${i}`));
  assertPhoneViFontSize(L.steps.practice.questions[1].figure.svg, 'connect-p2');
  assertPhoneViFontSize(L.steps.practice.questions[2].figure.svg, 'table-p3');
  assertPhoneViFontSize(L.steps.summary.figure.svg, 'summary');
  L.steps.summary.keyPoints.forEach((kp, i) => assertPhoneViFontSize(kp.svg, `kp-${i}`));

  // Table numbers verified in SVG
  const tbl = L.steps.practice.questions[2].figure.svg;
  ['1 583', '1 431', '1 426', '912'].forEach((n) => assert.ok(tbl.includes(n), `missing ${n}`));

  assertOptionBalance(L);
  const links = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(links.includes('p9-electric-power'));
  assert.ok(links.includes('m9-inequalities'));
});
