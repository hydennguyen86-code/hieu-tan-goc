/* Pure model (mixture x method table), counted objects in the figures, answers, safety note and the separation bench
 * (run in a tiny fake DOM) for the s5-mixtures lesson. Vietnamese wording is NOT checked, except that every `why` is bilingual
 * and the safety note names a parent in both languages.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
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
  assert.equal(lesson.version, 5);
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
  assert.match(m.why('salt-water', 'filter').en, /still holds salt water/);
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
  assert.equal(right(checkOf('c-which-solution')), 'Clear all through, with nothing sunk or floating');
  assert.match(checkOf('c-which-solution').explain.en, /Only the sugar water is clear and even/);
  assert.equal(right(checkOf('c-iron')), 'Move a magnet over the bin to lift them');
  assert.equal(right(practiceOf('p-filter-error')), 'Dry the filtered water on a plate and look');
  assert.match(right(practiceOf('p-foil-whatif')), /No, a magnet does not pull aluminium/);
  assert.equal(right(practiceOf('p-sugar-wait')), 'No, the sugar stays dissolved and sweet');
  assert.equal(right(practiceOf('p-oil-filter')), 'Both are liquids, so both pass through the paper');
  const a = (i) => right(steps.apply.questions[i]);
  assert.match(a(0), /evaporates faster/);
  assert.equal(a(1), 'Let the soil settle, then filter through clean cloth');
  const well = steps.apply.questions[1], fb = well.options.find((o) => o.correct).feedback;
  assert.match(fb.en, /still not safe to drink/); assert.match(fb.vi, /vẫn chưa uống được/);
  assert.match(well.explain.en, /Clear water is not always clean.*adult must disinfect.*boil it before anyone drinks it.*do not use it/); assert.match(well.explain.vi, /Nước trong chưa chắc sạch.*người lớn khử khuẩn.*đun sôi rồi mới uống.*không dùng/);
  assert.equal(a(2), 'Scoop the floating fat off the top');
  assert.match(a(3), /iron and steel/);
});

test('c-iron: iron nails in dry sawdust; the magnet works as in the model, drying and waiting do not', () => {
  const q = checkOf('c-iron');
  assert.equal(m.separates('iron-sand', 'magnet'), true); assert.equal(m.separates('iron-sand', 'sun'), false); assert.equal(m.separates('iron-sand', 'settle'), false);
  same(q.options.map((o) => o.text.en), ['Move a magnet over the bin to lift them', 'Dry it in the sun so the sawdust goes away', 'Wait for the heavy nails to sink to the floor']);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.equal(count(svgOf(q.figure), 'nail'), 3); assert.doesNotMatch(svgOf(q.figure), /magnet|nam châm|<image/);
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

test('p-solution classify: salt and sugar solutions; silt, oil, peanuts + corn and salt + sesame are not', () => {
  const q = practiceOf('p-solution');
  same(q.items.map((i) => [i.text.en, i.bucket]), [['Clear dissolved saline water', 'sol'], ['Rock sugar stirred until fully dissolved', 'sol'], ['River water cloudy with silt', 'not'],
    ['Sauce with oil floating on top', 'not'], ['Peanuts mixed with corn kernels', 'not'], ['Salt mixed with crushed sesame', 'not']]);
  assert.equal(m.isSolution('salt-water'), true); assert.equal(m.isSolution('oil-water'), false); assert.equal(m.isSolution('sand-water'), false);
});

test('p-method classify: each item goes to the one tool that works; nails and clips of one size leave no way for a sieve', () => {
  const q = practiceOf('p-method');
  same(q.items.map((i) => [i.text.en, i.bucket]), [['Sand mixed with big seashells', 'sieve'], ['Mung beans mixed with fine sand', 'sieve'], ['Water with very fine mud', 'filter'], ['Water with chalk dust in it', 'filter'],
    ['Steel and copper nails of the same size', 'magnet'], ['Iron paper clips mixed with plastic ones', 'magnet'], ['Getting salt from sea water', 'sun'], ['Getting sugar back from sugar water', 'sun']]);
  assert.equal(m.separates('gravel-sand', 'sieve'), true); assert.equal(m.separates('sand-water', 'filter'), true);
  assert.equal(m.separates('iron-sand', 'magnet'), true); assert.equal(m.separates('salt-water', 'sun'), true);
  q.items.forEach((i) => assert.ok(q.buckets.some((k) => k.id === i.bucket)));
});

test('safety: the warning callout in step 3 (tasting, cleaning products, heat and cutting with an adult, magnets) and the mission', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warn.length, 1);
  assert.match(warn[0].text.vi, /Không nếm thứ gì để thử\. Không tự trộn nước tẩy rửa\. Đun, phơi hay cắt chai đều làm cùng người lớn\. Để nam châm xa điện thoại, thẻ\./);
  assert.match(warn[0].text.en, /Never taste things to test them\. Never mix cleaning products\. Boil, dry things or cut bottles only with an adult\. Keep magnets away from phones and cards\./);
  assert.match(steps.apply.mission.en, /with a parent/i); assert.match(steps.apply.mission.en, /Do not taste anything/); assert.match(steps.apply.mission.vi, /Không nếm thứ gì/);
  assert.match(steps.apply.mission.en, /dry sand.*count them/s, 'paper clips no longer go into rice');
});

test('nobody tastes anything to test it: no such line, label or picture anywhere in the lesson or on the bench', () => {
  const said = [], walk = (o, at) => { if (typeof o === 'string') said.push([at, o]); else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], at + '.' + k)); };
  walk(steps, ''); m.MIXES.forEach((x) => m.METHODS.forEach((t) => walk(m.why(x, t), x + ' ' + t)));
  const hits = said.filter(([, s]) => /nếm|tast(e|ing|es)\b/i.test(s)).map(([at, s]) => (s.match(/[^.?!*]*(nếm|tast(e|ing|es)\b)[^.?!*]*/i) || [])[0].trim());
  hits.forEach((s) => assert.match(s, /Không (được )?nếm|Without tasting|Never taste|Do not taste/, 'only as a warning: ' + s));
  assert.equal(hits.length, 8);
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

test('explore tasks are exactly the ids the bench can complete', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 's5-mixtures', 'widgets.js'), 'utf8'), map = /var TASK = \{([^}]*)\}/.exec(src)[1];
  const calls = [...map.matchAll(/: '([\w-]+)'/g)].map((x) => x[1]).sort();
  same(src.match(/ctx\.done\([^)]*\)/g), ['ctx.done(TASK[key])']);
  same(steps.explore.tasks.map((t) => t.id).sort(), calls);
  same(calls, ['filter-sand', 'magnet', 'oil-settle', 'salt-filter', 'salt-sun']);
});

test('links go to real lessons', () => {
  steps.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], l.lesson));
});

/* ================= Shared checks (same as in s5-body-safety.test.js) ================= */
const H = (function () {
var ID = 's5-mixtures';
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 23, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise). ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along a path (M L H V Q C A Z, capital or small letters): one list for each stroke piece. Arcs are measured as circles. */
function pathPoints(d) {
  assert.match(d, /^[MLHVQCSTAZmlhvqcstaz\d\s,.-]+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, S: 4, T: 2, A: 7 }, bend = null;
  Array.from(d.matchAll(/([MLHVQCSTAZ])([^MLHVQCSTAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'S') { v = [bend ? 2 * a[0] - bend[0] : a[0], bend ? 2 * a[1] - bend[1] : a[1]].concat(v); k = 'C'; }   // smooth curves: mirrored handle
      if (k === 'T') { v = [bend ? 2 * a[0] - bend[0] : a[0], bend ? 2 * a[1] - bend[1] : a[1]].concat(v); k = 'Q'; }
      bend = k === 'C' ? v.slice(2, 4) : k === 'Q' ? v.slice(0, 2) : null;
      if (k === 'M') { at = start = v; continue; }
      if (k === 'L' || k === 'H' || k === 'V') { out.push(segment(a, v)); at = v; continue; }
      if (k === 'A') { out.push(arcPoints(a, v)); at = [v[5], v[6]]; continue; }
      for (var i = 0; i <= 100; i++) {
        var u = i / 100, w = 1 - u;
        q.push([0, 1].map(function (z) { return k === 'Q' ? w * w * a[z] + 2 * u * w * v[z] + u * u * v[2 + z] : w * w * w * a[z] + 3 * u * w * w * v[z] + 3 * u * u * w * v[2 + z] + u * u * u * v[4 + z]; }));
      }
      out.push(q); at = v.slice(-2);
    }
  });
  return out;
}
function arcPoints(a, v) {
  var r = v[0], b = [v[5], v[6]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  assert.equal(v[0], v[1], 'only round arcs are measured');
  r = Math.max(r, d / 2);
  var h = Math.sqrt(r * r - d * d / 4) * (v[3] === v[4] ? -1 : 1), c = [(a[0] + b[0]) / 2 - h * dy / d, (a[1] + b[1]) / 2 + h * dx / d];
  var s = Math.atan2(a[1] - c[1], a[0] - c[0]), e = Math.atan2(b[1] - c[1], b[0] - c[0]);
  if (v[4] && e < s) e += 2 * Math.PI; if (!v[4] && e > s) e -= 2 * Math.PI;
  return Array.from({ length: 101 }, function (_, i) { var t = s + (e - s) * i / 100; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd')).flat();
  if (kind === 'circle' || kind === 'ellipse') {
    var rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, function (_, i) { return [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]; });
  }
  var p = pts(tag);
  return p.flatMap(function (a, i) { return i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]; });
}
function checkRule91Svg(svg, where) {
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  /** m = [a, b, c, d, e, f] as in SVG matrix(); k = size factor */
  function shift(top, tag) {
    var m = top.m;
    function mul(p, q) { return [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]]; }
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      assert.ok(v.every(Number.isFinite), where + ': ' + t[0]);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') { var g = v[0] * Math.PI / 180, x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0]), [1, 0, 0, 1, -x, -y]); }
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m, k: Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) };
  }
  function place(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], k: 1, bi: 0 }], biId = 0, order = 0;
  Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)).forEach(function (tok) {
    var top = stack[stack.length - 1], t;
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); return; }
    if (tok[1] !== undefined) {
      t = shift(top, tok[1]);
      t.bi = (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi;
      stack.push(t); return;
    }
    if (tok[2]) {
      t = shift(top, tok[3]);
      var p = outline(tok[2], tok[3]).map(function (q) { return place(t, q); });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    assert.ok(Math.abs(t.m[1]) < 1e-9 && t.m[0] > 0 && Math.abs(t.m[0] - t.m[3]) < 1e-9, where + ': turned or mirrored label');
    var xy = place(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  });
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (var id = 1; id <= biId; id++) {
    var mine = texts.filter(function (t) { return t.bi === id; }), v = mine.find(function (t) { return t.vi; }), e = mine.find(function (t) { return t.en; });
    if (mine.length === 1 && !v && !e) continue;   // the same text in both languages: one line without a class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 0.98 * v.fs, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 23) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  var modes = { vi: function (t) { return !t.en; }, en: function (t) { return !t.vi; }, both: function () { return true; } };
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
      });
    });
  });
  return texts;
}
function rule91Negatives() {
  function svg(inner, w) { return '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>'; }
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 23) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 23) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 15, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 22)), /font-size 22/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 22)), /font-size 22/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="23">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="m180 50 h50 v40"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,50 a20,20 0 0 1 40,0" fill="none"/>' + text(200, 46, 'AB')), /over a drawn path/);
  bad(svg('<g transform="translate(220 50) scale(-1 1) rotate(90)"><line x1="0" y1="-20" x2="0" y2="60"/></g>' + text(200, 56, 'AB')), /over a drawn line/);
  bad(svg('<g transform="translate(200 50) scale(-1 1)">' + text(0, 0, 'AB') + '</g>'), /mirrored/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 23, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 23, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 23, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="23">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="23">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
}
function allSvgs(root) {
  var figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach(function (k) {
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0) figs.push([trail + '.' + k, v[k]]);
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}

/* ================= The widget with the app's own KL.ui (js/components.js listens to addEventListener(k.slice(2))) on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.disabled = false; this.style = {}; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map(function (c) { return c.textContent; }).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() {   // markup set as a string, or the drawn children
      return this.html + this.children.map(function (c) { return c.tag === '#text' ? c.own : '<' + c.tag + Object.keys(c.attrs).map(function (k) { return ' ' + k + '="' + c.attrs[k] + '"'; }).join('') + '>' + c.innerHTML + '</' + c.tag + '>'; }).join('');
    },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild: function (c) {
      if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; }
      this.children.push(c); c.parentNode = this; return c;
    },
    insertBefore: function (c, ref) { this.children = this.children.filter(function (x) { return x !== c; }); var i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, c); c.parentNode = this; return c; },
    removeChild: function (c) { this.children = this.children.filter(function (x) { return x !== c; }); c.parentNode = null; return c; },
    focus: function () { El.focused = this; },
    dispatch: function (type) { var me = this; if (me.disabled) return; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.hidden || this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
  };
  return {
    createElement: function (t) { return new El(t); },
    createElementNS: function (_, t) { return new El(t); },
    createTextNode: function (s) { var n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: function () { return new El('#frag'); },
    getElementById: function () { return null; }, head: new El('head'), body: new El('body'), documentElement: new El('html')
  };
}
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
var ready = null;
function loadApp(edit) {
  var env = load({ lessons: [ID] }), KL = env.KL;
  env.ctx.document = makeDoc();
  env.run('js/i18n.js');
  env.run('js/svg.js');   // keeps its document from loading time
  env.run('js/components.js');
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { var changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete KL.widgets[KL.lessons[ID].steps.explore.widget];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return env;
}
function mount(edit) {
  var env = edit ? loadApp(edit) : (ready = ready || loadApp()), KL = env.KL, calls = [];
  var root = env.ctx.document.createElement('div');
  KL.widgets[KL.lessons[ID].steps.explore.widget](root, { done: function (t) { calls.push(t); } });
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model, KL: KL,
    buttons: function () { return byTag('button'); },
/** the button of a group (data-role + data-value), or the button with this data-role; a hidden, missing or disabled one is an error */
    pick: function (role, value) {
      var g = this.role(role), b = g && g.children.filter(function (x) { return x.tag === 'button' && x.getAttribute('data-value') === value; })[0];
      assert.ok(b && this.shown(b) && !b.disabled, 'button ' + role + ' ' + value + ' can be pressed'); b.dispatch('click');
    },
    hit: function (role) { var b = this.role(role); assert.ok(b && b.tag === 'button' && this.shown(b) && !b.disabled, 'button ' + role + ' can be pressed'); b.dispatch('click'); },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    role: function (r) { return root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; },
    shown: function (e) { for (; e; e = e.parentNode) if (e.hidden) return false; return true; },
    /** the picture on screen, as an svg string */
    svg: function () { var me = this, p = root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === 'picture' && me.shown(e); })[0]; return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + p.innerHTML + '</svg>'; },
    says: function (lang) { return root.children.map(function (e) { return e.text(lang); }).filter(Boolean).join(' | '); }
  };
}
/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' · ');
}
function wordsIn(v, lang) {
  var out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach(function (k) { walk(o[k]); });
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callout, check, summary, practice, apply. */
function scenes(lesson, states, lang) {
  var S = lesson.steps, out = [];
  function add(name, v, q) { out.push({ name: name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null }); }
  add('hook', S.hook);
  add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach(function (s, i) { add('widget state ' + i, s[lang]); });
  S.why.blocks.forEach(function (b, i) {
    if (b.type === 'chain') b.items.forEach(function (it, j) { add('chain ' + (j + 1), it); });
    else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question);
  });
  S.summary.keyPoints.forEach(function (k, i) { add('key point ' + (i + 1), k); });
  add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach(function (q) { add(q.id, q, q); });
  return out;
}
function plain(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
var UNIT = { vi: '%', en: '%' };
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || !(q.type === 'mcq' || q.type === 'numeric')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + (q.unit || UNIT)[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      function has(t) { return re ? re.test(t) : t.includes(ans); }
      if (has(own)) bad.push(lang + ' ' + q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text), nums = numbersIn(old.text), og = grams(old.text);
        if (has(t)) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (!(skipData && skipData(old.name, q.id)) && given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
/** names = questions whose options share only plain names or a sentence frame with earlier lines (checked by hand) */
function checkSeenBefore(lesson, states, id, skipData, names) {
  assert.deepEqual(seenBefore(lesson, states, skipData).filter(function (m) { return !names.some(function (n) { return m.includes(' ' + n + ':'); }); }), []);
  /* negative cases: a result in a widget line, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks.find(function (b) { return b.items; }).items[0].text = ans;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
}

function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
}
/** Sorted numbers of a text; "8 giờ 30", "08:30" and "01/01/2026", "1 Jan 2026" are the same time or date. */
function clocks(s) {
  s = s.replace(/01\/01\/2026|1 Jan 2026/g, '2026').replace(/(\d+) giờ (\d+)(?= đến|,| |$)/g, function (m, a, b) { return +b === 30 ? a + '.5' : m; }).replace(/(\d\d):(\d\d)/g, function (_, a, b) { return +b ? +a + '.5' : String(+a); });
  return numbersIn(s).sort(function (a, b) { return a - b; });
}
function wordCount(s) { return s.split(/\s+/).filter(Boolean).length; }
/** One correct option at its fixed place, options all different, numbers equal in VI and EN, prompts and lines short. */
function checkQuestions(lesson, places) {
  var Q = questions(lesson);
  Object.keys(places).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(q.options.map(function (o) { return !!o.correct; }), q.options.map(function (_, i) { return i === places[id]; }), id + ' correct place');
    ['vi', 'en'].forEach(function (l) { assert.equal(new Set(q.options.map(function (o) { return o.text[l]; })).size, q.options.length, id + ' options differ'); });
  });
  Object.keys(Q).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(clocks(q.prompt.vi), clocks(q.prompt.en), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(clocks(o.text.vi), clocks(o.text.en), id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  lesson.steps.why.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { assert.ok(wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 26, 'chain line: ' + it.text.vi); }); });
  return Q;
}
/** Correct option the only longest in at most half of the questions, the only shortest in at most a third, in each language. */
function checkBalance(lesson) {
  var Q = questions(lesson), qs = Object.keys(Q).map(function (k) { return Q[k]; }).filter(function (q) { return q.type === 'mcq'; });
  ['vi', 'en'].forEach(function (l) {
    var long = 0, short = 0;
    qs.forEach(function (q) {
      var len = right(q, l).length, rest = q.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.text[l].length; });
      if (rest.every(function (r) { return r < len; })) long++;
      if (rest.every(function (r) { return r > len; })) short++;
    });
    assert.ok(long <= qs.length / 2 && short <= qs.length / 3, l + ' option lengths: longest ' + long + ', shortest ' + short + ' of ' + qs.length);
  });
}
return { checkRule91Svg: checkRule91Svg, rule91Negatives: rule91Negatives, allSvgs: allSvgs, mount: mount, questions: questions, checkQuestions: checkQuestions, checkBalance: checkBalance, checkSeenBefore: checkSeenBefore };
})();

/* ================= 5. the bench with the app's real components.js, i18n.js and svg.js ================= */
/* right guesses, written out by hand; two for oil + water in the sun, where the oil does lie on top */
const GUESS = {
  'sand-water': { sieve: 'pass', filter: 'solid', settle: 'solid', magnet: 'mixed', sun: 'solid' },
  'salt-water': { sieve: 'pass', filter: 'pass', settle: 'mixed', magnet: 'mixed', sun: 'solid' },
  'oil-water': { sieve: 'pass', filter: 'pass', settle: 'top', magnet: 'mixed', sun: 'mixed' },
  'gravel-sand': { sieve: 'solid', filter: 'mixed', settle: 'mixed', magnet: 'mixed', sun: 'mixed' },
  'iron-sand': { sieve: 'pass', filter: 'mixed', settle: 'mixed', magnet: 'stick', sun: 'mixed' }
};
const TASK = { 'filter-sand': ['sand-water', 'filter'], 'salt-filter': ['salt-water', 'filter'], 'salt-sun': ['salt-water', 'sun'], magnet: ['iron-sand', 'magnet'], 'oil-settle': ['oil-water', 'settle'] };
const PAIRS = Object.keys(GUESS).flatMap((x) => Object.keys(GUESS[x]).map((t) => [x, t]));
const en = (w, r) => w.role(r).text('en');
const vi = (w, r) => w.role(r).text('vi');
const scene = (w) => w.root.all((e) => /sm5-fig/.test(e.className))[0].innerHTML;
const go = (w, x, t, guess) => { w.pick('mixture', x); w.pick('method', t); if (guess) w.pick('predict', guess); };
const opts = (w) => w.role('predict').children;
const wrong = (x, t) => m.guessOptions(x, t).map((o) => o.value).find((v) => !m.accepts(x, t, v));

test('bench: starts on sand + water with no tool; results stay hidden until the guess', () => {
  const w = H.mount();
  assert.equal(w.role('mixture').children.length, 5); assert.equal(w.role('method').children.length, 5);
  same(w.role('mixture').children.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.getAttribute('data-value')), ['sand-water']);
  assert.match(en(w, 'msg'), /Choose a tool/); assert.equal(w.shown(w.role('predict')), false); assert.equal(w.role('best-out').hidden, true); assert.equal(w.role('best').hidden, true);
  assert.equal(scene(w), m.sceneSvg('sand-water', null)); assert.match(en(w, 'readout'), /a mixture, not a solution/);
  PAIRS.forEach(([x, t]) => {
    go(w, x, t); assert.equal(scene(w), m.sceneSvg(x, null)); assert.equal(count(scene(w), 'ok') + count(scene(w), 'no'), 0);
    assert.match(en(w, 'msg'), /predict what happens/); assert.doesNotMatch(en(w, 'readout'), /[Ss]eparate|solid comes back/); assert.equal(w.role('best').hidden, true, 'the best way would give the guess away');
  });
  same(w.calls, []);
});

test('bench, each task played by its text: right at the first guess ticks that task only', () => {
  const words = { 'sand-water': [/cát \+ nước/, /sand \+ water/], 'salt-water': [/muối \+ nước/, /salt \+ water/], 'iron-sand': [/mạt sắt \+ cát/, /iron filings \+ sand/], 'oil-water': [/dầu ăn \+ nước/, /oil \+ water/] };
  const tools = { filter: [/giấy lọc/, /filter paper/], sun: [/phơi nắng/, /dry it in the sun/], magnet: [/nam châm/, /magnet/], settle: [/để lắng/, /let it settle/] };
  steps.explore.tasks.forEach((task) => {
    const [x, t] = TASK[task.id];
    ['vi', 'en'].forEach((l, i) => { assert.match(task.text[l], words[x][i]); assert.match(task.text[l], tools[t][i]); assert.match(task.text[l], [/ngay lần đầu/, /at the first guess/][i]); });
    const w = H.mount(); go(w, x, t, GUESS[x][t]); same(w.calls, [task.id]); assert.match(en(w, 'msg'), /^Your prediction matches!/); assert.equal(scene(w), m.sceneSvg(x, t));
    const bad = H.mount(); go(bad, x, t, wrong(x, t)); same(bad.calls, []); assert.match(en(bad, 'msg'), /^Different from your prediction/);
  });
  const w = H.mount(); Object.values(TASK).forEach(([x, t]) => go(w, x, t, GUESS[x][t])); same(w.calls.slice().sort(), Object.keys(TASK).sort());
});

test('bench: every pair accepts the right guess and only that (oil + water in the sun: also "floats on top"); other pairs tick nothing', () => {
  PAIRS.forEach(([x, t]) => {
    const ok = m.guessOptions(x, t).map((o) => o.value).filter((v) => m.accepts(x, t, v)).sort();
    same(ok, x === 'oil-water' && t === 'sun' ? ['mixed', 'top'] : [GUESS[x][t]], x + ' ' + t); assert.equal(m.stayKey(x, t), GUESS[x][t]);
    const w = H.mount(); go(w, x, t, GUESS[x][t]); assert.equal(w.calls.length, Object.values(TASK).some((p) => p[0] === x && p[1] === t) ? 1 : 0); assert.match(en(w, 'msg'), /prediction matches/);
    assert.equal(count(scene(w), TABLE[x][t] === 'none' ? 'no' : 'ok'), 1); assert.match(en(w, 'readout'), { none: /Does not separate/, one: /solid comes back; the water goes into the air/, both: /Separates/ }[TABLE[x][t]]);
  });
});

test('bench: what the groups say; the sand settles at the bottom of the glass; the magnet has its own group', () => {
  const label = (x, t) => m.guessOptions(x, t).map((o) => o.label.vi);
  assert.ok(label('sand-water', 'settle').includes('Chất rắn tách riêng ra')); assert.ok(label('iron-sand', 'magnet').includes('Có chất dính vào nam châm')); assert.ok(!label('iron-sand', 'magnet').includes('Chất rắn tách riêng ra'));
  PAIRS.forEach(([x, t]) => assert.doesNotMatch(label(x, t).join(), /trên dụng cụ|khay/));
  const w = H.mount(); go(w, 'sand-water', 'settle', 'solid'); assert.match(vi(w, 'msg'), /cát lắng xuống đáy cốc/); assert.match(en(w, 'msg'), /sand settles at the bottom of the glass/);
  go(w, 'salt-water', 'filter', 'pass'); assert.match(vi(w, 'msg'), /Nước dưới cốc vẫn là nước muối/); assert.match(en(w, 'msg'), /still holds salt water/); assert.match(en(w, 'readout'), /a solution/);
  go(w, 'salt-water', 'sun', 'solid'); assert.equal(piles(scene(w)), 3); assert.equal(count(scene(w), 'vap'), 6);
  go(w, 'oil-water', 'sun', 'mixed'); assert.equal(count(scene(w), 'vap'), 0); assert.match(en(w, 'msg'), /lid/);
});

test('bench: a wrong first guess closes the pair; only a right first guess at another pair opens it', () => {
  const w = H.mount(); go(w, 'sand-water', 'filter', 'pass'); same(w.calls, []); assert.match(en(w, 'msg'), /closed for now/); assert.match(vi(w, 'msg'), /tạm khoá/);
  assert.ok(opts(w).every((b) => b.disabled)); opts(w).forEach((b) => { b.disabled = false; b.dispatch('click'); }); same(w.calls, [], 'pressing the other buttons does nothing');
  go(w, 'salt-water', 'filter'); go(w, 'sand-water', 'filter'); assert.ok(opts(w).every((b) => b.disabled), 'choosing it again does not open it');
  go(w, 'salt-water', 'filter', 'solid'); go(w, 'sand-water', 'filter'); assert.ok(opts(w).every((b) => b.disabled), 'a wrong guess elsewhere does not open it');
  go(w, 'gravel-sand', 'sieve', 'solid'); assert.match(en(w, 'msg'), /closed pair is open again/);
  go(w, 'sand-water', 'filter', 'solid'); go(w, 'salt-water', 'filter', 'pass'); same(w.calls, ['filter-sand', 'salt-filter']);
});

test('bench: a child who gets every pair wrong is not stuck', () => {
  const w = H.mount(); PAIRS.forEach(([x, t]) => go(w, x, t, wrong(x, t))); same(w.calls, []);
  Object.values(TASK).forEach(([x, t]) => go(w, x, t, GUESS[x][t])); assert.equal(new Set(w.calls).size, 5);
  const z = H.mount(); PAIRS.forEach(([x, t], i) => go(z, x, t, i === PAIRS.length - 1 ? wrong(x, t) : GUESS[x][t]));   // only the last pair is wrong
  const [x, t] = PAIRS[PAIRS.length - 1]; assert.match(en(z, 'msg'), /Choose this tool again/); z.pick('method', t); assert.ok(opts(z).every((b) => !b.disabled)); z.pick('predict', GUESS[x][t]); assert.match(en(z, 'msg'), /matches/);
});

test('bench: the right button changes place; no fixed place, fixed order or fixed answer finishes all tasks', () => {
  const at = ([x, t]) => m.guessOptions(x, t).findIndex((o) => o.value === GUESS[x][t]), all = PAIRS.map(at);
  PAIRS.forEach(([x, t]) => assert.equal(new Set(m.guessOptions(x, t).map((o) => o.value)).size, 4));
  same(Object.values(TASK).map(at), [0, 1, 2, 3, 1]); [0, 1, 2, 3].forEach((p) => assert.ok(all.filter((x) => x === p).length <= 8, 'place ' + p));
  const perms = []; (function f(a, r) { if (!r.length) perms.push(a); r.forEach((x, i) => f(a.concat(x), r.filter((_, j) => j !== i))); })([], [0, 1, 2, 3]);
  const lists = [PAIRS, PAIRS.slice().reverse(), Object.values(TASK), Object.values(TASK).reverse()]; let best = 0;
  perms.forEach((o) => lists.forEach((list) => {
    const w = H.mount();
    for (let round = 0; round < 4; round++) list.forEach(([x, t]) => { go(w, x, t); o.forEach((i) => { const b = opts(w)[i]; if (!b.disabled) b.dispatch('click'); }); });
    best = Math.max(best, new Set(w.calls).size);
  }));
  assert.ok(best <= 2, 'most tasks a fixed order gets: ' + best);
  ['solid', 'top', 'pass', 'mixed', 'stick'].forEach((v) => {
    const w = H.mount(); for (let round = 0; round < 4; round++) PAIRS.forEach(([x, t]) => { go(w, x, t); const b = opts(w).find((y) => y.getAttribute('data-value') === v); if (b && !b.disabled) b.dispatch('click'); });
    assert.ok(new Set(w.calls).size <= 2, v);
  });
});

test('bench: "What is the best way?" comes only after the child has seen it work, and names the best tools', () => {
  const want = { 'sand-water': /use: filter paper or let it settle\./, 'salt-water': /use: dry in the sun\./, 'oil-water': /use: let it settle\./, 'gravel-sand': /use: sieve\./, 'iron-sand': /use: magnet\./ };
  Object.keys(want).forEach((x) => {
    const w = H.mount(), b = m.bestMethods(x);
    b.forEach((t, i) => { w.pick('mixture', x); assert.equal(w.role('best').hidden, true); go(w, x, t, GUESS[x][t]); assert.equal(w.role('best').hidden, i < b.length - 1); });
    assert.equal(w.role('best-out').hidden, true); w.hit('best'); assert.match(en(w, 'best-out'), want[x]);
    w.pick('mixture', x === 'iron-sand' ? 'sand-water' : 'iron-sand'); assert.equal(w.role('best-out').hidden, true);
  });
});

test('bench: pictures carry no text; the test DOM is case-sensitive like a browser', () => {
  PAIRS.forEach(([x, t]) => assert.doesNotMatch(m.sceneSvg(x, t), /<text/));
  const broken = H.mount((src) => src.replace(/onclick:/g, 'onClick:')); assert.throws(() => go(broken, 'sand-water', 'filter', 'solid'), /button/); same(broken.calls, []);
});

let known = null;
/** Everything the bench can say, in both languages */
function states() {
  if (known) return known;
  known = []; const add = (w) => known.push({ vi: w.says('vi'), en: w.says('en') });
  PAIRS.forEach(([x, t]) => { const w = H.mount(); go(w, x, t); add(w); w.pick('predict', GUESS[x][t]); add(w); if (!w.role('best').hidden) { w.hit('best'); add(w); } const z = H.mount(); go(z, x, t, wrong(x, t)); add(z); });
  return known;
}

/* ================= 6. wording, reading order, option balance, rule 91 ================= */
test('texts and pictures repaired after the review', () => {
  const Q = H.questions(lesson), err = Q['p-filter-error'], words = [...svgOf(err.figure).matchAll(/<text\b[^>]*>([^<]*)</g)].map((x) => x[1]);
  same(words, ['giấy lọc', 'filter paper', 'nước trong', 'clear water']); assert.equal(count(svgOf(err.figure), 'no') + count(svgOf(err.figure), 'ok') + count(svgOf(err.figure), 'salt'), 0, 'the picture does not print the answer');
  assert.doesNotMatch(err.figure.alt.vi, /muối|mặn/); assert.doesNotMatch(err.figure.alt.en, /salt/);
  assert.match(err.prompt.vi, /Không được nếm/); assert.match(err.prompt.en, /Without tasting/); err.options.forEach((o) => { assert.doesNotMatch(o.feedback.vi, /nếm/); assert.doesNotMatch(o.feedback.en, /tast/); });
  const order = Q['p-sand-salt-order'].wrongFeedback; assert.doesNotMatch(order.vi, /lọc|phơi|cát|muối/i); assert.doesNotMatch(order.en, /filter|sun|sand|salt/i);
  assert.match(Q['p-foil-whatif'].figure.alt.vi, /nam châm hình chữ U/); assert.match(Q['p-foil-whatif'].figure.alt.en, /horseshoe magnet/);
  same(Q['a-scrapyard'].figure.alt, { vi: 'Cần cẩu treo một khối nam châm đen, dưới là đống kim loại vụn.', en: 'A crane with a black lifting magnet above a pile of scrap metal.' });
  assert.equal(steps.summary.keyPoints[1].text.vi, 'Dung dịch trong, đều; chất vẫn còn đó.'); assert.match(steps.hook.reveal.en, /The water in the glass is still salt water\./);
});
test('each right option sits at its place; prompts match in VI and EN', () => { const p = {}; allQuestions().filter((q) => q.type === 'mcq').forEach((q) => { p[q.id] = 0; }); assert.equal(Object.keys(p).length, 10); H.checkQuestions(lesson, p); });
test('nothing read before a question gives its answer', () => { H.checkSeenBefore(lesson, states(), 'p-filter-error', null, ['p-foil-whatif']); });
test('option lengths do not give the answer away', () => { H.checkBalance(lesson); });
test('rule 91: every figure fits, nothing overlaps, in VI, EN and both', () => {
  H.rule91Negatives(); const figs = H.allSvgs(steps); assert.ok(figs.length >= 25); const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); same(bad, []);
});
