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
    ['text', 'chain', 'check', 'callout:myth', 'chain', 'callout:myth', 'callout:model', 'check', 'check', 'chain', 'chain', 'callout:myth', 'callout:warning', 'check']);
  assert.ok(blocks.length <= 14, 'at most 14 blocks in step 3');
  same(chainBlocks.map((c) => c.items.length), [5, 5, 3, 3]);
  assert.equal(checks.length, 4);
  assert.equal(lesson.version, 8);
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

test('lunch trays: tray 1 bread, egg, greens, orange (balanced); tray 2 meat, egg, fish, tofu; no verdict, and not the tray of c-tray', () => {
  const f = one('Tray 1');
  same(f.map((x) => x.where), ['steps.why.blocks.10.items.1', 'steps.summary.keyPoints.4']);
  f.forEach(({ where, fig }) => {
    const ds = dishes(fig.svg);
    assert.equal(ds.length, 8, where);
    const left = ds.filter((d) => d.x < 200).map((d) => d.id), right = ds.filter((d) => d.x >= 200).map((d) => d.id);
    same(left.slice().sort(), ['bread', 'egg', 'greens', 'orange'], where + ' left');
    same(right.slice().sort(), ['egg', 'fish', 'meat', 'tofu'], where + ' right');
    /* the drawing agrees with the model (the orange is a fruit, like the banana of the lab) */
    const asLab = left.map((d) => (d === 'orange' ? 'banana' : d));
    assert.equal(M.balanced(asLab).ok, true, where + ' left tray is balanced');
    assert.notDeepEqual(asLab.slice().sort(), ['banana', 'fish', 'greens', 'rice'], 'c-tray asks about another tray');
    const r = M.balanced(right);
    assert.equal(r.ok, false); same(r.missing, ['carb', 'veg']); same(r.limit, ['too-much-protein']);
    asLab.concat(right).forEach((d) => assert.ok(M.dish(d), d + ' is a real dish'));
    /* two trays with 2 x 2 dishes each */
    [left, right].forEach((t, i) => assert.equal(ds.filter((d) => (d.x < 200) === (i === 0)).length, 4));
    same(enSet(fig.svg), ['Tray 1', 'Tray 2'], where);
    [D.ICON.tick, D.ICON.cross].forEach((mark) => assert.ok(!fig.svg.includes(mark), where + ' no tick, no cross'));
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

test('c-liver: the liver makes the bile, not the gallbladder, the stomach or the pancreas; nothing before says so', () => {
  const q = byId('c-liver');
  assert.equal(M.inTract('liver'), false);
  assert.equal(M.gland('liver').pours, 'small');
  assert.equal(M.gland('liver').juice.en, 'bile');
  assert.match(correctOf(q)[0].text.en, /liver.*bile/i);
  assert.match(correctOf(q)[0].text.vi, /Gan.*mật/);
  q.options.filter((o) => !o.correct).forEach((o) => {
    const part = ['stomach', 'pancreas'].find((p) => o.text.en.toLowerCase().includes(p));
    assert.ok(part, 'wrong options name another organ');
    assert.notEqual((M.gland(part) || M.gland('gastric')).juice.en, 'bile');
  });
  assert.equal(M.inTract('stomach'), true);
  const gives = /gan (?:vẫn )?tạo|gan tiết|liver (?:still )?makes/i;
  chainBlocks[0].items.forEach((it) => assert.doesNotMatch(it.text.vi + it.text.en + it.alt.vi + it.alt.en, gives));
  assert.match('Gan tạo mật, túi mật chứa mật.', gives, 'negative case');
  assert.equal(blocks.findIndex((b) => b.kind === 'myth'), blocks.findIndex((b) => b.question && b.question.id === 'c-liver') + 1, 'the myth box about the liver comes after the check');
});

test('c-oil: lipid is cut in the small intestine thanks to bile and pancreatic juice', () => {
  const q = byId('c-oil');
  assert.equal(M.digestAt('lipid').start, 'small');
  assert.match(q.prompt.en, /small intestine/);
  assert.match(correctOf(q)[0].text.en, /bile/i);
  assert.match(correctOf(q)[0].text.en, /pancreatic juice/);
  assert.ok(M.juiceAt('small').includes('liver') && M.juiceAt('small').includes('pancreas'));
});

test('c-tray and a-minh: the correct answers agree with balanced()', () => {
  /* Lan: rice, braised fish, vegetable soup, banana */
  assert.equal(M.balanced(['rice', 'fish', 'greens', 'banana']).ok, true);
  assert.match(correctOf(byId('c-tray'))[0].text.en, /fish.*protein/i);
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
  assert.equal(correctOf(q)[0].text.en, 'Lipid');
  same(q.options.map((o) => o.text.en), ['Lipid', 'Starch', 'Protein', 'Fibre'], 'bare names, no reasons');
  assert.equal(M.digestAt('lipid').start, M.gland('liver').pours);
});

test('p-fibre and a-chew: fibre is never cut; chewing helps, it does not finish the starch', () => {
  assert.equal(M.digestAt('fibre').start, null);
  assert.match(correctOf(byId('p-fibre'))[0].text.en, /fibre/i);
  assert.match(correctOf(byId('a-chew'))[0].text.en, /smaller/i);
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

test('explore: the widget exists and every task id is completed by markDone in widgets.js', () => {
  assert.equal(steps.explore.widget, 'b8-digestion/food-journey');
  assert.equal(typeof KL.widgets['b8-digestion/food-journey'], 'function');
  const done = new Set([...WIDGETS_SRC.matchAll(/(?:ctx\.done|markDone)\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['rice', 'meat', 'oil', 'tray']);
  same([...done].sort(), [...ids].sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
  bi(steps.explore.intro, 'explore intro');
});

test('explore tasks are reachable through the model, under the same conditions the widget checks', () => {
  assert.match(WIDGETS_SRC, /f\.id === 'rice' && nx === 'small'\) markDone\('rice'\)/);
  assert.match(WIDGETS_SRC, /f\.id === 'meat' && nx === 'stomach'\) markDone\('meat'\)/);
  assert.match(WIDGETS_SRC, /f\.id === 'oil' && nx === 'small'\) markDone\('oil'\)/);
  assert.match(WIDGETS_SRC, /if \(r\.ok\) markDone\('tray'\)/);
  const reach = (food, place) => { let p = 'plate', steps = 0; while (p && p !== place) { p = M.next(p); steps++; } return p === place ? steps : -1; };
  assert.ok(M.FOODS.some((f) => f.id === 'rice') && reach('rice', 'small') === 5, 'rice: plate to small intestine in 5 presses');
  assert.ok(M.FOODS.some((f) => f.id === 'meat') && reach('meat', 'stomach') === 4, 'meat: plate to stomach in 4 presses');
  assert.ok(M.FOODS.some((f) => f.id === 'oil') && reach('oil', 'small') === 5, 'oil: plate to small intestine in 5 presses');
  assert.equal(M.digestAt('starch').start, 'mouth');
  assert.equal(M.digestAt('starch').end, 'small');
  assert.equal(M.stateAt('protein', 'mouth'), 'whole');
  assert.equal(M.gland('liver').juice.en, 'bile');
  const ok = M.balanced(['rice', 'fish', 'greens']);
  assert.equal(ok.ok, true);
  assert.ok(ok.groups.carb + ok.groups.protein + ok.groups.veg <= M.TRAY_MAX);
});

test('widget source: the tray refuses a sixth dish, stops at the anus, and uses no blue venous blood', () => {
  assert.match(WIDGETS_SRC, /st\.tray\.length >= TRAY_MAX/);
  assert.match(WIDGETS_SRC, /nextBtn\.disabled = place === 'anus'/);
  assert.equal(M.next('anus'), null);
  assert.ok(!WIDGETS_SRC.includes('#2563eb'), 'villus vein should be dark red, not blue');
});

/* ================= 5. rule 91, reading order, and the lab played with real events ================= */
(function () {
var vm = require('node:vm');
var ID = 'b8-digestion', KL91 = KL;
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested translate, scale and rotate measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke (with its thickness) or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise). ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along any path of M L H V Q T C Z and circular arcs A (capital or small letters): one list, about one point every 2 px. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQTCZAmlhvqtcz]|[-\d.\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], ctrl = null, size = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, A: 7 };
  Array.from(d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)).forEach(function (c) {
    var K = c[1].toUpperCase(), rel = c[1] !== K, v = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number), n = size[K];
    if (K === 'Z') { out = out.concat(segment(at, start)); at = start; ctrl = null; return; }
    assert.equal(v.length % n, 0, 'broken path ' + d);
    for (var i = 0; i < v.length; i += n) {
      var w = v.slice(i, i + n);
      if (rel) w = w.map(function (x, j) { return x + (K === 'V' ? at[1] : K === 'H' ? at[0] : at[j % 2]); });
      if (K === 'M' && i === 0) { at = start = w; ctrl = null; continue; }
      var end = K === 'H' ? [w[0], at[1]] : K === 'V' ? [at[0], w[0]] : w.slice(-2), p = null;
      if (K === 'Q') p = [at, w.slice(0, 2), end];
      if (K === 'T') p = [at, ctrl ? [2 * at[0] - ctrl[0], 2 * at[1] - ctrl[1]] : at, end];
      if (K === 'C') p = [at, w.slice(0, 2), w.slice(2, 4), end];
      if (K === 'A') { out = out.concat(arcPoints(at, end, w)); at = end; ctrl = null; continue; }
      if (!p) out = out.concat(segment(at, end));
      else for (var s = 0; s <= 100; s++) {
        var u = s / 100, z = p;
        while (z.length > 1) z = z.slice(1).map(function (q, j) { return [z[j][0] + (q[0] - z[j][0]) * u, z[j][1] + (q[1] - z[j][1]) * u]; });
        out.push(z[0]);
      }
      ctrl = K === 'Q' || K === 'T' ? p[1] : null; at = end;
    }
  });
  return out;
}
/** A circular arc: centre from the two ends, the radius and the two flags. */
function arcPoints(a, b, w) {
  assert.ok(w[0] === w[1], 'only circular arcs');
  var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), r = Math.max(w[0], d / 2), h = Math.sqrt(Math.max(0, r * r - d * d / 4)) * (w[3] === w[4] ? -1 : 1);
  var c = [(a[0] + b[0]) / 2 - dy / d * h, (a[1] + b[1]) / 2 + dx / d * h], s = Math.atan2(a[1] - c[1], a[0] - c[0]), e = Math.atan2(b[1] - c[1], b[0] - c[0]);
  if (w[4] && e < s) e += 2 * Math.PI;
  if (!w[4] && e > s) e -= 2 * Math.PI;
  return Array.from({ length: 61 }, function (_, i) { var t = s + (e - s) * i / 60; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd'));
  if (kind === 'circle' || kind === 'ellipse') {
    var rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, function (_, i) { return [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]; });
  }
  var p = pts(tag);
  return p.flatMap(function (a, i) { return i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]; });
}
/** KL.svg.t writes a long label as <tspan> lines: here every line becomes a <text> of its own, at its real height. */
function splitLines(svg) {
  return svg.replace(/<text\b([^>]*)>((?:<tspan\b[^>]*>[^<]*<\/tspan>)+)<\/text>/g, function (_, a, inner) {
    var y = num(a, 'y');
    return Array.from(inner.matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)).map(function (m) {
      y += num(m[1], 'dy', 0);
      return '<text' + a.replace(/ x="[^"]*"/, ' x="' + attr(m[1], 'x') + '"').replace(/ y="[^"]*"/, ' y="' + y + '"') + '>' + m[2] + '</text>';
    }).join('');
  });
}
function checkRule91Svg(svg, where) {
  svg = splitLines(svg);
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  function mul(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
  function shift(top, tag) {   // translate, scale and rotate(angle x y), nested
    var m = top.m;
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number), c, s;
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        c = Math.cos(v[0] * Math.PI / 180); s = Math.sin(v[0] * Math.PI / 180);
        m = mul(mul(mul(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      } else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m };
  }
  function put(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }], biId = 0, order = 0;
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
      var p = outline(tok[2], tok[3]).map(function (q) { return put(t, q); }), stroke = attr(tok[3], 'stroke');
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, half: stroke && stroke !== 'none' ? num(tok[3], 'stroke-width', 1) * Math.hypot(t.m[0], t.m[1]) / 2 : 0, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        disc: tok[2] === 'circle' && fill && fill !== 'none' ? put(t, [num(tok[3], 'cx', 0), num(tok[3], 'cy', 0)]).concat(num(tok[3], 'r', 0) * Math.hypot(t.m[0], t.m[1])) : null,
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    assert.ok(Math.abs(t.m[1]) < 1e-9 && Math.abs(t.m[0] - t.m[3]) < 1e-9 && t.m[0] > 0, where + ': turned or stretched text');
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.m[0] * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    var xy = put(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  });
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (var id = 1; id <= biId; id++) {
    var mine = texts.filter(function (t) { return t.bi === id; }), v = mine.filter(function (t) { return t.vi; }).pop(), e = mine.find(function (t) { return t.en; });
    if (mine.length === 1 && !v && !e) continue;   // the same text in both languages: one line without a class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 0.98 * v.fs, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³|mol|bar|protein|lipid|vitamin|glucose)(?![a-z])/g, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) {
      if (s.disc) return Math.hypot(Math.max(Math.abs(t.l - s.disc[0]), Math.abs(t.r - s.disc[0])), Math.max(Math.abs(t.t - s.disc[1]), Math.abs(t.b - s.disc[1]))) <= s.disc[2];   // a label inside a filled disc
      return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { var g = 1 - s.half; return s.order > back && s.p.some(function (q) { return q[0] > t.l + g && q[0] < t.r - g && q[1] > t.t + g && q[1] < t.b - g; }); });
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
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 14, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="M180,90 C190,10 210,10 220,90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,60 A20,20 0 0 1 220,60"/>' + text(200, 56, 'AB', '', 40)), /over a drawn path/);
  checkRule91Svg(svg('<path d="M180,50 A20,20 0 0 0 220,50"/>' + text(200, 50, 'AB')), 'pos arc below');
  bad(svg('<path d="m150 20 h100 v90 h-100 z"/>' + text(150, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="140" y="44" width="120" height="10" fill="#fff" transform="rotate(90 200 49)"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<line x1="150" y1="37" x2="250" y2="37" stroke="#000" stroke-width="12"/>' + text(200, 56, 'ABCD')), /over a drawn line/);
  bad(svg('<g transform="rotate(10 200 56)">' + text(200, 56, 'AB') + '</g>'), /turned/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 21, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 21, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 21, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
  checkRule91Svg(svg('<path d="M180,20 L220,90" stroke="#000" stroke-width="3"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + text(200, 56, '?')), 'pos disc');
  bad(svg('<circle cx="200" cy="50" r="12" fill="#fff"/><path d="M180,20 L220,90"/>' + text(200, 56, 'AB')), /over a drawn/);
  checkRule91Svg(svg(KL91.svg.t(200, 30, ['Tuyến', 'ruột'], ['Intestinal', 'glands'], { size: 22 })), 'pos two lines');
  bad(svg(KL91.svg.t(200, 56, ['Tuyến', 'ruột'], ['Intestinal', 'glands'], { size: 22 })), /vertical overflow/);
  bad(svg(KL91.svg.t(200, 30, ['Tuyến', 'ruột'], 'glands', { size: 22 }) + text(200, 60, 'AB')), /label overlap/);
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
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map(function (c) { return c.textContent; }).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild: function (c) {
      if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; }
      this.children.push(c); c.parentNode = this; return c;
    },
    removeChild: function (c) { this.children = this.children.filter(function (x) { return x !== c; }); c.parentNode = null; return c; },
    dispatch: function (type) { var me = this; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
  };
  return {
    head: new El('head'), getElementById: function () { return null; },
    createElement: function (t) { return new El(t); },
    createElementNS: function (_, t) { return new El(t); },
    createTextNode: function (s) { var n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: function () { return new El('#frag'); }
  };
}
/** The lesson as plain data of this realm. */
function readLesson() { return JSON.parse(JSON.stringify(load({ lessons: [ID] }).KL.lessons[ID])); }
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  var env = load({ lessons: [ID] }), KL = env.KL, calls = [];
  env.ctx.document = makeDoc();
  env.run('js/i18n.js');
  env.run('js/svg.js');   // keeps its document from loading time
  env.run('js/components.js');
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { var changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete KL.widgets[KL.lessons[ID].steps.explore.widget];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  var root = env.ctx.document.createElement('div');
  KL.widgets[KL.lessons[ID].steps.explore.widget](root, { done: function (t) { calls.push(t); } });
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model,
    ranges: function () { return byTag('input'); },
    buttons: function () { return byTag('button'); },
    /** what a mouse, finger or arrow key does to a range input: new value inside min/max/step, then an "input" event */
    drag: function (i, value) {
      var r = byTag('input')[i], a = r.attrs;
      assert.ok(value >= +a.min && value <= +a.max && (value - a.min) % a.step === 0, 'reachable value ' + value);
      r.value = String(value); r.dispatch('input');
    },
    nudge: function (i, steps) { this.drag(i, Number(byTag('input')[i].value) + steps * Number(byTag('input')[i].attrs.step)); },
    click: function (label) {
      var b = byTag('button').find(function (x) { return x.text('vi').indexOf(label) === 0 || x.text('en').indexOf(label) === 0; });
      assert.ok(b, 'button "' + label + '"'); b.dispatch('click'); return b;
    },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    svg: function () { return svgText(byTag('svg')[0]); },
    says: function (lang) { return root.all(function (e) { return /^wk-(value|msg|readout|label)/.test(e.className); }).map(function (e) { return e.text(lang); }).join(' | '); }
  };
}
/** The drawing made of elements, written as SVG text so that the same rule 91 reader measures it. */
function svgText(e) {
  if (e.tag === '#text') return esc(e.own);
  var inner = esc(e.own) + e.children.map(svgText).join(''), open = '<' + e.tag + Object.keys(e.attrs).map(function (k) { return ' ' + k + '="' + esc(e.attrs[k]) + '"'; }).join('');
  return inner || e.tag === 'text' || e.tag === 'g' || e.tag === 'svg' ? open + '>' + inner + '</' + e.tag + '>' : open + '/>';
}
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
/** Any widget file: lowercase events, labelled sliders, controls that survive a drag, buttons that tell their state. */
function checkControls(w, keepAlive) {
  var before = w.ranges().concat(w.buttons());
  assert.ok(w.ranges().every(function (r) { return (r.attrs['aria-label'] || '').length > 5; }), 'aria-label on every slider');
  keepAlive();
  var after = w.ranges().concat(w.buttons());
  assert.equal(after.length, before.length);
  after.forEach(function (el, i) { assert.equal(el, before[i], 'the control in use is not rebuilt'); });
  w.buttons().forEach(function (b) {
    if (b.getAttribute('data-op')) { assert.match(b.getAttribute('aria-label') || '', / \/ /, 'a name in both languages'); return; }   // + and - are not mode buttons
    assert.match(b.getAttribute('aria-pressed') || '', /^(true|false)$/, 'aria-pressed on "' + b.text('vi') + '"');
    assert.match(b.parentNode.className, /\bwk-seg\b/, 'the pressed look of "' + b.text('vi') + '" has CSS only inside .wk-seg');
    assert.doesNotMatch(b.className, /is-active/);
  });
}

/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(splitLines(svg).matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' · ');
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
function plain(s) { return s.replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand; a comma is always the Vietnamese decimal comma: "4,958" = 4.958 (this lesson never groups digits with commas)
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || !/^(mcq|multi|numeric)$/.test(q.type || 'mcq')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + q.unit[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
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
function checkSeenBefore(lesson, states, id, skipData, allowed) {
  assert.deepEqual(seenBefore(lesson, states, skipData), allowed || []);
  /* negative cases: a result in a widget line, the numbers of a question in the callout, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[1].text = Q[id].prompt;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /: data /.test(m); }), 'negative: data shown in the callout');
  copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[0].items[0].text = ans;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
}

function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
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
    assert.deepEqual(numbersIn(q.prompt.vi).sort(), numbersIn(q.prompt.en).sort(), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(numbersIn(o.text.vi).sort(), numbersIn(o.text.en).sort(), id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  assert.ok(lesson.steps.why.blocks.filter(function (b) { return b.type === 'chain'; }).every(function (b) { return b.items.every(function (it) { return wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 24; }); }), 'chain lines <= 24 words');
  return Q;
}
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b); }
function P(p) { return { x: p[0], y: p[1] }; }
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
/** All drawn elements of one kind in a figure, as attribute strings. */
function tags(svg, kind) { return Array.from(svg.matchAll(new RegExp('<' + kind + '\\b([^>]*)/>', 'g')), function (m) { return m[1]; }); }

/* ---------- b8-digestion ---------- */
var L8 = readLesson(), Q8 = questions(L8);
var PLACES = { 'c-liver': 0, 'c-revise-starch': 0, 'c-oil': 0, 'c-tray': 0, 'p-stomach-error': 0, 'p-bile': 0, 'p-smooth': 0, 'p-fibre': 0, 'a-chew': 0, 'a-minh': 0, 'a-reaction': 0, 'a-boil': 0, 'a-to-circulation': 0 };
var ROLE = function (w, r) { return w.root.all(function (e) { return e.getAttribute('data-role') === r; })[0]; };
function hit(w, role, times) { for (var i = 0; i < (times || 1); i++) { var b = ROLE(w, role); assert.ok(b && !b.disabled, role + ' can be pressed'); b.dispatch('click'); } }
function pick(w, role, value) { var b = ROLE(w, role).all(function (e) { return e.getAttribute('data-value') === value; }); assert.equal(b.length, 1); b[0].dispatch('click'); return b[0]; }
function shownText(w, lang) { return w.root.all(function (e) { return e.className === 'dg8-pane'; }).filter(function (p) { return !p.hidden; }).map(function (p) { return p.all(function (e) { return /^wk-(readout|msg)$/.test(e.className); }).map(function (e) { return e.text(lang); }).join(' | '); }).join(''); }
function trayWith(list) { var w = mount(); pick(w, 'view', 'tray'); list.forEach(function (d) { hit(w, 'dish-' + d); }); return w; }
var TRAYS = [[], ['rice'], ['rice', 'meat', 'egg', 'soda'], ['rice', 'fish', 'greens', 'banana'], ['rice', 'fish', 'greens', 'soda'], ['rice', 'fish', 'greens', 'fries', 'fries'], ['meat', 'egg', 'fish', 'tofu']];
/** Every state of the journey (4 foods x 8 places) and typical trays. */
function eachState(visit) {
  visit(mount(), 'start');
  ['rice', 'meat', 'oil', 'veg'].forEach(function (f) { for (var n = 0; n < 8; n++) { var w = mount(); pick(w, 'food', f); if (n) hit(w, 'next', n); visit(w, f + ' ' + n, f, n); } });
  TRAYS.forEach(function (t) { visit(trayWith(t), 'tray ' + t.join('+')); });
}
function states() { var out = []; eachState(function (w) { out.push({ vi: shownText(w, 'vi'), en: shownText(w, 'en') }); }); return out; }

test('b8-digestion: fixed places of the correct options, equal numbers in VI and EN, short lines, balance of lengths', function () {
  checkQuestions(L8, PLACES);
  checkBalance(L8);
  L8.steps.why.blocks.forEach(function (b) {
    ['vi', 'en'].forEach(function (l) {
      if (b.question) assert.ok(wordCount(b.question.prompt[l]) <= 35, b.question.id + ' ' + l);
      if (b.type === 'callout') assert.ok(wordCount(b.text[l]) <= 45, b.text[l]);
    });
  });
  assert.ok(L8.steps.summary.keyPoints.every(function (k) { return wordCount(k.text.vi) <= 14; }));
});

test('b8-digestion: no option is copied from the lab, a chain line, a box, a figure or an earlier explanation', function () {
  /* p-bile and p-chem-where are answered with bare names, and 1, 2 are the numbers of the tubes: a match there means nothing */
  assert.deepEqual(seenBefore(L8, states()).filter(function (m) { return !/^(?:vi|en) (?:p-bile: "lipid"|p-chem-where: "(?:miệng|mouth)"|c-revise-starch: data 1, 2) already in /.test(m); }), []);
  var copy = JSON.parse(JSON.stringify(L8));
  copy.steps.why.blocks[1].items[0].text = Q8['a-to-circulation'].options[0].text;
  assert.ok(seenBefore(copy, states()).some(function (m) { return /a-to-circulation/.test(m); }), 'negative: right option printed in the chain');
  var link = L8.steps.summary.links.map(function (l) { return l.note.vi + l.note.en; }).join(' ');
  assert.doesNotMatch(link, /lông ruột|villi|glucose/i, 'the links do not answer a-to-circulation or a-reaction');
});

test('b8-digestion: question figures and their alts only show what is given', function () {
  function all(id) { var f = Q8[id].figure; return ['vi', 'en'].map(function (l) { return svgWords(f.svg, l) + ' ' + f.alt[l] + ' ' + (f.caption ? f.caption[l] : ''); }).join(' '); }
  /* two tubes: 1 yellow-brown with saliva, 2 blue-black with water */
  var svg = Q8['c-revise-starch'].figure.svg;
  assert.match(svg, /class="tube-1"[^>]*fill="#d9a441"/); assert.match(svg, /class="tube-2"[^>]*fill="#1e2a5a"/);
  assert.deepEqual(['1', '2', 'with saliva', 'water only', 'After adding iodine'], svgWords(svg, 'en').split(' · '));
  assert.doesNotMatch(all('c-revise-starch'), /maltose|enzyme|đường|sugar|glucose/i);
  assert.match(Q8['c-revise-starch'].prompt.vi, /nước bọt \(ống 1\).*nước \(ống 2\).*chỉ ống 2 xanh đen/);
  /* two walls of the same length, one with villi */
  svg = Q8['p-smooth'].figure.svg;
  assert.equal(cnt(svg, 'villus'), 6); assert.equal(cnt(svg, 'arrow'), 0);
  var walls = tags(svg, 'rect').filter(function (t) { return attr(t, 'class') === 'wall'; });
  assert.equal(walls.length, 2); assert.equal(num(walls[0], 'width'), num(walls[1], 'width'));
  var gives = /thấm|nhiều|ít|uptake|high|low|absorb|hấp thụ|few/i;
  assert.doesNotMatch(all('p-smooth'), gives); assert.match('Trơn phẳng: thấm ít', gives, 'negative case');
  /* from the gut to the leg: only a question mark on the way */
  svg = Q8['a-to-circulation'].figure.svg;
  assert.deepEqual(svgWords(svg, 'vi').split(' · '), ['?', 'Ruột non', 'Cơ chân']);
  assert.equal(cnt(svg, 'arrow') + (svg.match(/M234,86|L234,86/g) || []).length >= 1, true, 'one arrow'); assert.equal(cnt(svg, 'glu'), 3); assert.equal(cnt(svg, 'leg-muscle'), 1);
  assert.doesNotMatch(all('a-to-circulation'), /máu|blood|tuần hoàn|circulation|villi|lông ruột/i);
});

/* ---------- the lab, played by the words of its tasks ---------- */
test('b8-digestion/food-journey: each task ticks only after what its text says', function () {
  var w = mount();
  assert.deepEqual(w.calls, []);
  assert.equal(ROLE(w, 'next').disabled, true, 'nothing moves before a food is picked');
  ROLE(w, 'next').dispatch('click'); ROLE(w, 'next').dispatch('click');
  for (var i = 0; i < 6; i++) ROLE(w, 'next').dispatch('click');
  assert.deepEqual(w.calls, [], 'one button again and again is not enough');
  assert.equal(ROLE(w, 'route').all(function (e) { return e.getAttribute('data-place'); }).length, 8);
  pick(w, 'food', 'veg'); hit(w, 'next', 7); assert.deepEqual(w.calls, [], 'greens are no task');
  assert.equal(ROLE(w, 'next').disabled, true, 'the end of the tract');
  pick(w, 'food', 'rice'); hit(w, 'next', 4); assert.deepEqual(w.calls, [], 'the stomach is not the small intestine');
  hit(w, 'next'); assert.deepEqual(w.calls, ['rice']);
  hit(w, 'reset'); hit(w, 'next', 5); assert.deepEqual(w.calls, ['rice'], 'once only');
  pick(w, 'food', 'meat'); hit(w, 'next', 3); assert.deepEqual(w.calls, ['rice']); hit(w, 'next'); assert.deepEqual(w.calls, ['rice', 'meat']);
  pick(w, 'food', 'oil'); hit(w, 'next', 4); assert.deepEqual(w.calls, ['rice', 'meat']); hit(w, 'next'); assert.deepEqual(w.calls, ['rice', 'meat', 'oil']);
  pick(w, 'view', 'tray'); hit(w, 'dish-rice', 6);
  assert.match(shownText(w, 'vi'), /đã đủ 5 món/); assert.match(shownText(w, 'vi'), /Số món: 5\/5/);
  hit(w, 'clear'); hit(w, 'dish-rice'); hit(w, 'dish-meat'); hit(w, 'dish-soda'); hit(w, 'dish-greens');
  assert.deepEqual(w.calls, ['rice', 'meat', 'oil'], 'a sweet drink is not balanced');
  hit(w, 'clear'); ['rice', 'meat', 'greens'].forEach(function (d) { hit(w, 'dish-' + d); });
  assert.deepEqual(w.calls, ['rice', 'meat', 'oil', 'tray']);
  hit(w, 'dish-banana'); assert.deepEqual(w.calls, L8.steps.explore.tasks.map(function (t) { return t.id; }));
});

test('b8-digestion/food-journey: buttons named in the tasks exist, tell their state, keep the focus, and need lowercase events', function () {
  var w = mount(), names = ['vi', 'en'].map(function (l) { return w.buttons().map(function (b) { return b.text(l); }).join('|'); });
  L8.steps.explore.tasks.forEach(function (t) { ['vi', 'en'].forEach(function (l, i) { t.text[l].match(/\*\*[^*]+\*\*/g).forEach(function (b) { assert.ok(names[i].includes(b.replace(/\*/g, '')), l + ' button ' + b); }); }); });
  var before = w.buttons();
  pick(w, 'food', 'meat'); pick(w, 'view', 'tray'); hit(w, 'dish-egg'); pick(w, 'view', 'journey');
  assert.equal(w.buttons().length, before.length); w.buttons().forEach(function (b, i) { assert.equal(b, before[i], 'the button in use is not rebuilt'); });
  var modes = w.buttons().filter(function (b) { return b.getAttribute('data-value'); });
  assert.equal(modes.length, 6);
  modes.forEach(function (b) { assert.match(b.parentNode.className, /\bwk-seg\b/); assert.equal(b.getAttribute('aria-pressed'), /^(meat|journey)$/.test(b.getAttribute('data-value')) ? 'true' : 'false'); });
  var groups = w.root.all(function (e) { return e.getAttribute('role') === 'group'; });
  assert.equal(groups.length, 3); groups.forEach(function (e) { assert.match(e.getAttribute('aria-label') || '', / \/ /, 'a name in both languages'); });
  assert.ok(w.root.all(function (e) { return e.getAttribute('role') === 'img'; }).every(function (e) { return (e.getAttribute('aria-label') || '').length > 5; }));
  var dead = mount(function (src) { return src.replace(/onclick/g, 'onClick'); });
  pick(dead, 'food', 'rice'); for (var i = 0; i < 6; i++) ROLE(dead, 'next').dispatch('click');
  assert.deepEqual(dead.calls, [], 'negative: "onClick" never fires in the app');
});

test('b8-digestion/food-journey: messages are true in every state and give no later answer away', function () {
  var gives = /không có enzyme|không tiết enzyme|no (?:digestive )?enzymes?|còn thiếu: |missing: |nước lọc|water instead|chờ dịch|waits for|undefined|null/i;
  states().forEach(function (s) { assert.doesNotMatch(s.vi, gives); assert.doesNotMatch(s.en, gives); });
  assert.match('Còn thiếu: rau, quả.', gives, 'negative case');
  eachState(function (w, name, food, n) {
    if (food === undefined) return;
    var place = ['plate'].concat(M.route())[n], nut = M.FOODS.find(function (f) { return f.id === food; }).nutrient, st = M.stateAt(nut, place), t = shownText(w, 'vi');
    assert.ok(t.includes('Đang ở: ' + M.ORGAN[place].vi), name);
    if (food !== 'veg') assert.match(t, { whole: /chưa bị cắt/, partial: /đã cắt một phần/, small: /thành chất đơn giản/, absorbed: food === 'oil' ? /phần lớn đã vào bạch huyết/ : /: đã vào máu/ }[st], name);
    else assert.doesNotMatch(t, /chất đơn giản|đã vào máu/, name);
    M.juiceAt(place).forEach(function (id) { assert.ok(t.includes(M.gland(id).juice.vi), name + ' ' + id); });
  });
  TRAYS.forEach(function (t) { assert.equal(/Khay cân đối/.test(shownText(trayWith(t), 'vi')), M.balanced(t).ok, 'praise for ' + t); });
  assert.doesNotMatch(shownText(trayWith(['rice', 'meat', 'egg', 'soda']), 'vi'), /rau|quả/, 'the tray of a-minh is not solved here');
});

test('b8-digestion: rule 91 on every figure; the pictures of the lab carry no words', function () {
  rule91Negatives();
  var figs = allSvgs(L8.steps).filter(function (f) { return !/<image/.test(f[1]); });
  assert.ok(figs.length >= 25, 'figures ' + figs.length);
  var bad = [];
  figs.forEach(function (f) { try { checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message.split('\n')[0]); } });
  assert.deepEqual(bad, []);
  eachState(function (w, name) { w.root.all(function (e) { return e.className === 'dg8-fig'; }).forEach(function (e) { assert.match(e.innerHTML, /^<svg viewBox/, name); assert.doesNotMatch(e.innerHTML, /<text|NaN|undefined/, name); }); });
});
})();
