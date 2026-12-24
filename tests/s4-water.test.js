/* Pure model, counted objects in the figures, answers and hot-water safety note for the s4-water lesson.
 * Vietnamese wording is NOT checked, except the safety note (adult present when water is heated). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s4-water'] });
const m = KL.widgets['s4-water/water-lab'].model;
const lesson = KL.lessons['s4-water'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const kinds = (svg, o) => Object.keys(o).forEach((cls) => assert.equal(count(svg, cls), o[cls], cls + ' count'));

/* figures by place in the lesson (see lesson.js) */
const [shapeChain, soakChain, statesChain] = chains;
const picHook = svgOf(steps.hook.figure);
const [, , picVessels] = shapeChain.items.map(svgOf);
const [picSoak, picDissolve, picNoDissolve, picSaltPan] = soakChain.items.map(svgOf);
const [picThree, , picFreeze, , picMirror] = statesChain.items.map(svgOf);
const picVapour = svgOf(blocks.find((b) => b.type === 'figure'));
const picGlass = svgOf(checkOf('c-glass').figure);

test('the lesson validates and has the expected chains', () => {
  assert.equal(lesson.version, 5);
  same([...KL.validate.lesson(lesson)], []);
  same(chains.map((c) => c.items.length), [4, 4, 5]);
});

/* ================= 1. the pure model ================= */
test('stateAt: solid below 0, mixed at 0, liquid up to 100, boiling from 100; throws on non-numbers', () => {
  [-20, -10, -0.5].forEach((t) => assert.equal(m.stateAt(t), 'solid', String(t)));
  assert.equal(m.stateAt(0), 'mixed');
  [0.5, 10, 20, 50, 99, 99.9].forEach((t) => assert.equal(m.stateAt(t), 'liquid', String(t)));
  [100, 101, 120].forEach((t) => assert.equal(m.stateAt(t), 'boiling', String(t)));
  ['10', null, undefined, NaN, Infinity, {}, []].forEach((x) => assert.throws(() => m.stateAt(x), String(x)));
});

test('change: melting, freezing, boiling and no change', () => {
  assert.equal(m.change(-10, 0), 'melting');
  assert.equal(m.change(0, 10), 'melting');
  assert.equal(m.change(10, 0), 'freezing');
  assert.equal(m.change(0, -10), 'freezing');
  assert.equal(m.change(90, 100), 'boiling');
  assert.equal(m.change(20, 30), null);
  assert.equal(m.change(100, 90), null);
  assert.equal(m.change(-20, -10), null);
  assert.equal(m.change(30, 30), null);
});

test('evaporation: none for ice, slow for liquid (even at 0 C), fast when boiling', () => {
  [-20, -10].forEach((t) => assert.equal(m.evaporation(t), 'none', String(t)));
  [0, 10, 20, 90].forEach((t) => assert.equal(m.evaporation(t), 'slow', String(t)));
  assert.equal(m.evaporation(100), 'fast');
});

test('start is 20 C with 5 levels; heat / cool step 10 and clamp to [-20, 100]', () => {
  same(m.start(), { temp: 20, level: 5 });
  same(m.heat({ temp: 20, level: 5 }), { temp: 30, level: 5 });
  same(m.cool({ temp: 20, level: 5 }), { temp: 10, level: 5 });
  same(m.cool({ temp: -20, level: 5 }), { temp: -20, level: 5 });
  same(m.cool({ temp: -10, level: 5 }), { temp: -20, level: 5 });
  same(m.heat({ temp: 90, level: 5 }), { temp: 100, level: 5 });
  same(m.heat({ temp: 100, level: 5 }), { temp: 100, level: 4 });
  same(m.heat({ temp: 100, level: 1 }), { temp: 100, level: 0 });
  same(m.heat({ temp: 100, level: 0 }), { temp: 100, level: 0 });
  same(m.heat({ temp: 40, level: 0 }), { temp: 40, level: 0 });
  same(m.cool({ temp: 40, level: 0 }), { temp: 40, level: 0 });
  const s = { temp: 100, level: 3 }; m.heat(s); same(s, { temp: 100, level: 3 });
});

test('heating from the start reaches boiling in 8 steps, then the water boils away in 5 more', () => {
  let s = m.start(), n = 0;
  while (m.stateAt(s.temp) !== 'boiling') { s = m.heat(s); assert.ok(++n < 20); }
  assert.equal(n, 8); same(s, { temp: 100, level: 5 });
  for (let i = 0; i < 5; i++) s = m.heat(s);
  same(s, { temp: 100, level: 0 });
});

test('dissolves / result: salt and sugar dissolve, sand and oil do not, unknown throws', () => {
  assert.equal(m.dissolves('salt'), true); assert.equal(m.dissolves('sugar'), true);
  assert.equal(m.dissolves('sand'), false); assert.equal(m.dissolves('oil'), false);
  assert.equal(m.result('salt'), 'dissolved'); assert.equal(m.result('sugar'), 'dissolved');
  assert.equal(m.result('sand'), 'settles'); assert.equal(m.result('oil'), 'floats');
  ['pebble', '', undefined, null, 42].forEach((x) => { assert.throws(() => m.dissolves(x), String(x)); assert.throws(() => m.result(x), String(x)); });
  same([...m.SUBSTANCES].sort(), ['oil', 'salt', 'sand', 'sugar']);
  m.SUBSTANCES.forEach((k) => assert.equal(m.dissolves(k), m.result(k) === 'dissolved'));
});

test('dissolves / result: names inherited from Object (constructor, toString) are not substances', () => {
  ['constructor', 'toString', 'hasOwnProperty'].forEach((x) => { assert.throws(() => m.dissolves(x), x); assert.throws(() => m.result(x), x); });
});

test('random heat / cool sequences (seeded): temp stays in [-20, 100] in steps of 10, level stays in 0..5', () => {
  let seed = 20261203;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let run = 0; run < 200; run++) {
    let s = m.start();
    for (let i = 0; i < 80; i++) {
      const prev = s;
      s = rnd() < 0.5 ? m.cool(s) : m.heat(s);
      assert.ok(s.temp >= -20 && s.temp <= 100, 'temp ' + s.temp);
      assert.ok(s.temp % 10 === 0, 'multiple of 10: ' + s.temp);
      assert.ok(Number.isInteger(s.level) && s.level >= 0 && s.level <= 5, 'level ' + s.level);
      assert.ok(s.level <= prev.level, 'water never comes back');
      assert.doesNotThrow(() => m.stateAt(s.temp));
    }
  }
});

test('drawing kit: beaker at 0 C has 3 ice chunks; boiling has 9 vapour rings; cup grains', () => {
  assert.equal(count(m.beakerSvg({ temp: 0, level: 5 }), 'ice'), 3);
  assert.equal(count(m.beakerSvg({ temp: 20, level: 5 }), 'ice'), 0);
  assert.equal(count(m.beakerSvg({ temp: 100, level: 5 }), 'vap'), 9);
  assert.equal(count(m.beakerSvg({ temp: 100, level: 5 }), 'mist'), 1);
  assert.equal(count(m.beakerSvg({ temp: -10, level: 5 }), 'vap'), 0);
  ['salt', 'sugar'].forEach((k) => {
    assert.equal(count(m.cupSvg(k, 1), 'grain'), 22, k + ' just added = 18 + 4');
    assert.equal(count(m.cupSvg(k, 2), 'grain'), 0, k + ' dissolved: no grains');
  });
  assert.equal(count(m.cupSvg('sand', 1), 'grain'), 34, 'sand just added = 30 + 4');
  assert.equal(count(m.cupSvg('sand', 2), 'sand-layer'), 1, 'sand settles in a layer');
  assert.equal(count(m.cupSvg('oil', 2), 'oil'), 1, 'oil floats as one layer');
  assert.equal(count(m.cupSvg(null, 0), 'grain'), 0);
});

/* ================= 2. the drawings ================= */
test('hook: 3 mist clouds and no vapour ring', () => kinds(picHook, { mist: 3, vap: 0 }));

test('water vapour figure: 5 vapour rings, 3 mist clouds, 9 drops', () => {
  kinds(picVapour, { vap: 5, mist: 3, drop: 9 });
});

function waterArea(el) {
  const tag = /^<(\w+)/.exec(el)[1], attr = (n) => parseFloat(new RegExp(' ' + n + '="([-\\d.]+)"').exec(el)[1]);
  if (tag === 'rect') return attr('width') * attr('height');
  const d = / d="([^"]+)"/.exec(el)[1];
  const q = /^M([-\d.]+),([-\d.]+) Q([-\d.]+),([-\d.]+) ([-\d.]+),([-\d.]+) Z$/.exec(d);
  if (q) { const [x0, y0, cx, cy, x1, y1] = q.slice(1).map(Number); const base = Math.hypot(x1 - x0, y1 - y0); const sag = Math.abs(cy - (y0 + y1) / 2) / 2; return 2 / 3 * base * sag; }
  const pts = [...d.matchAll(/[ML]([-\d.]+),([-\d.]+)/g)].map((p) => [+p[1], +p[2]]);
  assert.ok(pts.length >= 3, 'polygon water shape: ' + el);
  let a = 0; pts.forEach((p, i) => { const n = pts[(i + 1) % pts.length]; a += p[0] * n[1] - n[0] * p[1]; });
  return Math.abs(a) / 2;
}

test('cup, bottle, plate: 3 vessels, 3 water bodies of about the same area (same amount of water)', () => {
  kinds(picVessels, { vessel: 3, water: 3 });
  const els = picVessels.match(/<[^>]*class="water"[^>]*>/g);
  assert.equal(els.length, 3);
  const areas = els.map(waterArea);
  areas.forEach((a) => assert.ok(a > 0 && Number.isFinite(a), 'area ' + a));
  const ratio = Math.max(...areas) / Math.min(...areas);
  assert.ok(ratio <= 1.12, 'areas ' + areas.map((a) => a.toFixed(0)).join(', ') + ' differ by x' + ratio.toFixed(2));
});

test('soaking, dissolving and not dissolving pictures', () => {
  kinds(picSoak, { drop: 8 });
  kinds(picDissolve, { grain: 20 });
  kinds(picNoDissolve, { grain: 4, 'sand-layer': 1, oil: 1 });
  kinds(picSaltPan, { vap: 5, salt: 3 });
});

test('three states, freezing and cold mirror pictures', () => {
  kinds(picThree, { ice: 3, vap: 6 });
  kinds(picFreeze, { ice: 4 });
  kinds(picMirror, { drop: 9, vap: 5 });
  kinds(picGlass, { ice: 2, drop: 8 });
});

/* ================= 3. answers ================= */
test('every multiple-choice question has exactly one correct option and a feedback for each wrong one', () => {
  const all = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => all.push(b.question));
  steps.practice.questions.forEach((q) => all.push(q));
  steps.apply.questions.forEach((q) => all.push(q));
  const mcq = all.filter((q) => q.type === 'mcq');
  assert.ok(mcq.length >= 6, 'found ' + mcq.length);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' has one correct option');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option has feedback'));
  });
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < steps.hook.options.length);
  assert.equal(steps.hook.answer, 1);
});

test('p-dissolve: buckets agree with model.dissolves for salt, sugar, sand and oil', () => {
  const p = practiceOf('p-dissolve');
  assert.equal(p.type, 'classify');
  same(p.buckets.map((b) => b.id), ['yes', 'no']);
  p.items.forEach((it) => assert.ok(['yes', 'no'].includes(it.bucket)));
  const bySub = { salt: 0, sugar: 1, sand: 3, oil: 4 };
  Object.keys(bySub).forEach((k) => assert.equal(p.items[bySub[k]].bucket, m.dissolves(k) ? 'yes' : 'no', k));
  same(p.items.map((it) => it.bucket), ['yes', 'yes', 'yes', 'no', 'no', 'no']);
});

test('p-changes: melting, freezing and evaporation buckets agree with the model', () => {
  const p = practiceOf('p-changes');
  assert.equal(p.type, 'classify');
  same(p.buckets.map((b) => b.id), ['melt', 'freeze', 'evap', 'cond']);
  p.items.forEach((it) => assert.ok(p.buckets.some((b) => b.id === it.bucket)));
  same(p.items.map((it) => it.bucket), ['melt', 'freeze', 'evap', 'evap', 'cond', 'cond', 'cond']);
  const named = { melt: 'melting', freeze: 'freezing' };
  assert.equal(m.change(-10, 0), named.melt); assert.equal(m.change(10, 0), named.freeze);
  assert.equal(p.items[0].bucket, 'melt'); assert.equal(p.items[1].bucket, 'freeze');
  assert.equal(m.evaporation(25), 'slow');
  p.items.filter((it) => it.bucket === 'evap').forEach(() => assert.notEqual(m.evaporation(25), 'none'));
  p.items.forEach((it) => assert.ok(it.feedback && it.feedback.vi && it.feedback.en));
});

test('p-ice-order: the order of the four items is the order the model goes through when heating ice', () => {
  const p = practiceOf('p-ice-order');
  assert.equal(p.type, 'order'); assert.equal(p.items.length, 4);
  const events = [];
  let s = { temp: -10, level: 5 };
  events.push(m.stateAt(s.temp));
  while (m.stateAt(s.temp) !== 'boiling') {
    const next = m.heat(s), ch = m.change(s.temp, next.temp);
    if (ch && events[events.length - 1] !== ch) events.push(ch);
    s = next;
  }
  same(events, ['solid', 'melting', 'boiling']);
  assert.ok(m.stateAt(10) === 'liquid' && m.stateAt(90) === 'liquid', 'liquid between melting and boiling');
});

test('explore tasks are the five the widget can tick', () => {
  same(steps.explore.tasks.map((t) => t.id), ['freeze', 'melt', 'boil', 'dissolve', 'not-dissolve']);
  assert.equal(steps.explore.widget, 's4-water/water-lab');
  assert.equal(m.stateAt(m.cool({ temp: 0, level: 5 }).temp), 'solid');
  assert.equal(m.stateAt(m.heat({ temp: 0, level: 5 }).temp), 'liquid');
  assert.equal(m.dissolves('salt') ? 'dissolve' : 'not-dissolve', 'dissolve');
  assert.equal(m.dissolves('sand') ? 'dissolve' : 'not-dissolve', 'not-dissolve');
});

/** Correct place of every multiple-choice question; it must never move. */
function places(want) {
  const qs = blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(steps.practice.questions, steps.apply.questions).filter((q) => q.type === 'mcq');
  same(qs.map((q) => [q.id, q.options.findIndex((o) => o.correct === true)]), want);
  qs.forEach((q) => assert.ok(q.prompt.vi.split(/\s+/).length <= 31, q.id + ' prompt is short'));
}
const optionTexts = (q, lang) => q.options.map((o) => o.text[lang]).join(' | ');
/** Everything read or seen before question `id` in one language: texts, alts and the labels in the figures. */
function before(id, lang) {
  const out = [];
  let stop = false;
  (function walk(v) {
    if (stop || !v || typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    Object.values(v).forEach((c) => { if (typeof c === 'string' && c.startsWith('<svg')) out.push(...[...c.matchAll(/<text([^>]*)>([^<]*)</g)].filter((t) => !new RegExp('class="' + (lang === 'vi' ? 'en' : 'vi') + '"').test(t[1])).map((t) => t[2])); else walk(c); });
  })(steps);
  assert.ok(stop, id + ' found');
  return out.join('\n').toLowerCase();
}
/** The correct option is not printed word for word before its question. */
function notPrinted(ids) {
  const all = blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(steps.practice.questions, steps.apply.questions);
  ids.forEach((id) => ['vi', 'en'].forEach((lang) => assert.ok(!before(id, lang).includes(all.find((q) => q.id === id).options.find((o) => o.correct).text[lang].toLowerCase()), id + ' ' + lang)));
}

test('correct options keep their place and are not printed earlier', () => {
  places([['c-shape', 0], ['c-glass', 0], ['p-steam-error', 0], ['p-dry-whatif', 0], ['p-star-mould', 0], ['p-sugar', 0], ['a-slope', 0], ['a-salt-field', 0], ['a-lid', 0]]);
  notPrinted(['c-shape', 'c-glass', 'p-steam-error', 'p-dry-whatif', 'p-star-mould', 'p-sugar', 'a-slope', 'a-salt-field', 'a-lid']);
});

test('a-slope: a drawing with one word, the drain; neither the labels nor the alt give the reason', () => {
  const f = steps.apply.questions.find((q) => q.id === 'a-slope').figure;
  same([...f.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((x) => x[1]), ['cống', 'drain']);
  assert.equal(count(f.svg, 'rain'), 3);
  const [, x1, y1, x2, y2] = f.svg.match(/M(\d+),(\d+) L(\d+),(\d+)" stroke="#b45309"/).map(Number);
  assert.ok(x2 > x1 && y2 > y1, 'the yard goes down towards the drain');
  assert.doesNotMatch(f.alt.vi, /chảy|thoát/); assert.doesNotMatch(f.alt.en, /flow|run/);
});

test('p-dry-whatif: nothing read earlier says that sun and wind dry faster', () => {
  assert.doesNotMatch(before('p-dry-whatif', 'vi'), /nắng (và )?gió|có gió|gió thổi/);
  assert.doesNotMatch(before('p-dry-whatif', 'en'), /\bwindy?\b/);
});

test('p-sugar: 1 and 3 spoons, the sweeter glass is the 3-spoon one; no one-glass photo', () => {
  const p = practiceOf('p-sugar');
  same([...p.prompt.vi.matchAll(/\d/g)].map(Number), [1, 3, 3]); same([...p.prompt.en.matchAll(/\d/g)].map(Number), [1, 3, 3]);
  assert.match(optionTexts(p, 'vi').split(' | ')[0], /ngọt hơn/); assert.match(optionTexts(p, 'en').split(' | ')[0], /sweeter/);
  assert.equal(p.figure, undefined);
});

/* ================= 4. hot-water and kitchen tasting safety ================= */
test('safety: warning requires adult supervision for hot water; p-sugar specifies kitchen permission and never tasting unknown substances', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn.length >= 1, 'a warning callout exists');
  assert.ok(warn.some((b) => /bố mẹ|người lớn/i.test(b.text.vi) && /adult|parent/i.test(b.text.en)), 'warning names an adult in vi and en');
  const sug = practiceOf('p-sugar');
  assert.match(sug.prompt.vi, /bếp|mẹ|bố mẹ/i);
  assert.match(sug.explain.vi, /không nếm chất lạ/i);
  assert.match(sug.explain.en, /never taste unknown/i);
});

/* ================= 5. Rule 91 on EVERY figure and the main widget states: width <= 400; VI >= 21, EN >= 18; text width 0.55 x size x
 * characters; 2 px from all four canvas edges; nested translate / scale / rotate measured; VI-EN lines >= 1.1 x size apart; no two labels on
 * top of each other in VI, EN or VI+EN mode; text that is the same in both languages carries no vi/en class (or it disappears in one mode);
 * no text over a drawn stroke or shape edge unless a filled shape painted later sits behind it ================= */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const put = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
function shifted(m, tag, where) {
  for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = t[2].trim().split(/[\s,]+/).map(Number);
    if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else if (t[1] === 'rotate') { const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -x, -y]); }
    else assert.fail(where + ': transform ' + t[1] + ' is not measured');
  }
  return m;
}
/** Points about every 2 px along a path: M L H V C Q T A Z, absolute and relative (an arc is followed by its real circle). */
function pathPoints(d, where) {
  const out = [], tok = d.match(/[a-zA-Z]|-?(?:\d*\.)?\d+/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, qx = 0, qy = 0;
  const n = () => { const v = parseFloat(tok[i++]); assert.ok(Number.isFinite(v), where + ': bad path ' + d); return v; };
  const curve = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 0; j <= k; j++) out.push(f(j / k)); };
  const line = (X, Y) => { const a = x, b = y; curve((t) => [a + (X - a) * t, b + (Y - b) * t], Math.hypot(X - a, Y - b)); x = X; y = Y; };
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i])) c = tok[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { x = sx = ox + n(); y = sy = oy + n(); c = rel ? 'l' : 'L'; }
    else if (C === 'L') { const X = ox + n(); line(X, oy + n()); }
    else if (C === 'H') line(ox + n(), y);
    else if (C === 'V') line(x, oy + n());
    else if (C === 'Z') line(sx, sy);
    else if (C === 'C') {
      const p = [n() + ox, n() + oy, n() + ox, n() + oy, n() + ox, n() + oy], a = x, b = y;
      curve((t) => { const u = 1 - t; return [u * u * u * a + 3 * u * u * t * p[0] + 3 * u * t * t * p[2] + t * t * t * p[4], u * u * u * b + 3 * u * u * t * p[1] + 3 * u * t * t * p[3] + t * t * t * p[5]]; },
        Math.hypot(p[0] - a, p[1] - b) + Math.hypot(p[2] - p[0], p[3] - p[1]) + Math.hypot(p[4] - p[2], p[5] - p[3]));
      x = p[4]; y = p[5];
    } else if (C === 'Q' || C === 'T') {
      if (C === 'Q') { qx = ox + n(); qy = oy + n(); } else { qx = 2 * x - qx; qy = 2 * y - qy; }
      const X = ox + n(), Y = oy + n(), a = x, b = y, u1 = qx, v1 = qy;
      curve((t) => { const u = 1 - t; return [u * u * a + 2 * u * t * u1 + t * t * X, u * u * b + 2 * u * t * v1 + t * t * Y]; }, Math.hypot(u1 - a, v1 - b) + Math.hypot(X - u1, Y - v1));
      x = X; y = Y;
    } else if (C === 'A') {
      const r = n(), r2 = n(); n(); const large = n(), sweep = n(), X = ox + n(), Y = oy + n(), h = Math.hypot(X - x, Y - y) / 2;
      assert.equal(r, r2, where + ': only circular arcs are measured');
      const R = Math.max(r, h), k = Math.sqrt(Math.max(0, R * R - h * h)) * (large === sweep ? -1 : 1) / (h * 2 || 1);
      const cx = (x + X) / 2 - (Y - y) * k, cy = (y + Y) / 2 + (X - x) * k, a0 = Math.atan2(y - cy, x - cx);
      let da = Math.atan2(Y - cy, X - cx) - a0;
      if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI;
      curve((t) => [cx + R * Math.cos(a0 + da * t), cy + R * Math.sin(a0 + da * t)], R * Math.abs(da));
      x = X; y = Y;
    } else assert.fail(where + ': path command ' + c + ' is not measured');
  }
  return out;
}
function outline(kind, tag, where) {
  if (kind === 'line') return pathPoints('M' + num(tag, 'x1', 0) + ',' + num(tag, 'y1', 0) + ' L' + num(tag, 'x2', 0) + ',' + num(tag, 'y2', 0), where);
  if (kind === 'rect') { const x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0); return pathPoints('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z', where); }
  if (kind === 'polygon') return pathPoints('M' + attr(tag, 'points').trim() + ' Z', where);
  if (kind === 'path') return pathPoints(attr(tag, 'd'), where);
  const rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
  return Array.from({ length: 90 }, (_, i) => [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 45), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 45)]);
}
/** Every rule-91 defect of one drawing, as a list of messages (empty = fine). */
function rule91(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), bad = [];
  if (!vb) return [where + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], say = (m) => bad.push(where + ': ' + m);
  if (/NaN|undefined/.test(svg)) say('NaN or undefined');
  if (W > 400) say('viewBox width ' + W + ' > 400');
  const shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0, stroke: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { stack.pop(); if (!stack.length) return bad.concat(where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shifted(top.m, tok[1], where), bi: (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi, stroke: num(tok[1], 'stroke-width', top.stroke) });
    else if (tok[2]) {
      const m = shifted(top.m, tok[3], where), p = outline(tok[2], tok[3], where).map(([x, y]) => put(m, x, y)), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr(tok[3], 'fill');
      const half = (attr(tok[3], 'stroke') || top.stroke ? num(tok[3], 'stroke-width', top.stroke || 1) : 0) / 2 * Math.hypot(m[0], m[1]);
      shapes.push({ order, half, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: ['rect', 'circle'].includes(tok[2]) && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
    } else {
      const a = tok[4], m = shifted(top.m, a, where), txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      if (/<tspan/.test(tok[5]) || Math.abs(m[1]) + Math.abs(m[2]) > 1e-6) { say('text is not measured "' + txt + '"'); continue; }
      const cls = (attr(a, 'class') || '').split(' '), fs = m[0] * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, [x, y] = put(m, num(a, 'x', 0), num(a, 'y', 0));
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, order });
    }
  }
  if (stack.length !== 1) say('missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v || !e) { say('bi-svg group without both languages'); continue; }
    if (v.txt.toLowerCase() === e.txt.toLowerCase()) say('same text twice "' + v.txt + '"');
    if (e.y - v.y < 1.1 * v.fs - 1e-6) say('VI-EN gap "' + e.txt + '"');
  }
  texts.forEach((t) => {
    const name = '"' + t.txt + '"';
    if (t.fs < (t.en ? 18 : 21) - 1e-6) say('font-size ' + t.fs + ' ' + name);
    if ((t.vi || t.en) && !t.bi) say('hidden in one language ' + name);
    if (!t.vi && !t.en && !/^(?:[\d\s.,?:/°C-]+|[A-Z]|\d+ ml|(?:\d\/\d )?(?:nitrogen|oxygen))$/.test(t.txt)) say('no vi/en class ' + name);
    if (t.en && VN.test(t.txt)) say('Vietnamese in EN ' + name);
    if (t.l < 2) say('left overflow ' + name);
    if (t.r > W - 2) say('right overflow ' + name);
    if (t.t < 2) say('top overflow ' + name);
    if (t.b > H - 2) say('bottom overflow ' + name);
    const back = Math.max(0, ...shapes.filter((s) => s.order < t.order && s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && !(s.kind === 'rect' && s.r - s.l >= W - 1) && s.p.some(([x, y]) => x > t.l + 1 - s.half && x < t.r - 1 + s.half && y > t.t + 1 - s.half && y < t.b - 1 + s.half));
    if (hit) say('text over a drawn ' + hit.kind + ' ' + name);
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const k of Object.keys(modes)) {
    const on = texts.filter(modes[k]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => { if (!(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1)) say('(' + k + ') label overlap "' + a.txt + '" x "' + b.txt + '"'); }));
  }
  return bad;
}
function allSvgs(root) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) { if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k)); }
  })(root, 'steps');
  return figs;
}

test('Rule 91: every figure of the lesson and the main widget states', () => {
  const figs = allSvgs(steps);
  assert.ok(figs.length >= 20, 'found ' + figs.length);
  for (let temp = -20; temp <= 100; temp += 10) figs.push(['widget beaker ' + temp, m.beakerSvg({ temp, level: 5 })]);
  for (let level = 0; level <= 4; level++) figs.push(['widget boiling level ' + level, m.beakerSvg({ temp: 100, level })]);
  [[null, 0]].concat(m.SUBSTANCES.flatMap((k) => [[k, 1], [k, 2]])).forEach(([k, step]) => figs.push(['widget cup ' + k + ' ' + step, m.cupSvg(k, step)]));
  same(figs.flatMap(([where, svg]) => rule91(svg, where)), []);
});

test('Rule 91 checker catches each kind of defect', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  same(rule91(svg('<g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos'), []);
  same(rule91(svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="20" fill="#fff"/>' + text(200, 57, '?')), 'pos'), []);
  const bad = (s, re) => { const got = rule91(s, 'neg'); assert.ok(got.some((x) => re.test(x)), re + ' not in ' + JSON.stringify(got)); };
  bad(svg(text(15, 56, '1234')), /left overflow/);
  bad(svg(text(385, 56, '1234')), /right overflow/);
  bad(svg(text(200, 14, '1234')), /top overflow/);
  bad(svg(text(200, 117, '1234')), /bottom overflow/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /right overflow/);
  bad(svg('<g transform="translate(0 -40)">' + text(200, 50, '1234') + '</g>'), /top overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(pair(18, 65, 'oxygen', 'oxygen')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10 ml</text>'), /hidden in one language/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10 ml</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(pair(18, 65, 'Nước', 'Nước đá')), /Vietnamese in EN/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\) label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '1234')), /\(en\) label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đất</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\) label overlap/);
  bad(svg(text(200, 56, '1234') + '<path d="M150,50 q50,-10 100,0"/>'), /over a drawn path/);
  bad(svg('<circle cx="200" cy="4" r="40" stroke="#000" stroke-width="12"/>' + text(200, 62, '1234')), /over a drawn circle/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
});
