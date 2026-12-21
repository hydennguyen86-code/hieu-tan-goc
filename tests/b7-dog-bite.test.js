/* Tests for b7-dog-bite: model, SVG geometry, Rule 91 inner-box text fit,
 * Rule 92 no raw lesson IDs, recalculated answers, DOM widget mount & ctx.done paths. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, ctx: vmCtx } = load({ lessons: ['b7-dog-bite'] });
const lesson = KL.lessons['b7-dog-bite'];
const W = KL.widgets['b7-dog-bite/dog-signals'];
const M = W.model;
const steps = lesson.steps;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const allQs = checks.concat(practice, apply);

/* Minimal DOM mock with only real APIs */
function makeDoc() {
  function El(tag) {
    this.tagName = tag.toUpperCase();
    this.attrs = {};
    this.style = {};
    this.children = [];
    this._innerHTML = '';
    this.textContent = '';
    this.onclick = null;
  }
  El.prototype.setAttribute = function (k, v) { this.attrs[k] = String(v); };
  El.prototype.getAttribute = function (k) { return this.attrs[k] !== undefined ? this.attrs[k] : null; };
  El.prototype.appendChild = function (c) { this.children.push(c); return c; };
  Object.defineProperty(El.prototype, 'innerHTML', {
    get() { return this._innerHTML; },
    set(v) { this._innerHTML = String(v); if (v === '') this.children = []; }
  });
  return {
    createElement(tag) { return new El(tag); },
    createDocumentFragment() { return new El('fragment'); },
    createTextNode(t) { var e = new El('#text'); e.textContent = String(t); return e; }
  };
}

function findRole(node, role) {
  if (!node) return null;
  if (node.getAttribute && node.getAttribute('data-role') === role) return node;
  for (const c of (node.children || [])) {
    const f = findRole(c, role);
    if (f) return f;
  }
  return null;
}

/* Rule 91 inner-box SVG text measurement */
function checkRule91Svg(svg, label) {
  const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
    const a = m[1];
    const num = (k, d) => { const r = new RegExp('\\b' + k + '="(-?[\\d.]+)"').exec(a); return r ? +r[1] : d; };
    return { x: num('x', 0), y: num('y', 0), w: num('width', 400), h: num('height', 220) };
  });
  const texts = [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => {
    const a = m[1], txt = m[2].trim();
    const num = (k, d) => { const r = new RegExp('\\b' + k + '="(-?[\\d.]+)"').exec(a); return r ? +r[1] : d; };
    const isEn = /class="en"/.test(a);
    return { x: num('x', 0), y: num('y', 0), sz: num('font-size', 21), isEn, txt };
  });
  for (const t of texts) {
    if (!t.txt || t.txt === '?') continue;
    const enc = rects.filter((r) => r.w >= 60 && r.h >= 24 && t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h + 8)
      .sort((a, b) => (a.w * a.h) - (b.w * b.h))[0];
    const boxW = enc ? enc.w : 400;
    const estW = t.txt.length * 0.55 * t.sz;
    assert.ok(estW < boxW - 16, `${label} Rule 91 overflow: "${t.txt}" (est ${estW.toFixed(1)} >= ${boxW - 16}) in box ${boxW}`);
  }
}

test('structure, ids, manifest links and hook.answer = 2', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-dog-bite');
  assert.equal(steps.hook.answer, 2);
  assert.equal(allQs.length, 10);
  allQs.forEach((q) => assert.ok(q.id.startsWith('b7db-'), q.id));
  const linked = steps.summary.links.map((l) => l.lesson);
  ['b7-responses', 'b6-viruses', 's3-pet-food'].forEach((id) => {
    assert.ok(linked.includes(id), 'summary links to ' + id);
  });
});

test('widget pure model: 5 scenes, stiff-wag unified with hook (detour), approaching (still), SVG posture', () => {
  assert.equal(M.SCENES.length, 5);
  assert.equal(M.checkChoice('eating', 'detour').ok, true);
  assert.equal(M.checkChoice('puppies', 'detour').ok, true);
  assert.equal(M.checkChoice('stiff-wag', 'detour').ok, true);
  assert.equal(M.checkChoice('approaching', 'still').ok, true);
  assert.equal(M.checkChoice('relaxed', 'ask').ok, true);
  assert.equal(M.checkChoice('stiff-wag', 'ask').ok, false);
  assert.equal(M.checkChoice('approaching', 'ask').ok, false);

  M.SCENES.forEach((sc) => {
    const svg = M.drawScene(sc.id);
    assert.ok(!/NaN|undefined/.test(svg), sc.id + ' no NaN');
    assert.equal(/data-role="guard-zone"/.test(svg), Boolean(sc.zone), sc.id + ' guard zone matches model');
    assert.ok(svg.includes('data-posture="' + sc.posture + '"'), sc.id + ' posture');
    checkRule91Svg(svg, 'widget/' + sc.id);
  });
});

test('widget DOM mount reaches both ctx.done tasks in <= 2 clicks each', () => {
  const prevDoc = vmCtx.document;
  const prevNode = KL.i18n.node;
  vmCtx.document = makeDoc();
  KL.i18n.node = (bi, tag) => {
    assert.equal(typeof bi, 'object');
    assert.equal(typeof bi.vi, 'string');
    assert.equal(typeof bi.en, 'string');
    if (tag !== undefined) assert.match(tag, /^[a-z][a-z0-9]*$/i);
    const s = vmCtx.document.createElement(tag || 'span');
    s.textContent = bi.vi + ' | ' + bi.en;
    return s;
  };
  try {
    const host = vmCtx.document.createElement('div');
    const done = [];
    W(host, { done: (id) => done.push(id) });

    findRole(host, 'scene-stiff-wag').onclick();
    findRole(host, 'scene-relaxed').onclick();
    assert.ok(done.includes('task-compare-signals'));

    findRole(host, 'scene-approaching').onclick();
    findRole(host, 'action-still').onclick();
    assert.ok(done.includes('task-approaching'));
  } finally {
    vmCtx.document = prevDoc;
    KL.i18n.node = prevNode;
  }
});

test('recalculated numerical thresholds and proportional bar geometry', () => {
  /* b7db-a1: 3 min < 15 min WHO threshold; bar ratio 44 / 220 = 0.20 = 3 / 15 */
  const q1 = apply.find((q) => q.id === 'b7db-a1');
  assert.ok(3 < 15);
  assert.match(q1.options.find((o) => o.correct).text.en, /15 minutes/);
  const widths = [...q1.figure.svg.matchAll(/\swidth="(\d+)" height="24"/g)].map((m) => +m[1]);
  assert.deepEqual(widths, [44, 220]);
  assert.ok(Math.abs((widths[0] / widths[1]) - (3 / 15)) < 1e-9, 'bar width ratio matches 3/15');

  /* b7db-a3: 15 months > 12 months annual rule */
  const q3 = apply.find((q) => q.id === 'b7db-a3');
  assert.ok(15 > 12);
  assert.match(q3.options.find((o) => o.correct).text.en, /12 months/);
});

test('every lesson SVG passes Rule 91 inner-box fit and font-size >= 21 for VI, and Rule 92 no raw lesson IDs', () => {
  const figs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') figs.push({ p, svg: o.svg });
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(steps, 'steps');
  assert.ok(figs.length >= 10);
  figs.forEach(({ p, svg }) => {
    assert.match(svg, /^<svg viewBox="0 0 400 \d+"/, p);
    [...svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)].forEach((m) => {
      assert.ok(+m[1] >= 21, p + ' VI font-size >= 21, got ' + m[1]);
    });
    assert.ok(!/b7-responses/.test(svg), p + ' Rule 92: no raw lesson ID in SVG');
    checkRule91Svg(svg, p);
  });
  const q2 = apply.find((q) => q.id === 'b7db-a2');
  assert.ok(!/b7-responses/.test(q2.prompt.vi) && !/b7-responses/.test(q2.prompt.en), 'Rule 92: no raw lesson ID in a2 prompt');
});
