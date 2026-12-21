/* Tests for b7-sting-insects: 2-tab model, beetle/wasp counts & nest in SVG,
 * proportional season bar, Rule 91 inner-box check, Rule 92, DOM mount & ctx.done paths. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, ctx: vmCtx } = load({ lessons: ['b7-sting-insects'] });
const lesson = KL.lessons['b7-sting-insects'];
const W = KL.widgets['b7-sting-insects/insect-guard'];
const M = W.model;
const steps = lesson.steps;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const allQs = checks.concat(practice, apply);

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

function checkRule91Svg(svg, label) {
  const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
    const a = m[1];
    const num = (k, d) => { const r = new RegExp('\\b' + k + '="(-?[\\d.]+)"').exec(a); return r ? +r[1] : d; };
    return { x: num('x', 0), y: num('y', 0), w: num('width', 400), h: num('height', 220) };
  });
  const texts = [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => {
    const a = m[1], txt = m[2].trim();
    const num = (k, d) => { const r = new RegExp('\\b' + k + '="(-?[\\d.]+)"').exec(a); return r ? +r[1] : d; };
    return { x: num('x', 0), y: num('y', 0), sz: num('font-size', 21), txt };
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

test('structure, ids, manifest links and hook.answer = 1', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-sting-insects');
  assert.equal(steps.hook.answer, 1);
  assert.equal(allQs.length, 10);
  allQs.forEach((q) => assert.ok(q.id.startsWith('b7si-'), q.id));
  const linked = steps.summary.links.map((l) => l.lesson);
  ['b7-responses', 'b6-animals', 'b7-reproduction'].forEach((id) => {
    assert.ok(linked.includes(id), 'summary links to ' + id);
  });
});

test('widget model & SVG counts match exactly for room beetles and wasp near nest', () => {
  const cases = [
    { screen: false, curtain: false, lamp: true, exp: 6 },
    { screen: false, curtain: true, lamp: true, exp: 3 },
    { screen: false, curtain: false, lamp: false, exp: 2 },
    { screen: false, curtain: true, lamp: false, exp: 0 },
    { screen: true, curtain: false, lamp: true, exp: 0 }
  ];
  cases.forEach((c) => {
    assert.equal(M.beetlesInRoom(c), c.exp);
    const svg = M.drawRoom(c);
    const drawn = (svg.match(/data-role="beetle"/g) || []).length;
    assert.equal(drawn, c.exp, 'drawn beetles match model');
    checkRule91Svg(svg, 'room/' + JSON.stringify(c));
  });

  ['swat', 'still'].forEach((act) => {
    const res = M.waspResponse(act);
    const svg = M.drawWaspScene(act);
    const wasps = (svg.match(/data-role="wasp"/g) || []).length;
    const waves = (svg.match(/data-role="pheromone-wave"/g) || []).length;
    assert.equal(wasps, res.wasps);
    assert.equal(waves > 0, res.pheromone);
    assert.ok(/data-role="nest"/.test(svg), 'wasp scene depicts nest context');
    checkRule91Svg(svg, 'wasp/' + act);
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

    /* 1 click: close screen -> 0 beetles */
    findRole(host, 'toggle-screen').onclick();
    assert.ok(done.includes('task-room-zero'));

    /* 2 clicks: switch to wasp tab, pick stand still */
    findRole(host, 'tab-wasp').onclick();
    findRole(host, 'wasp-still').onclick();
    assert.ok(done.includes('task-wasp-calm'));
  } finally {
    vmCtx.document = prevDoc;
    KL.i18n.node = prevNode;
  }
});

test('recalculated season bar geometry (months 7-10 = 4/12 of 360px = 120px, month 9 inside)', () => {
  const q2 = apply.find((q) => q.id === 'b7si-a2');
  assert.ok(9 >= 7 && 9 <= 10);
  const svg = q2.figure.svg;
  const peakM = /data-role="peak-bar" x="(\d+)" y="\d+" width="(\d+)"/.exec(svg);
  const dotM = /data-role="month9-dot" cx="(\d+)"/.exec(svg);
  assert.ok(peakM && dotM);
  assert.equal(+peakM[1], 200);
  assert.equal(+peakM[2], 120);
  assert.ok(+dotM[1] > +peakM[1] && +dotM[1] < +peakM[1] + +peakM[2], 'month 9 dot sits inside peak bar');
});

test('every lesson SVG passes Rule 91 inner-box fit, font-size >= 21 for VI, and Rule 92 no raw lesson IDs', () => {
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
  const q1 = apply.find((q) => q.id === 'b7si-a1');
  assert.ok(!/b7-responses/.test(q1.prompt.vi) && !/b7-responses/.test(q1.prompt.en), 'Rule 92: no raw lesson ID in a1 prompt');
});
