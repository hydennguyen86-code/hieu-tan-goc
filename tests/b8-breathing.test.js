/* Chest-lab model, drawings (counted by class / data-*), questions and structure for b8-breathing.
 * Version 7: sections 1 and 2 (model and drawings) kept from the first version; figures, words and the five games checked anew. Blocks are found by type / position / id; `en` only where noted. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const H = require('./lesson-rules')('b8-breathing');

const { KL } = load({ lessons: ['b8-breathing'] });
const M = KL.widgets['b8-breathing/chest-lab'].model;
const D = M.draw;
const lesson = KL.lessons['b8-breathing'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const plainLesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' '));
const byId = (list, id) => { const q = list.find((x) => x.id === id); assert.ok(q, id); return q; };

/* ---------- helpers ---------- */
const bi = (x, where) => {
  assert.ok(x && typeof x.vi === 'string' && x.vi.trim() && typeof x.en === 'string' && x.en.trim(), where + ' has vi and en');
  assert.ok(!VN.test(x.en), where + ' en has Vietnamese letters: ' + x.en);
};
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const count = (s, re) => (s.match(re) || []).length;
const levels = [0, 1, 2, 3];
const attr = (tag, name) => { const m = new RegExp(name + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
const tags = (svg, cls) => svg.match(new RegExp('<(?:path|circle|rect|g)[^>]*class="' + cls + '"[^>]*>', 'g')) || [];
const gasDots = (svg) => tags(svg, 'gas gas-(?:O2|CO2)').map((t) => ({
  gas: /gas-(\w+)/.exec(t)[1], where: attr(t, 'data-where'), x: +attr(t, 'cx'), y: +attr(t, 'cy'), r: +attr(t, 'r')
}));
const dotCount = (svg, gas, where) => gasDots(svg).filter((d) => d.gas === gas && d.where === where).length;
const fluxes = (svg) => tags(svg, 'flux flux-(?:O2|CO2)').map((t) => {
  const m = /class="flux flux-(\w+)" data-from="(\w+)" data-to="(\w+)" d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)/.exec(t);
  assert.ok(m, 'flux tag parses: ' + t);
  return { gas: m[1], from: m[2], to: m[3], x1: +m[4], y1: +m[5], x2: +m[6], y2: +m[7] };
});
const organs = (svg) => [...svg.matchAll(/<g class="organ" data-organ="(\w+)" data-y="(-?[\d.]+)"/g)].map((r) => ({ id: r[1], y: +r[2] }));
const apexes = (svg) => [...svg.matchAll(/class="diaphragm" data-apex="(-?[\d.]+)"/g)].map((r) => +r[1]);
const lungLevels = (svg) => [...svg.matchAll(/class="lung" data-level="(\d)"/g)].map((r) => +r[1]);
const arrowDir = (svg, cls) => [...svg.matchAll(new RegExp('class="' + cls + '" d="M(-?[\\d.]+),(-?[\\d.]+) L(-?[\\d.]+),(-?[\\d.]+)', 'g'))]
  .map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
const bars = (svg) => tags(svg, 'bar bar-(?:O2|CO2)').map((t) => ({
  gas: /bar-(\w+)/.exec(t)[1], sample: attr(t, 'data-sample'), value: +attr(t, 'data-value'), w: +attr(t, 'width'), x: +attr(t, 'x')
}));
const drops = (svg) => tags(svg, 'drop').map((t) => attr(t, 'data-sample'));
/* English labels: <text class="en"> (when vi differs) or a class-less <text> (when vi and en are the same, e.g. O₂) */
const stripTspan = (s) => s.replace(/<\/tspan><tspan[^>]*>/g, ' ').replace(/<\/?tspan[^>]*>/g, '');
const enTexts = (svg) => [...svg.matchAll(/<text (?:class="en" )?x="[^>]*>([\s\S]*?)<\/text>/g)].map((r) => stripTspan(r[1]));
const enAt = (svg, text) => {
  for (const m of svg.matchAll(/<text (?:class="en" )?x="(-?[\d.]+)"[^>]*>([\s\S]*?)<\/text>/g)) {
    if (stripTspan(m[2]) === text) return +m[1];
  }
  assert.fail('label ' + text);
};

const mixFills = (svg, y, h) => [...svg.matchAll(new RegExp('<rect x="[\\d.]+" y="' + y + '" width="[\\d.]+" height="' + h + '" fill="(#[0-9a-f]{6})"/>', 'g'))].map((r) => r[1]);

/* every figure of the lesson */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const picAirway = svgOf(chains[0].items[0]), [picInhale, picExhale] = chains[1].items.map(svgOf), [picAlveoli, picLungSite] = chains[2].items.map(svgOf), picTissueSite = svgOf(chains[3].items[0]);
const mapPic = svgOf(steps.summary.figure);
const kp = steps.summary.keyPoints.map(svgOf);


/* ================= 1. the pure model ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b8-breathing');
  same(chains.map((c) => c.items.length), [4, 2, 2, 3]);
  same(checks.map((c) => c.id), ['c-nose', 'c-diaphragm', 'c-revise-model', 'c-tissue']);
  assert.equal(lesson.version, 7);
  same(blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'model', 'myth', 'check', 'chain', 'check', 'check', 'chain', 'myth', 'warning', 'warning']);
  assert.equal(practice.length, 8);
  same(practice.map((q) => q.id), ['p-path', 'p-sort', 'p-lung-error', 'p-hole', 'p-exhaled', 'p-hold', 'p-stuffy', 'p-volume']);
  assert.equal(apply.length, 5);
  same(apply.map((q) => q.id), ['a-circulation', 'a-glucose', 'a-run', 'a-altitude', 'a-smoke']);
  assert.equal(steps.review.cards.length, 9);
});

test('path(): nose, pharynx, larynx, trachea, bronchi, alveoli, each with a bilingual name', () => {
  same(M.path(), ['nose', 'pharynx', 'larynx', 'trachea', 'bronchi', 'alveoli']);
  assert.equal(M.PATH.length, 6);
  M.path().forEach((id) => { assert.equal(M.organ(id).id, id); bi(M.organ(id).name, id); });
  assert.equal(M.organ('liver'), null);
  assert.equal(M.organ(), null);
});

test('volume: [3,4,5,6], strictly increasing, null outside 0..3 and for non-integers', () => {
  same(M.VOL, [3, 4, 5, 6]);
  assert.equal(M.LEVELS, 4);
  levels.forEach((n) => assert.equal(M.volume(n), 3 + n));
  [-1, 4, 1.5, NaN, '1', null, undefined, Infinity].forEach((n) => assert.equal(M.volume(n), null, String(n)));
  for (let n = 1; n < 4; n++) assert.ok(M.volume(n) > M.volume(n - 1));
});

test('breathe: the examples from the lesson', () => {
  const a = M.breathe(3, 2);
  same(a, { level: 3, volume: 6, air: 'in', muscle: 'contract', chest: 'bigger' });
  same(M.breathe(0, 1), { level: 0, volume: 3, air: 'out', muscle: 'relax', chest: 'smaller' });
  same(M.breathe(2, 2), { level: 2, volume: 5, air: 'none', muscle: 'hold', chest: 'same' });
  assert.equal(M.breathe(3, 2).air, 'in');
  assert.equal(M.breathe(0, 1).air, 'out');
});

test('breathe: for every pair of levels, breathing in <=> diaphragm contracts <=> volume grows <=> air goes in (and the reverse)', () => {
  levels.forEach((prev) => levels.forEach((lv) => {
    const b = M.breathe(lv, prev);
    assert.equal(b.level, lv);
    assert.equal(b.volume, M.volume(lv));
    const up = lv > prev, down = lv < prev;
    assert.equal(b.air === 'in', up, prev + '->' + lv);
    assert.equal(b.muscle === 'contract', up);
    assert.equal(b.chest === 'bigger', up);
    assert.equal(M.volume(lv) > M.volume(prev), up);
    assert.equal(b.air === 'out', down);
    assert.equal(b.muscle === 'relax', down);
    assert.equal(b.chest === 'smaller', down);
    assert.equal(M.volume(lv) < M.volume(prev), down);
    assert.equal(b.air === 'none', lv === prev);
    assert.equal(b.muscle === 'hold', lv === prev);
    assert.equal(b.chest === 'same', lv === prev);
  }));
});

test('breathe: invalid level -> null; invalid or missing prev -> no movement', () => {
  [-1, 4, 2.5, NaN, '2', null, undefined].forEach((n) => assert.equal(M.breathe(n, 1), null, String(n)));
  [undefined, null, 9, -3, 'x', 0.5].forEach((p) => {
    const b = M.breathe(2, p);
    assert.equal(b.air, 'none'); assert.equal(b.muscle, 'hold'); assert.equal(b.chest, 'same'); assert.equal(b.volume, 5);
  });
});

test('geom: independent formula for every level, and monotone', () => {
  levels.forEach((n) => {
    const g = M.geom(n);
    assert.equal(g.level, n);
    assert.equal(g.apex, 178 + 24 * n);
    assert.equal(g.L, 84 - 8 * n);
    assert.equal(g.R, 316 + 8 * n);
    assert.equal(g.ribDrop, 28 - 8 * n);
    assert.equal(g.balloon, 20 + 5 * n);
    assert.equal(g.sag, 10 * n);
    assert.equal(g.L + g.R, 400, 'the chest stays centred');
  });
  same([0, 1, 2, 3].map((n) => M.geom(n).apex), [178, 202, 226, 250]);
  same([0, 1, 2, 3].map((n) => M.geom(n).balloon), [20, 25, 30, 35]);
  same([0, 1, 2, 3].map((n) => M.geom(n).sag), [0, 10, 20, 30]);
  for (let n = 1; n < 4; n++) {
    const a = M.geom(n - 1), b = M.geom(n);
    assert.ok(b.apex > a.apex, 'diaphragm lower (bigger y)');
    assert.ok(b.R - b.L > a.R - a.L, 'chest wider');
    assert.ok(b.ribDrop < a.ribDrop, 'ribs lift');
    assert.ok(b.balloon > a.balloon);
    assert.ok(b.sag > a.sag);
  }
  [-1, 4, NaN, 1.5, 'a', undefined].forEach((n) => same(M.geom(n), M.geom(0), 'invalid level falls back to 0: ' + n));
});

test('diaY: dome between the walls, apex in the middle, symmetric', () => {
  levels.forEach((n) => {
    const g = M.geom(n);
    assert.ok(Math.abs(M.diaY(g, g.L) - g.edge) < 1e-9);
    assert.ok(Math.abs(M.diaY(g, g.R) - g.edge) < 1e-9);
    assert.ok(Math.abs(M.diaY(g, 200) - g.apex) < 1e-9, 'apex at x = 200');
    for (const dx of [10, 40, 90]) assert.ok(Math.abs(M.diaY(g, 200 - dx) - M.diaY(g, 200 + dx)) < 1e-9);
    assert.ok(M.diaY(g, 200) <= M.diaY(g, g.L + 20), 'the dome is highest in the middle');
  });
});

test('diffuse: from more to less', () => {
  assert.equal(M.diffuse(5, 3), 1);
  assert.equal(M.diffuse(3, 5), -1);
  assert.equal(M.diffuse(4, 4), 0);
  assert.equal(M.diffuse(0, 0), 0);
});

test('SITES: dot amounts from the lesson', () => {
  same(M.SITES.lung.sides, ['alveolus', 'blood']);
  same(M.SITES.lung.amounts, { alveolus: { O2: 8, CO2: 2 }, blood: { O2: 3, CO2: 6 } });
  same(M.SITES.tissue.sides, ['blood', 'cell']);
  same(M.SITES.tissue.amounts, { blood: { O2: 8, CO2: 2 }, cell: { O2: 2, CO2: 7 } });
});

test('exchange: lung and tissue directions, each gas from the side with more to the side with less', () => {
  same(M.exchange('lung'), { O2: { from: 'alveolus', to: 'blood' }, CO2: { from: 'blood', to: 'alveolus' } });
  same(M.exchange('tissue'), { O2: { from: 'blood', to: 'cell' }, CO2: { from: 'cell', to: 'blood' } });
  Object.keys(M.SITES).forEach((site) => {
    const S = M.SITES[site], ex = M.exchange(site);
    ['O2', 'CO2'].forEach((g) => {
      assert.ok(S.amounts[ex[g].from][g] > S.amounts[ex[g].to][g], site + ' ' + g);
      same([ex[g].from, ex[g].to].sort(), [...S.sides].sort());
    });
  });
  same(M.exchange(), { lung: M.exchange('lung'), tissue: M.exchange('tissue') });
  assert.equal(M.exchange('liver'), null);
});

test('exchange: equal amounts give no movement (null), the table is restored afterwards', () => {
  const A = M.SITES.lung.amounts;
  const saved = A.alveolus.O2;
  try {
    A.alveolus.O2 = A.blood.O2;
    assert.equal(M.exchange('lung').O2, null);
    assert.ok(M.exchange('lung').CO2, 'the other gas is untouched');
  } finally { A.alveolus.O2 = saved; }
  assert.equal(M.exchange('lung').O2.from, 'alveolus');
});

test('AIR_MIX, compareAir, exhaledHasO2', () => {
  same(M.AIR_MIX, { inhaled: { O2: 21, CO2: 0.04 }, exhaled: { O2: 16, CO2: 4 } });
  same(M.compareAir(), { O2: 'less', CO2: 'more', water: 'more', N2: 'same' });
  assert.equal(M.exhaledHasO2(), true);
  assert.ok(M.AIR_MIX.exhaled.O2 < M.AIR_MIX.inhaled.O2 && M.AIR_MIX.exhaled.O2 > 0, 'less, but not none');
  assert.ok(M.AIR_MIX.exhaled.CO2 > M.AIR_MIX.inhaled.CO2);
});

test('colours: the widget exposes the palette the drawings use', () => {
  ['air', 'o2', 'co2', 'rich', 'poor', 'lung', 'lungEdge', 'diaphragm', 'skin', 'tube'].forEach((k) => assert.match(M.colors[k], /^#[0-9a-f]{6}$/i, k));
  assert.notEqual(M.colors.rich, M.colors.poor);
  assert.notEqual(M.colors.o2, M.colors.co2);
});

test('mix(): endpoints and midpoint', () => {
  assert.equal(D.mix('#000000', '#ffffff', 0), '#000000');
  assert.equal(D.mix('#000000', '#ffffff', 1), '#ffffff');
  assert.equal(D.mix('#000000', '#ffffff', 0.5), '#808080');
  assert.equal(D.mix(M.colors.poor, M.colors.rich, 0), M.colors.poor);
  assert.equal(D.mix(M.colors.poor, M.colors.rich, 1), M.colors.rich);
});

/* ================= 2. the chest, bell jar, exchange and air drawings ================= */
test('chest drawing: diaphragm apex, lung level, ribs, wall and air arrows follow the model at every level', () => {
  levels.forEach((n) => {
    const g = M.geom(n), s = D.chest(n, {});
    same(apexes(s), [g.apex], 'apex ' + n);
    same(lungLevels(s), [n, n], 'two lungs at level ' + n);
    assert.equal(count(s, /class="rib"/g), 8, 'eight ribs');
    const ribs = [...s.matchAll(/class="rib" d="M(\d+),(\d+) Q[-\d.]+,[-\d.]+ ([-\d.]+),([-\d.]+)"/g)];
    assert.equal(ribs.length, 8);
    ribs.forEach((r) => assert.equal(+r[4] - +r[2], g.ribDrop, 'rib drop at level ' + n));
    assert.ok(s.includes('M' + (g.L - 24) + ',346'), 'chest wall follows L');
    assert.ok(s.includes('L' + (g.R + 24) + ',346'), 'chest wall follows R');
    assert.ok(!/NaN|undefined|Infinity/.test(s));
    assert.equal(count(s, /class="air /g), 0, 'no arrows without options');
    assert.equal(count(s, /class="move /g), 0);
  });
});

test('chest drawing: apex moves down and the ribs lift as the level grows', () => {
  const ap = levels.map((n) => apexes(D.chest(n, {}))[0]);
  for (let i = 1; i < 4; i++) assert.ok(ap[i] > ap[i - 1]);
  const lastRibY = levels.map((n) => +/class="rib" d="M\d+,(\d+) Q[-\d.]+,[-\d.]+ [-\d.]+,([-\d.]+)"/.exec(D.chest(n, {}))[2]);
  for (let i = 1; i < 4; i++) assert.ok(lastRibY[i] < lastRibY[i - 1], 'rib end gets higher (smaller y)');
});

test('chest drawing: air arrows go in (down) or out (up); muscle arrows go down (contract) or up (relax)', () => {
  const inn = D.chest(3, { air: 'in', muscle: 'contract' });
  assert.equal(count(inn, /class="air air-in"/g), 3);
  assert.equal(count(inn, /class="air air-out"/g), 0);
  arrowDir(inn, 'air air-in').forEach((a) => assert.ok(a.y2 > a.y1, 'in = downward'));
  const mv = arrowDir(inn, 'move move-down');
  assert.equal(mv.length, 1); assert.ok(mv[0].y2 > mv[0].y1);
  assert.equal(count(inn, /class="move move-up"/g), 0);
  const out = D.chest(0, { air: 'out', muscle: 'relax' });
  assert.equal(count(out, /class="air air-out"/g), 3);
  assert.equal(count(out, /class="air air-in"/g), 0);
  arrowDir(out, 'air air-out').forEach((a) => assert.ok(a.y2 < a.y1, 'out = upward'));
  const up = arrowDir(out, 'move move-up');
  assert.equal(up.length, 1); assert.ok(up[0].y2 < up[0].y1);
  assert.equal(count(out, /class="move move-down"/g), 0);
});

test('chest drawing: arrows agree with model.breathe for every pair of levels', () => {
  levels.forEach((prev) => levels.forEach((lv) => {
    const b = M.breathe(lv, prev);
    const s = D.chest(lv, { air: b.air === 'none' ? null : b.air, muscle: b.muscle === 'hold' ? null : b.muscle });
    assert.equal(count(s, /class="air air-in"/g), b.air === 'in' ? 3 : 0);
    assert.equal(count(s, /class="air air-out"/g), b.air === 'out' ? 3 : 0);
    assert.equal(count(s, /class="move move-down"/g), b.muscle === 'contract' ? 1 : 0);
    assert.equal(count(s, /class="move move-up"/g), b.muscle === 'relax' ? 1 : 0);
  }));
});

test('chest drawing: labels only when asked, in both languages', () => {
  assert.equal(enTexts(D.chest(2, {})).length, 0);
  const t = enTexts(D.chest(2, { labels: true }));
  same(t.sort(), ['diaphragm', 'lung', 'ribs']);
});

test('bell jar drawing: two balloons, radius and rubber-sheet sag follow the model', () => {
  levels.forEach((n) => {
    const g = M.geom(n), s = D.jar(n, {});
    const balloons = tags(s, 'balloon');
    assert.equal(balloons.length, 2, 'two balloons');
    balloons.forEach((t) => assert.equal(+attr(t, 'r'), 20 + 5 * n));
    const sheet = tags(s, 'sheet');
    assert.equal(sheet.length, 1);
    assert.equal(+attr(sheet[0], 'data-sag'), 10 * n);
    assert.ok(sheet[0].includes('Q200,' + (272 + 2 * g.sag)), 'the sheet curve matches the sag');
    assert.ok(!/NaN|undefined|Infinity/.test(s));
  });
  assert.equal(count(D.jar(3, { air: 'in', muscle: 'contract' }), /class="air air-in"/g), 1);
  assert.equal(count(D.jar(0, { air: 'out', muscle: 'relax' }), /class="air air-out"/g), 1);
  assert.equal(count(D.jar(1, {}), /class="air /g), 0);
  const j = D.jar(3, { air: 'in', muscle: 'contract' });
  assert.ok(arrowDir(j, 'move move-down')[0].y2 > arrowDir(j, 'move move-down')[0].y1);
  assert.ok(arrowDir(j, 'air air-in')[0].y2 > arrowDir(j, 'air air-in')[0].y1);
  const r = D.jar(0, { air: 'out', muscle: 'relax' });
  assert.ok(arrowDir(r, 'move move-up')[0].y2 < arrowDir(r, 'move move-up')[0].y1);
  assert.ok(arrowDir(r, 'air air-out')[0].y2 < arrowDir(r, 'air air-out')[0].y1);
});

test('site drawing: dot counts match SITES for every gas on every side', () => {
  Object.keys(M.SITES).forEach((site) => {
    const s = D.site(site, {}), S = M.SITES[site];
    assert.ok(!/NaN|undefined|Infinity/.test(s));
    S.sides.forEach((side) => ['O2', 'CO2'].forEach((g) => assert.equal(dotCount(s, g, side), S.amounts[side][g], site + ' ' + side + ' ' + g)));
    assert.equal(gasDots(s).length, S.sides.reduce((n, side) => n + S.amounts[side].O2 + S.amounts[side].CO2, 0));
  });
  assert.equal(D.site('liver', {}), '');
});

test('site drawing: flux arrows carry the model direction and point from the side with more dots to the side with fewer', () => {
  Object.keys(M.SITES).forEach((site) => {
    const s = D.site(site, {}), S = M.SITES[site], ex = M.exchange(site), dots = gasDots(s), fl = fluxes(s);
    assert.equal(fl.length, 2);
    const meanY = (where) => { const d = dots.filter((x) => x.where === where); return d.reduce((a, b) => a + b.y, 0) / d.length; };
    ['O2', 'CO2'].forEach((g) => {
      const f = fl.find((x) => x.gas === g);
      assert.ok(f, site + ' ' + g + ' flux');
      assert.equal(f.from, ex[g].from); assert.equal(f.to, ex[g].to);
      assert.ok(dotCount(s, g, f.from) > dotCount(s, g, f.to), 'more dots at the source: ' + site + ' ' + g);
      const down = f.y2 > f.y1;
      assert.equal(down, meanY(f.to) > meanY(f.from), 'arrow points towards the destination side on the picture: ' + site + ' ' + g);
    });
  });
});

test('site drawing: the lung site has the alveolus above and the blood below; the tissue site has the blood above and the cell below', () => {
  const mean = (s, where) => { const d = gasDots(s).filter((x) => x.where === where); return d.reduce((a, b) => a + b.y, 0) / d.length; };
  const lung = D.site('lung', {}), tis = D.site('tissue', {});
  assert.ok(mean(lung, 'alveolus') < mean(lung, 'blood'));
  assert.ok(mean(tis, 'blood') < mean(tis, 'cell'));
});

test('site drawing: dots sit inside their own region and do not overlap each other', () => {
  Object.keys(M.SITES).forEach((site) => {
    const dots = gasDots(D.site(site, {}));
    dots.forEach((d) => {
      assert.ok(d.x - d.r >= 0 && d.x + d.r <= 400 && d.y - d.r >= 0 && d.y + d.r <= 270, site + ' dot inside the frame');
      if (d.where === 'alveolus') assert.ok(Math.hypot(d.x - 200, d.y - 96) + d.r <= 72, 'inside the alveolus circle');
      if (d.where === 'cell') assert.ok(d.x - d.r >= 60 && d.x + d.r <= 340 && d.y - d.r >= 116 && d.y + d.r <= 222, 'inside the cell');
      if (d.where === 'blood') {
        const [y0, y1] = site === 'lung' ? [172, 218] : [14, 66];
        assert.ok(d.y >= y0 && d.y <= y1 && d.x >= 24 && d.x <= 376, 'centre inside the capillary');
      }
    });
    dots.forEach((a, i) => dots.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= a.r + b.r, site + ' dots overlap')));
  });
});

test('site drawing: blood colour goes purple -> red in the lungs and red -> purple at the cells', () => {
  const lung = mixFills(D.site('lung', {}), 172, 46), tis = mixFills(D.site('tissue', {}), 14, 52);
  assert.equal(lung.length, 8); assert.equal(tis.length, 8);
  assert.equal(lung[0], M.colors.poor); assert.equal(lung[7], M.colors.rich);
  assert.equal(tis[0], M.colors.rich); assert.equal(tis[7], M.colors.poor);
  const v = D.vessel(0, 80, 0, 10, '#000000', '#ffffff');
  const fills = [...v.matchAll(/fill="(#[0-9a-f]{6})"/g)].map((r) => parseInt(r[1].slice(1, 3), 16));
  assert.equal(fills.length, 8);
  for (let i = 1; i < 8; i++) assert.ok(fills[i] > fills[i - 1], 'colour changes steadily along the vessel');
  /* the lung picture labels: low-O2 blood on the left (purple), rich on the right (red) */
  const lab = D.site('lung', { labels: true });
  assert.ok(enAt(lab, 'blood low in O₂') < enAt(lab, 'blood rich in O₂'));
});

test('site drawing: gas labels can be switched off (small copies)', () => {
  const has = (svg, t) => svg.includes('>' + t + '</text>');
  assert.ok(has(D.site('lung', {}), 'O₂') && has(D.site('lung', {}), 'CO₂'));
  assert.ok(has(D.site('tissue', {}), 'O₂') && has(D.site('tissue', {}), 'CO₂'));
  assert.ok(!has(D.site('lung', { gasLabels: false }), 'O₂'));
  assert.ok(!has(D.site('tissue', { gasLabels: false }), 'CO₂'));
  assert.equal(count(D.site('lung', { gasLabels: false }), /<text[ >]/g), 0, 'no labels at all');
});

test('air drawing: bar lengths follow AIR_MIX, droplets 2 vs 5, focus fades the other sample', () => {
  const s = D.air({}), b = bars(s);
  assert.equal(b.length, 4);
  ['inhaled', 'exhaled'].forEach((sample) => ['O2', 'CO2'].forEach((g) => {
    const x = b.find((r) => r.sample === sample && r.gas === g);
    assert.ok(x, sample + g);
    assert.equal(x.value, M.AIR_MIX[sample][g]);
    assert.equal(x.w, Math.max(3, Math.round(M.AIR_MIX[sample][g] * 12 * 10) / 10));
  }));
  const w = (sample, g) => b.find((r) => r.sample === sample && r.gas === g).w;
  assert.ok(w('exhaled', 'O2') < w('inhaled', 'O2'), 'less O2 out');
  assert.ok(w('exhaled', 'O2') > w('exhaled', 'CO2'), 'still much more O2 than CO2');
  assert.ok(w('exhaled', 'CO2') > w('inhaled', 'CO2'), 'more CO2 out');
  assert.equal(drops(s).filter((x) => x === 'inhaled').length, 2);
  assert.equal(drops(s).filter((x) => x === 'exhaled').length, 5);
  assert.equal(count(s, /opacity="0\.3"/g), 0);
  const fi = D.air({ focus: 'inhaled' }), fe = D.air({ focus: 'exhaled' });
  assert.ok(count(fi, /opacity="0\.3"/g) > 0 && count(fe, /opacity="0\.3"/g) > 0);
  tags(fi, 'bar bar-(?:O2|CO2)').forEach((t) => assert.equal(/opacity="0\.3"/.test(t), attr(t, 'data-sample') === 'exhaled'));
  tags(fe, 'bar bar-(?:O2|CO2)').forEach((t) => assert.equal(/opacity="0\.3"/.test(t), attr(t, 'data-sample') === 'inhaled'));
  assert.ok(!/NaN|undefined|Infinity/.test(s));
});

/* ================= 3. figures of the lesson ================= */
test('figures: airway in the order of path(), chests, exchange sites and air bars drawn by the model', () => {
  [picAirway, kp[0], mapPic].forEach((s) => same(organs(s).sort((a, b) => a.y - b.y).map((x) => x.id), M.path()));
  assert.equal(picAirway, kp[0]);
  same([apexes(picInhale)[0], apexes(picExhale)[0]], [M.geom(3).apex, M.geom(0).apex]);
  assert.equal(count(picInhale, /class="air air-in"/g), 3); assert.equal(count(picInhale, /class="move move-down"/g), 1);
  assert.equal(count(picExhale, /class="air air-out"/g), 3); assert.equal(count(picExhale, /class="move move-up"/g), 1);
  same(lungLevels(kp[1]), [0, 0, 3, 3]); assert.ok(enAt(kp[1], 'breathing out') < enAt(kp[1], 'breathing in'));
  same(fluxes(picLungSite).map((f) => f.gas + f.from + f.to).sort(), ['CO2bloodalveolus', 'O2alveolusblood']);
  same(fluxes(picTissueSite).map((f) => f.gas + f.from + f.to).sort(), ['CO2cellblood', 'O2bloodcell']);
  assert.equal(picLungSite, kp[2]); assert.equal(bars(kp[3]).length, 4); assert.equal(kp[4], svgOf(steps.apply.figure)); assert.equal(fluxes(kp[4]).length, 4);
  assert.ok(count(picAlveoli, /class="alveolus"/g) >= 3); assert.equal(fluxes(mapPic).length, 4);
  figures.forEach(({ where, fig }) => bi(fig.alt, where + ' alt'));
});
test('question figures leave the answer open: the jar is not pulled yet, the blocked vessel ends in "?"', () => {
  const hole = byId(practice, 'p-hole').figure, clot = byId(apply, 'a-circulation').figure;
  same(tags(hole.svg, 'balloon').map((t) => +attr(t, 'r')), [20, 20]); assert.equal(count(hole.svg, /class="hole"/g), 1); assert.equal(+attr(tags(hole.svg, 'sheet')[0], 'data-sag'), 0);
  assert.equal(count(clot.svg, /class="clot"/g), 1); assert.match(clot.svg, />\?</); assert.equal(gasDots(clot.svg).filter((d) => d.where === 'blood').length, 0);
  gasDots(clot.svg).forEach((d) => assert.ok(Math.hypot(d.x - 200, d.y - 84) + d.r < 62, 'dot inside the alveolus'));
});
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives(); H.allSvgs(steps).forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ================= 4. learning part ================= */
test('hook: answer 1, short reveal that keeps the safety words', () => {
  assert.equal(steps.hook.options.length, 4); assert.equal(steps.hook.answer, 1); assert.ok(M.exhaledHasO2());
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(steps.hook.reveal[l]) <= 60));
  assert.match(steps.hook.reveal.vi, /người đã học sơ cứu.*gọi người lớn và gọi 115, không tự nhảy xuống/);
});
test('why: 11 lines, each with its own picture and at most 24 / 26 words; callouts at most 140 characters', () => {
  const items = chains.flatMap((c) => c.items);
  assert.equal(items.length, 11); assert.equal(new Set(items.map((i) => i.svg)).size, 11);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, i.text.vi));
  blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  steps.summary.keyPoints.forEach((k) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('nothing the curriculum needs was lost in the shortening', () => {
  const all = blocks.filter((b) => !b.question).map((b) => JSON.stringify(b.items ? b.items.map((i) => i.text.vi) : b.text.vi)).join(' ');
  ['đường dẫn khí', 'chất nhầy', 'mao mạch', 'nắp thanh quản', 'Khí quản', 'vòng sụn', 'lông rung', 'phế quản', 'phế nang', 'cơ hoành', 'cơ liên sườn', 'khuếch tán', 'ti thể', 'glucose', 'hô hấp tế bào', 'thông khí ở phổi, trao đổi khí ở phổi, trao đổi khí ở tế bào', 'mô hình',
    'nicotine', 'carbon monoxide', 'đeo khẩu trang', 'trồng cây', 'kẻo sặc', 'nín thở dưới nước', 'đốt than', 'máy nổ', 'CO', 'tím môi', '115'].forEach((w) => assert.ok(all.includes(w), w));
  assert.match(steps.summary.keyPoints[5].text.vi, /tập thể dục/);
});
test('c-tissue is asked before any line or game shows gas exchange at a cell', () => {
  const at = blocks.findIndex((b) => b.question && b.question.id === 'c-tissue');
  const before = JSON.stringify([steps.hook, steps.explore, blocks.slice(0, at)]) + JSON.stringify(states());
  assert.doesNotMatch(before, /data-where=\\?"cell|vào tế bào|into the cell/);
  assert.ok(blocks.slice(at + 1).some((b) => b.items && b.items[0].svg === picTissueSite));
});

/* ================= 5. questions ================= */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(plainLesson, { 'c-nose': 0, 'c-diaphragm': 0, 'c-revise-model': 0, 'c-tissue': 0, 'p-lung-error': 0, 'p-hole': 0, 'p-hold': 0, 'p-stuffy': 0, 'a-circulation': 0, 'a-glucose': 0, 'a-run': 0, 'a-altitude': 0, 'a-smoke': 0 });
  H.checkBalance(plainLesson); H.checkSeenBefore(plainLesson, states(), 'a-circulation');
});
test('answers worked out again from the model', () => {
  const ex = M.exchange('tissue');
  assert.equal(byId(checks, 'c-tissue').options[0].text.en, 'O₂ from ' + ex.O2.from + ' to ' + ex.O2.to + ', CO₂ from ' + ex.CO2.from + ' to ' + ex.CO2.to);
  byId(practice, 'p-path').items.forEach((it, i) => assert.ok(it.text.en.startsWith(M.PATH[i].name.en.split(' ')[0])));
  const sort = byId(practice, 'p-sort'); same(sort.buckets.map((b) => b.id), ['in', 'out']);
  [['contracts', 'in'], ['relaxes', 'out'], ['lifted', 'in'], ['smaller', 'out'], ['bigger', 'in'], ['pushed out', 'out']].forEach(([w, b]) => assert.equal(sort.items.find((x) => x.text.en.includes(w)).bucket, b, w));
  const c = M.compareAir(); same([c.O2, c.CO2, c.water, c.N2], ['less', 'more', 'more', 'same']);
  same(byId(practice, 'p-exhaled').options.map((o) => !!o.correct), [true, true, true, false, false]);
  const v = byId(practice, 'p-volume'), n = H.numbersIn(v.prompt.vi.replace(/\u00a0/g, ' '));
  same(n, [500, 16]); assert.equal(v.answer, n[0] * n[1]); assert.equal(v.tolerance, 0); same(v.commonErrors.map((e) => e.value), [n[0] + n[1], 800]);
  assert.match(v.explain.vi, /8\u00a0000\u00a0mL/); assert.match(v.explain.en, /8,000 mL/);
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  checks.concat(practice, apply).filter((q) => q.type === 'mcq').forEach((q) => q.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id); else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct)/, q.id);
  })));
  const fb = (list, id) => byId(list, id).options.filter((o) => !o.correct).map((o) => o.feedback.vi).join(' ');
  assert.doesNotMatch(fb(checks, 'c-tissue'), /từ tế bào ra máu|ít O₂ hơn máu/); assert.doesNotMatch(fb(practice, 'p-hole'), /phồng ít|phồng rất ít/); assert.doesNotMatch(fb(apply, 'a-altitude'), /loãng ít oxygen/);
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(lesson, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d (mL|lít|phút|lần|\d{3})(?![a-zà-ỹ])/u); assert.equal(hit && hit[0], null);
});
test('links, cards, terms', () => {
  same(steps.summary.links.map((l) => l.lesson), ['b8-circulation', 'b7-respiration']); same(KL.nodes['b8-breathing'].prerequisites, ['b8-circulation']);
  same(steps.review.cards.map((c) => c.id), ['path', 'nose', 'epiglottis', 'inhale', 'lung-myth', 'exchange', 'exhaled-myth', 'stages', 'to-circulation']);
  assert.equal(steps.review.cards[0].figure.svg, picAirway); assert.equal(steps.review.cards[5].figure.svg, picLungSite);
  assert.ok(lesson.terms.length >= 10); lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
});
test('every {vi, en} pair is non-empty, and en has no Vietnamese letters', () => {
  let n = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' || typeof o.en === 'string') { n++; bi({ vi: o.vi, en: o.en }, where); return; }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(n > 150, 'checked ' + n);
});

/* ================= 6. five guessing games, real button presses ================= */
const OK = { inhale: [2, 0, 3, 1], exhale: [1, 3, 0, 2], jar: [3, 0, 2, 1], exchange: [0, 2, 3, 1], air: [3, 1, 0, 2] }, GAMES = Object.keys(OK);
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('games: right places, answers worked out again', () => {
  assert.equal(M.NEED, 3);
  GAMES.forEach((g) => { same(M.GAMES[g].map((c) => c.ok), OK[g], g); M.GAMES[g].forEach((c) => { assert.equal(new Set(c.options.map((o) => o.vi)).size, 4, c.id); c.options.concat([c.say, c.why, c.name]).forEach((x) => bi(x, c.id)); }); });
  M.GAMES.exchange.forEach((c) => { const d = c.air > c.blood ? 'Alveolus → blood' : c.air < c.blood ? 'Blood → alveolus' : 'Neither side gains'; assert.equal(c.options[c.ok].en, d, c.id); });
  M.GAMES.inhale.forEach((c) => assert.ok(c.to > c.from)); M.GAMES.exhale.forEach((c) => assert.ok(c.to < c.from));
});
test('games: nothing is done and no result shows before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</, g + i); assert.doesNotMatch(w.svg(), /class="(air |move |flux )|data-sample="exhaled"/); assert.match(w.says('vi'), /Đoán trước/); }); same(w.calls, []); });
});
test('games: doing what the task texts say completes them, and only their own task', () => {
  steps.explore.tasks.forEach((t, i) => { assert.equal(t.id, GAMES[i]); assert.equal(t.auto, true); assert.match(t.text.vi, /đúng ngay lần đầu 3 câu/); ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('“' + find(H.mount(), 'mode', GAMES[i]).text(l) + '”'))); });
  GAMES.forEach((g) => { const w = open(g); [0, 1].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); same(w.calls, []); play(w, g, 2, OK[g][2]); same(done(w), [g]); });
});
test('games: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 4;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i))); assert.match(x.says('vi'), /thử lại các câu còn lại/); same(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); same(done(x), [g]);
  });
});
test('games: pressing without thinking, or in a simple rhythm of places, finishes nothing', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => {
    assert.ok(most(OK[g], 4) < M.NEED, g);
    [[0, 1, 2, 3], [3, 2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); same(w.calls, []); });
  });
  assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 5); assert.ok(most([0, 1, 2, 0], 4) >= 3, 'negative');
  ['1', '-1', '0', 'x'].forEach((k) => { const w = open('exchange'); M.GAMES.exchange.forEach((c, i) => play(w, 'exchange', i, c.order.indexOf(k))); same(w.calls, [], 'always ' + k); });
});
test('games: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('inhale'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); M.GAMES[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]); const s = w.svg();
    if (g === 'inhale' || g === 'exhale') { same(apexes(s), [M.geom(c.to).apex]); assert.equal(count(s, /class="air air-in"/g), g === 'inhale' ? 3 : 0); }
    if (g === 'jar' && !c.body) same(tags(s, 'balloon').map((t) => +attr(t, 'r')), [M.geom(c.to).balloon, M.geom(c.to).balloon]);
    if (g === 'exchange') { assert.equal(dotCount(s, c.gas, 'alveolus'), c.air); assert.equal(dotCount(s, c.gas, 'blood'), c.blood); const f = fluxes(s); assert.equal(f.length, c.air === c.blood ? 0 : 1); if (f[0]) { assert.equal(f[0].from, c.air > c.blood ? 'alveolus' : 'blood'); assert.equal(f[0].y2 > f[0].y1, c.air > c.blood); } }
    if (g === 'air' && c.gas !== 'H2O') bars2(s).forEach((b) => assert.ok(Math.abs(b.w - Math.max(2, b.v * 3.4)) < 0.06));
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); same(done(w).sort(), GAMES.slice().sort());
  w = open('jar', (s) => s.replace('lock[id] = true;', '')); OK.jar.forEach((_, i) => { press(w, 'jar-case', i); [0, 1, 2, 3].forEach((p) => press(w, 'jar-pick', p)); }); assert.ok(w.calls.length);
});
const bars2 = (s) => tags(s, 'bar').map((t) => ({ v: +attr(t, 'data-value'), w: +attr(t, 'width') }));
test('games: later answers and numbers never show', () => {
  states().forEach((s) => assert.doesNotMatch(s.vi + s.en, /thủng|a hole|500|8000|cục máu|clot|ép vào các cơ quan|belly organs|nín thở|hold your breath/i));
});
