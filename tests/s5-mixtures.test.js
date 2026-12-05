/* Pure model (mixture x method table), counted objects in the figures, answers, safety note and the separation bench
 * (run in a tiny fake DOM) for the s5-mixtures lesson. Vietnamese wording is NOT checked, except that every `why` is bilingual
 * and the safety note names a parent in both languages.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['s5-mixtures'] });
const WIDGET = 's5-mixtures/separation-bench';
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons['s5-mixtures'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
/* arrays from the vm context are from another realm: compare as plain JSON */
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '[" ]', 'g')) || []).length;
const piles = (svg) => (svg.match(/<path class="salt"/g) || []).length;   // a pile of salt is a path; a single crystal is a rect
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const checkOf = (id) => (blocks.find((b) => b.type === 'check' && b.question.id === id) || {}).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const chains = blocks.filter((b) => b.type === 'chain');
const sepChain = chains.find((c) => c.title.en === 'Separating the substances in a mixture');

/* what each tool does to each mixture: the science, written out here independently of the code */
const TABLE = {
  'sand-water': { sieve: 'none', filter: 'both', settle: 'both', magnet: 'none', sun: 'one' },
  'salt-water': { sieve: 'none', filter: 'none', settle: 'none', magnet: 'none', sun: 'one' },
  'oil-water': { sieve: 'none', filter: 'none', settle: 'both', magnet: 'none', sun: 'none' },
  'gravel-sand': { sieve: 'both', filter: 'none', settle: 'none', magnet: 'none', sun: 'none' },
  'iron-sand': { sieve: 'none', filter: 'none', settle: 'none', magnet: 'both', sun: 'none' }
};

test('the lesson validates and the widget is registered', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(typeof KL.widgets[WIDGET], 'function');
  assert.equal(steps.explore.widget, WIDGET);
});

/* ================= 1. the pure model ================= */
test('the model lists the five mixtures and the five tools', () => {
  same([...m.MIXES].sort(), Object.keys(TABLE).sort());
  same([...m.METHODS].sort(), ['filter', 'magnet', 'settle', 'sieve', 'sun']);
});

Object.keys(TABLE).forEach((mix) => {
  test('outcome / separates for ' + mix + ' with every tool', () => {
    Object.keys(TABLE[mix]).forEach((me) => {
      assert.equal(m.outcome(mix, me), TABLE[mix][me], mix + ' + ' + me);
      assert.equal(m.separates(mix, me), TABLE[mix][me] !== 'none', mix + ' + ' + me + ' separates');
    });
  });
});

test('sand + water: filter and settle keep both parts, sun gets the sand back only, sieve and magnet fail; best = filter + settle', () => {
  ['filter', 'settle'].forEach((x) => assert.equal(m.outcome('sand-water', x), 'both'));
  assert.equal(m.outcome('sand-water', 'sun'), 'one');
  ['sieve', 'magnet'].forEach((x) => assert.equal(m.outcome('sand-water', x), 'none'));
  same(m.bestMethods('sand-water'), ['filter', 'settle']);
  assert.equal(m.isSolution('sand-water'), false, 'sand does not dissolve');
});

test('salt + water: a solution; only the sun works (gets the salt back, water lost); filter does NOT separate salt', () => {
  assert.equal(m.isSolution('salt-water'), true);
  assert.equal(m.outcome('salt-water', 'sun'), 'one');
  assert.equal(m.separates('salt-water', 'sun'), true);
  assert.equal(m.separates('salt-water', 'filter'), false, 'dissolved salt goes through filter paper');
  ['sieve', 'filter', 'settle', 'magnet'].forEach((x) => assert.equal(m.separates('salt-water', x), false, x));
  same(m.bestMethods('salt-water'), ['sun'], 'no tool keeps both, so the best one is the one that gets the salt back');
});

test('oil + water: settling keeps both; filter and sun do not work', () => {
  assert.equal(m.outcome('oil-water', 'settle'), 'both');
  assert.equal(m.outcome('oil-water', 'filter'), 'none');
  assert.equal(m.outcome('oil-water', 'sun'), 'none');
  same(m.bestMethods('oil-water'), ['settle']);
  assert.equal(m.isSolution('oil-water'), false);
});

test('gravel + sand: only the sieve; iron + sand: only the magnet; neither is a solution', () => {
  same(m.bestMethods('gravel-sand'), ['sieve']);
  same(m.bestMethods('iron-sand'), ['magnet']);
  m.METHODS.filter((x) => x !== 'sieve').forEach((x) => assert.equal(m.separates('gravel-sand', x), false, 'gravel-sand ' + x));
  m.METHODS.filter((x) => x !== 'magnet').forEach((x) => assert.equal(m.separates('iron-sand', x), false, 'iron-sand ' + x));
  assert.equal(m.isSolution('gravel-sand'), false); assert.equal(m.isSolution('iron-sand'), false);
});

test('isSolution: only salt water; isLiquid: the three that contain water', () => {
  same(m.MIXES.filter((x) => m.isSolution(x)), ['salt-water']);
  same(m.MIXES.filter((x) => m.isLiquid(x)), ['sand-water', 'salt-water', 'oil-water']);
});

test('every mixture can be separated by at least one tool, and bestMethods only lists tools that separate', () => {
  m.MIXES.forEach((mix) => {
    const best = m.bestMethods(mix);
    assert.ok(best.length >= 1, mix);
    best.forEach((x) => assert.equal(m.separates(mix, x), true, mix + ' ' + x));
    assert.ok(m.METHODS.some((x) => m.separates(mix, x)));
  });
});

test('why: every (mixture, tool) has a non-empty bilingual explanation that agrees with the outcome', () => {
  m.MIXES.forEach((mix) => m.METHODS.forEach((me) => {
    const w = m.why(mix, me);
    assert.ok(w && typeof w.vi === 'string' && w.vi.trim().length > 10, mix + ' ' + me + ' vi');
    assert.ok(w && typeof w.en === 'string' && w.en.trim().length > 10, mix + ' ' + me + ' en');
    assert.ok(!/[ăâêôơưđàáảãạèéẻẽẹìíỉĩịòóỏõọùúủũụỳýỷỹỵ]/i.test(w.en), mix + ' ' + me + ': no Vietnamese letters in en');
    assert.notEqual(w.vi, w.en);
    const out = m.outcome(mix, me);
    if (out === 'none') assert.match(w.en, /\bnot\b|stay mixed|still/i, mix + ' ' + me + ' says it fails');
    else assert.match(w.en, /done|works|Pour|Scoop|keeps|left|dry sand|salt is left/i, mix + ' ' + me + ' says it works');
  }));
  assert.match(m.why('salt-water', 'filter').en, /still salty/);
  assert.match(m.why('salt-water', 'settle').en, /solution/);
  assert.match(m.why('oil-water', 'sun').en, /lid|slowly/);
  assert.match(m.why('iron-sand', 'sieve').en, /same size/);
  assert.match(m.why('sand-water', 'sieve').en, /smaller than the holes/);
});

test('model rejects unknown mixtures and methods (including names inherited from Object)', () => {
  ['wood', '', null, undefined, 'constructor', 'toString', 42].forEach((x) => {
    assert.throws(() => m.isSolution(x), String(x));
    assert.throws(() => m.outcome(x, 'sieve'), String(x));
    assert.throws(() => m.bestMethods(x), String(x));
    assert.throws(() => m.why(x, 'sieve'), String(x));
  });
  ['hammer', '', 'constructor', 42, undefined, null].forEach((x) => assert.throws(() => m.outcome('sand-water', x), String(x)));
  assert.throws(() => m.why('sand-water', 'hammer'));
});

/* ================= 2. the drawings ================= */
test('scene: a tick when the tool separates, a cross when it does not; nothing before a tool is chosen', () => {
  m.MIXES.forEach((mix) => m.METHODS.forEach((me) => {
    const s = m.sceneSvg(mix, me), none = m.outcome(mix, me) === 'none';
    assert.equal(count(s, 'ok'), none ? 0 : 1, mix + ' ' + me + ' tick');
    assert.equal(count(s, 'no'), none ? 1 : 0, mix + ' ' + me + ' cross');
  }));
  m.MIXES.forEach((mix) => { const s = m.sceneSvg(mix, null); assert.equal(count(s, 'ok') + count(s, 'no'), 0, mix); });
});

test('vapour rings (6) are drawn only for the sun, and only when the water really leaves', () => {
  m.MIXES.forEach((mix) => m.METHODS.forEach((me) => {
    const want = me === 'sun' && m.outcome(mix, me) !== 'none' ? 6 : 0;
    assert.equal(count(m.sceneSvg(mix, me), 'vap'), want, mix + ' + ' + me);
  }));
});

test('oil + water in the sun: no vapour rings, a cross, and the oil lies on top like a lid over the water', () => {
  const s = m.sceneSvg('oil-water', 'sun');
  assert.equal(count(s, 'vap'), 0);
  assert.equal(count(s, 'no'), 1);
  const oilTray = /<path class="oil" d="M186,177 L358,177/.exec(s), water = /<path class="water" d="M188,180/.exec(s);
  assert.ok(oilTray && water, 'a flat oil layer and a water body on the tray');
  assert.ok(oilTray.index > water.index, 'the oil is drawn over the water');
  assert.equal(piles(s), 0); assert.equal(count(s, 'salt'), 0);
});

test('salt + water in the sun: 3 piles of salt on the tray, 6 vapour rings; nothing to see in the glass before', () => {
  const s = m.sceneSvg('salt-water', 'sun');
  assert.equal(piles(s), 3); assert.equal(count(s, 'vap'), 6);
  // the dissolved salt is invisible: the "before" glass shows no crystal at all
  assert.equal(count(m.sceneSvg('salt-water', null), 'salt'), 0);
  assert.equal(count(m.sceneSvg('salt-water', 'filter'), 'salt'), 0, 'nothing stays on the filter paper');
  assert.equal(count(m.sceneSvg('salt-water', 'filter'), 'sand'), 0);
  assert.ok(count(m.sceneSvg('salt-water', 'filter'), 'water') >= 1, 'the water that runs through is still there');
});

test('sieve: pebbles stay above the mesh, sand falls below it', () => {
  const s = m.sceneSvg('gravel-sand', 'sieve');
  const right = (cls) => [...s.matchAll(new RegExp('<(?:ellipse|circle) class="' + cls + '" cx="([-\\d.]+)" cy="([-\\d.]+)"', 'g'))].map((x) => ({ x: +x[1], y: +x[2] })).filter((p) => p.x > 150);
  const pebbles = right('pebble'), sand = right('sand');
  assert.ok(pebbles.length >= 5 && sand.length >= 5);
  pebbles.forEach((p) => assert.ok(p.y < 98, 'pebble at y ' + p.y + ' is above the mesh (y 98)'));
  sand.forEach((p) => assert.ok(p.y > 98, 'sand at y ' + p.y + ' is below the mesh'));
});

test('magnet: iron filings cling to the magnet only when the mixture has iron', () => {
  assert.ok(count(m.sceneSvg('iron-sand', 'magnet'), 'iron') > 0);
  assert.equal(count(m.sceneSvg('sand-water', 'magnet'), 'iron'), 0);
  assert.equal(count(m.sceneSvg('gravel-sand', 'magnet'), 'iron'), 0);
  assert.equal(count(m.sceneSvg('gravel-sand', null), 'iron'), 0);
  assert.ok(count(m.sceneSvg('iron-sand', null), 'iron') > 0);
});

test('dry mixtures have no water in the picture; liquid ones have a glass', () => {
  ['gravel-sand', 'iron-sand'].forEach((mix) => {
    assert.equal(count(m.sceneSvg(mix, null), 'water'), 0, mix); assert.equal(count(m.sceneSvg(mix, null), 'vessel'), 0, mix);
  });
  ['sand-water', 'salt-water', 'oil-water'].forEach((mix) => assert.ok(count(m.sceneSvg(mix, null), 'vessel') >= 1, mix));
  assert.ok(count(m.sceneSvg('sand-water', null), 'sand') > 0, 'sand grains visible');
  assert.equal(count(m.sceneSvg('oil-water', 'settle'), 'water') >= 1, true);
  assert.equal(count(m.sceneSvg('sand-water', 'filter'), 'sand-layer'), 1, 'the sand stays on the paper');
});

/* ================= 3. figures in the lesson ================= */
test('salt-pan figures (separating chain, salt fields, key point, apply, review card): 3 piles of salt and 6 vapour rings each', () => {
  const figs = [sepChain.items[4], blocks.filter((b) => b.type === 'figure')[1], steps.summary.keyPoints[5], steps.apply.figure, steps.review.cards[6].figure].map(svgOf);
  assert.equal(figs.length, 5);
  figs.forEach((svg, i) => { assert.equal(piles(svg), 3, 'figure ' + i + ' piles'); assert.equal(count(svg, 'vap'), 6, 'figure ' + i + ' vapour rings'); });
  assert.match(sepChain.items[4].alt.en, /vapour/i); assert.match(sepChain.items[4].alt.en, /piles of salt/i);
});

test('the summary map shows the sun (salt) figure twice at most: 6 piles and 12 vapour rings in total, never vapour without salt', () => {
  const s = svgOf(steps.summary.figure);
  assert.equal(count(s, 'vap'), 12); assert.equal(piles(s), 6);
  assert.equal(count(s, 'vap'), piles(s) * 2);
});

test('no figure in the lesson draws vapour rings except with salt piles (oil + water in the sun is never shown as working)', () => {
  const all = [];
  const walk = (o) => { if (o && typeof o === 'object') { if (typeof o.svg === 'string') all.push(o.svg); Object.keys(o).forEach((k) => walk(o[k])); } };
  walk(steps);
  assert.ok(all.length > 15);
  all.forEach((svg, i) => assert.equal(count(svg, 'vap'), piles(svg) * 2, 'figure ' + i));
});

test('separating chain: pebbles + sieve, filter, oil settling, magnet, sun; counts of objects match the pictures', () => {
  assert.equal(sepChain.items.length, 5);
  assert.ok(count(svgOf(sepChain.items[0]), 'pebble') > 0);
  assert.ok(count(svgOf(sepChain.items[2]), 'oil') > 0);
  assert.ok(count(svgOf(sepChain.items[3]), 'iron') > 0);
  assert.equal(count(svgOf(sepChain.items[1]), 'iron'), 0);
  assert.equal(count(svgOf(sepChain.items[1]), 'sand-layer'), 1, 'the sand stays on the paper');
});

test('the filtered-salt figure shows nothing on the paper and a red cross; the hook shows salt water, not salt on the paper', () => {
  const fig = svgOf(blocks.filter((b) => b.type === 'figure')[0]);
  assert.equal(count(fig, 'no'), 1); assert.equal(count(fig, 'ok'), 0);
  assert.equal(count(fig, 'sand'), 0);
  assert.equal(count(svgOf(steps.hook.figure), 'vap'), 0);
});

/* ================= 4. answers and content ================= */
const allQuestions = () => {
  const out = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => out.push(b.question));
  steps.practice.questions.forEach((q) => out.push(q));
  steps.apply.questions.forEach((q) => out.push(q));
  return out;
};

test('every mcq has exactly one correct option and feedback on each wrong one', () => {
  const mcq = allQuestions().filter((q) => q.type === 'mcq');
  assert.ok(mcq.length >= 10, 'found ' + mcq.length);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, (q.id || q.prompt.en) + ' has one correct option');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, 'wrong option has feedback'));
  });
  const h = steps.hook;
  assert.ok(Number.isInteger(h.answer) && h.answer >= 0 && h.answer < h.options.length);
});

test('hook: dissolved salt goes through the filter paper with the water (the model says filter does not separate salt water)', () => {
  assert.match(steps.hook.options[steps.hook.answer].text.en, /Through the paper/);
  assert.equal(m.separates('salt-water', 'filter'), false);
  assert.match(steps.hook.reveal.en, /evaporate/);
});

test('mcq answers are the right science', () => {
  const right = (q) => q.options.find((o) => o.correct).text.en;
  assert.equal(right(checkOf('c-which-solution')), 'The sugar water');
  assert.equal(right(checkOf('c-iron')), 'Use a magnet');
  assert.match(right(practiceOf('p-filter-error')), /Dissolved salt goes through the paper/);
  assert.match(right(practiceOf('p-foil-whatif')), /No, a magnet does not pull aluminium/);
  assert.match(right(practiceOf('p-sugar-wait')), /No, it stays equally sweet/);
  assert.match(right(practiceOf('p-oil-filter')), /both soak through/);
  const a = (i) => right(steps.apply.questions[i]);
  assert.match(a(0), /evaporates faster/);
  assert.match(a(1), /settle, then filter/);
  assert.match(a(2), /Scoop the fat/);
  assert.match(a(3), /iron and steel/);
});

test('c-iron agrees with the model: magnet separates iron + sand; filter and sieve do not', () => {
  const q = checkOf('c-iron');
  assert.equal(m.separates('iron-sand', 'magnet'), true);
  assert.equal(m.separates('iron-sand', 'filter'), false);
  assert.equal(m.separates('iron-sand', 'sieve'), false);
  same(q.options.map((o) => o.text.en), ['Use a magnet', 'Use filter paper', 'Use a sieve']);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
});

test('p-oil-filter agrees with the model: filter fails for oil + water, settling works', () => {
  assert.equal(m.separates('oil-water', 'filter'), false);
  assert.equal(m.outcome('oil-water', 'settle'), 'both');
  assert.match(practiceOf('p-oil-filter').explain.en, /settle/);
});

test('p-sand-salt-order: filter, sand stays, collect the salt water, leave it in the sun, salt is left', () => {
  const q = practiceOf('p-sand-salt-order');
  assert.equal(q.type, 'order');
  same(q.items.map((i) => i.text.en), [
    'Pour the mixture through filter paper',
    'The sand stays on the paper',
    'Catch the salt water in a glass',
    'Pour the salt water onto a tray in the sun',
    'The water evaporates; the salt is left'
  ]);
  // why this order is the only possible one: filtering first is what keeps the sand, drying must come last
  assert.equal(m.outcome('sand-water', 'filter'), 'both');
  assert.equal(m.outcome('salt-water', 'sun'), 'one');
});

test('p-solution classify: salt and sugar solutions; sand, oil, pebbles + sand and salt + pepper are not', () => {
  const q = practiceOf('p-solution'), b = (re) => q.items.find((i) => re.test(i.text.en)).bucket;
  assert.equal(b(/^Salt stirred/), 'sol'); assert.equal(b(/^Sugar stirred/), 'sol');
  assert.equal(b(/^Sand stirred/), 'not'); assert.equal(b(/^Oil stirred/), 'not');
  assert.equal(b(/^Pebbles mixed/), 'not'); assert.equal(b(/^Salt mixed with pepper/), 'not');
  assert.equal(q.items.length, 6);
  // agrees with the model for the two it knows
  assert.equal(m.isSolution('salt-water'), true); assert.equal(m.isSolution('oil-water'), false); assert.equal(m.isSolution('sand-water'), false);
});

test('p-method classify: each item goes to the tool the model says works', () => {
  const q = practiceOf('p-method'), b = (re) => q.items.find((i) => re.test(i.text.en)).bucket;
  assert.equal(b(/^Pebbles mixed in sand/), 'sieve'); assert.equal(b(/^Mung beans/), 'sieve');
  assert.equal(b(/cloudy by sand/), 'filter'); assert.equal(b(/chalk dust/), 'filter');
  assert.equal(b(/^Steel pins/), 'magnet'); assert.equal(b(/^Iron paper clips/), 'magnet');
  assert.equal(b(/salt from sea water/), 'sun'); assert.equal(b(/salt back from salt water/), 'sun');
  assert.equal(m.separates('gravel-sand', 'sieve'), true); assert.equal(m.separates('sand-water', 'filter'), true);
  assert.equal(m.separates('iron-sand', 'magnet'), true); assert.equal(m.separates('salt-water', 'sun'), true);
  q.items.forEach((i) => assert.ok(q.buckets.some((k) => k.id === i.bucket)));
});

test('safety: a warning callout in step 3 (why) says to ask a parent about tasting and cutting, and to keep magnets from phones and cards', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn.length >= 1, 'a warning callout exists in the why step');
  assert.ok(warn.some((b) => /bố mẹ/i.test(b.text.vi) && /nam châm/i.test(b.text.vi)), 'vi: parent and magnet');
  assert.ok(warn.some((b) => /parent/i.test(b.text.en) && /taste/i.test(b.text.en) && /magnet/i.test(b.text.en) && /phone/i.test(b.text.en)), 'en: parent, taste, magnet, phones');
  assert.match(steps.apply.mission.en, /parent/i);
});

test('the lesson says the sieve is a simple model and corrects three myths', () => {
  const model = blocks.find((b) => b.type === 'callout' && b.kind === 'model');
  assert.ok(model && /simple model/i.test(model.text.en) && /finer sieve/i.test(model.text.en));
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').map((b) => b.text.en);
  assert.equal(myths.length, 3);
  assert.ok(myths.some((t) => /filter salt out of salt water/i.test(t)));
  assert.ok(myths.some((t) => /Sand stirred into water is a solution/i.test(t)));
  assert.ok(myths.some((t) => /dissolves in water is gone/i.test(t)));
});

test('explore tasks are exactly the ctx.done ids in widgets.js', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 's5-mixtures', 'widgets.js'), 'utf8');
  const calls = [...new Set([...src.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((x) => x[1]))].sort();
  same(steps.explore.tasks.map((t) => t.id).sort(), calls);
  same(calls, ['filter-sand', 'magnet', 'oil-settle', 'salt-filter', 'salt-sun']);
});

test('links go to real lessons', () => {
  steps.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], l.lesson));
});

/* ================= 5. the bench in a tiny fake DOM ================= */
class El {
  constructor(tag) { this.tagName = tag; this.attrs = {}; this.children = []; this.listeners = {}; this.parentNode = null; this.className = ''; this.hidden = false; this.disabled = false; this.style = {}; this._text = ''; this._html = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parentNode = null; return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); }
  click() { if (this.disabled) return; (this.listeners.click || []).forEach((f) => f({ target: this })); }
  set innerHTML(v) { this._html = String(v); this.children = []; }
  get innerHTML() { return this._html; }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
}
const walk = (el, f) => { f(el); el.children.forEach((c) => walk(c, f)); };
const findAll = (el, pred) => { const o = []; walk(el, (e) => { if (pred(e)) o.push(e); }); return o; };
const find = (el, pred) => findAll(el, pred)[0] || null;
const role = (host, r) => find(host, (e) => e.attrs['data-role'] === r);
const drawn = (el) => findAll(el, () => true).map((e) => e._html).join('');
const said = (host, r) => role(host, r).textContent;

function mount() {
  const h = (spec, attrs, children) => {
    const parts = spec.split('.'), el = new El(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    Object.keys(attrs || {}).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el._text = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    [].concat(children == null ? [] : children).forEach((c) => { if (c) el.appendChild(c); });
    return el;
  };
  const bi = (text, tag, cls) => { const el = new El(tag || 'span'); el.className = cls || ''; el._text = text.vi + ' || ' + text.en; return el; };
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  KL.ui = { h, bi, clear, addStyle() {} };
  const host = new El('div'), done = [];
  KL.widgets[WIDGET](host, { done: (id) => done.push(id) });
  return { host, done };
}
const pick = (host, r, value) => {
  const group = role(host, r);
  assert.ok(group, 'group ' + r);
  const b = group.children.find((c) => c.attrs['data-value'] === value);
  assert.ok(b, r + ' button ' + value); b.click();
};
const pressed = (host, r) => role(host, r).children.filter((b) => b.attrs['aria-pressed'] === 'true').map((b) => b.attrs['data-value']);
const tryIt = (host, mix, me) => { pick(host, 'mixture', mix); pick(host, 'method', me); };

test('bench: starts on sand + water with no tool; five mixture buttons and five tool buttons; the best-way hint is hidden', () => {
  const { host, done } = mount();
  assert.equal(role(host, 'mixture').children.length, 5);
  assert.equal(role(host, 'method').children.length, 5);
  same(pressed(host, 'mixture'), ['sand-water']); same(pressed(host, 'method'), []);
  assert.match(said(host, 'msg'), /Choose a tool/);
  assert.equal(role(host, 'best-out').hidden, true);
  assert.equal(count(drawn(host), 'ok') + count(drawn(host), 'no'), 0);
  assert.deepEqual(done, []);
});

test('bench: filtering sand + water ticks "filter-sand" and says it separates; the sun on it does not tick anything else', () => {
  const { host, done } = mount();
  pick(host, 'method', 'filter');
  same(done, ['filter-sand']);
  assert.match(said(host, 'readout'), /Separates/);
  assert.match(said(host, 'msg'), /keeps the sand/);
  assert.equal(count(drawn(host), 'ok'), 1);
  pick(host, 'method', 'sun');
  assert.match(said(host, 'readout'), /solid comes back; the water goes into the air/);
  same(done, ['filter-sand']);
  pick(host, 'method', 'sieve');
  assert.match(said(host, 'readout'), /Does not separate/);
  assert.equal(count(drawn(host), 'no'), 1);
});

test('bench: salt + water is shown as a solution; filter ticks "salt-filter" but is a failure; sun ticks "salt-sun" and is a success', () => {
  const { host, done } = mount();
  pick(host, 'mixture', 'salt-water');
  assert.match(said(host, 'readout'), /a solution/);
  assert.match(said(host, 'msg'), /Choose a tool/, 'changing mixture clears the tool');
  pick(host, 'method', 'filter');
  same(done, ['salt-filter']);
  assert.match(said(host, 'readout'), /Does not separate/);
  assert.match(said(host, 'msg'), /still salty/);
  pick(host, 'method', 'settle');
  same(done, ['salt-filter'], 'settling salt water ticks nothing');
  pick(host, 'method', 'sun');
  same(done, ['salt-filter', 'salt-sun']);
  assert.match(said(host, 'readout'), /solid comes back/);
  assert.equal(piles(drawn(host)), 3); assert.equal(count(drawn(host), 'vap'), 6);
});

test('bench: sand + water is "a mixture, not a solution"', () => {
  const { host } = mount();
  assert.match(said(host, 'readout'), /a mixture, not a solution/);
  tryIt(host, 'oil-water', 'sun');
  assert.match(said(host, 'readout'), /a mixture, not a solution/);
  assert.equal(count(drawn(host), 'vap'), 0, 'no vapour rings for oil + water in the sun');
  assert.match(said(host, 'msg'), /lid/);
});

test('bench: iron + sand with the magnet ticks "magnet"; oil + water settling ticks "oil-settle"', () => {
  const { host, done } = mount();
  tryIt(host, 'iron-sand', 'magnet');
  same(done, ['magnet']);
  assert.match(said(host, 'readout'), /Separates/);
  tryIt(host, 'oil-water', 'settle');
  same(done, ['magnet', 'oil-settle']);
  assert.match(said(host, 'msg'), /oil floats up/);
});

test('bench: wrong tool and mixture pairs tick nothing', () => {
  const { host, done } = mount();
  Object.keys(TABLE).forEach((mix) => Object.keys(TABLE[mix]).forEach((me) => {
    const asked = { 'sand-water|filter': 1, 'salt-water|filter': 1, 'salt-water|sun': 1, 'iron-sand|magnet': 1, 'oil-water|settle': 1 };
    if (asked[mix + '|' + me]) return;
    tryIt(host, mix, me);
  }));
  same(done, [], 'only the five tasks tick');
});

test('bench: all five tasks tick after the five right presses', () => {
  const { host, done } = mount();
  [['sand-water', 'filter'], ['salt-water', 'filter'], ['salt-water', 'sun'], ['iron-sand', 'magnet'], ['oil-water', 'settle']].forEach(([a, b]) => tryIt(host, a, b));
  same([...new Set(done)].sort(), ['filter-sand', 'magnet', 'oil-settle', 'salt-filter', 'salt-sun']);
});

test('bench: "What is the best way?" names the best tools for each mixture', () => {
  const { host } = mount();
  const best = (mix) => { pick(host, 'mixture', mix); assert.equal(role(host, 'best-out').hidden, true, 'hidden after choosing ' + mix); role(host, 'best').click(); assert.equal(role(host, 'best-out').hidden, false); return said(host, 'best-out'); };
  assert.match(best('sand-water'), /filter paper or let it settle/);
  assert.match(best('salt-water'), /dry in the sun/);
  assert.match(best('oil-water'), /let it settle/);
  assert.match(best('gravel-sand'), /sieve/);
  assert.match(best('iron-sand'), /magnet/);
});

test('bench: the scene drawn for each choice is the model scene (mixture and tool)', () => {
  const { host } = mount();
  tryIt(host, 'gravel-sand', 'sieve');
  assert.equal(drawn(host), m.sceneSvg('gravel-sand', 'sieve'));
  assert.equal(count(drawn(host), 'ok'), 1);
  tryIt(host, 'gravel-sand', 'filter');
  assert.equal(drawn(host), m.sceneSvg('gravel-sand', 'filter'));
  assert.equal(count(drawn(host), 'no'), 1);
});
