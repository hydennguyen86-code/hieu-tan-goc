/* Chest-lab model, drawings (counted by class / data-*), questions and structure for b8-breathing.
 * Vietnamese wording is NOT checked (only non-empty). Blocks are found by type / position / id; `en` only where noted. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load } = require('./helpers');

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
const WIDGET_SRC = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b8-breathing', 'widgets.js'), 'utf8');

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
const enTexts = (svg) => [...svg.matchAll(/<text (?:class="en" )?x="[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const enAt = (svg, text) => { const m = new RegExp('<text (?:class="en" )?x="(-?[\\d.]+)"[^>]*>' + text + '</text>').exec(svg); assert.ok(m, 'label ' + text); return +m[1]; };
const enIndex = (svg, text) => svg.indexOf('>' + text + '</text>');
const mixFills = (svg, y, h) => [...svg.matchAll(new RegExp('<rect x="[\\d.]+" y="' + y + '" width="[\\d.]+" height="' + h + '" fill="(#[0-9a-f]{6})"/>', 'g'))].map((r) => r[1]);

/* every figure of the lesson */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const [pathNose, pathThroat, pathTrachea, pathAlveoli, pathAirway] = chains[0].items.map(svgOf);
const [lungsNoMuscle, picInhale, picExhale, picJars] = chains[1].items.map(svgOf);
const [picLungSite, picAirBars, picDiffuse, picTissueSite, picCellResp, picStages] = chains[2].items.map(svgOf);
const [picSmoke, picMask, picTree, picRun] = chains[3].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);
const kp = steps.summary.keyPoints.map(svgOf);
const applyPic = svgOf(steps.apply.figure);

/* ================= 1. the pure model ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b8-breathing');
  same(chains.map((c) => c.items.length), [5, 4, 6, 4]);
  same(checks.map((c) => c.id), ['c-nose', 'c-diaphragm', 'c-revise-model', 'c-tissue']);
  assert.equal(lesson.version, 4);
  assert.ok(blocks.length <= 14, 'at most 14 blocks in step 3');
  same(blocks.map((b) => b.type), ['text', 'chain', 'check', 'chain', 'callout', 'callout', 'check', 'chain', 'callout', 'callout', 'check', 'check', 'chain', 'callout']);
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
test('every figure: viewBox, no NaN, balanced text and groups, alt in both languages, en without Vietnamese letters', () => {
  assert.equal(figures.length, 34, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, where);
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), where + ' has a bad number');
    assert.equal(count(s, /<text[ >]/g), count(s, /<\/text>/g), where + ' <text> balanced');
    assert.equal(count(s, /<g[ >]/g), count(s, /<\/g>/g), where + ' <g> balanced');
    assert.equal(count(s, /<svg[ >]/g), 1, where + ' one svg');
    assert.equal(count(s, /<\/svg>/g), 1);
    bi(fig.alt, where + ' alt');
    enTexts(s).forEach((t) => assert.ok(!VN.test(t), where + ' svg en label has Vietnamese letters: ' + t));
    [...s.matchAll(/<text class="vi"[^>]*>([^<]*)<\/text>/g)].forEach((r) => assert.ok(r[1].trim(), where + ' empty vi label'));
  });
});

test('airway picture: organs sorted by data-y come out in the order of path()', () => {
  [pathAirway, kp[0], mapPic].forEach((s) => {
    const o = organs(s);
    assert.equal(o.length, 6);
    same(o.slice().sort((a, b) => a.y - b.y).map((x) => x.id), M.path());
  });
  same(organs(pathAirway).map((o) => o.y).sort((a, b) => a - b), [72, 120, 164, 209, 262, 320]);
  assert.equal(new Set(organs(pathAirway).map((o) => o.id)).size, 6);
  assert.equal(count(pathAirway, /<path class="lung"/g), 2, 'two lungs');
  assert.equal(pathAirway, kp[0], 'the key point reuses the airway picture');
  assert.match(pathAirway, /^<svg viewBox="0 0 400 400"/);
  assert.ok(enTexts(pathAirway).includes('nose') && enTexts(pathAirway).includes('lungs'));
});

test('airway picture: air arrows (blue) lead into the nose, then flow down the airway', () => {
  const air = [...pathAirway.matchAll(new RegExp('<path d="M(-?[\\d.]+),(-?[\\d.]+) L(-?[\\d.]+),(-?[\\d.]+) M[^"]*" fill="none" stroke="' + M.colors.air + '"', 'g'))];
  assert.equal(air.length, 5);
  const nose = organs(pathAirway).find((o) => o.id === 'nose');
  const [first, ...rest] = air.map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
  assert.ok(Math.hypot(first.x2 - 200, first.y2 - nose.y) < Math.hypot(first.x1 - 200, first.y1 - nose.y), 'the first arrow leads into the nose');
  rest.forEach((r) => assert.ok(r.y2 > r.y1, 'the other arrows point down the airway'));
});

test('alveoli close-up shows a bunch of alveoli', () => {
  assert.ok(count(pathAlveoli, /class="alveolus"/g) >= 3);
});

test('inhale picture: diaphragm lowest, lungs level 3, air in, muscle contracts; exhale picture: the opposite', () => {
  same(apexes(picInhale), [M.geom(3).apex]); same(lungLevels(picInhale), [3, 3]);
  assert.equal(count(picInhale, /class="air air-in"/g), 3); assert.equal(count(picInhale, /class="air air-out"/g), 0);
  assert.equal(count(picInhale, /class="move move-down"/g), 1);
  same(apexes(picExhale), [M.geom(0).apex]); same(lungLevels(picExhale), [0, 0]);
  assert.equal(count(picExhale, /class="air air-out"/g), 3); assert.equal(count(picExhale, /class="air air-in"/g), 0);
  assert.equal(count(picExhale, /class="move move-up"/g), 1);
  ['lung', 'diaphragm', 'ribs'].forEach((w) => { assert.ok(enTexts(picInhale).includes(w)); assert.ok(enTexts(picExhale).includes(w)); });
});

test('side-by-side chests: breathing out (level 0) on the left, breathing in (level 3) on the right', () => {
  const s = kp[1];
  same(apexes(s), [M.geom(0).apex, M.geom(3).apex]);
  same(lungLevels(s), [0, 0, 3, 3]);
  assert.equal(count(s, /class="air air-out"/g), 3); assert.equal(count(s, /class="air air-in"/g), 3);
  assert.ok(s.indexOf('class="air air-out"') < s.indexOf('class="air air-in"'), 'out first (left), in second (right)');
  assert.ok(enAt(s, 'breathing out') < enAt(s, 'breathing in'));
  assert.equal(count(s, /scale\(0\.5\)/g), 2);
});

test('bell-jar picture: sheet up with small balloons (left), sheet pulled with big balloons (right)', () => {
  const s = picJars;
  same(tags(s, 'sheet').map((t) => +attr(t, 'data-sag')), [0, 30]);
  same(tags(s, 'balloon').map((t) => +attr(t, 'r')), [20, 20, 35, 35]);
  assert.equal(count(s, /class="air air-in"/g), 1);
  assert.equal(count(s, /class="air air-out"/g), 0);
  assert.ok(enAt(s, 'sheet up: small balloons') < enAt(s, 'sheet pulled: balloons swell'));
});

test('lung exchange picture: dots, fluxes, vessel colours and labels agree with the model', () => {
  ['O2', 'CO2'].forEach((g) => ['alveolus', 'blood'].forEach((side) => assert.equal(dotCount(picLungSite, g, side), M.SITES.lung.amounts[side][g])));
  same(fluxes(picLungSite).map((f) => [f.gas, f.from, f.to]).sort(), [['CO2', 'blood', 'alveolus'], ['O2', 'alveolus', 'blood']]);
  const f = mixFills(picLungSite, 172, 46);
  assert.equal(f[0], M.colors.poor); assert.equal(f[7], M.colors.rich);
  assert.equal(picLungSite, kp[2], 'the key point reuses the lung picture');
  assert.ok(enAt(picLungSite, 'blood low in O₂') < enAt(picLungSite, 'blood rich in O₂'));
  ['alveolus', 'air', 'capillary'].forEach((w) => assert.ok(enTexts(picLungSite).includes(w), w));
});

test('tissue exchange picture: dots, fluxes and vessel colours agree with the model', () => {
  ['O2', 'CO2'].forEach((g) => ['blood', 'cell'].forEach((side) => assert.equal(dotCount(picTissueSite, g, side), M.SITES.tissue.amounts[side][g])));
  same(fluxes(picTissueSite).map((f) => [f.gas, f.from, f.to]).sort(), [['CO2', 'cell', 'blood'], ['O2', 'blood', 'cell']]);
  const f = mixFills(picTissueSite, 14, 52);
  assert.equal(f[0], M.colors.rich); assert.equal(f[7], M.colors.poor);
});

test('diffusion picture: 8 O2 dots on the left, 3 on the right, arrow from left to right', () => {
  const dots = gasDots(picDiffuse);
  assert.equal(dots.length, 11);
  assert.equal(dots.filter((d) => d.gas === 'O2' && d.where === 'left').length, 8);
  assert.equal(dots.filter((d) => d.gas === 'O2' && d.where === 'right').length, 3);
  dots.forEach((d) => assert.equal(d.where === 'left', d.x < 200, 'left dots are left of the wall'));
  const a = /<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M[^"]*" fill="none" stroke="#16a34a" stroke-width="6"/.exec(picDiffuse);
  assert.ok(a, 'O2 arrow');
  assert.ok(+a[1] < 200 && +a[3] > 200 && +a[3] > +a[1], 'across the wall from more to fewer dots');
  assert.ok(enAt(picDiffuse, 'more O₂') < enAt(picDiffuse, 'less O₂'));
});

test('air picture: bars and droplets agree with AIR_MIX, shared with the key point', () => {
  const b = bars(picAirBars);
  assert.equal(b.length, 4);
  b.forEach((r) => assert.equal(r.value, M.AIR_MIX[r.sample][r.gas]));
  assert.equal(drops(picAirBars).filter((x) => x === 'inhaled').length, 2);
  assert.equal(drops(picAirBars).filter((x) => x === 'exhaled').length, 5);
  assert.equal(picAirBars, kp[3]);
  ['inhaled air', 'exhaled air', 'water vapour'].forEach((w) => assert.ok(enTexts(picAirBars).includes(w), w));
});

test('three-stage picture: a deep breath, gas exchange in the lungs, gas exchange in the cells (same picture in why, apply and key points)', () => {
  const s = picStages;
  assert.equal(s, applyPic); assert.equal(s, kp[4]);
  same(apexes(s), [M.geom(3).apex]);
  assert.equal(count(s, /class="air air-in"/g), 3);
  const fl = fluxes(s);
  same(fl.map((f) => f.gas + ':' + f.from + '>' + f.to).sort(), ['CO2:blood>alveolus', 'CO2:cell>blood', 'O2:alveolus>blood', 'O2:blood>cell']);
  const total = (g) => Object.keys(M.SITES).reduce((n, k) => n + M.SITES[k].sides.reduce((m, side) => m + M.SITES[k].amounts[side][g], 0), 0);
  assert.equal(gasDots(s).filter((d) => d.gas === 'O2').length, total('O2'));
  assert.equal(gasDots(s).filter((d) => d.gas === 'CO2').length, total('CO2'));
  const idx = ['Breathing air in and out', 'Gas exchange in the lungs', 'Gas exchange in the cells'].map((t) => enIndex(s, t));
  assert.ok(idx.every((i) => i >= 0), 'three stage labels');
  assert.ok(idx[0] < idx[1] && idx[1] < idx[2], 'stages in order');
  const vi = [...s.matchAll(/<text class="vi"[^>]*>(\d)\. /g)].map((r) => +r[1]);
  same(vi, [1, 2, 3], 'the Vietnamese labels are numbered 1, 2, 3');
});

test('cellular respiration picture: glucose and O2 in, CO2 and water out', () => {
  const dots = gasDots(picCellResp);
  assert.equal(dots.filter((d) => d.gas === 'O2').length, 2);
  assert.equal(dots.filter((d) => d.gas === 'CO2').length, 2);
  ['glucose', 'mitochondrion', 'water', 'energy'].forEach((w) => assert.ok(enTexts(picCellResp).some((t) => t === w || t.startsWith(w)), w));
  assert.ok(enAt(picCellResp, 'O₂') < enAt(picCellResp, 'CO₂'), 'inputs on the left, outputs on the right');
});

test('summary map reuses the model drawings: airways, chest at level 3, lung and tissue exchange', () => {
  assert.match(mapPic, /^<svg viewBox="0 0 400 620"/);
  same(apexes(mapPic), [M.geom(3).apex]);
  assert.equal(count(mapPic, /class="air air-in"/g), 3);
  assert.equal(fluxes(mapPic).length, 4);
  assert.equal(organs(mapPic).length, 6);
  assert.equal(gasDots(mapPic).length, gasDots(picStages).length);
  assert.ok(enTexts(mapPic).includes('RESPIRATORY SYSTEM'));
});

test('hook picture and protection pictures exist and carry labels in en', () => {
  assert.ok(enTexts(hookPic).length >= 3);
  [picSmoke, picMask, picTree, picRun].forEach((s) => assert.ok(enTexts(s).length >= 1));
  assert.ok(enTexts(picTree).includes('Plant more trees'));
  assert.equal(kp[5].startsWith('<svg viewBox="0 0 400 136"'), true);
});

/* ================= 4. questions ================= */
const mcqs = checks.concat(practice, apply).filter((q) => q.type === 'mcq');
const byId = (list, id) => { const q = list.find((x) => x.id === id); assert.ok(q, id); return q; };

test('hook: four options, answer 1, reveal in both languages', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 4);
  assert.equal(h.answer, 1);
  h.options.forEach((o, i) => bi(o.text, 'hook option ' + i));
  bi(h.scenario, 'scenario'); bi(h.prompt, 'prompt'); bi(h.reveal, 'reveal');
  assert.equal(M.exhaledHasO2(), true, 'the model agrees that a breath out still holds oxygen');
});

test('every mcq has exactly one correct option; every wrong option has feedback; everything bilingual', () => {
  assert.equal(mcqs.length, 13, 'four checks, four mcq in practice, five in apply');
  mcqs.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one correct');
    assert.ok(q.options.length >= 3, q.id);
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    q.options.forEach((o, i) => {
      bi(o.text, q.id + ' option ' + i);
      if (!o.correct) bi(o.feedback, q.id + ' wrong option ' + i + ' feedback');
    });
  });
});

test('check c-diaphragm and c-nose: the correct option is the first one', () => {
  ['c-nose', 'c-diaphragm', 'c-tissue'].forEach((id) => assert.equal(byId(checks, id).options.findIndex((o) => o.correct), 0, id));
});

test('c-tissue: the correct option is exactly what model.exchange("tissue") says', () => {
  const ex = M.exchange('tissue'), ok = byId(checks, 'c-tissue').options.find((o) => o.correct);
  assert.equal(ok.text.en, 'O₂ from ' + ex.O2.from + ' to ' + ex.O2.to + ', CO₂ from ' + ex.CO2.from + ' to ' + ex.CO2.to);
});

test('p-path: six items in the order of model.path()', () => {
  const q = byId(practice, 'p-path');
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 6);
  q.items.forEach((it, i) => {
    bi(it.text, 'item ' + i);
    assert.ok(it.text.en.toLowerCase().startsWith(M.PATH[i].name.en.split(' ')[0].toLowerCase()), 'item ' + i + ' is ' + M.PATH[i].id);
  });
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
});

test('p-sort: three statements for breathing in, three for breathing out, consistent with model.breathe', () => {
  const q = byId(practice, 'p-sort');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['in', 'out']);
  q.buckets.forEach((b) => bi(b.label, 'bucket'));
  assert.equal(q.items.length, 6);
  assert.equal(q.items.filter((i) => i.bucket === 'in').length, 3);
  assert.equal(q.items.filter((i) => i.bucket === 'out').length, 3);
  q.items.forEach((it, i) => { bi(it.text, 'item ' + i); bi(it.feedback, 'feedback ' + i); assert.ok(['in', 'out'].includes(it.bucket)); });
  const expected = [['contracts', 'in'], ['relaxes', 'out'], ['lifted', 'in'], ['smaller', 'out'], ['bigger', 'in'], ['pushed out', 'out']];
  expected.forEach(([w, bucket]) => {
    const it = q.items.find((x) => x.text.en.includes(w));
    assert.ok(it, w);
    assert.equal(it.bucket, bucket, w);
  });
  const inn = M.breathe(3, 2), out = M.breathe(0, 1);
  assert.equal(inn.air, 'in'); assert.equal(out.air, 'out');
});

test('p-exhaled: three correct (less O2, more CO2, more water), two wrong; matches compareAir', () => {
  const q = byId(practice, 'p-exhaled');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 5);
  assert.equal(q.options.filter((o) => o.correct).length, 3);
  q.options.forEach((o, i) => { bi(o.text, 'option ' + i); bi(o.feedback, 'feedback ' + i); });
  const c = M.compareAir();
  const ok = q.options.filter((o) => o.correct).map((o) => o.text.en.toLowerCase());
  assert.equal(c.O2, 'less'); assert.equal(c.CO2, 'more'); assert.equal(c.water, 'more');
  assert.ok(ok.some((t) => /less oxygen/.test(t)) && ok.some((t) => /more carbon dioxide/.test(t)) && ok.some((t) => /more water/.test(t)));
  assert.ok(q.options.filter((o) => !o.correct).every((o) => /no /i.test(o.text.en)), 'the wrong options are the "none left" ones');
});

test('p-volume: 500 x 16 = 8000 mL, common errors 516 and 800', () => {
  const q = byId(practice, 'p-volume');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 500 * 16);
  assert.equal(q.answer, 8000);
  assert.equal(q.tolerance, 0);
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), [516, 800]);
  assert.equal(q.commonErrors.find((e) => e.value === 516).value, 500 + 16);
  q.commonErrors.forEach((e) => bi(e.feedback, 'error ' + e.value));
  bi(q.unit, 'unit'); bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
  assert.match(q.prompt.en, /500/); assert.match(q.prompt.en, /16/);
});

test('the other practice questions: p-lung-error (find-error), p-hole (what-if), p-hold (predict)', () => {
  assert.equal(byId(practice, 'p-lung-error').kind, 'find-error');
  assert.equal(byId(practice, 'p-hole').kind, 'what-if');
  assert.equal(byId(practice, 'p-hold').kind, 'predict');
  assert.equal(byId(practice, 'p-stuffy').kind, 'what-if');
  same(practice.map((q) => q.type), ['order', 'classify', 'mcq', 'mcq', 'multi', 'mcq', 'mcq', 'numeric']);
});

test('apply: two connect questions (a-circulation, a-glucose), the rest real-world', () => {
  const connect = apply.filter((q) => q.kind === 'connect');
  same(connect.map((q) => q.id), ['a-circulation', 'a-glucose']);
  connect.forEach((q) => assert.equal(q.type, 'mcq'));
  same(apply.filter((q) => q.kind === 'real-world').map((q) => q.id), ['a-run', 'a-altitude', 'a-smoke']);
  bi(steps.apply.intro, 'apply intro'); bi(steps.apply.mission, 'mission');
  bi(steps.apply.figure.alt, 'apply figure alt');
});

test('question kinds: only the allowed ones', () => {
  const kinds = new Set(['explain', 'what-if', 'find-error', 'compute', 'real-world', 'connect', 'predict']);
  checks.concat(practice, apply).forEach((q) => assert.ok(kinds.has(q.kind), q.id + ' kind ' + q.kind));
});

/* ================= 5. structure, links, ids, explore ================= */
test('why step: three myth callouts, one model, one warning; every callout is bilingual', () => {
  const callouts = blocks.filter((b) => b.type === 'callout');
  assert.equal(callouts.length, 5);
  assert.equal(callouts.filter((b) => b.kind === 'myth').length, 3);
  assert.equal(callouts.filter((b) => b.kind === 'model').length, 1);
  assert.equal(callouts.filter((b) => b.kind === 'warning').length, 1);
  callouts.forEach((b) => bi(b.text, 'callout'));
  assert.equal(blocks[blocks.length - 1].kind, 'warning', 'the warning closes the step');
  assert.equal(blocks[4].kind, 'model', 'the model note follows the bell-jar chain');
  assert.equal(blocks[3].items[3], chains[1].items[3]);
});

test('why step: every chain item and text block is bilingual', () => {
  chains.forEach((c) => { bi(c.title, 'chain title'); c.items.forEach((it, i) => { bi(it.text, 'chain item ' + i); bi(it.alt, 'alt ' + i); }); });
  bi(blocks[0].text, 'intro text');
});

test('summary: links to b8-circulation and b7-respiration with notes; manifest has b8-circulation as prerequisite', () => {
  same(steps.summary.links.map((l) => l.lesson), ['b8-circulation', 'b7-respiration']);
  steps.summary.links.forEach((l) => { bi(l.note, 'link note'); assert.ok(KL.nodes[l.lesson], l.lesson + ' is in the manifest'); });
  same(KL.nodes['b8-breathing'].prerequisites, ['b8-circulation']);
  assert.ok(KL.nodes['b8-breathing'].related.includes('b7-respiration'));
  bi(steps.summary.figure.caption, 'summary caption');
  assert.equal(kp.length, 6);
  steps.summary.keyPoints.forEach((k, i) => { bi(k.text, 'key point ' + i); bi(k.alt, 'key point alt ' + i); });
});

test('review: nine cards with front and back; the cards with a figure reuse the lesson pictures', () => {
  const c = steps.review.cards;
  c.forEach((x) => { bi(x.front, x.id + ' front'); bi(x.back, x.id + ' back'); });
  same(c.filter((x) => x.figure).map((x) => x.id), ['path', 'exchange']);
  assert.equal(c.find((x) => x.id === 'path').figure.svg, pathAirway);
  assert.equal(c.find((x) => x.id === 'exchange').figure.svg, picLungSite);
});

test('terms and videos: bilingual and non-empty', () => {
  assert.ok(lesson.terms.length >= 10);
  lesson.terms.forEach((t) => { assert.ok(t.vi.trim() && t.en.trim(), 'term'); assert.ok(!VN.test(t.en), t.en); if (t.note) bi(t.note, 'term note'); });
  assert.ok(lesson.videos.length >= 1);
  lesson.videos.forEach((v) => { bi(v.title, 'video title'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=/); assert.equal(v.kind, 'search'); });
  bi(lesson.summary, 'lesson summary');
});

test('ids are unique inside each list (questions, review cards, explore tasks); the validator keeps them in separate maps', () => {
  const lists = {
    questions: [].concat(checks.map((q) => q.id), practice.map((q) => q.id), apply.map((q) => q.id)),
    cards: steps.review.cards.map((c) => c.id),
    tasks: steps.explore.tasks.map((t) => t.id)
  };
  Object.keys(lists).forEach((k) => assert.equal(new Set(lists[k]).size, lists[k].length, 'duplicate ' + k + ' ids: ' + lists[k]));
  lists.questions.concat(lists.cards, lists.tasks).forEach((id) => assert.match(id, /^[a-z0-9][a-z0-9-]*$/, id));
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

test('labels drawn by the lab (chest, jar, exchange, air) have no Vietnamese letters in en', () => {
  const all = [].concat(levels.map((n) => D.chest(n, { labels: true })), levels.map((n) => D.jar(n, { labels: true })),
    [D.site('lung', { labels: true }), D.site('tissue', { labels: true }), D.air({}), D.air({ focus: 'exhaled' })]);
  all.forEach((svg) => { assert.ok(enTexts(svg).length > 0); enTexts(svg).forEach((t) => assert.ok(!VN.test(t), t)); });
});

test('explore: widget registered; tasks are exactly the ctx.done calls in widgets.js', () => {
  assert.equal(steps.explore.widget, 'b8-breathing/chest-lab');
  assert.equal(typeof KL.widgets['b8-breathing/chest-lab'], 'function');
  const done = new Set([...WIDGET_SRC.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['inhale', 'exhale', 'jar', 'exchange', 'air']);
  same([...done].sort(), [...ids].sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
  bi(steps.explore.intro, 'explore intro');
});

test('explore: every done condition is reachable through the model', () => {
  /* inhale: the diaphragm can reach the last level (LEVELS - 1) by single steps, each step air in */
  assert.match(WIDGET_SRC, /st\.level === LEVELS - 1\) ctx\.done\('inhale'\)/);
  let prev = 0, reached = false;
  for (let n = 1; n < M.LEVELS; n++) { assert.equal(M.breathe(n, prev).air, 'in'); prev = n; reached = n === M.LEVELS - 1; }
  assert.ok(reached);
  /* exhale: any step back gives air out */
  assert.match(WIDGET_SRC, /b\.air === 'out'\) ctx\.done\('exhale'\)/);
  assert.equal(M.breathe(M.LEVELS - 2, M.LEVELS - 1).air, 'out');
  /* jar: the bell-jar view calls done when the sheet is pulled (air in) */
  assert.match(WIDGET_SRC, /isJar && b\.air === 'in'\) ctx\.done\('jar'\)/);
  /* exchange: both sites exist and can be drawn */
  assert.match(WIDGET_SRC, /seenSite\.lung && st\.seenSite\.tissue\) ctx\.done\('exchange'\)/);
  ['lung', 'tissue'].forEach((s) => { assert.ok(M.exchange(s)); assert.ok(D.site(s, { labels: true }).length > 0); });
  /* air: both samples exist */
  assert.match(WIDGET_SRC, /seenSample\.inhaled && st\.seenSample\.exhaled\) ctx\.done\('air'\)/);
  ['inhaled', 'exhaled'].forEach((s) => { assert.ok(M.AIR_MIX[s]); assert.ok(D.air({ focus: s }).length > 0); });
});

test('the lab says the same thing as the model: the readout and the buttons use the model, the views are the four named in the intro', () => {
  ['chest', 'jar', 'exchange', 'air'].forEach((v) => assert.ok(WIDGET_SRC.includes("value: '" + v + "'"), v));
  ['inhale', 'exhale'].forEach((r) => assert.ok(WIDGET_SRC.includes("btn('" + r + "'"), r));
  assert.match(WIDGET_SRC, /KL\.registerWidget\('b8-breathing\/chest-lab', chestLab\)/);
});
