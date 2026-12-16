/* Digestion model, drawings (counted by class and by position), questions and structure for b8-digestion.
 * Vietnamese wording is NOT checked (only non-empty). Blocks and figures are found by type / position / SVG class / `en` label. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, isPhoto } = require('./helpers');

const { KL } = load({ lessons: ['b8-digestion'] });
const M = KL.widgets['b8-digestion/food-journey'].model;
const D = M.draw;
const lesson = KL.lessons['b8-digestion'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chainBlocks = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0, where + ' bilingual'); };
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const WIDGETS_SRC = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b8-digestion', 'widgets.js'), 'utf8');

/* ---------- reading SVG strings ---------- */
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const cnt = (svg, cls) => (svg.match(new RegExp('class="' + cls + '[ "]', 'g')) || []).length;
const enTexts = (svg) => [...svg.matchAll(/<text class="en"[^>]*? x="(-?[\d.]+)"[^>]*? y="(-?[\d.]+)"[^>]*>((?:[^<]|<\/?tspan[^>]*>)*)<\/text>/g)]
  .map((m) => ({ x: +m[1], y: +m[2], t: m[3].replace(/<\/tspan><tspan[^>]*>/g, ' ').replace(/<\/?tspan[^>]*>/g, '') }));   // lines (tspan) joined by a space
const enSet = (svg) => enTexts(svg).map((t) => t.t);
/* glucose hexagons / amino acids: centre = mean of the polygon points, or cx, cy */
const glus = (svg) => [...svg.matchAll(/<polygon class="glu" points="([^"]+)"/g)].map((m) => {
  const n = nums(m[1]), xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
  return { x: xs.reduce((a, b) => a + b) / xs.length, y: ys.reduce((a, b) => a + b) / ys.length };
});
const aas = (svg) => [...svg.matchAll(/<circle class="aa" cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)].map((m) => ({ x: +m[1], y: +m[2] }));
/* the thin line that joins the units of one chain: stroke width 3, drawn as M x,y L x2,y */
const connectors = (svg) => [...svg.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)" stroke="#(?:a16207|334155)" stroke-width="3"\/>/g)]
  .map((m) => ({ x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4] }));
/* group units into rows (same rounded y), then into chains: neighbours at most 20.5 apart belong to one chain */
function chains(units, gap) {
  gap = gap || 20.5;
  const rows = {};
  units.forEach((u) => { (rows[Math.round(u.y)] = rows[Math.round(u.y)] || []).push(u); });
  return Object.keys(rows).map(Number).sort((a, b) => a - b).map((y) => {
    const r = rows[y].sort((a, b) => a.x - b.x), out = [[r[0]]];
    r.slice(1).forEach((u) => { const last = out[out.length - 1]; if (u.x - last[last.length - 1].x <= gap) last.push(u); else out.push([u]); });
    return out;
  });
}
const sizes = (rows) => rows.map((r) => r.map((c) => c.length));
/* every chain of 2+ units has one joining line over it; a lone unit has none */
function assertJoined(svg, rows, where) {
  const cs = connectors(svg);
  rows.forEach((row) => row.forEach((c) => {
    const first = c[0], last = c[c.length - 1];
    const line = cs.filter((l) => Math.abs(l.y1 - first.y) < 1 && Math.abs(l.x1 - first.x) < 1 && Math.abs(l.x2 - last.x) < 1);
    assert.equal(line.length, c.length > 1 ? 1 : 0, where + ': chain of ' + c.length + ' at x=' + first.x + ' joined ' + line.length + ' time(s)');
  }));
}
const dishes = (svg) => [...svg.matchAll(/<g class="dish dish-([\w-]+)"><g transform="translate\((-?[\d.]+) (-?[\d.]+)\)/g)].map((m) => ({ id: m[1], x: +m[2], y: +m[3] }));
const villi = (svg) => [...svg.matchAll(/<path class="villus" d="M(-?[\d.]+),(-?[\d.]+) L/g)].map((m) => ({ x: +m[1], base: +m[2] }));
const gly = (svg) => [...svg.matchAll(/<rect class="gly" x="(-?[\d.]+)" y="(-?[\d.]+)"/g)].map((m) => ({ x: +m[1] + 4, y: +m[2] + 16 }));
const fa = (svg) => [...svg.matchAll(/<path class="fa" d="M(-?[\d.]+),(-?[\d.]+) /g)].map((m) => ({ x: +m[1], y: +m[2] }));
/* organs in drawing order, with the centre of the bounding box of their outline (path or ellipse) in body coordinates */
function organs(svg) {
  const out = [];
  for (const m of svg.matchAll(/<(path|ellipse|g) class="organ organ-([\w]+)"([^>]*)>/g)) {
    let cx = null;
    const d = m[3].match(/ d="([^"]+)"/), e = m[3].match(/cx="(-?[\d.]+)"/);
    if (d) { const n = nums(d[1]).filter((_, i) => i % 2 === 0); cx = (Math.min(...n) + Math.max(...n)) / 2; } else if (e) cx = +e[1];
    out.push({ id: m[2], cx });
  }
  return out;
}
const organTally = (svg) => { const t = {}; organs(svg).forEach((o) => { t[o.id] = (t[o.id] || 0) + 1; }); return t; };

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');
const withEn = (needle) => figures.filter(({ fig }) => enSet(fig.svg).some((t) => t.includes(needle)));
const one = (needle) => { const f = withEn(needle); assert.ok(f.length >= 1, 'a figure labelled "' + needle + '"'); return f; };

const TRACT_EN = ['Mouth', 'Pharynx', 'Oesophagus', 'Stomach', 'Small intestine', 'Large intestine', 'Anus'];
const ROUTE_REF = ['mouth', 'pharynx', 'esophagus', 'stomach', 'small', 'large', 'anus'];
const ORGAN_EN = { mouth: 'Mouth', pharynx: 'Pharynx', esophagus: 'Oesophagus', stomach: 'Stomach', small: 'Small intestine', large: 'Large intestine', anus: 'Anus' };

/* ================= 1. the pure model ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b8-digestion');
  same(blocks.map((b) => b.type + (b.kind ? ':' + b.kind : '')),
    ['text', 'chain', 'callout:myth', 'check', 'chain', 'callout:myth', 'callout:model', 'check', 'check', 'chain', 'chain', 'callout:myth', 'callout:warning', 'check']);
  assert.ok(blocks.length <= 14, 'at most 14 blocks in step 3');
  same(chainBlocks.map((c) => c.items.length), [5, 5, 3, 3]);
  assert.equal(checks.length, 4);
  assert.equal(lesson.version, 7);
  assert.equal(blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').length, 3);
  assert.ok(lesson.terms.length > 0);
});

test('route: 7 organs in the right order, copy not alias', () => {
  same(M.route(), ROUTE_REF);
  same(M.ROUTE, ROUTE_REF);
  assert.equal(M.route().length, 7);
  const r = M.route(); r.pop();
  assert.equal(M.route().length, 7, 'route() returns a copy');
  ROUTE_REF.forEach((id) => { bi(M.ORGAN[id], id); assert.equal(M.ORGAN[id].en, ORGAN_EN[id]); });
  bi(M.ORGAN.plate, 'plate');
});

test('next walks the route in order: plate, 7 organs, then null', () => {
  assert.equal(M.next('plate'), 'mouth');
  ROUTE_REF.forEach((id, i) => assert.equal(M.next(id), i + 1 < ROUTE_REF.length ? ROUTE_REF[i + 1] : null, id));
  assert.equal(M.next('anus'), null);
  assert.equal(M.next('liver'), null);
  assert.equal(M.next('nowhere'), null);
  /* walking from the plate visits exactly the route */
  const seen = []; let p = M.next('plate');
  while (p) { seen.push(p); p = M.next(p); }
  same(seen, ROUTE_REF);
});

test('inTract: the 7 organs yes; glands, plate and unknown no', () => {
  ROUTE_REF.forEach((id) => assert.equal(M.inTract(id), true, id));
  ['liver', 'pancreas', 'salivary', 'gastric', 'intestinal', 'gall', 'plate', 'nowhere', undefined].forEach((id) => assert.equal(M.inTract(id), false, String(id)));
  /* the outside glands are exactly the ones that are not in the tract */
  M.GLANDS.forEach((g) => assert.equal(M.inTract(g.id), false, g.id));
});

test('glands: where each pours, which sit outside the tube, which make enzymes', () => {
  const ref = {
    salivary: { pours: 'mouth', outside: true, enzyme: true, en: 'Salivary glands', juice: 'saliva' },
    gastric: { pours: 'stomach', outside: false, enzyme: true, en: 'Gastric glands', juice: 'gastric juice' },
    liver: { pours: 'small', outside: true, enzyme: false, en: 'Liver', juice: 'bile' },
    pancreas: { pours: 'small', outside: true, enzyme: true, en: 'Pancreas', juice: 'pancreatic juice' },
    intestinal: { pours: 'small', outside: false, enzyme: true, en: 'Intestinal glands', juice: 'intestinal juice' }
  };
  same(M.GLANDS.map((g) => g.id), Object.keys(ref));
  Object.keys(ref).forEach((id) => {
    const g = M.gland(id), r = ref[id];
    assert.ok(g, id);
    assert.equal(g.pours, r.pours, id + ' pours');
    assert.equal(g.outside, r.outside, id + ' outside');
    assert.equal(g.enzyme, r.enzyme, id + ' enzyme');
    assert.equal(g.name.en, r.en); assert.equal(g.juice.en, r.juice);
    bi(g.name, id + ' name'); bi(g.juice, id + ' juice');
    assert.ok(M.inTract(g.pours), id + ' pours into a real organ of the tract');
  });
  assert.equal(M.gland('liver').enzyme, false, 'bile has no enzyme');
  assert.equal(M.gland('stomach'), null);
  assert.equal(M.gland('nowhere'), null);
});

test('juiceAt: liver, pancreas, intestinal pour into the small intestine; the other organs as in the table', () => {
  same(M.juiceAt('small'), ['liver', 'pancreas', 'intestinal']);
  same(M.juiceAt('mouth'), ['salivary']);
  same(M.juiceAt('stomach'), ['gastric']);
  ['pharynx', 'esophagus', 'large', 'anus', 'plate', 'liver'].forEach((id) => same(M.juiceAt(id), [], id));
  /* every gland appears exactly once over the whole route */
  same(ROUTE_REF.reduce((all, id) => all.concat(M.juiceAt(id)), []).sort(), M.GLANDS.map((g) => g.id).sort());
});

test('digestAt: independent reference table', () => {
  const ref = { starch: ['mouth', 'small'], protein: ['stomach', 'small'], lipid: ['small', 'small'], fibre: [null, null] };
  Object.keys(ref).forEach((n) => same(M.digestAt(n), { start: ref[n][0], end: ref[n][1] }, n));
  assert.equal(M.digestAt('nowhere'), null);
  /* start never after end, and both are organs of the tract */
  ['starch', 'protein', 'lipid'].forEach((n) => {
    const d = M.digestAt(n);
    assert.ok(M.inTract(d.start) && M.inTract(d.end), n);
    assert.ok(ROUTE_REF.indexOf(d.start) <= ROUTE_REF.indexOf(d.end), n);
    assert.equal(d.end, 'small', n + ' is finished in the small intestine');
  });
});

test('every nutrient and food is bilingual and consistent', () => {
  same(Object.keys(M.NUTRIENTS), ['starch', 'protein', 'lipid', 'fibre']);
  Object.keys(M.NUTRIENTS).forEach((n) => bi(M.NUTRIENTS[n].name, n));
  same(M.FOODS.map((f) => f.id + ':' + f.nutrient), ['rice:starch', 'meat:protein', 'oil:lipid', 'veg:fibre']);
  M.FOODS.forEach((f) => { bi(f.name, f.id); assert.ok(M.NUTRIENTS[f.nutrient], f.id); });
});

test('stateAt: reference values along the whole route', () => {
  const W = 'whole', P = 'partial', S = 'small', A = 'absorbed';
  const ref = {
    starch: { plate: W, mouth: P, pharynx: P, esophagus: P, stomach: P, small: S, large: A, anus: A },
    protein: { plate: W, mouth: W, pharynx: W, esophagus: W, stomach: P, small: S, large: A, anus: A },
    lipid: { plate: W, mouth: W, pharynx: W, esophagus: W, stomach: W, small: S, large: A, anus: A },
    fibre: { plate: W, mouth: W, pharynx: W, esophagus: W, stomach: W, small: W, large: W, anus: W }
  };
  Object.keys(ref).forEach((n) => Object.keys(ref[n]).forEach((p) => assert.equal(M.stateAt(n, p), ref[n][p], n + ' at ' + p)));
  assert.equal(M.stateAt('starch', 'stomach'), 'partial');
  assert.equal(M.stateAt('protein', 'mouth'), 'whole');
  assert.equal(M.stateAt('lipid', 'small'), 'small');
  assert.equal(M.stateAt('nowhere', 'mouth'), null);
  assert.equal(M.stateAt('starch', 'liver'), null);
  assert.equal(M.stateAt('starch', 'nowhere'), null);
});

test('stateAt never goes backwards along the route, and agrees with digestAt', () => {
  const rank = { whole: 0, partial: 1, small: 2, absorbed: 3 };
  const places = ['plate'].concat(M.route());
  Object.keys(M.NUTRIENTS).forEach((n) => {
    const states = places.map((p) => M.stateAt(n, p));
    states.forEach((s, i) => { assert.ok(s in rank, n + ' ' + places[i]); if (i) assert.ok(rank[s] >= rank[states[i - 1]], n + ' goes back at ' + places[i]); });
    const d = M.digestAt(n);
    if (!d.start) { assert.ok(states.every((s) => s === 'whole'), n + ' is never cut'); return; }
    /* the cut starts where digestAt says, and the simplest units show up exactly where it ends */
    assert.equal(states[places.indexOf(d.end)], 'small', n + ' small at its end');
    assert.equal(states.indexOf('small'), places.indexOf(d.end));
    if (d.start !== d.end) assert.equal(states[places.indexOf(d.start)], 'partial', n + ' partial at its start');
    assert.equal(states[places.indexOf(d.start) - 1], 'whole', n + ' whole just before it starts');
    assert.equal(states[states.length - 1], 'absorbed');
    assert.equal(states[places.indexOf(d.end) + 1], 'absorbed');
  });
  /* chemical digestion happens where a gland with an enzyme pours (mouth, stomach, small intestine) */
  const enzymeOrgans = new Set(M.GLANDS.filter((g) => g.enzyme).map((g) => g.pours));
  same([...enzymeOrgans].sort(), ['mouth', 'small', 'stomach']);
  ['starch', 'protein', 'lipid'].forEach((n) => { const d = M.digestAt(n); assert.ok(enzymeOrgans.has(d.start) && enzymeOrgans.has(d.end), n); });
});

test('products: simplest units', () => {
  assert.equal(M.products('starch').en, 'glucose');
  assert.equal(M.products('protein').en, 'amino acids');
  assert.equal(M.products('lipid').en, 'glycerol and fatty acids');
  assert.equal(M.products('fibre'), null);
  assert.equal(M.products('nowhere'), null);
  ['starch', 'protein', 'lipid'].forEach((n) => bi(M.products(n), n));
});

test('dishes: 11 distinct dishes in 5 groups, all bilingual, all drawable', () => {
  assert.equal(M.DISHES.length, 11);
  assert.equal(new Set(M.DISHES.map((d) => d.id)).size, 11);
  const by = {}; M.DISHES.forEach((d) => { (by[d.group] = by[d.group] || []).push(d.id); bi(d.name, d.id); });
  same(Object.keys(by).sort(), ['carb', 'fat', 'protein', 'sweet', 'veg']);
  same(Object.keys(by).map((k) => by[k].length).sort(), [1, 1, 2, 3, 4]);
  same(by.fat, ['fries']); same(by.sweet, ['soda']);
  Object.keys(M.GROUP).forEach((k) => bi(M.GROUP[k], k));
  assert.equal(M.TRAY_MAX, 5);
  M.DISHES.forEach((d) => {
    assert.equal(M.dish(d.id), d);
    assert.equal(typeof D.ICON[d.id], 'string', d.id + ' has an icon');
    const s = D.icon(d.id, 100, 100, 1);
    assert.ok(!/NaN|undefined/.test(s) && s.length > 60, d.id);
  });
  assert.equal(M.dish('nowhere'), null);
});

test('balanced: the cases in the lesson and edge cases', () => {
  const b = (t) => M.balanced(t);
  const good = b(['rice', 'fish', 'greens', 'banana']);
  assert.equal(good.ok, true);
  same(good.groups, { carb: 1, protein: 1, veg: 2, fat: 0, sweet: 0 });
  same(good.missing, []); same(good.limit, []);
  const bad = b(['meat', 'egg', 'fish', 'tofu']);
  assert.equal(bad.ok, false);
  same(bad.groups, { carb: 0, protein: 4, veg: 0, fat: 0, sweet: 0 });
  same(bad.missing, ['carb', 'veg']);
  same(bad.limit, ['too-much-protein']);
  /* empty and missing input */
  assert.equal(b([]).ok, false); same(b([]).missing, ['carb', 'protein', 'veg']);
  assert.equal(b().ok, false); same(b().missing, ['carb', 'protein', 'veg']);
  /* the smallest balanced tray has 3 dishes, one per group */
  assert.equal(b(['rice', 'meat', 'greens']).ok, true);
  assert.equal(b(['bread', 'tofu', 'banana']).ok, true);
  assert.equal(b(['rice', 'meat']).ok, false); same(b(['rice', 'meat']).missing, ['veg']);
  assert.equal(b(['rice', 'greens']).ok, false); same(b(['rice', 'greens']).missing, ['protein']);
  assert.equal(b(['meat', 'greens']).ok, false); same(b(['meat', 'greens']).missing, ['carb']);
  /* one fried dish is fine, two are not */
  assert.equal(b(['rice', 'fish', 'greens', 'fries']).ok, true);
  const two = b(['rice', 'fish', 'greens', 'fries', 'fries']);
  assert.equal(two.ok, false); same(two.limit, ['fat']);
  /* a sweet drink always spoils it */
  const soda = b(['rice', 'fish', 'greens', 'soda']);
  assert.equal(soda.ok, false); same(soda.limit, ['sweet']); same(soda.missing, []);
  /* 2 of a group is fine, 3 is too many */
  assert.equal(b(['rice', 'bread', 'fish', 'egg', 'greens']).ok, true);
  same(b(['rice', 'bread', 'potato', 'fish', 'greens']).limit, ['too-much-carb']);
  same(b(['rice', 'fish', 'greens', 'banana', 'egg', 'meat']).limit.filter((x) => x.startsWith('too-much')), ['too-much-protein']);
  same(b(['rice', 'fish', 'greens', 'banana', 'egg']).limit, [], '2 veg + 2 protein is allowed');
  /* order does not matter */
  assert.equal(b(['banana', 'greens', 'fish', 'rice']).ok, true);
  /* more than 5 dishes is never ok, even when no group is wrong */
  const six = b(['rice', 'bread', 'fish', 'egg', 'greens', 'banana']);
  assert.equal(six.ok, false); same(six.missing, []); same(six.limit, []);
  /* unknown dish is a programming error */
  assert.throws(() => b(['rice', 'pizza']), /unknown dish/);
});

test('balanced: every tray of up to 5 dishes matches an independent oracle', () => {
  const ids = M.DISHES.map((d) => d.id);
  const grp = {}; M.DISHES.forEach((d) => { grp[d.id] = d.group; });
  let balancedCount = 0, total = 0;
  const bySize = {};
  function rec(tray) {
    const c = { carb: 0, protein: 0, veg: 0, fat: 0, sweet: 0 };
    tray.forEach((id) => { c[grp[id]]++; });
    const want = c.carb >= 1 && c.protein >= 1 && c.veg >= 1 && c.fat <= 1 && c.sweet === 0 && c.carb < 3 && c.protein < 3 && c.veg < 3 && tray.length <= 5;
    const got = M.balanced(tray);
    total++;
    if (got.ok !== want) assert.fail('tray ' + tray.join(',') + ': model says ' + got.ok + ', oracle says ' + want);
    same(got.groups, c);
    if (want) { balancedCount++; bySize[tray.length] = (bySize[tray.length] || 0) + 1; }
    if (tray.length < 5) ids.forEach((id) => rec(tray.concat(id)));
  }
  rec([]);
  assert.ok(total > 170000, 'checked ' + total + ' trays');
  assert.ok(balancedCount > 0);
  assert.ok(bySize[3] > 0 && bySize[4] > 0 && bySize[5] > 0, 'balanced trays exist of 3, 4 and 5 dishes');
  assert.equal(bySize[1] || 0, 0); assert.equal(bySize[2] || 0, 0);
  assert.equal(bySize[3], 3 * 4 * 2 * 6, 'size 3: one carb, one protein, one veg in any order');
});

/* ================= 2. drawings ================= */
test('every figure: viewBox, no NaN, balanced text and groups, alt in both languages', () => {
  assert.equal(figures.length, 33, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, where);
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), where + ' has a bad number');
    assert.equal((s.match(/<text[ >]/g) || []).length, (s.match(/<\/text>/g) || []).length, where + ' <text> balanced');
    assert.equal((s.match(/<g[ >]/g) || []).length, (s.match(/<\/g>/g) || []).length, where + ' <g> balanced');
    assert.ok(fig.alt && fig.alt.vi.length > 0 && fig.alt.en.length > 0, where + ' alt');
    assert.ok(!VN.test(fig.alt.en), where + ' alt.en has Vietnamese letters');
    if (!/hook|apply|review/.test(where) && !isPhoto(s)) bi(fig.text || fig.caption, where + ' text');   // a question photo has no caption
  });
});

test('every figure: labels stay inside the picture, English labels have no Vietnamese letters, Vietnamese labels are not empty', () => {
  figures.forEach(({ where, fig }) => {
    const h = +fig.svg.match(/viewBox="0 0 400 (\d+)"/)[1];
    for (const m of fig.svg.matchAll(/<text class="(vi|en)"[^>]*? x="(-?[\d.]+)"[^>]*? y="(-?[\d.]+)"[^>]*>([^<]*)<\/text>/g)) {
      const x = +m[2], y = +m[3];
      assert.ok(x >= 0 && x <= 400 && y >= 0 && y <= h, where + ' label "' + m[4] + '" at ' + x + ',' + y + ' is outside 400x' + h);
      assert.ok(m[4].trim().length > 0, where + ' empty ' + m[1] + ' label');
      if (m[1] === 'en') assert.ok(!VN.test(m[4]), where + ' en label has Vietnamese letters: ' + m[4]);
    }
    /* each Vietnamese label has an English twin */
    assert.equal((fig.svg.match(/<text class="vi"/g) || []).length, (fig.svg.match(/<text class="en"/g) || []).length, where + ' vi/en label pairs');
  });
});

test('tract label figures (why, summary, review): 7 labels and each of the 7 organs drawn once', () => {
  const f = one('Oesophagus').filter(({ fig }) => enSet(fig.svg).includes('Large intestine'));
  same(f.map((x) => x.where), ['steps.why.blocks.1.items.1', 'steps.summary.keyPoints.0', 'steps.review.cards.0.figure']);
  f.forEach(({ where, fig }) => {
    same(enSet(fig.svg).sort(), TRACT_EN.slice().sort(), where);
    same(organTally(fig.svg), { mouth: 1, pharynx: 1, esophagus: 1, stomach: 1, small: 1, large: 1, anus: 1 }, where);
  });
});

test('gland figures: 6 labels (5 glands and the gallbladder), glands drawn, dots for gastric and intestinal glands', () => {
  const f = one('Gallbladder');
  assert.ok(f.length >= 2);
  f.forEach(({ where, fig }) => {
    same(enSet(fig.svg).sort(), ['Gallbladder', 'Gastric glands', 'Intestinal glands', 'Liver', 'Pancreas', 'Salivary glands'], where);
    const t = organTally(fig.svg);
    assert.equal(t.liver, 1, where); assert.equal(t.pancreas, 1, where); assert.equal(t.gall, 1, where);
    assert.ok(t.salivary >= 2, where + ' salivary glands come in pairs');
    assert.equal(cnt(fig.svg, 'dot-gastric'), 6, where + ' gastric glands');
    assert.equal(cnt(fig.svg, 'dot-intestinal'), 6, where + ' intestinal glands');
    ROUTE_REF.forEach((id) => assert.equal(t[id], 1, where + ' faint tract: ' + id));
  });
});

test('anatomy seen from the front: the liver is on the LEFT of the picture, the stomach on the RIGHT', () => {
  const withBoth = figures.filter(({ fig }) => cnt(fig.svg, 'organ organ-liver') > 0 && cnt(fig.svg, 'organ organ-stomach') > 0);
  assert.ok(withBoth.length >= 5, 'found ' + withBoth.length + ' body figures with liver and stomach');
  withBoth.forEach(({ where, fig }) => {
    const os = organs(fig.svg);
    os.forEach((o, i) => {
      if (o.id !== 'liver') return;
      const stomach = os.slice(0, i).reverse().find((x) => x.id === 'stomach');
      assert.ok(stomach, where + ' stomach drawn before the liver of the same body');
      assert.ok(o.cx < stomach.cx, where + ': liver centre ' + o.cx + ' must be left of stomach centre ' + stomach.cx);
      assert.ok(o.cx < 200 && stomach.cx > 200, where + ': liver left of the midline, stomach right of it');
    });
    os.filter((o) => o.id === 'gall').forEach((o) => assert.ok(o.cx < 200, where + ' gallbladder sits under the liver, left of the midline'));
  });
  /* the drawing kit itself */
  const mid = (d) => { const n = nums(d).filter((_, i) => i % 2 === 0); return (Math.min(...n) + Math.max(...n)) / 2; };
  assert.ok(mid(D.P.liver) < 200 && mid(D.P.stomach) > 200 && mid(D.P.liver) < mid(D.P.stomach));
  assert.ok(D.PIN.liver[0] < D.PIN.stomach[0]);
  assert.ok(D.PIN.gall[0] < 200);
  /* the esophagus runs down the midline, the large intestine frames the small one */
  assert.ok(mid(D.P.large) < 200 + 80 && mid(D.P.small) > mid(D.P.large) - 100);
});

test('close-up figure: Liver label left of the Stomach label, body RIGHT side left of body LEFT side', () => {
  const [{ fig }] = one('Drawn as seen from the front');
  const t = {}; enTexts(fig.svg).forEach((x) => { t[x.t] = x; });
  assert.ok(t.Liver.x < t.Stomach.x);
  assert.ok(t["Body's RIGHT side"].x < t["Body's LEFT side"].x, "the body's right side is drawn on the left");
  assert.equal(cnt(fig.svg, 'organ organ-liver'), 1);
  assert.equal(cnt(fig.svg, 'organ organ-stomach'), 1);
});

test('mechanical vs chemical figure: a chain of 6 glucose is ground into the same chain; the chemical cut makes 6 separate units', () => {
  const f = one('Mechanical digestion');
  same(f.map((x) => x.where), ['steps.why.blocks.1.items.4', 'steps.summary.keyPoints.2']);
  f.forEach(({ where, fig }) => {
    assert.equal(glus(fig.svg).length, 12, where);
    const rows = chains(glus(fig.svg));
    same(sizes(rows), [[6], [1, 1, 1, 1, 1, 1]], where + ' a chain of 6 above, 6 loose units below');
    assertJoined(fig.svg, rows, where);
    assert.equal(cnt(fig.svg, 'aa'), 0); assert.equal(cnt(fig.svg, 'villus'), 0);
  });
});

test('mouth figure: a chain of 6 starch units becomes a chain of 4 and a pair of 2', () => {
  const [{ where, fig }] = one('saliva cuts some of the starch');
  assert.equal(glus(fig.svg).length, 12);
  const rows = chains(glus(fig.svg));
  same(sizes(rows), [[6, 4, 2]], where);
  assertJoined(fig.svg, rows, where);
  assert.equal(cnt(fig.svg, 'aa'), 0);
  const [before, big, pair] = rows[0];
  assert.ok(big[0].x > before[before.length - 1].x && pair[0].x > big[big.length - 1].x, 'before on the left, then the 4 and the 2');
});

test('stomach figure: a chain of 6 amino acids is cut into two chains of 3', () => {
  const [{ where, fig }] = one('gastric juice cuts protein');
  assert.equal(aas(fig.svg).length, 12);
  const rows = chains(aas(fig.svg));
  same(sizes(rows), [[6], [3, 3]], where);
  assertJoined(fig.svg, rows, where);
  assert.equal(cnt(fig.svg, 'glu'), 0);
  assert.equal(cnt(fig.svg, 'gly'), 0);
});

test('small intestine figure: starch (4+2), protein (3+3) and lipid before; 6 glucose, 6 amino acids, glycerol and 3 free fatty acids after', () => {
  const [{ where, fig }] = one('pancreatic juice + intestinal juice + bile');
  const g = chains(glus(fig.svg)), a = chains(aas(fig.svg));
  same(sizes(g), [[4, 2, 1, 1, 1, 1, 1, 1]], where + ' glucose');
  same(sizes(a), [[3, 3, 1, 1, 1, 1, 1, 1]], where + ' amino acids');
  assertJoined(fig.svg, g, where + ' glucose');
  assertJoined(fig.svg, a, where + ' amino acids');
  /* the "after" units sit to the right of the "before" chains */
  const before = Math.max(...g[0].slice(0, 2).map((c) => c[c.length - 1].x)), after = Math.min(...g[0].slice(2).map((c) => c[0].x));
  assert.ok(after > before);
  /* lipid: two glycerol; the left one holds its 3 fatty acids, the right one has 3 free fatty acids */
  const gl = gly(fig.svg).sort((p, q) => p.x - q.x), fs3 = fa(fig.svg);
  assert.equal(gl.length, 2); assert.equal(fs3.length, 6);
  const owner = (f) => gl.filter((x) => x.x <= f.x).pop();
  const mine = (i) => fs3.filter((f) => owner(f) === gl[i]);
  assert.equal(mine(0).length, 3); assert.equal(mine(1).length, 3);
  mine(0).forEach((f) => assert.ok(f.x - gl[0].x <= 6, 'before: the fatty acid is attached to the glycerol'));
  mine(1).forEach((f) => assert.ok(f.x - gl[1].x >= 14, 'after: the fatty acid is free'));
});

test('villus figure (why, summary, review): one villus with 1 glucose, 2 amino acids, 1 glycerol, 3 fatty acids', () => {
  const f = one('lymph vessel');
  same(f.map((x) => x.where), ['steps.why.blocks.9.items.1', 'steps.summary.keyPoints.3', 'steps.review.cards.6.figure']);
  f.forEach(({ where, fig }) => {
    const t = { glu: cnt(fig.svg, 'glu'), aa: cnt(fig.svg, 'aa'), gly: cnt(fig.svg, 'gly'), fa: cnt(fig.svg, 'fa'), villus: cnt(fig.svg, 'villus') };
    same(t, { glu: 1, aa: 2, gly: 1, fa: 3, villus: 1 }, where);
    same(enSet(fig.svg).sort(), ['blood capillary', 'lymph vessel', 'villus'], where);
  });
});

test('absorbing surface figure: flat surface with 5 glucose; same width with 8 villi and 15 glucose', () => {
  const [{ where, fig }] = one('flat surface');
  const gs = glus(fig.svg), vs = villi(fig.svg);
  assert.equal(gs.length, 20, where);
  assert.equal(vs.length, 8, where);
  /* the flat half is the upper one: its glucose is above every villus tip, the villi half holds the other 15 */
  const split = Math.min(...vs.map((v) => v.base - 100));
  const upper = gs.filter((u) => u.y < split - 30), lower = gs.filter((u) => u.y >= split - 30);
  assert.equal(upper.length, 5, where + ' flat surface');
  assert.equal(lower.length, 15, where + ' with villi');
  /* the 8 villi are equally spaced and share one base line */
  assert.equal(new Set(vs.map((v) => v.base)).size, 1);
  const xs = vs.map((v) => v.x).sort((p, q) => p - q);
  xs.slice(1).forEach((x, i) => assert.equal(x - xs[i], xs[1] - xs[0]));
  assert.equal(cnt(fig.svg, 'aa'), 0);
});

test('small intestine overview: coils drawn, nothing counted by mistake', () => {
  const [{ fig }] = one('folds and villi');
  assert.equal(cnt(fig.svg, 'organ organ-small'), 1);
  assert.equal(cnt(fig.svg, 'glu'), 0);
});

test('lunch trays: left rice, fish, greens, banana (balanced); right meat, egg, fish, tofu (protein only)', () => {
  const f = one('protein only');
  same(f.map((x) => x.where), ['steps.why.blocks.10.items.1', 'steps.summary.keyPoints.4']);
  f.forEach(({ where, fig }) => {
    const ds = dishes(fig.svg);
    assert.equal(ds.length, 8, where);
    const left = ds.filter((d) => d.x < 200).map((d) => d.id), right = ds.filter((d) => d.x >= 200).map((d) => d.id);
    same(left.slice().sort(), ['banana', 'fish', 'greens', 'rice'], where + ' left');
    same(right.slice().sort(), ['egg', 'fish', 'meat', 'tofu'], where + ' right');
    /* the drawing agrees with the model */
    assert.equal(M.balanced(left).ok, true, where + ' left tray is balanced');
    const r = M.balanced(right);
    assert.equal(r.ok, false); same(r.missing, ['carb', 'veg']); same(r.limit, ['too-much-protein']);
    ds.forEach((d) => assert.ok(M.dish(d.id), d.id + ' is a real dish'));
    /* two trays with 2 x 2 dishes each */
    [left, right].forEach((t, i) => assert.equal(ds.filter((d) => (d.x < 200) === (i === 0)).length, 4));
    same(enSet(fig.svg), ['all the groups', 'protein only'], where);
  });
});

test("Minh's tray: 4 dishes, and the model agrees it lacks vegetables and has a sweet drink", () => {
  const q = apply.find((x) => x.id === 'a-minh');
  const fig = q.figure;
  same(enSet(fig.svg), ['rice', 'fried pork', 'fried egg', 'fizzy drink']);
  const icons = [...fig.svg.matchAll(/<g transform="translate\((-?[\d.]+) (-?[\d.]+)\) scale\(([\d.]+)\)">/g)];
  assert.equal(icons.length, 4);
  const xs = icons.map((m) => +m[1]);
  same(xs.slice().sort((a, b) => a - b), xs, 'icons run left to right');
  const labelXs = enTexts(fig.svg).map((t) => t.x);
  same(labelXs, xs.map((x) => x), 'each label sits under its icon');
  assert.equal(cnt(fig.svg, 'dish'), 0);
  const r = M.balanced(['rice', 'meat', 'egg', 'soda']);
  assert.equal(r.ok, false); same(r.missing, ['veg']); assert.ok(r.limit.includes('sweet'));
  assert.equal(q.options.findIndex((o) => o.correct), 0);
});

test('hook picture: a tray of three dishes, an arrow, the body with all 7 organs and a question mark', () => {
  const fig = steps.hook.figure;
  same(organTally(fig.svg), { mouth: 1, pharynx: 1, esophagus: 1, stomach: 1, small: 1, large: 1, anus: 1 });
  assert.equal((fig.svg.match(/class="arrow"/g) || []).length, 1);
  assert.equal((fig.svg.match(/>\?<\/text>/g) || []).length, 1);
  assert.equal(cnt(fig.svg, 'glu'), 0);
});

test('summary map: viewBox 400x600, tract of 7, glands, chain cut, 2 villi, caption', () => {
  const fig = steps.summary.figure;
  assert.match(fig.svg, /^<svg viewBox="0 0 400 600"/);
  const t = organTally(fig.svg);
  assert.equal(t.liver, 1); assert.equal(t.pancreas, 1); assert.equal(t.stomach, 2);
  assert.equal(cnt(fig.svg, 'villus'), 2);
  assert.equal(cnt(fig.svg, 'glu'), 8);
  bi(fig.caption, 'summary caption');
});

test('summary and keyPoints: 3 to 6 key points, each with a picture and short text', () => {
  const k = steps.summary.keyPoints;
  assert.equal(k.length, 5);
  k.forEach((p) => { assert.equal(typeof p.svg, 'string'); bi(p.text, 'key point'); });
  assert.equal(steps.summary.links.length, 2);
  steps.summary.links.forEach((l) => { bi(l.note, 'link note'); assert.ok(KL.nodeOrder.includes(l.lesson), l.lesson + ' is a lesson of the app'); });
});

/* ---- the drawing kit, as the widget uses it ---- */
test('widget: state picture for every nutrient and state, counted', () => {
  const S = (n, st, place) => D.stateSvg(n, st, place);
  const states = ['whole', 'partial', 'small', 'absorbed'];
  Object.keys(M.NUTRIENTS).forEach((n) => states.forEach((st) => {
    const s = S(n, st, 'stomach');
    assert.match(s, /^<svg viewBox="0 0 400 130"/, n + ' ' + st);
    assert.ok(!/NaN|undefined|Infinity/.test(s), n + ' ' + st);
    assert.equal(cnt(s, 'vessel'), 1);
  }));
  /* starch: 6 glucose every time, in 1 chain, 4 + 2, 6 loose, or 6 inside the blood vessel */
  same(sizes(chains(glus(S('starch', 'whole', 'plate')), 41)), [[6]]);
  same(sizes(chains(glus(S('starch', 'partial', 'mouth')), 35)), [[4, 2]]);
  same(sizes(chains(glus(S('starch', 'small', 'small')))), [[1, 1, 1, 1, 1, 1]]);
  states.forEach((st) => assert.equal(glus(S('starch', st, 'x')).length, 6, 'starch ' + st));
  glus(S('starch', 'absorbed', 'large')).forEach((u) => assert.ok(u.x >= 306 && u.x <= 388, 'glucose inside the blood vessel'));
  glus(S('starch', 'small', 'small')).forEach((u) => assert.ok(u.x < 294, 'glucose still in the gut'));
  /* protein: same with amino acids and chains 3 + 3 */
  same(sizes(chains(aas(S('protein', 'whole', 'plate')), 41)), [[6]]);
  same(sizes(chains(aas(S('protein', 'partial', 'stomach')), 35)), [[3, 3]]);
  same(sizes(chains(aas(S('protein', 'small', 'small')))), [[1, 1, 1, 1, 1, 1]]);
  states.forEach((st) => assert.equal(aas(S('protein', st, 'x')).length, 6, 'protein ' + st));
  aas(S('protein', 'absorbed', 'anus')).forEach((u) => assert.ok(u.x >= 306));
  assertJoined(S('protein', 'partial', 'stomach'), chains(aas(S('protein', 'partial', 'stomach')), 35), 'protein partial');
  assertJoined(S('starch', 'partial', 'mouth'), chains(glus(S('starch', 'partial', 'mouth')), 35), 'starch partial');
  /* lipid: 2 glycerol and 6 fatty acids when whole and when cut; the vessel is the lymph vessel (yellow) */
  ['whole', 'small', 'absorbed'].forEach((st) => { const s = S('lipid', st, 'x'); assert.equal(gly(s).length, 2, st); assert.equal(fa(s).length, 6, st); assert.ok(s.includes('#fef9c3'), st + ' lymph vessel'); });
  assert.ok(S('starch', 'whole', 'plate').includes('#fee2e2'), 'blood vessel for starch');
  const whole = S('lipid', 'whole', 'plate'), cut = S('lipid', 'small', 'small');
  gly(whole).forEach((g1) => fa(whole).filter((f) => Math.abs(f.x - g1.x) < 30).forEach((f) => assert.ok(f.x - g1.x <= 6)));
  gly(cut).forEach((g1) => fa(cut).filter((f) => f.x > g1.x && f.x - g1.x < 40).forEach((f) => assert.ok(f.x - g1.x >= 14, 'free fatty acid')));
  /* fibre: 5 strands, never cut; at the anus 2 strands leave with an arrow */
  assert.equal(cnt(S('fibre', 'whole', 'mouth'), 'fib'), 5);
  assert.equal(cnt(S('fibre', 'whole', 'large'), 'fib'), 5);
  assert.equal(cnt(S('fibre', 'whole', 'anus'), 'fib'), 2);
  assert.equal(cnt(S('fibre', 'whole', 'anus'), 'arrow'), 1);
  assert.equal(cnt(S('fibre', 'whole', 'mouth'), 'glu'), 0);
});

test('widget: the picture drawn for each (food, place) follows stateAt', () => {
  M.FOODS.forEach((f) => ['plate'].concat(M.route()).forEach((p) => {
    const st = M.stateAt(f.nutrient, p), s = D.stateSvg(f.nutrient, st, p);
    assert.ok(!/NaN|undefined|Infinity/.test(s), f.id + ' ' + p);
    if (f.nutrient === 'starch') assert.equal(glus(s).length, 6);
    if (f.nutrient === 'protein') assert.equal(aas(s).length, 6);
    if (f.nutrient === 'lipid') assert.equal(gly(s).length, 2);
    if (f.nutrient === 'fibre') assert.equal(cnt(s, 'fib'), p === 'anus' ? 2 : 5);
  }));
});

test('widget: the body lights exactly one organ and puts the food ball there', () => {
  const none = D.body({});
  assert.ok(!none.includes('#facc15') && cnt(none, 'bolus') === 0 && cnt(none, 'glow') === 0, 'nothing lit on the plate');
  same(organTally(none), { pancreas: 1, small: 1, large: 1, stomach: 1, liver: 1, gall: 1, esophagus: 1, pharynx: 1, mouth: 1, anus: 1, salivary: 4 });
  ROUTE_REF.forEach((id) => {
    const s = D.body({ hl: id, bolus: id });
    assert.ok(s.includes('#facc15'), id + ' is lit');
    assert.equal(cnt(s, 'bolus'), 1, id);
    const [bx, by] = D.SPOT[id];
    assert.ok(s.includes('class="bolus" cx="' + bx + '" cy="' + by + '"'), id + ' bolus at its spot');
    assert.ok(bx >= 94 && bx <= 306 && by >= 6 && by <= 440, id + ' spot is inside the body');
    assert.ok(!/NaN|undefined/.test(s));
  });
  ['liver', 'pancreas', 'salivary', 'gall'].forEach((id) => { const s = D.body({ hl: id }); assert.ok(s.includes('#facc15'), id); assert.ok(!/NaN|undefined/.test(s)); });
  assert.equal(cnt(D.body({ glands: false }), 'organ organ-liver'), 0);
  assert.equal(cnt(D.body({ dots: true }), 'dot-gastric'), 6);
  assert.equal(cnt(D.body({ dots: true }), 'dot-intestinal'), 6);
  /* every label target is drawn: PIN knows every organ and gland */
  ROUTE_REF.concat(['liver', 'gall', 'pancreas', 'salivary', 'gastric', 'intestinal']).forEach((id) => assert.equal(D.PIN[id].length, 2, id));
});

/* ================= 3. questions ================= */
const hook = steps.hook;
const allQuestions = [hook].concat(checks, practice, apply);
const mcqs = checks.concat(practice.filter((q) => q.type === 'mcq'), apply.filter((q) => q.type === 'mcq'));
const byId = (id) => allQuestions.find((q) => q.id === id);
const correctOf = (q) => q.options.filter((o) => o.correct);
const orgByEn = (en) => Object.keys(M.ORGAN).find((k) => M.ORGAN[k].en === en) || (M.GLANDS.find((g) => g.name.en === en) || {}).id;

test('every mcq: exactly one correct option, every wrong option has feedback, explain present', () => {
  assert.equal(mcqs.length, 13);
  mcqs.forEach((q) => {
    assert.equal(correctOf(q).length, 1, q.id + ' one correct');
    assert.ok(q.options.length >= 3 && q.options.length <= 4, q.id + ' options');
    q.options.forEach((o, i) => {
      bi(o.text, q.id + ' option ' + i);
      bi(o.feedback, q.id + ' option ' + i + ' feedback');
    });
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
  });
  same(mcqs.map((q) => q.id), ['c-liver', 'c-revise-starch', 'c-oil', 'c-tray', 'p-stomach-error', 'p-bile', 'p-smooth', 'p-fibre', 'a-chew', 'a-minh', 'a-reaction', 'a-boil', 'a-to-circulation']);
});

test('hook: four options, the answer is the small intestine, where all three nutrients are finished', () => {
  assert.equal(hook.options.length, 4);
  assert.equal(hook.answer, 1);
  hook.options.forEach((o, i) => bi(o.text, 'hook option ' + i));
  bi(hook.scenario, 'scenario'); bi(hook.prompt, 'prompt'); bi(hook.reveal, 'reveal');
  assert.equal(hook.options[hook.answer].text.en, 'In the ' + M.ORGAN.small.en.toLowerCase());
  ['starch', 'protein', 'lipid'].forEach((n) => assert.equal(M.digestAt(n).end, 'small'));
  assert.equal(new Set(hook.options.map((o) => o.text.en)).size, 4);
});

test('c-liver: the liver is the gland that does not belong in the tube', () => {
  const q = byId('c-liver');
  assert.equal(M.inTract('liver'), false);
  assert.match(correctOf(q)[0].text.en, /liver/i);
  q.options.filter((o) => !o.correct).forEach((o) => {
    const part = ['oesophagus', 'stomach'].find((p) => o.text.en.toLowerCase().includes(p));
    assert.ok(part, 'wrong options name a part of the tube');
    assert.equal(M.inTract(part === 'oesophagus' ? 'esophagus' : part), true);
  });
});

test('c-oil: lipid is cut in the small intestine thanks to bile and pancreatic juice', () => {
  const q = byId('c-oil');
  assert.equal(M.digestAt('lipid').start, 'small');
  assert.match(correctOf(q)[0].text.en, /small intestine/);
  assert.match(correctOf(q)[0].text.en, /bile/);
  assert.match(correctOf(q)[0].text.en, /pancreatic juice/);
  assert.ok(M.juiceAt('small').includes('liver') && M.juiceAt('small').includes('pancreas'));
});

test('c-tray and a-minh: the correct answers agree with balanced()', () => {
  /* Lan: rice, braised fish, vegetable soup, banana */
  assert.equal(M.balanced(['rice', 'fish', 'greens', 'banana']).ok, true);
  assert.match(correctOf(byId('c-tray'))[0].text.en, /^Yes/);
  /* Minh: rice, fried pork, fried egg, fizzy drink */
  const r = M.balanced(['rice', 'meat', 'egg', 'soda']);
  assert.ok(r.missing.includes('veg') && r.limit.includes('sweet'));
  assert.match(correctOf(byId('a-minh'))[0].text.en, /vegetables or fruit/);
  assert.match(correctOf(byId('a-minh'))[0].text.en, /fizzy drink/);
});

test('p-route: order is the route of the food, the pharynx left out', () => {
  const q = byId('p-route');
  assert.equal(q.type, 'order');
  same(q.items.map((i) => i.text.en), ROUTE_REF.filter((id) => id !== 'pharynx').map((id) => M.ORGAN[id].en));
  q.items.forEach((i, k) => bi(i.text, 'item ' + k));
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
});

test('p-sort: every part is bucketed the way the model says (tube or gland)', () => {
  const q = byId('p-sort');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['tract', 'gland']);
  q.buckets.forEach((b) => bi(b.label, b.id));
  assert.equal(q.items.length, 7);
  assert.equal(new Set(q.items.map((i) => i.text.en)).size, 7);
  q.items.forEach((i) => {
    const id = orgByEn(i.text.en);
    assert.ok(id, i.text.en + ' is a known organ');
    assert.equal(i.bucket, M.inTract(id) ? 'tract' : 'gland', i.text.en);
    bi(i.text, id); bi(i.feedback, id + ' feedback');
  });
  assert.equal(q.items.filter((i) => i.bucket === 'tract').length, 4);
  assert.equal(q.items.filter((i) => i.bucket === 'gland').length, 3);
});

test('p-chem-where: the three organs where an enzyme gland pours; oesophagus and pharynx are wrong', () => {
  const q = byId('p-chem-where');
  assert.equal(q.type, 'multi');
  const right = q.options.filter((o) => o.correct).map((o) => orgByEn(o.text.en)).sort();
  const wrong = q.options.filter((o) => !o.correct).map((o) => orgByEn(o.text.en)).sort();
  const enzymeOrgans = [...new Set(M.GLANDS.filter((g) => g.enzyme).map((g) => g.pours))].sort();
  same(right, enzymeOrgans);
  same(wrong, ['esophagus', 'pharynx']);
  q.options.forEach((o, i) => { bi(o.text, 'option ' + i); bi(o.feedback, 'feedback ' + i); });
});

test('p-count: the tract has 7 parts; the common mistakes are 6, 8 and 9', () => {
  const q = byId('p-count');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 7);
  assert.equal(q.answer, M.ROUTE.length);
  assert.equal(q.answer, M.route().length);
  assert.equal(q.tolerance, 0);
  same(q.commonErrors.map((e) => e.value), [6, 8, 9]);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); bi(e.feedback, 'error ' + e.value); });
  /* 6 = forgot the pharynx; 8 = one gland counted; 9 = liver and pancreas counted */
  assert.equal(M.route().length - 1, 6);
  assert.equal(M.route().length + 1, 8);
  assert.equal(M.route().length + 2, 9);
  bi(q.unit, 'unit'); bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
});

test('p-bile: bile works on lipid, and bile has no enzyme', () => {
  const q = byId('p-bile');
  assert.equal(M.gland('liver').juice.en, 'bile');
  assert.equal(M.gland('liver').enzyme, false);
  assert.match(correctOf(q)[0].text.en, /^Lipid/);
  assert.equal(M.digestAt('lipid').start, M.gland('liver').pours);
});

test('p-fibre and a-chew: fibre is never cut; chewing helps, it does not finish the starch', () => {
  assert.equal(M.digestAt('fibre').start, null);
  assert.match(correctOf(byId('p-fibre'))[0].text.en, /fibre/i);
  assert.match(correctOf(byId('a-chew'))[0].text.en, /smaller/);
  /* in the mouth starch is only partly cut: it is not glucose yet */
  assert.equal(M.stateAt('starch', 'mouth'), 'partial');
});

test('question kinds are the allowed ones, and the check blocks sit after the chains they quiz', () => {
  const kinds = new Set(['explain', 'what-if', 'find-error', 'compute', 'real-world', 'connect', 'predict']);
  practice.concat(apply, checks).forEach((q) => assert.ok(kinds.has(q.kind), q.id + ' kind ' + q.kind));
  assert.equal(apply.length, 5);
  assert.equal(practice.length, 8);
  same(practice.map((q) => q.type), ['order', 'classify', 'mcq', 'mcq', 'mcq', 'multi', 'numeric', 'mcq']);
  assert.equal(apply.filter((q) => q.kind === 'connect').length, 2);
});

/* ================= 4. ids, text, explore ================= */
test('every question, card and task id is unique', () => {
  const ids = [].concat(checks.map((q) => q.id), practice.map((q) => q.id), apply.map((q) => q.id), steps.review.cards.map((c) => c.id), steps.explore.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids: ' + ids);
  assert.equal(ids.length, 4 + 8 + 5 + 9 + 4);
});

test('every {vi, en} pair in the lesson is non-empty, and en has no Vietnamese letters', () => {
  let n = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' || typeof o.en === 'string') {
      n++;
      assert.ok(typeof o.vi === 'string' && o.vi.trim() && typeof o.en === 'string' && o.en.trim(), where + ' vi and en');
      assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(n > 150, 'checked ' + n + ' pairs');
});

test('the widget model names and messages have no Vietnamese letters in en', () => {
  const pairs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') { pairs.push(o); return; }
    if (o === D) return;
    Object.keys(o).forEach((k) => { if (typeof o[k] === 'object') walk(o[k]); });
  })({ ORGAN: M.ORGAN, GLANDS: M.GLANDS, NUTRIENTS: M.NUTRIENTS, FOODS: M.FOODS, DISHES: M.DISHES, GROUP: M.GROUP });
  assert.ok(pairs.length > 40);
  pairs.forEach((p) => { bi(p, 'model pair'); assert.ok(!VN.test(p.en), p.en); });
});

test('review cards: 9 cards with front and back; the tract and villus cards have a figure', () => {
  const c = steps.review.cards;
  assert.equal(c.length, 9);
  c.forEach((x) => { bi(x.front, x.id + ' front'); bi(x.back, x.id + ' back'); });
  same(c.filter((x) => x.figure).map((x) => x.id), ['dg-route', 'dg-villi']);
});

test('explore: the widget exists and every task id is completed by a ctx.done call in widgets.js', () => {
  assert.equal(steps.explore.widget, 'b8-digestion/food-journey');
  assert.equal(typeof KL.widgets['b8-digestion/food-journey'], 'function');
  const done = new Set([...WIDGETS_SRC.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['rice', 'meat', 'oil', 'tray']);
  same([...done].sort(), [...ids].sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
  bi(steps.explore.intro, 'explore intro');
});

test('explore tasks are reachable through the model, under the same conditions the widget checks', () => {
  /* the widget calls done('rice') when the rice reaches the small intestine, done('meat') at the stomach, done('oil') in the small intestine */
  assert.match(WIDGETS_SRC, /f\.id === 'rice' && nx === 'small'\) ctx\.done\('rice'\)/);
  assert.match(WIDGETS_SRC, /f\.id === 'meat' && nx === 'stomach'\) ctx\.done\('meat'\)/);
  assert.match(WIDGETS_SRC, /f\.id === 'oil' && nx === 'small'\) ctx\.done\('oil'\)/);
  assert.match(WIDGETS_SRC, /if \(r\.ok\) ctx\.done\('tray'\)/);
  const reach = (food, place) => { let p = 'plate', steps = 0; while (p && p !== place) { p = M.next(p); steps++; } return p === place ? steps : -1; };
  assert.ok(M.FOODS.some((f) => f.id === 'rice') && reach('rice', 'small') === 5, 'rice: plate to small intestine in 5 presses');
  assert.ok(M.FOODS.some((f) => f.id === 'meat') && reach('meat', 'stomach') === 4, 'meat: plate to stomach in 4 presses');
  assert.ok(M.FOODS.some((f) => f.id === 'oil') && reach('oil', 'small') === 5, 'oil: plate to small intestine in 5 presses');
  /* what each task asks the child to read on the way */
  assert.equal(M.digestAt('starch').start, 'mouth');
  assert.equal(M.digestAt('starch').end, 'small');
  assert.equal(M.stateAt('protein', 'mouth'), 'whole');
  assert.equal(M.gland('liver').juice.en, 'bile');
  /* tray: some tray the child can build is balanced, and the 5-dish limit leaves room for it */
  const ok = M.balanced(['rice', 'fish', 'greens']);
  assert.equal(ok.ok, true);
  assert.ok(ok.groups.carb + ok.groups.protein + ok.groups.veg <= M.TRAY_MAX);
});

test('widget source: the tray refuses a sixth dish and the journey stops at the anus', () => {
  assert.match(WIDGETS_SRC, /st\.tray\.length >= TRAY_MAX/);
  assert.match(WIDGETS_SRC, /nextBtn\.disabled = place === 'anus'/);
  assert.equal(M.next('anus'), null);
});
