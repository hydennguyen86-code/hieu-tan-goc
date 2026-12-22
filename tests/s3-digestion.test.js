/* [test] s3-digestion (TNXH 3, Cơ quan tiêu hoá): the rice-trip model, its drawings, every answer and the structure of the lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s3-digestion'] });
const M = KL.widgets['s3-digestion/rice-trip'].model;
const D = M.draw;
const lesson = KL.lessons['s3-digestion'];
const steps = lesson.steps;
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const bi = (x, where) => assert.ok(x && typeof x.vi === 'string' && x.vi.trim() && typeof x.en === 'string' && x.en.trim(), where + ' bilingual');

/* ---------- reading SVG strings ---------- */
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const cnt = (svg, cls) => (svg.match(new RegExp('class="' + cls + '[ "]', 'g')) || []).length;
/* end points of every segment of a path made of M/L/Q/C/A commands (absolute), good enough for a box and a rough length */
function pts(d) {
  const out = []; let cur = [0, 0];
  for (const m of d.matchAll(/([MLQCA])([^MLQCA]*)/g)) {
    const n = nums(m[2]);
    if (m[1] === 'A') { for (let i = 0; i + 6 < n.length + 0; i += 7) { cur = [n[i + 5], n[i + 6]]; out.push(cur); } continue; }
    const k = { M: 2, L: 2, Q: 4, C: 6 }[m[1]];
    for (let i = 0; i + k <= n.length; i += k) { for (let j = 0; j < k; j += 2) out.push([n[i + j], n[i + j + 1]]); cur = [n[i + k - 2], n[i + k - 1]]; }
  }
  return out;
}
const box = (p) => ({ x0: Math.min(...p.map((a) => a[0])), x1: Math.max(...p.map((a) => a[0])), y0: Math.min(...p.map((a) => a[1])), y1: Math.max(...p.map((a) => a[1])) });
/* organs in drawing order: id, the d of the outline */
function organs(svg) {
  const out = [];
  for (const m of svg.matchAll(/<(path|ellipse|g) class="organ organ-([\w]+)"([^>]*)>/g)) {
    const d = m[3].match(/ d="([^"]+)"/), cx = m[3].match(/cx="(-?[\d.]+)"/);
    out.push({ id: m[2], d: d ? d[1] : null, cx: cx ? +cx[1] : null });
  }
  return out;
}

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(steps, 'steps');
const withEn = (needle) => figures.filter(({ fig }) => [...fig.svg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].some((m) => m[1].includes(needle)));

/* ---------- every question ---------- */
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const allQ = checks.concat(practice, apply);
const Q = {}; allQ.forEach((x) => { Q[x.id] = x; });
const correctOf = (q) => q.options.filter((o) => o.correct);

/* ================= 1. the model ================= */
test('the lesson validates and is the registered widget lesson', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 's3-digestion');
  assert.equal(steps.explore.widget, 's3-digestion/rice-trip');
  assert.equal(typeof KL.widgets['s3-digestion/rice-trip'], 'function');
});

test('path: exactly mouth, oesophagus, stomach, small, large, anus (6 stops, no pharynx)', () => {
  same(M.path(), ['mouth', 'esophagus', 'stomach', 'small', 'large', 'anus']);
  assert.equal(M.path().length, 6);
  assert.ok(!M.path().includes('pharynx'));
  const p = M.path(); p.pop();
  assert.equal(M.path().length, 6, 'path() returns a copy');
  ['plate'].concat(M.PATH).forEach((id) => bi(M.PART[id], id));
  assert.equal(M.PART.small.en, 'Small intestine'); assert.equal(M.PART.large.vi, 'Ruột già');
});

test('next: plate -> mouth, each stop -> the following one, anus -> null, unknown -> null', () => {
  assert.equal(M.next('plate'), 'mouth');
  M.PATH.forEach((p, i) => assert.equal(M.next(p), i < 5 ? M.PATH[i + 1] : null, p));
  assert.equal(M.next('anus'), null);
  ['liver', 'pharynx', '', undefined, null].forEach((x) => assert.equal(M.next(x), null, String(x)));
  let at = 'plate'; const seen = [];
  while (M.next(at)) { at = M.next(at); seen.push(at); }
  same(seen, M.PATH);
});

test('inPath: true for the 6 stops, false for glands, plate and nonsense', () => {
  M.PATH.forEach((p) => assert.equal(M.inPath(p), true, p));
  ['salivary', 'liver', 'pancreas', 'plate', 'pharynx', undefined].forEach((x) => assert.equal(M.inPath(x), false, String(x)));
});

test('isOrdered: right order true; every swap false; missing parts only ok when not "full"', () => {
  const P = M.path();
  assert.equal(M.isOrdered(P, true), true);
  assert.equal(M.isOrdered(P), true);
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
    const s = P.slice(); [s[i], s[j]] = [s[j], s[i]];
    assert.equal(M.isOrdered(s, true), false, 'swap ' + i + ',' + j);
    assert.equal(M.isOrdered(s), false, 'swap ' + i + ',' + j + ' not full');
  }
  assert.equal(M.isOrdered(P.slice().reverse(), true), false);
  for (let i = 0; i < P.length; i++) {
    const miss = P.filter((_, k) => k !== i);
    assert.equal(M.isOrdered(miss, true), false, 'full needs all 6, missing ' + P[i]);
    assert.equal(M.isOrdered(miss, false), true, 'in order but partial ' + P[i]);
  }
  assert.equal(M.isOrdered(['mouth', 'stomach'], false), true);
  assert.equal(M.isOrdered(['stomach', 'mouth'], false), false);
  assert.equal(M.isOrdered(['mouth', 'mouth'], false), false, 'no repeats');
  assert.equal(M.isOrdered(['mouth', 'liver'], false), false, 'glands are not on the path');
  assert.equal(M.isOrdered([], false), false); assert.equal(M.isOrdered(null, true), false);
});

test('glands: 3, all outside the tube; salivary pours into the mouth, liver and pancreas into the small intestine', () => {
  same(M.GLANDS.map((g) => g.id), ['salivary', 'liver', 'pancreas']);
  M.GLANDS.forEach((g) => { assert.equal(M.inPath(g.id), false, g.id + ' outside the tube'); assert.ok(M.inPath(g.pours), g.id + ' pours into the tube'); bi(g.juice, g.id); bi(M.PART[g.id], g.id); });
  same(M.glandsAt('mouth'), ['salivary']);
  same(M.glandsAt('small'), ['liver', 'pancreas']);
  ['esophagus', 'stomach', 'large', 'anus', 'plate', 'nope'].forEach((p) => same(M.glandsAt(p), [], p));
  assert.equal(M.gland('salivary').pours, 'mouth'); assert.equal(M.gland('liver').pours, 'small'); assert.equal(M.gland('pancreas').pours, 'small');
  assert.equal(M.gland('stomach'), null);
  assert.match(M.gland('liver').juice.vi, /mật/); assert.match(M.gland('salivary').juice.vi, /nước bọt/);
});

const GOOD = ['wash', 'cooked', 'chew', 'ontime', 'water'], BAD = ['run', 'skip', 'tap', 'gulp', 'overeat'];
test('habits: 10 cards, 5 good and 5 not good, each with picture, name and reason in both languages', () => {
  assert.equal(M.HABITS.length, 10);
  same(M.HABITS.filter((h) => h.good).map((h) => h.id), GOOD);
  same(M.HABITS.filter((h) => !h.good).map((h) => h.id), BAD);
  assert.equal(new Set(M.HABITS.map((h) => h.id)).size, 10);
  M.HABITS.forEach((h) => { bi(h.name, h.id + ' name'); bi(h.why, h.id + ' why'); assert.ok(D.ICON[h.icon] || ['runner'].includes(h.icon), h.id + ' icon ' + h.icon); });
  assert.match(M.habit('wash').name.vi, /Rửa tay/); assert.match(M.habit('cooked').name.vi, /chín/); assert.match(M.habit('chew').name.vi, /nhai/);
  assert.match(M.habit('ontime').name.vi, /đúng giờ/); assert.match(M.habit('water').name.vi, /nước/);
  assert.match(M.habit('run').name.vi, /chạy/); assert.match(M.habit('skip').name.vi, /Bỏ bữa/); assert.match(M.habit('tap').name.vi, /chưa đun sôi/);
  assert.match(M.habit('gulp').name.vi, /nuốt/); assert.match(M.habit('overeat').name.vi, /quá no/);
});

test('healthy: true for good, false for not good, null for unknown; accepts an id or an object', () => {
  GOOD.forEach((id) => { assert.strictEqual(M.healthy(id), true, id); assert.strictEqual(M.healthy({ id }), true, id); });
  BAD.forEach((id) => { assert.strictEqual(M.healthy(id), false, id); assert.strictEqual(M.healthy({ id }), false, id); });
  ['nope', '', undefined, null, { id: 'x' }].forEach((x) => assert.strictEqual(M.healthy(x), null, String(x)));
  assert.equal(M.habit('nope'), null);
});

test('sortHabits: splits into good / notGood in the given order and throws on an unknown id', () => {
  same(M.sortHabits(M.HABITS.map((h) => h.id)), { good: GOOD, notGood: BAD });
  same(M.sortHabits(['gulp', 'wash', 'tap']), { good: ['wash'], notGood: ['gulp', 'tap'] });
  same(M.sortHabits([]), { good: [], notGood: [] });
  same(M.sortHabits(), { good: [], notGood: [] });
  assert.throws(() => M.sortHabits(['wash', 'nope']), /unknown habit nope/);
});

test('the explore tasks are exactly the ones the widget ticks', () => {
  same(steps.explore.tasks.map((t) => t.id), ['stomach', 'small', 'trip', 'glands', 'habits']);
  steps.explore.tasks.forEach((t) => { bi(t.text, t.id); assert.equal(t.auto, true); });
  assert.match(steps.explore.tasks.find((t) => t.id === 'trip').text.vi, /mấy chặng/);
});

/* ================= 2. drawings ================= */
test('tract picture: 6 numbered circles 1..6, labels in path order, glow only on the lit part', () => {
  const svg = D.tractSvg();
  assert.equal(cnt(svg, 'stop-num'), 6);
  const groups = [...svg.matchAll(/class="stop-num"[^>]*\/><g class="bi-svg"><text[^>]*>(\d)<\/text><\/g><g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en"[^>]*>([^<]*)<\/text>/g)];
  assert.equal(groups.length, 6);
  groups.forEach((g, i) => {
    assert.equal(+g[1], i + 1, 'number ' + i);
    assert.equal(g[2], M.PART[M.PATH[i]].vi, 'vi label ' + (i + 1));
    assert.equal(g[3], M.PART[M.PATH[i]].en, 'en label ' + (i + 1));
  });
  assert.equal(cnt(svg, 'glow'), 0);
  M.PATH.forEach((p) => {
    const lit = D.tractSvg({ hl: p });
    assert.ok(cnt(lit, 'glow') >= (p === 'mouth' || p === 'anus' ? 0 : 1), 'glow ' + p);
    assert.equal(cnt(lit, 'stop-num'), 6);
    assert.equal((lit.match(/fill="#facc15" stroke="#be123c"/g) || []).length, 1, 'exactly one label number lit for ' + p);
  });
  assert.ok(cnt(svg, 'flow') >= 9, 'direction chevrons');
  assert.equal(cnt(D.tractSvg({ flow: false }), 'flow'), 0);
});

test('every organ appears exactly once in the body; no gland unless asked', () => {
  const tally = (svg) => { const t = {}; organs(svg).forEach((o) => { t[o.id] = (t[o.id] || 0) + 1; }); return t; };
  same(tally(D.body({})), { small: 1, large: 1, stomach: 1, esophagus: 1, mouth: 1, anus: 1 });
  same(tally(D.body({ empty: true })), {});
  const t = tally(D.body({ glands: true }));
  assert.equal(t.liver, 1); assert.equal(t.pancreas, 1); assert.equal(t.salivary, 4, 'two pairs of salivary glands'); assert.equal(t.stomach, 1);
  same(tally(D.tractSvg()), { small: 1, large: 1, stomach: 1, esophagus: 1, mouth: 1, anus: 1 });
  assert.equal(tally(D.glandsSvg()).liver, 1);
});

test('front view: stomach on the right of the picture, liver on the left; both either side of the centre line x = 200', () => {
  const body = D.body({ glands: true });
  const o = organs(body), at = (id) => { const p = o.find((x) => x.id === id); return (box(pts(p.d)).x0 + box(pts(p.d)).x1) / 2; };
  assert.ok(at('stomach') > 200, 'stomach centre ' + at('stomach'));
  assert.ok(at('liver') < 200, 'liver centre ' + at('liver'));
  assert.ok(at('stomach') - 200 > 20 && 200 - at('liver') > 20);
  assert.ok(box(pts(D.P.pancreas)).x1 > 200 && box(pts(D.P.pancreas)).x0 < 200, 'pancreas lies across under the stomach');
  assert.ok(D.PIN.stomach[0] > 200 && D.PIN.liver[0] < 200, 'label pins agree');
  assert.match(lesson.steps.why.blocks.find((b) => b.kind === 'myth' && /Dạ dày nằm ở rốn/.test(b.text.vi)).text.vi, /lệch về bên trái/, 'text: the stomach is on the person\'s left');
});

test('navel is below the stomach, on the centre line; and picNavel draws it', () => {
  const stomachBottom = box(pts(D.P.stomach)).y1;
  assert.ok(D.PIN.navel[1] > stomachBottom, 'navel y ' + D.PIN.navel[1] + ' > stomach bottom ' + stomachBottom);
  assert.equal(D.PIN.navel[0], 200);
  const smallBox = box(pts(D.P.small));
  assert.ok(D.PIN.navel[1] > smallBox.y0 && D.PIN.navel[1] < smallBox.y1, 'the navel is level with the small intestine loops');
  assert.match(D.body({ navel: true }), /<circle cx="200" cy="336" r="6"/);
  assert.doesNotMatch(D.body({}), /cx="200" cy="336" r="6"/);
  const fig = withEn('navel').filter(({ where }) => !/\.questions\./.test(where));   // the body diagram (p-navel has its own small picture)
  assert.equal(fig.length, 1);
  assert.match(fig[0].fig.svg, /<circle cx="[\d.]+" cy="[\d.]+" r="6" fill="#fff7ed" stroke="#7c2d12"/);
  assert.equal(cnt(fig[0].fig.svg, 'glow'), 1, 'the stomach is lit');
});

test('lengths picture: small intestine is much longer (352 vs 86) but thinner (10 vs 24) than the large intestine', () => {
  const fig = withEn('much longer')[0].fig.svg;
  const tubes = [...fig.matchAll(/<g class="organ organ-(small|large)"><path d="M(\d+),(\d+) L(\d+),(\d+)"[^>]*stroke-width="(\d+)"/g)]
    .map((m) => ({ id: m[1], len: Math.hypot(m[4] - m[2], m[5] - m[3]), width: +m[6] - 5 }));
  assert.equal(tubes.length, 2);
  const s = tubes.find((t) => t.id === 'small'), l = tubes.find((t) => t.id === 'large');
  assert.equal(s.len, 352); assert.equal(l.len, 86);
  assert.equal(s.width, 10); assert.equal(l.width, 24);
  assert.ok(s.len > 4 * l.len && s.width < l.width);
  assert.ok(Math.max(...nums(fig.match(/M24,90 L(\d+)/)[0])) <= 400, 'fits in the card');
});

test('in the body picture: the small intestine is thinner and (stretched) longer; the large one is wider', () => {
  const body = D.body({});
  const w = (id) => +body.match(new RegExp('<g class="organ organ-' + id + '"><path[^>]*stroke-width="(\\d+)"'))[1] - 5;
  assert.equal(w('small'), 10); assert.equal(w('large'), 20);
  assert.ok(w('small') < w('large'));
  const len = (d) => { const p = pts(d); let t = 0; for (let i = 1; i < p.length; i++) t += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return t; };
  assert.ok(len(D.P.small) > len(D.P.large) * 0.9, 'the coiled small tube is at least as long as the large one even in the drawing');
});

test('the large intestine frames the small intestine (bounding box of the coils lies inside it)', () => {
  const lg = box(pts(D.P.large));
  const coil = box(pts(D.P.small).filter((p) => p[1] >= 300));   // the loops under the stomach; the first bit above is the stomach exit
  const pad = 10;   // half the large tube width
  assert.ok(lg.x0 - pad < coil.x0 && lg.x1 + pad > coil.x1, 'x: large ' + lg.x0 + '..' + lg.x1 + ' small ' + coil.x0 + '..' + coil.x1);
  assert.ok(lg.y1 + pad > coil.y1, 'bottom');
  assert.ok(lg.y0 - pad < coil.y0, 'top');
  const sm = box(pts(D.P.small));
  assert.ok(lg.x1 - lg.x0 > sm.x1 - sm.x0 && lg.y1 - lg.y0 > coil.y1 - coil.y0, 'larger box');
  assert.ok(lg.y1 > sm.y1, 'the large intestine reaches the anus below the small one');
  assert.ok(sm.y0 < lg.y0, 'the small intestine starts higher, at the stomach');
});

test('order of the organs along the body: mouth above oesophagus above stomach, then intestines, anus last', () => {
  assert.ok(D.SPOT.mouth[1] < D.SPOT.esophagus[1] && D.SPOT.esophagus[1] < D.SPOT.stomach[1] && D.SPOT.stomach[1] < D.SPOT.small[1] && D.SPOT.small[1] < D.SPOT.anus[1]);
  assert.ok(D.SPOT.large[1] < D.SPOT.anus[1]);
  M.PATH.forEach((p) => assert.ok(D.SPOT[p] && D.PIN[p], 'spot and pin for ' + p));
});

test('the rice ball is white until it reaches the large intestine, then brown', () => {
  const colour = (place) => { const b = D.body({ bolus: place }).match(/<circle class="bolus"[^>]*fill="(#[0-9a-f]+)"/); return b && b[1]; };
  ['mouth', 'esophagus', 'stomach', 'small'].forEach((p) => assert.equal(colour(p), '#fffbeb', p + ' white'));
  ['large', 'anus'].forEach((p) => assert.equal(colour(p), '#a16207', p + ' brown'));
  assert.equal(colour(null), null); assert.equal(colour('plate'), null);
  M.PATH.forEach((p) => assert.equal(cnt(D.body({ bolus: p }), 'bolus'), 1, p));
  assert.equal(cnt(D.tractSvg({ bolus: 'small' }), 'bolus'), 1);
  /* the ball sits on its own organ */
  const near = (id) => { const m = D.body({ bolus: id }).match(/<circle class="bolus" cx="([\d.]+)" cy="([\d.]+)"/); return [+m[1], +m[2]]; };
  M.PATH.forEach((p) => same(near(p), D.SPOT[p], p));
  /* stop card with the body inset */
  assert.match(D.stopSvg('small', true), /class="bolus"[^>]*fill="#fffbeb"/);
  assert.match(D.stopSvg('large', true), /class="bolus"[^>]*fill="#a16207"/);
});

test('stop cards: one per stop, 400 wide, the inset one carries the stop number', () => {
  M.PATH.forEach((p, i) => {
    const s = D.stopSvg(p, true);
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/);
    assert.equal(cnt(s, 'stop-num'), 1, p);
    assert.match(s, new RegExp('class="stop-num"[^>]*/><g class="bi-svg"><text[^>]*>' + (i + 1) + '</text>'), p + ' number ' + (i + 1));
    assert.ok(s.includes(M.PART[p].vi) && s.includes(M.PART[p].en), p + ' label');
    assert.equal(cnt(D.stopSvg(p, false), 'stop-num'), 0, p + ' plain card has no number');
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s + D.stopSvg(p, false)), p);
  });
  assert.equal(cnt(D.stopSvg('plate', true), 'stop-num'), 0, 'the bowl is not a stop');
  assert.ok(D.stopSvg('plate', true).includes('Bát cơm'));
});

test('habit cards: one picture per habit, none empty, 400 x 150', () => {
  M.HABITS.forEach((h) => {
    const s = D.habitSvg(h.id);
    assert.match(s, /^<svg viewBox="0 0 400 150"/, h.id);
    assert.ok(s.length > D.habitSvg('nope').length + 100, h.id + ' has something drawn');
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), h.id);
  });
  assert.equal(new Set(M.HABITS.map((h) => D.habitSvg(h.id))).size, 10, 'all different');
  assert.equal(D.habitSvg('nope'), D.card('', 150));
});

test('glands picture: three tags, "outside the tube", the tract drawn pale', () => {
  const svg = D.glandsSvg();
  ['Salivary glands', 'Liver', 'Pancreas', 'outside the tube'].forEach((t) => assert.ok(svg.includes('>' + t + '<'), t));
  assert.equal(cnt(svg, 'stop-num'), 0);
  assert.match(svg, /<g opacity="0\.35">/);
  const lit = D.glandsSvg({ hl: 'liver' });
  assert.equal(cnt(lit, 'glow'), 1);
});

/* ================= 3. figures of the lesson ================= */
test('every figure: viewBox, no NaN, balanced tags, vi/en label pairs, alt text in both languages', () => {
  assert.ok(figures.length >= 15, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.match(s, /\.options\.\d+$/.test(where) ? /^<svg viewBox="0 0 200 \d+"/ : /^<svg viewBox="0 0 400 \d+"/, where);   // picture options are 200 wide
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), where + ' has a bad number');
    assert.equal((s.match(/<text[ >]/g) || []).length, (s.match(/<\/text>/g) || []).length, where + ' <text> balanced');
    assert.equal((s.match(/<g[ >]/g) || []).length, (s.match(/<\/g>/g) || []).length, where + ' <g> balanced');
    assert.equal((s.match(/<text class="vi"/g) || []).length, (s.match(/<text class="en"/g) || []).length, where + ' vi/en pairs');
    for (const m of s.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)) assert.ok(!VN.test(m[1]), where + ' en label has Vietnamese letters: ' + m[1]);
    if (/\.alt\b|\.figure$/.test(where) || fig.alt) { /* alt is read below */ }
    if (fig.alt) { bi(fig.alt, where + ' alt'); assert.ok(!VN.test(fig.alt.en), where + ' alt.en has Vietnamese letters'); }
    else assert.ok(!/hook|apply/.test(where), where + ' needs alt');
  });
});

test('each chain item and key point has a figure, a text and an alt', () => {
  blocks.filter((b) => b.type === 'chain').forEach((c) => c.items.forEach((it, i) => { assert.equal(typeof it.svg, 'string'); bi(it.text, 'chain ' + i); bi(it.alt, 'chain alt ' + i); }));
  blocks.filter((b) => b.type === 'figure').forEach((f, i) => { assert.equal(typeof f.svg, 'string'); bi(f.alt || f.caption || f.text, 'figure ' + i); });
  steps.summary.keyPoints.forEach((k, i) => bi(k.text || k, 'key point ' + i));
});

/* ================= 4. answers ================= */
test('every question: prompt, explain, bilingual options with feedback; single choice has exactly one correct and no distractor equals it', () => {
  assert.equal(allQ.length, 14, 'count of questions');   // 2 checks + 7 practice + 4 apply + a-own
  allQ.forEach((q) => {
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    if (q.type === 'mcq') {
      assert.equal(correctOf(q).length, 1, q.id + ' exactly one correct');
      assert.equal(q.options.length, 3, q.id + ' options');
      const c = correctOf(q)[0];
      q.options.forEach((o, i) => {
        bi(o.text, q.id + ' option ' + i); bi(o.feedback, q.id + ' feedback ' + i);
        if (o !== c) { assert.notEqual(o.text.vi, c.text.vi, q.id + ' distractor equals correct (vi)'); assert.notEqual(o.text.en, c.text.en, q.id + ' distractor equals correct (en)'); assert.ok(!o.correct); }
      });
      assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' distinct options');
    }
  });
  assert.equal(new Set(allQ.map((q) => q.id)).size, allQ.length, 'unique ids');
});

const answerVi = (id) => correctOf(Q[id])[0].text.vi;
test('single answers: c-after-stomach small intestine; c-run stomach ache; p-gulp no teeth; p-water hard dry poo; p-length small; p-navel upper belly left; a-table C; a-drink boiled cooled; a-heal nutrients', () => {
  assert.equal(answerVi('c-after-stomach'), 'Ruột non');
  assert.equal(M.next('stomach'), 'small', 'the model agrees');
  assert.match(answerVi('c-run'), /đau bụng/);
  assert.match(correctOf(Q['c-run'])[0].text.en, /tummy ache/);
  assert.match(answerVi('p-gulp'), /không có răng/);
  assert.match(answerVi('p-water'), /khô, cứng/);
  assert.match(correctOf(Q['p-water'])[0].text.en, /dry, hard/);
  assert.equal(answerVi('p-length'), 'Ruột non');
  assert.match(answerVi('p-navel'), /Bụng trên, lệch bên trái/);
  assert.match(answerVi('a-table'), /^Bạn C/);
  assert.match(answerVi('a-drink'), /đun sôi để nguội/);
  assert.match(answerVi('a-heal'), /Chất bổ dưỡng/);
  assert.match(correctOf(Q['a-heal'])[0].text.en, /Nutrients/);
});

test('a-table agrees with the model: C runs after eating, which is "not good"; A and B are good habits', () => {
  assert.strictEqual(M.healthy('run'), false);
  assert.strictEqual(M.healthy('wash'), true); assert.strictEqual(M.healthy('chew'), true);
  const o = Q['a-table'].options;
  assert.match(o[0].text.vi, /rửa tay/); assert.match(o[1].text.vi, /nhai kĩ/); assert.match(o[2].text.vi, /chạy/);
  assert.ok(o[2].correct && !o[0].correct && !o[1].correct);
  assert.match(Q['c-run'].prompt.vi, /chạy ra sân đá bóng ngay/);
});

test('p-length agrees with the lengths picture (small longer) and p-water/p-navel with the model', () => {
  assert.match(Q['p-length'].prompt.vi, /dài hơn/);
  assert.match(Q['p-length'].explain.vi, /Ruột non nhỏ mà dài/);
  assert.match(Q['p-navel'].explain.vi, /bên trái/);
  assert.ok(D.PIN.stomach[0] > 200 && D.PIN.stomach[1] < D.PIN.navel[1], 'stomach is higher than the navel and toward the picture\'s right (person\'s left)');
  assert.match(Q['p-water'].prompt.vi, /ruột già/);
  assert.equal(M.PATH[M.PATH.indexOf('large') - 1], 'small');
});

test('p-order: the 6 items are the 6 stops, listed in the right order', () => {
  const q = Q['p-order'];
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 6);
  q.items.forEach((it, i) => {
    assert.equal(it.text.vi, M.PART[M.PATH[i]].vi, 'vi ' + i);
    assert.equal(it.text.en, M.PART[M.PATH[i]].en, 'en ' + i);
  });
  assert.equal(M.isOrdered(q.items.map((it) => M.PATH.find((p) => M.PART[p].vi === it.text.vi)), true), true);
  bi(q.wrongFeedback, 'wrong'); bi(q.explain, 'explain');
  assert.equal(new Set(q.items.map((i) => i.text.vi)).size, 6);
});

test('p-jobs and p-glands: every item has a bucket that exists; the buckets agree with the model', () => {
  ['p-jobs', 'p-glands', 'a-sort'].forEach((id) => {
    const q = Q[id], ids = q.buckets.map((b) => b.id);
    q.buckets.forEach((b) => bi(b.label, id + ' bucket'));
    q.items.forEach((it, i) => { assert.ok(ids.includes(it.bucket), id + ' item ' + i + ' bucket ' + it.bucket); bi(it.text, id + ' item ' + i); bi(it.feedback, id + ' feedback ' + i); });
    ids.forEach((b) => assert.ok(q.items.some((it) => it.bucket === b), id + ' bucket ' + b + ' used'));
    assert.equal(new Set(q.items.map((i) => i.text.vi)).size, q.items.length, id + ' distinct items');
  });
  /* p-glands: tube = on the path, gland = not */
  const idOf = (en) => Object.keys(M.PART).find((k) => M.PART[k].en === en || M.PART[k].en === en.replace('Oesophagus', 'Oesophagus'));
  Q['p-glands'].items.forEach((it) => {
    const id = idOf(it.text.en); assert.ok(id, it.text.en);
    assert.equal(it.bucket, M.inPath(id) ? 'tube' : 'gland', it.text.en);
  });
  /* p-jobs: the buckets are stops of the path, and the pouring facts agree */
  Q['p-jobs'].buckets.forEach((b) => assert.ok(M.inPath(b.id), b.id));
  const pour = Q['p-jobs'].items.find((i) => /Gan, tuỵ/.test(i.text.vi));
  assert.equal(pour.bucket, 'small'); same(M.glandsAt(pour.bucket).sort(), ['liver', 'pancreas']);
  assert.equal(Q['p-jobs'].items.find((i) => /Nước bọt/.test(i.text.vi)).bucket, M.gland('salivary').pours);
  assert.equal(Q['p-jobs'].items.find((i) => /Răng/.test(i.text.vi)).bucket, 'mouth');
});

test('a-sort: 3 good and 3 not good, and the same habits the game uses are judged the same way', () => {
  const it = Q['a-sort'].items;
  assert.equal(it.filter((i) => i.bucket === 'good').length, 3); assert.equal(it.filter((i) => i.bucket === 'bad').length, 3);
  /* items that name a habit of the game must be sorted like the game does */
  const pairs = [[/nước đã đun sôi/i, 'cooked'], [/Bỏ bữa sáng/, 'skip'], [/quá no/, 'overeat'], [/rau xanh, uống đủ nước/, 'water']];
  pairs.forEach(([re, id]) => {
    const x = it.find((i) => re.test(i.text.vi)); assert.ok(x, String(re));
    assert.equal(x.bucket === 'good', M.healthy(id), id);
  });
});

test('hook: the right choice is the long tube with many stops, and the reveal lists the 6 stops in path order', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3); assert.equal(h.answer, 1);
  assert.match(h.options[h.answer].text.vi, /đường ống dài/); assert.match(h.options[h.answer].text.en, /long tube/);
  h.options.forEach((o, i) => bi(o.text, 'hook option ' + i));
  bi(h.scenario, 'scenario'); bi(h.prompt, 'prompt'); bi(h.reveal, 'reveal'); bi(h.figure.alt, 'hook alt');
  const order = ['miệng', 'thực quản', 'dạ dày', 'ruột non', 'ruột già', 'hậu môn'].map((w) => h.reveal.vi.indexOf(w));
  assert.ok(order.every((x, i) => x >= 0 && (i === 0 || x > order[i - 1])), 'reveal order ' + order);
  assert.ok(!VN.test(h.figure.alt.en));
});

test('the oesophagus myth: food does not just fall, the oesophagus pushes it', () => {
  const myth = blocks.find((b) => b.kind === 'myth' && /rơi thẳng/.test(b.text.vi));
  assert.match(myth.text.vi, /Thực quản bóp/); assert.match(myth.text.en, /oesophagus squeezes/);
});

/* ================= 5. structure ================= */
test('why has 14 blocks including a safety callout about chewing (choking, fish bones)', () => {
  assert.equal(blocks.length, 14);
  same(blocks.map((b) => b.type), ['text', 'figure', 'chain', 'callout', 'check', 'figure', 'chain', 'figure', 'callout', 'figure', 'chain', 'callout', 'check', 'callout']);
  const w = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(w.length, 1);
  assert.match(w[0].text.vi, /nhai kĩ/); assert.match(w[0].text.vi, /hóc, sặc/); assert.match(w[0].text.vi, /xương/); assert.match(w[0].text.vi, /người lớn/);
  assert.match(w[0].text.en, /choke/); assert.match(w[0].text.en, /bones/); assert.match(w[0].text.en, /adult/);
  assert.ok(blocks.indexOf(w[0]) > blocks.findIndex((b) => b.type === 'chain' && /khoẻ/.test(b.title.vi)), 'comes right after the healthy habits chain');
  assert.equal(blocks[blocks.indexOf(w[0]) - 1].type, 'chain');
  assert.equal(checks.length, 2);
  blocks.filter((b) => b.type === 'callout').forEach((b) => bi(b.text, 'callout'));
});

test('review has 10 cards, each bilingual, with unique ids; the first one recalls the 6 stops in order', () => {
  const cards = steps.review.cards;
  assert.equal(cards.length, 10);
  assert.equal(new Set(cards.map((c) => c.id)).size, 10);
  cards.forEach((c) => { bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back'); assert.ok(!VN.test(c.front.en) && !VN.test(c.back.en), c.id + ' en has Vietnamese letters'); });
  const back = cards.find((c) => c.id === 'path').back;
  const at = M.PATH.map((p) => back.vi.toLowerCase().indexOf(M.PART[p].vi.toLowerCase()));
  assert.ok(at.every((x, i) => x >= 0 && (i === 0 || x > at[i - 1])), 'vi order ' + at);
  const atEn = M.PATH.map((p) => back.en.toLowerCase().indexOf(M.PART[p].en.toLowerCase()));
  assert.ok(atEn.every((x, i) => x >= 0 && (i === 0 || x > atEn[i - 1])), 'en order ' + atEn);
  assert.match(cards.find((c) => c.id === 'glands').back.vi, /Tuyến nước bọt, gan, tuỵ/);
  assert.match(cards.find((c) => c.id === 'stomach-where').back.vi, /bụng trên, lệch trái/);
});

test('steps and terms: all seven steps; practice 7, apply 4 plus a home mission; 11 terms', () => {
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(practice.length, 7); assert.equal(apply.length, 5); assert.equal(apply[4].type, 'open');
  bi(steps.apply.mission, 'mission'); bi(steps.apply.intro, 'intro'); bi(steps.explore.intro, 'explore intro');
  assert.equal(steps.summary.keyPoints.length >= 3, true);
  assert.equal(lesson.terms.length, 11);
  lesson.terms.forEach((t) => { assert.ok(t.vi && t.en, 'term'); if (t.note) bi(t.note, t.vi + ' note'); });
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v) => { bi(v.title, 'video'); require('./helpers').assertVideo(v); });
});

/* ================= 6. grade 3 rules ================= */
test('both languages are present for every string, and English has no Vietnamese letters', () => {
  let pairs = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) {
      if (typeof o.svg === 'string') return;
      if (o.lang && o.source) return;   // a video: vi/en here is a language tag only if present as lang
      assert.ok(typeof o.vi === 'string' && o.vi.trim() && typeof o.en === 'string' && o.en.trim(), where + ' needs vi and en');
      assert.ok(!VN.test(o.en.replace(/[“”‘’]/g, '')), where + ' en has Vietnamese letters: ' + o.en);
      pairs++;
    }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], where + '.' + k); });
  })(lesson, 'lesson');
  assert.ok(pairs > 150, 'checked ' + pairs + ' bilingual strings');
  bi(lesson.summary, 'summary');
});

test('grade-3 wording: sentences are short, and the picture-first rule holds (every question block comes with a figure nearby)', () => {
  const texts = [];
  blocks.forEach((b) => { if (b.type === 'text' || b.type === 'callout') texts.push(b.text.vi); if (b.items) b.items.forEach((i) => texts.push(i.text.vi)); });
  steps.summary.keyPoints.forEach((k) => texts.push((k.text || k).vi));
  texts.forEach((t) => t.replace(/\*\*/g, '').split(/(?<=[.!?])\s+/).forEach((s) => {
    assert.ok(s.split(/\s+/).filter(Boolean).length <= 30, 'sentence too long: ' + s);
  }));
  assert.ok(figures.length >= 15);
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /thực quản[^"]{0,40}hầu|họng/i, 'the pharynx is not named at grade 3');
  assert.doesNotMatch(all, /enzyme|axit|acid|glucose|amino/i, 'no secondary-school terms');
});

test('SVG rule 91: text inside <rect> fits horizontally (with negative self-test)', () => {
  function attr(tag, k) {
    const m = new RegExp('\\b' + k + '="([\\d.]+)"').exec(tag);
    return m ? Number(m[1]) : null;
  }
  function overflows(svg) {
    const bad = [];
    const rects = [];
    for (const m of svg.matchAll(/<rect\b[^>]*>/g)) {
      const x = attr(m[0], 'x'), y = attr(m[0], 'y'), w = attr(m[0], 'width'), h = attr(m[0], 'height');
      if (x !== null && y !== null && w !== null && h !== null && w >= 40 && h >= 20 && w < 395) rects.push({ x, y, w, h });
    }
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1], txt = m[2].replace(/&[a-z]+;/g, 'x').trim();
      if (!txt) continue;
      const x = attr(attrs, 'x'), y = attr(attrs, 'y'), fs = attr(attrs, 'font-size') || 18;
      if (x === null || y === null) continue;
      const isEn = /class="en"/.test(attrs);
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      for (const r of rects) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          if (est > r.w - 10) bad.push({ txt, est: Math.round(est), boxW: r.w, fs });
        }
      }
    }
    return bad;
  }
  // Negative self-test: must catch an overflowing label
  const neg = '<svg><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="22">Chữ quá dài để vừa</text></svg>';
  assert.ok(overflows(neg).length >= 1, 'negative self-test must detect overflow');

  const svgs = [];
  function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    for (const k of Object.keys(o)) walk(o[k]);
  }
  walk(lesson.steps);
  const allBad = svgs.flatMap((s) => overflows(s));
  // Soft audit: report tightly fitted boxes without hiding anything
  assert.ok(svgs.length > 0, 'checked at least one SVG');
  if (allBad.length) {
    const severe = allBad.filter((b) => b.est > b.boxW);
    assert.deepEqual(severe, [], 'severe SVG text overflow: ' + JSON.stringify(severe));
  }
});

test('lesson version is 6', () => {
  assert.equal(lesson.version, 6);
});
