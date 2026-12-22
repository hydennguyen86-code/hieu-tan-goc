/* Nursery model, life cycles, drawings (measured from the SVG strings), questions and structure for b7-growth.
 * Vietnamese wording is NOT checked (only non-empty). Blocks are found by type / position; `en` only where noted. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b7-growth'] });
const W = KL.widgets['b7-growth/nursery'];
const M = W.model;
const D = M.draw;
const lesson = KL.lessons['b7-growth'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps === undefined ? 0.15 : eps), (msg || '') + ' expected ' + b + ' got ' + a);
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const count = (s, re) => (s.match(re) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const q = (id) => [].concat(steps.hook, checks, practice, apply).find((x) => x.id === id) || (id === 'hook' ? steps.hook : undefined);

/* ---------- reading SVG strings ---------- */
const textsAll = (s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const textsEn = (s) => [...s.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const textsVi = (s) => [...s.matchAll(/<text class="vi"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
/* the stem of a bean plant: a quadratic path in the stem colour (green, or pale in dim light) */
const stemsOf = (s) => [...s.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) Q(-?[\d.]+),(-?[\d.]+) (-?[\d.]+),(-?[\d.]+)" fill="none" stroke="(#4d7c0f|#bef264)"/g)]
  .map((r) => ({ x: +r[1], y: +r[2], tx: +r[5], ty: +r[6], pale: r[7] === '#bef264' }));
/* height in cm of a stem drawn at `px` pixels per cm (a wilting stem leans: its tip is 0.72 of the length up) */
const cmOf = (st, px) => (st.y - st.ty) / px / (Math.abs(st.tx - st.x) > 1 ? 0.72 : 1);
const ribbons = (s) => [...s.matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="12" height="7" rx="2" fill="#dc2626"/g)].map((r) => ({ x: +r[1] + 6, y: +r[2] + 3 }));

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const [daysPic, cellsPic, stagesPic, stuntedPic] = chains[0].items.map(svgOf);
const [nailPic, meristemPic, lateralPic, bambooPic] = chains[1].items.map(svgOf);
const [butterflyPic, frogPic, humanPic] = chains[2].items.map(svgOf);
const [tiPic, tempPic, waterPic, lightPic, nutrientPic] = chains[3].items.map(svgOf);
const [farmPic, hormonePic, coopPic, mosquitoPic] = chains[4].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);
const kp = steps.summary.keyPoints.map(svgOf);

const LEVELS = ['low', 'mid', 'high'];
const ALL = [];
LEVELS.forEach((temp) => LEVELS.forEach((water) => LEVELS.forEach((light) => ALL.push({ temp, water, light }))));
const FAC = { temp: { low: 0.3, mid: 1, high: 0.35 }, water: { low: 0.25, mid: 1, high: 0.3 }, light: { low: 0.4, mid: 1, high: 0.75 } };
const MID = { temp: 'mid', water: 'mid', light: 'mid' };
const grow = (c, weeks) => { let s = M.start(); for (let i = 0; i < weeks; i++) s = M.step(s, c); return s; };
const perms = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).map((p) => [x].concat(p))));

/* ================= 1. structure ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-growth');
  assert.equal(typeof W, 'function', 'widget registered');
  assert.equal(steps.explore.widget, 'b7-growth/nursery');
  assert.ok(blocks.length <= 14, 'at most 14 blocks in step 3');
  assert.equal(blocks[0].type, 'chain');
  same(chains.map((c) => c.items.length), [4, 4, 3, 5, 4]);
  assert.equal(checks.length, 3);
  same(blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['myth', 'myth', 'myth', 'myth', 'model', 'warning']);
  assert.equal(practice.length, 8);   // 7 + b7-gro-whatif-bamboo-mark (nguồn mở đợt 3)
  assert.equal(apply.filter((x) => x.type !== 'open').length, 5);   // 4 + b7-gro-apply-tilapia-cold
  assert.ok(apply.length <= 6, 'at most one own-words question added');
  assert.equal(kp.length, 6);
  assert.ok(steps.summary.links.some((l) => l.lesson === 'b7-photosynthesis'), 'summary links to photosynthesis');
  assert.ok(KL.nodeOrder.includes('b7-photosynthesis'));
});

test('manifest: grade 7 biology', () => {
  const n = KL.nodes['b7-growth'];
  assert.ok(n, 'in the manifest');
  assert.equal(n.grade, 7);
  assert.ok(KL.nodeOrder.includes('b7-growth'));
});

test('ids are unique: questions, explore tasks, review cards', () => {
  const qids = [].concat(checks, practice, apply).map((x) => x.id);
  assert.equal(new Set(qids).size, qids.length, 'question ids');
  qids.forEach((id) => assert.ok(id && typeof id === 'string'));
  const tids = steps.explore.tasks.map((t) => t.id);
  assert.equal(new Set(tids).size, tids.length, 'task ids');
  same(tids, ['ribbon', 'flower', 'limit', 'cycle', 'cycle2']);
  const cids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cids).size, cids.length, 'card ids');
  assert.equal(cids.length, 9);
});

test('terms exist in both languages', () => {
  const en = lesson.terms.map((t) => t.en.toLowerCase());
  ['meristem', 'growth', 'development'].forEach((w) => assert.ok(en.some((e) => e.includes(w)), 'term ' + w));
  lesson.terms.forEach((t) => { assert.ok(t.vi.trim().length > 0 && t.en.trim().length > 0); });
});

test('every {vi,en} pair is non-empty, `en` has no Vietnamese letters, and decimals follow each language', () => {
  let pairs = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      pairs++;
      assert.ok(o.vi.trim().length > 0, where + ' vi empty');
      assert.ok(o.en.trim().length > 0, where + ' en empty');
      assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
      assert.ok(!/\d\.\d/.test(o.vi), where + ' vi uses a decimal point: ' + o.vi);
      assert.ok(!/\d,\d/.test(o.en), where + ' en uses a decimal comma: ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(pairs > 100, 'many bilingual pairs: ' + pairs);
});

test('every figure has a bilingual alt and its vi/en texts come in pairs', () => {
  assert.ok(figures.length >= 30, 'figures: ' + figures.length);
  figures.forEach(({ where, fig }) => {
    assert.ok(fig.alt && fig.alt.vi.trim() && fig.alt.en.trim(), where + ' alt');
    assert.ok(fig.svg.startsWith('<svg') && fig.svg.endsWith('</svg>'), where + ' svg');
    assert.equal(textsVi(fig.svg).length, textsEn(fig.svg).length, where + ' vi/en text count');
    assert.ok(!textsEn(fig.svg).some((t) => VN.test(t)), where + ' en text has Vietnamese letters');
  });
});

/* ================= 2. the pure model ================= */
test('the model constants are the ones the lesson describes', () => {
  same(M.LEVELS, LEVELS);
  same(M.FACTOR, FAC);
  assert.equal(M.START_CM, 4);
  assert.equal(M.CM_PER_WEEK, 6);
  assert.equal(M.WEEKS, 6);
  assert.equal(M.FLOWER_CM, 20);
  assert.equal(M.POD_CM, 26);
  assert.equal(M.RIBBON_CM, 2);
  same(M.ANIMAL_IDS, ['butterfly', 'frog', 'mosquito', 'chicken']);
  same(Object.keys(M.ANIMALS), M.ANIMAL_IDS);
});

test('norm: defaults to "mid" and ignores unknown levels', () => {
  same(M.norm(), MID);
  same(M.norm({}), MID);
  same(M.norm({ temp: 'low', water: 'x', light: 5 }), { temp: 'low', water: 'mid', light: 'mid' });
  same(M.norm({ temp: 'high', water: 'high', light: 'low' }), { temp: 'high', water: 'high', light: 'low' });
});

test('every factor is best at the middle level and worse on both sides', () => {
  Object.keys(FAC).forEach((k) => {
    assert.equal(M.FACTOR[k].mid, 1);
    assert.ok(M.FACTOR[k].low < 1 && M.FACTOR[k].high < 1 && M.FACTOR[k].low > 0 && M.FACTOR[k].high > 0, k);
  });
});

test('growth = product of the three factors for all 27 combinations; 1 only when all are "mid"', () => {
  assert.equal(ALL.length, 27);
  ALL.forEach((c) => {
    const ref = Math.round(FAC.temp[c.temp] * FAC.water[c.water] * FAC.light[c.light] * 1000) / 1000;
    assert.equal(M.growth(c), ref, JSON.stringify(c));
    assert.ok(M.growth(c) > 0 && M.growth(c) <= 1);
    assert.equal(M.growth(c) === 1, c.temp === 'mid' && c.water === 'mid' && c.light === 'mid', 'growth 1 only when all mid: ' + JSON.stringify(c));
  });
  assert.equal(M.growth(), 1);
  assert.equal(M.growth({}), 1);
});

test('growth: a few known values, and changing one factor away from "mid" always lowers it', () => {
  assert.equal(M.growth({ temp: 'low' }), 0.3);
  assert.equal(M.growth({ water: 'high' }), 0.3);
  assert.equal(M.growth({ light: 'high' }), 0.75);
  assert.equal(M.growth({ light: 'low' }), 0.4);
  assert.equal(M.growth({ temp: 'low', water: 'low', light: 'low' }), 0.03);
  ALL.filter((c) => c.temp === 'mid').forEach((c) => {
    ['low', 'high'].forEach((t) => assert.ok(M.growth(Object.assign({}, c, { temp: t })) < M.growth(c)));
  });
});

test('status: fast >= .8, slow >= .3, else wilt; exactly the thresholds', () => {
  ALL.forEach((c) => {
    const g = M.growth(c);
    assert.equal(M.status(c), g >= 0.8 ? 'fast' : g >= 0.3 ? 'slow' : 'wilt', JSON.stringify(c));
  });
  assert.equal(M.status(MID), 'fast');
  assert.equal(M.status({ light: 'high' }), 'slow');      // .75
  assert.equal(M.status({ temp: 'low' }), 'slow');        // exactly .3
  assert.equal(M.status({ water: 'low' }), 'wilt');       // .25
  assert.equal(M.status({ temp: 'high', light: 'low' }), 'wilt');
  assert.equal(ALL.filter((c) => M.status(c) === 'fast').length, 1, 'only the all-mid state is fast');
});

test('heightGain: 6 cm x growth; with only the light too low the stem stretches to 6,9 cm', () => {
  ALL.forEach((c) => {
    const g = M.growth(c);
    const ref = c.light === 'low' ? Math.round(6 * Math.min(1.15, (1.15 / 0.4) * g) * 10) / 10 : Math.round(6 * g * 10) / 10;
    assert.equal(M.heightGain(c), ref, JSON.stringify(c));
    assert.ok(M.heightGain(c) >= 0 && M.heightGain(c) <= 6.9);
  });
  assert.equal(M.heightGain(MID), 6);
  assert.equal(M.heightGain({ light: 'low' }), 6.9);
  assert.ok(M.heightGain({ light: 'low' }) > M.heightGain(MID), 'dim light: longer than good light');
  assert.equal(M.growth({ light: 'low' }), 0.4, 'but growth stays .4');
  assert.equal(M.heightGain({ temp: 'low' }), 1.8);
  assert.equal(M.heightGain({ water: 'low' }), 1.5);
  assert.equal(M.heightGain({ water: 'high' }), 1.8);
  assert.equal(M.heightGain({ light: 'high' }), 4.5);
  // the stretch only helps when light is the only problem
  ALL.filter((c) => c.light === 'low' && (c.temp !== 'mid' || c.water !== 'mid')).forEach((c) => {
    assert.ok(M.heightGain(c) < 6, 'low light plus another problem: ' + JSON.stringify(c));
  });
});

test('start: 4 cm, week 0, mass 1, ribbon at 2 cm', () => {
  same(M.start(), { week: 0, height: 4, mass: 1, last: null, ribbon: 2 });
  assert.notEqual(M.start(), M.start(), 'a new object each time');
});

test('step: all "mid" gives 10/16/22/28/34/40 cm by week, then stops at 6 weeks', () => {
  let s = M.start();
  const seen = [];
  for (let w = 1; w <= 6; w++) { s = M.step(s, MID); seen.push(s.height); assert.equal(s.week, w); }
  same(seen, [10, 16, 22, 28, 34, 40]);
  const again = M.step(s, MID);
  assert.equal(again.week, 6);
  assert.equal(again.height, 40);
  assert.equal(again, s, 'past 6 weeks the state is returned unchanged');
  assert.equal(M.step(null, MID).height, 10, 'a missing state starts afresh');
  assert.equal(M.step(M.start()).height, 10, 'default conditions are all "mid"');
});

test('step: returns a new state, does not change the old one, and keeps mass = product of (1 + growth)', () => {
  const s0 = M.start();
  const s1 = M.step(s0, { temp: 'low' });
  assert.notEqual(s0, s1);
  same(s0, M.start());
  assert.equal(s1.height, 5.8);
  assert.equal(s1.mass, 1.3);
  same(s1.last, { temp: 'low', water: 'mid', light: 'mid' });
  const s2 = M.step(s1, MID);
  assert.equal(s2.mass, 2.6);
  assert.equal(s2.height, 11.8);
  ALL.forEach((c) => {
    let s = M.start(), mass = 1;
    for (let w = 1; w <= 6; w++) {
      s = M.step(s, c); mass *= 1 + M.growth(c);
      assert.equal(s.week, w);
      near(s.mass, mass, 'mass ' + JSON.stringify(c), 0.01 * w);
      assert.ok(s.height > (w === 1 ? 4 : 4), 'taller than the start');
    }
  });
});

test('the red ribbon stays at 2 cm whatever the conditions and weeks', () => {
  ALL.forEach((c) => {
    let s = M.start();
    for (let w = 0; w <= 7; w++) { assert.equal(s.ribbon, 2); s = M.step(s, c); }
  });
});

test('after 3 weeks: cold 9,4, short of water 8,5, flooded 9,4, dim light 24,7, all good 22 cm', () => {
  assert.equal(grow({ temp: 'low' }, 3).height, 9.4);
  assert.equal(grow({ water: 'low' }, 3).height, 8.5);
  assert.equal(grow({ water: 'high' }, 3).height, 9.4);
  assert.equal(grow({ light: 'low' }, 3).height, 24.7);
  assert.equal(grow(MID, 3).height, 22);
  assert.equal(grow({ temp: 'high' }, 3).height, 10.3);
  assert.equal(grow({ light: 'high' }, 3).height, 17.5);
});

test('stage: seedling < 10, leafy, flowering from 20, pods from 26 cm', () => {
  const at = (height, last) => ({ week: 1, height, mass: 1, last, ribbon: 2 });
  assert.equal(M.stage(M.start()), 'seedling');
  assert.equal(M.stage(at(9.9, MID)), 'seedling');
  assert.equal(M.stage(at(10, MID)), 'leafy');
  assert.equal(M.stage(at(19.9, MID)), 'leafy');
  assert.equal(M.stage(at(20, MID)), 'flowering');
  assert.equal(M.stage(at(25.9, MID)), 'flowering');
  assert.equal(M.stage(at(26, MID)), 'pods');
  assert.equal(M.stage(at(40, MID)), 'pods');
  assert.equal(M.stage(at(30, null)), 'pods', 'no conditions yet counts as fine');
  // wilting plants and dim light never flower or make pods
  assert.equal(M.stage(at(30, { temp: 'low', water: 'low', light: 'mid' })), 'leafy');
  assert.equal(M.stage(at(30, { temp: 'mid', water: 'mid', light: 'low' })), 'leafy');
  assert.equal(M.stage(at(22, { temp: 'mid', water: 'low', light: 'mid' })), 'leafy');
  // slow growth still develops once tall enough
  assert.equal(M.stage(at(22, { temp: 'mid', water: 'mid', light: 'high' })), 'flowering');
});

test('all "mid": seedling, leafy, flowering at week 3 (22 cm), pods at week 4 (28 cm)', () => {
  const names = [];
  let s = M.start();
  names.push(M.stage(s));
  for (let w = 1; w <= 6; w++) { s = M.step(s, MID); names.push(M.stage(s)); }
  same(names, ['seedling', 'leafy', 'leafy', 'flowering', 'pods', 'pods', 'pods']);
});

test('dim light: the plant grows tall (45,4 cm at week 6) but never flowers', () => {
  let s = M.start();
  const heights = [];
  for (let w = 1; w <= 6; w++) {
    s = M.step(s, { light: 'low' });
    heights.push(s.height);
    assert.ok(['leafy'].includes(M.stage(s)), 'week ' + w + ' ' + M.stage(s));
  }
  same(heights, [10.9, 17.8, 24.7, 31.6, 38.5, 45.4]);
  assert.ok(heights[5] > 40, 'taller than the healthy plant');
});

test('a wilting plant never flowers within 6 weeks; no combination but "mid" flowers early', () => {
  ALL.forEach((c) => {
    const s = grow(c, 6);
    if (M.status(c) === 'wilt' || c.light === 'low') assert.ok(['seedling', 'leafy'].includes(M.stage(s)), JSON.stringify(c));
    if (M.growth(c) <= 0.35) assert.ok(s.height < 20 || c.light === 'low', 'slow plants stay small ' + JSON.stringify(c));
  });
  assert.equal(M.stage(grow(MID, 6)), 'pods');
});

test('describe: bilingual, names every problem, mentions the ribbon only after a week', () => {
  ALL.forEach((c) => {
    const d = M.describe(c);
    assert.ok(d.vi.trim() && d.en.trim(), JSON.stringify(c));
    assert.ok(!VN.test(d.en), 'en: ' + d.en);
    assert.ok(!/ribbon/.test(d.en) && !/Dây đỏ/.test(d.vi), 'no ribbon text without a state');
    const withState = M.describe(c, grow(c, 1));
    assert.ok(/ribbon/.test(withState.en) && /Dây đỏ/.test(withState.vi), 'ribbon text after week 1');
    assert.ok(/2 cm/.test(withState.en) && /2 cm/.test(withState.vi));
    // one reason sentence per factor that is not "mid"
    const bad = ['temp', 'water', 'light'].filter((k) => c[k] !== 'mid').length;
    const sentences = d.en.split(/(?<=[.:])\s+/).length;
    assert.ok(sentences >= 1 + bad - 1, 'reasons given for ' + JSON.stringify(c));
  });
  assert.ok(/fast/.test(M.describe(MID).en));
  assert.ok(/just right/.test(M.describe(MID).en));
  assert.ok(/cold/i.test(M.describe({ temp: 'low' }).en));
  assert.ok(/hot/i.test(M.describe({ temp: 'high' }).en));
  assert.ok(/little water/i.test(M.describe({ water: 'low' }).en));
  assert.ok(/flooded/i.test(M.describe({ water: 'high' }).en));
  assert.ok(/stretches/i.test(M.describe({ light: 'low' }).en));
  assert.ok(/Harsh sun/i.test(M.describe({ light: 'high' }).en));
  assert.ok(/wilting/i.test(M.describe({ water: 'low' }).en), 'wilt head');
  assert.ok(/slowly/i.test(M.describe({ light: 'high' }).en), 'slow head');
  assert.ok(!/fast/.test(M.describe({ water: 'high' }).en));
});

/* ================= 3. life cycles ================= */
const STAGE_IDS = {
  butterfly: ['bf-egg', 'bf-larva', 'bf-pupa', 'bf-adult'],
  frog: ['fr-egg', 'fr-tadpole', 'fr-froglet', 'fr-adult'],
  mosquito: ['mq-egg', 'mq-larva', 'mq-pupa', 'mq-adult'],
  chicken: ['ck-egg', 'ck-hatch', 'ck-chick', 'ck-adult']
};

test('lifeCycle: the four stages of each animal, in order, bilingual', () => {
  Object.keys(STAGE_IDS).forEach((a) => {
    const lc = M.lifeCycle(a);
    same(lc.map((s) => s.id), STAGE_IDS[a], a);
    lc.forEach((s) => { assert.ok(s.name.vi.trim() && s.name.en.trim(), s.id); assert.ok(!VN.test(s.name.en)); });
    assert.ok(M.ANIMALS[a].name.vi && M.ANIMALS[a].name.en);
    assert.ok(M.ANIMALS[a].done.vi && M.ANIMALS[a].done.en);
  });
  assert.equal(M.lifeCycle('dragon'), null);
  assert.equal(M.lifeCycle(), null);
  assert.ok(/egg/i.test(M.lifeCycle('butterfly')[0].name.en));
  assert.ok(/pupa/i.test(M.lifeCycle('butterfly')[2].name.en));
  assert.ok(/tadpole/i.test(M.lifeCycle('frog')[1].name.en));
  assert.ok(/wriggler/i.test(M.lifeCycle('mosquito')[1].name.en));
  assert.ok(/tumbler/i.test(M.lifeCycle('mosquito')[2].name.en));
  assert.ok(/adult/i.test(M.lifeCycle('chicken')[3].name.en));
});

test('animalOf: maps each stage id to its animal, otherwise null', () => {
  Object.keys(STAGE_IDS).forEach((a) => STAGE_IDS[a].forEach((id) => assert.equal(M.animalOf(id), a, id)));
  assert.equal(M.animalOf('xx-egg'), null);
  assert.equal(M.animalOf(), null);
});

test('isOrdered: true only for the full cycle in order from the egg (all 24 permutations of each animal)', () => {
  Object.keys(STAGE_IDS).forEach((a) => {
    const ids = STAGE_IDS[a];
    const ps = perms(ids);
    assert.equal(ps.length, 24);
    let okCount = 0;
    ps.forEach((p) => {
      const ok = M.isOrdered(p);
      if (ok) okCount++;
      assert.equal(ok, p.every((id, i) => id === ids[i]), a + ' ' + p.join());
      assert.equal(M.isOrdered(p.map((id) => ({ id }))), ok, 'objects behave like ids');
    });
    assert.equal(okCount, 1, a + ' exactly one order');
    assert.equal(M.isOrdered(M.lifeCycle(a)), true, 'lifeCycle() output is ordered');
    assert.equal(M.isOrdered(ids.slice(0, 3)), false, 'incomplete');
    assert.equal(M.isOrdered(ids.concat(ids[0])), false, 'too long');
    assert.equal(M.isOrdered(ids.slice(1)), false, 'does not start at the egg');
  });
  assert.equal(M.isOrdered([]), false);
  assert.equal(M.isOrdered(), false);
  assert.equal(M.isOrdered('bf-egg'), false);
  assert.equal(M.isOrdered(['zz', 'yy']), false);
  assert.equal(M.isOrdered(['bf-egg', 'fr-tadpole', 'bf-pupa', 'bf-adult']), false, 'stages of two animals');
  assert.equal(M.isOrdered([null, 'bf-larva']), false);
});

test('checkPick: right stage next is ok, done after the last one, wrong picks explain', () => {
  Object.keys(STAGE_IDS).forEach((a) => {
    const ids = STAGE_IDS[a];
    for (let placed = 0; placed < 4; placed++) {
      ids.forEach((id, k) => {
        const r = M.checkPick(a, placed, id);
        assert.equal(r.ok, k === placed, a + ' placed ' + placed + ' pick ' + id);
        assert.ok(r.text.vi.trim() && r.text.en.trim());
        if (r.ok) assert.equal(r.done, placed === 3, 'done only after the last stage');
        else {
          assert.equal(r.done, undefined);
          if (placed === 0) assert.ok(/egg/i.test(r.text.en), 'starts from the egg');
          else assert.ok(r.text.en.includes(M.lifeCycle(a)[placed - 1].name.en), 'names the previous stage');
        }
      });
    }
    assert.deepStrictEqual(M.checkPick(a, 3, ids[3]).text, M.ANIMALS[a].done, 'finishing shows the summary');
    assert.equal(M.checkPick(a, 4, ids[0]).ok, false, 'nothing is left to place');
  });
  assert.equal(M.checkPick('dragon', 0, 'x').ok, false);
  assert.equal(M.checkPick('frog', 0, 'bf-egg').ok, false, 'a stage of another animal');
});

/* ================= 4. drawings ================= */
test('the all-good plant: ribbon stays 2 cm above the soil at every week while the tip rises', () => {
  let tipPrev = Infinity;
  for (let w = 0; w <= 6; w++) {
    const svg = D.plantFor(grow(MID, w), 100, 300, 5);
    const r = ribbons(svg);
    assert.equal(r.length, 1, 'one ribbon, week ' + w);
    assert.equal(r[0].y, 300 - 2 * 5, 'ribbon 10 px above the soil at week ' + w);
    assert.equal(r[0].x, 100);
    const st = stemsOf(svg);
    assert.equal(st.length, 1);
    near(cmOf(st[0], 5), M.start().height + 6 * w, 'stem cm, week ' + w, 0.05);
    assert.ok(st[0].ty < tipPrev, 'tip rises');
    tipPrev = st[0].ty;
  }
});

test('the ribbon is at 2 cm for every one of the 27 conditions and 6 weeks', () => {
  ALL.forEach((c) => {
    for (let w = 1; w <= 6; w++) {
      const r = ribbons(D.plantFor(grow(c, w), 50, 200, 6));
      assert.equal(r.length, 1);
      assert.equal(r[0].y, 200 - 12);
    }
  });
});

test('plantFor: flowers only from 20 cm and pods only from 26 cm, in the picture', () => {
  const flowers = (s) => count(s, /fill="#f5f3ff"/g);
  const pods = (s) => count(s, /fill="#65a30d"/g);
  for (let w = 0; w <= 6; w++) {
    const st = grow(MID, w), svg = D.plantFor(st, 100, 300, 5);
    assert.equal(flowers(svg) > 0, st.height >= 20, 'flowers week ' + w);
    assert.equal(pods(svg) > 0, st.height >= 26, 'pods week ' + w);
  }
  const dim = D.plantFor(grow({ light: 'low' }, 4), 100, 300, 5);
  assert.equal(flowers(dim), 0, 'a stretched dim-light plant has no flowers');
  assert.equal(pods(dim), 0);
  assert.ok(stemsOf(dim)[0].pale, 'pale stem');
});

test('scene: draws something for all 27 states and 7 weeks', () => {
  ALL.forEach((c) => {
    for (let w = 0; w <= 6; w += 3) {
      const svg = D.scene(c, grow(c, w));
      assert.ok(svg.length > 500);
      assert.ok(ribbons(svg).length >= 1);
    }
  });
});

test('bean days figure: stems 2, 5, 9, 13 cm on days 1, 3, 5, 7 (measured, labels agree)', () => {
  const st = stemsOf(daysPic);
  assert.equal(st.length, 4);
  same(st.map((s) => Math.round(cmOf(s, 10) * 10) / 10), [2, 5, 9, 13]);
  assert.ok(st.every((s, i) => i === 0 || s.x > st[i - 1].x), 'left to right');
  same(textsEn(daysPic).filter((t) => /^\d+ cm$/.test(t) === false && /^Day/.test(t) === false), []);
  same(textsAll(daysPic).filter((t) => /cm$/.test(t)), ['2 cm', '5 cm', '9 cm', '13 cm']);
  same(textsEn(daysPic), ['Day 1', 'Day 3', 'Day 5', 'Day 7']);
  same(textsVi(daysPic), ['Ngày 1', 'Ngày 3', 'Ngày 5', 'Ngày 7']);
});

test('after-3-weeks pots: cold 9,4 and mild 22 cm', () => {
  const st = stemsOf(tempPic);
  assert.equal(st.length, 2);
  near(cmOf(st[0], 7), 9.4, 'cold');
  near(cmOf(st[1], 7), 22, 'mild');
  assert.ok(st[0].x < st[1].x, 'cold on the left');
  same(textsEn(tempPic), ['cold', 'mild']);
  near(cmOf(st[0], 7), grow({ temp: 'low' }, 3).height, 'figure = model', 0.1);
  near(cmOf(st[1], 7), grow(MID, 3).height, 'figure = model', 0.1);
});

test('after-3-weeks pots: short of water 8,5 (wilting), just right 22, flooded 9,4', () => {
  const st = stemsOf(waterPic);
  assert.equal(st.length, 3);
  near(cmOf(st[0], 6), 8.5, 'dry');
  near(cmOf(st[1], 6), 22, 'just right');
  near(cmOf(st[2], 6), 9.4, 'flooded');
  assert.ok(Math.abs(st[0].tx - st[0].x) > 1, 'the dry plant leans (wilts)');
  assert.ok(Math.abs(st[1].tx - st[1].x) < 1 && Math.abs(st[2].tx - st[2].x) < 1, 'the others stand straight');
  same(textsEn(waterPic), ['too little', 'just right', 'flooded']);
});

test('after-3-weeks pots: dim light 24,7 cm (taller, pale) next to 22 cm in enough light', () => {
  const st = stemsOf(lightPic);
  assert.equal(st.length, 2);
  near(cmOf(st[0], 6), 24.7, 'dim');
  near(cmOf(st[1], 6), 22, 'enough');
  assert.ok(st[0].pale && !st[1].pale);
  assert.ok(cmOf(st[0], 6) > cmOf(st[1], 6), 'the dim plant is longer');
  assert.equal(count(lightPic, /fill="#f5f3ff"/g) > 0, true, 'the well-lit plant flowers');
  const flowersLeft = [...lightPic.matchAll(/fill="#f5f3ff"/g)].length;
  assert.ok(flowersLeft > 0);
  same(textsEn(lightPic), ['too dim', 'enough light']);
  // all flowers are on the right half (x > 200)
  [...lightPic.matchAll(/<g transform="translate\(([\d.]+) [\d.]+\) scale\([\d.]+\)"><circle[^>]*fill="#f5f3ff"/g)].forEach((r) => assert.ok(+r[1] > 200, 'flower at ' + r[1]));
});

test('the stunted/flowering comparison and the nutrient figure show two or three plants', () => {
  assert.equal(stemsOf(stuntedPic).length, 2);
  assert.equal(stemsOf(nutrientPic).length, 3);
  const n = stemsOf(nutrientPic);
  assert.ok(cmOf(n[1], 6) > cmOf(n[0], 6) && cmOf(n[1], 6) > cmOf(n[2], 6), 'just enough fertiliser is tallest');
  near(cmOf(n[1], 6), 22);
  same(textsEn(nutrientPic), ['no fertiliser', 'just enough', 'too much']);
  const s = stemsOf(stuntedPic);
  assert.ok(cmOf(s[0], 7) > cmOf(s[1], 7));
});

test('development figure: seedling, flowering plant, plant with pods', () => {
  assert.equal(stemsOf(stagesPic).length >= 3, true);
  assert.ok(count(stagesPic, /fill="#f5f3ff"/g) > 0, 'flowers shown');
  assert.ok(count(stagesPic, /fill="#65a30d"/g) > 0, 'pods shown');
  same(textsEn(stagesPic), ['sprouting', 'seedling', 'flowers', 'pods']);
});

test('nail figure: the nail stays 1 m above the ground while the tree grows from 3 m to 6 m', () => {
  [hookPic, nailPic].forEach((svg) => {
    const ground = +svg.match(/<path d="M12,(\d+) L388,\d+" stroke="#a8a29e"/)[1];
    const brackets = [...svg.matchAll(/<path d="M(\d+),(\d+) L(\d+),\2 L\3,(\d+) L\1,\4" fill="none"/g)].map((r) => ({ top: +r[2], bottom: +r[4] }));
    assert.ok(brackets.length >= 1);
    const oneM = brackets[0].bottom - brackets[0].top;
    assert.equal(brackets[0].bottom, ground, 'the 1 m bracket starts on the ground');
    const canopies = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="#4ade80"/g)].map((r) => ({ x: +r[1], top: +r[2] - +r[3] }));
    assert.equal(canopies.length, 2, 'two trees');
    const left = (ground - canopies[0].top) / oneM, right = (ground - canopies[1].top) / oneM;
    near(left, 3, 'young tree (m)', 0.3);
    near(right, 6, 'old tree (m)', 0.3);
    assert.ok(right / left > 1.8 && right / left < 2.2, 'the tree about doubles');
    const nails = [...svg.matchAll(/<rect x="[\d.]+" y="([\d.]+)" width="20" height="4" fill="#64748b"/g)].map((r) => ground - (+r[1] + 2));
    assert.ok(nails.length >= 1);
    nails.forEach((h) => near(h / oneM, 1, 'nail height in m', 0.05));
  });
  const nailTexts = textsEn(nailPic);
  assert.ok(nailTexts.includes('still 1 m') && nailTexts.includes('years later'));
  assert.deepEqual(textsAll(nailPic).filter((t) => /m$/.test(t) && /\d/.test(t)).sort(), ['1 m', 'vẫn 1 m', 'still 1 m'].sort());
  const nailsHook = [...nailPic.matchAll(/width="20" height="4" fill="#64748b"/g)].length;
  assert.equal(nailsHook, 2, 'a nail in each tree');
  assert.ok(textsAll(hookPic).includes('?'), 'the hook asks about the right tree');
  assert.equal([...hookPic.matchAll(/width="20" height="4" fill="#64748b"/g)].length, 1, 'the hook shows only the first nail');
});

test('tilapia graph: zero at 5,6 and 42 degrees, peak at 30, favourable range 23-37, labels agree', () => {
  const ticks = [...tiPic.matchAll(/<text(?: class="vi")? x="([\d.]+)" text-anchor="middle" fill="#[0-9a-f]{6}" font-weight="700" y="224" font-size="18">([\d,]+)<\/text>/g)]
    .map((r) => ({ x: +r[1], label: r[2] }));
  same(ticks.map((t) => t.label), ['5,6', '23', '30', '37', '42']);
  same(textsEn(tiPic).slice(0, 1), ['5.6']);
  const val = { '5,6': 5.6, 23: 23, 30: 30, 37: 37, 42: 42 };
  const slope = (ticks[4].x - ticks[0].x) / (42 - 5.6);
  ticks.forEach((t) => near(ticks[0].x + (val[t.label] - 5.6) * slope, t.x, 'tick ' + t.label, 0.2));
  const X = (c) => ticks[0].x + (c - 5.6) * slope;
  const axisY = +tiPic.match(/<path d="M34,(\d+) L386,\d+" stroke="#1e293b"/)[1];
  const curve = tiPic.match(/<path d="M([^"]+)" fill="none" stroke="#dc2626" stroke-width="4"/)[1].split(' L').map((p) => p.split(',').map(Number));
  assert.ok(curve.length > 30);
  near(curve[0][0], X(5.6), 'curve starts at 5,6', 0.2); near(curve[0][1], axisY, 'on the axis', 0.2);
  const last = curve[curve.length - 1];
  near(last[0], X(42), 'curve ends at 42', 0.2); near(last[1], axisY, 'on the axis', 0.2);
  const peak = curve.reduce((m, p) => (p[1] < m[1] ? p : m));
  near(peak[0], X(30), 'peak at 30', 0.2);
  // the curve rises up to 30 and falls after it; positive between 5,6 and 42
  curve.forEach((p, i) => { if (i > 0) assert.ok(curve[i][0] > curve[i - 1][0]); });
  curve.slice(1).forEach((p, i) => { if (p[0] <= peak[0]) assert.ok(p[1] <= curve[i][1] + 0.01, 'rising'); else assert.ok(p[1] >= curve[i][1] - 0.01, 'falling'); });
  curve.slice(1, -1).forEach((p) => assert.ok(p[1] < axisY, 'above zero inside the range'));
  const dot = tiPic.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="5" fill="#dc2626"/);
  near(+dot[1], X(30), 'optimum marker', 0.2); near(+dot[2], peak[1], 'at the top', 0.2);
  const band = tiPic.match(/<path d="M([\d.]+),234 L([\d.]+),234" stroke="#15803d"/);
  near(+band[1], X(23), 'favourable from 23', 0.2); near(+band[2], X(37), 'to 37', 0.2);
  same(textsEn(tiPic).filter((t) => /optimum|favourable|growth/.test(t)), ['optimum', 'favourable range', 'growth']);
});

test('tilapia facts in text and question agree with the graph (5,6 / 42 / 23-37 / 30)', () => {
  const t = chains[3].items[0].text, alt = chains[3].items[0].alt;
  assert.ok(t.en.includes('30 °C') && t.en.includes('5.6 °C') && t.en.includes('42 °C'), t.en);
  assert.ok(t.vi.includes('30 °C') && t.vi.includes('5,6 °C') && t.vi.includes('42 °C'), t.vi);
  assert.ok(alt.en.includes('5.6') && alt.en.includes('42') && alt.en.includes('30'));
  assert.ok(alt.vi.includes('5,6'));
  assert.ok(/23 to 37 °C/.test(alt.en) && /23 đến 37 °C/.test(alt.vi), 'the favourable range 23-37 is named in the alt');
});

test('human figure: four stages, taller each time, relatively smaller heads', () => {
  const heads = [...humanPic.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="#fcd9b6"/g)].map((r) => ({ x: +r[1], cy: +r[2], r: +r[3] }));
  assert.equal(heads.length, 4);
  const feet = 196;
  const h = heads.map((p) => feet - (p.cy - p.r));
  h.forEach((v, i) => { if (i) assert.ok(v > h[i - 1], 'taller ' + i); });
  const ratio = heads.map((p, i) => (2 * p.r) / h[i]);
  ratio.forEach((v, i) => { if (i) assert.ok(v < ratio[i - 1], 'head ratio shrinks ' + i); });
  heads.forEach((p, i) => { if (i) assert.ok(p.x > heads[i - 1].x, 'left to right'); });
  same(textsEn(humanPic), ['baby', 'child', 'teenager', 'adult']);
});

test('kumquat figure: 12 fruits; garlic figure: 3 bulbs', () => {
  assert.equal(count(hormonePic, /<circle cx="[\d.]+" cy="[\d.]+" r="7" fill="#fb923c"/g), 12);
  assert.equal(count(hormonePic, /fill="#fafaf9" stroke="#a8a29e"/g), 3);
  assert.equal(count(hormonePic, /<path d="M\d+,\d+ C[^"]*Z" fill="#fafaf9"/g), 3);
  same(textsEn(hormonePic), ['stimulant: more fruit', 'inhibitor: no sprouting']);
  assert.ok(/12|many|lots/.test(chains[4].items[1].alt.en) && /three/.test(chains[4].items[1].alt.en));
});

test('life-cycle figures: four stage circles, four arrows, in the right order', () => {
  [[butterflyPic, 'butterfly'], [frogPic, 'frog'], [mosquitoPic, 'mosquito']].forEach(([svg, a]) => {
    assert.equal(count(svg, /r="44"|r="\d+(\.\d+)?" fill="#fff" stroke="#cbd5e1"/g) >= 4, true, a + ' stage circles');
    assert.equal(textsEn(svg).length, 4 + (a === 'mosquito' ? 1 : 0), a + ' labels');
  });
  same(textsEn(butterflyPic), ['egg', 'larva', 'pupa', 'butterfly']);
  same(textsEn(frogPic), ['eggs', 'tadpole', 'froglet', 'frog']);
  same(textsEn(mosquitoPic), ['eggs', 'wriggler', 'tumbler', 'mosquito', 'empty still water'].filter((t) => t !== 'empty still water').concat(['empty still water']));
  // four circular arrows (one per stage) and the labels run clockwise from the top
  [butterflyPic, frogPic].forEach((svg) => {
    const labels = [...svg.matchAll(/<text class="en" x="([\d.]+)" text-anchor="\w+"[^>]*y="([\d.]+)"/g)].map((r) => ({ x: +r[1], y: +r[2] }));
    assert.equal(labels.length, 4);
    assert.ok(labels[0].y < labels[1].y && labels[1].x > labels[0].x, 'egg on top, larva to the right');
    assert.ok(labels[2].y > labels[1].y && labels[3].x < labels[2].x, 'continues clockwise');
    assert.equal(count(svg, / A\d+,\d+ 0 0 1 /g), 4, 'four arc arrows');
  });
  assert.ok(/red cross|cut/i.test(chains[4].items[3].alt.en), 'the mosquito cycle is cut');
});

test('mosquito figure: the cut is on the wriggler-to-tumbler arrow', () => {
  const cross = [...mosquitoPic.matchAll(/<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)" [^>]*stroke="#dc2626"/g)];
  assert.ok(cross.length >= 1, 'a red cross');
  const c = cross[0], mx = (+c[1] + +c[3]) / 2, my = (+c[2] + +c[4]) / 2;
  // the cycle is centred at (190,170); 135 degrees from up, clockwise, is the lower right
  assert.ok(mx > 190 && my > 170, 'lower right quadrant: between the second and third stage');
});

/* ================= 5. questions ================= */
const singles = [].concat(steps.hook, checks, practice, apply).filter((x) => x.type === 'mcq' || x.options);

test('hook: the nail is still about 1 m up (option 0), the others are distractors', () => {
  const h = steps.hook;
  assert.equal(h.answer, 0);
  assert.equal(h.options.length, 4);
  assert.ok(/1 m/.test(h.options[0].text.en) && /Still/.test(h.options[0].text.en));
  assert.ok(/1 m/.test(h.options[0].text.vi));
  assert.ok(!/Still/.test(h.options[1].text.en) && /2 m/.test(h.options[1].text.en), 'the doubling distractor');
  assert.equal(new Set(h.options.map((o) => o.text.en)).size, 4, 'no duplicate options');
  assert.ok(/1 m/.test(h.reveal.en));
  assert.ok(h.scenario.en.includes('1 m') && h.scenario.vi.includes('1 m'));
});

test('every multiple-choice question: exactly one correct option, no duplicates, bilingual feedback', () => {
  const mcq = [].concat(checks, practice, apply).filter((x) => x.type === 'mcq');
  assert.ok(mcq.length >= 10);
  mcq.forEach((x) => {
    const right = x.options.filter((o) => o.correct);
    assert.equal(right.length, 1, x.id + ' one correct option');
    assert.ok(x.options.length >= 3 && x.options.length <= 4, x.id + ' options');
    const texts = x.options.map((o) => o.text.en);
    assert.equal(new Set(texts).size, texts.length, x.id + ' unique options');
    x.options.forEach((o) => { assert.ok(o.text.vi.trim() && o.text.en.trim(), x.id); assert.ok(o.feedback && o.feedback.vi.trim() && o.feedback.en.trim(), x.id + ' feedback'); });
    x.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(o.text.en, right[0].text.en, x.id + ' distractor equals the answer'));
    assert.ok(x.explain && x.explain.en.trim(), x.id + ' explain');
  });
});

test('c-develop / c-root-tip / c-mosquito: the keyed option is the biology the lesson teaches', () => {
  const key = (id) => q(id).options.find((o) => o.correct).text.en;
  assert.ok(/flowers/.test(key('c-develop')));
  assert.ok(/stops getting longer/.test(key('c-root-tip')));
  assert.ok(/Wrigglers/.test(key('c-mosquito')));
  // the mosquito answer is one of the three water stages of lifeCycle('mosquito')
  const water = M.lifeCycle('mosquito').slice(0, 3).map((s) => s.name.en.toLowerCase());
  assert.ok(water.some((n) => n.includes('wriggler')));
});

test('p-even-growth / p-cut-tip / p-flood / p-tilapia: keyed options', () => {
  const key = (id) => q(id).options.find((o) => o.correct).text.en;
  assert.ok(/only at the tip/.test(key('p-even-growth')));
  assert.ok(/stops rising/.test(key('p-cut-tip')));
  assert.ok(/Slow growth and yellow leaves/.test(key('p-flood')));
  assert.equal(key('p-tilapia'), 'About 30 °C');
  assert.equal(q('p-tilapia').options.find((o) => o.correct).text.vi, 'Khoảng 30 °C');
});

test('p-flood agrees with the model: flooding is slow growth, 30 % of the best', () => {
  assert.equal(M.growth({ water: 'high' }), 0.3);
  assert.equal(M.status({ water: 'high' }), 'slow');
  assert.ok(M.growth({ water: 'high' }) < M.growth(MID), 'flooding is worse than just right');
  const wrong = q('p-flood').options.find((o) => /Fastest/.test(o.text.en));
  assert.ok(wrong && /30 %/.test(wrong.feedback.en), 'feedback states 30 %');
  assert.ok(/30 %/.test(wrong.feedback.vi));
  assert.ok(/yellow/.test(M.describe({ water: 'high' }).en) && /oxygen/.test(M.describe({ water: 'high' }).en));
  assert.ok(/oxygen/.test(q('p-flood').options.find((o) => o.correct).text.en));
});

test('p-tilapia: the answer is the optimum on the graph; the option values include 40 (near 42) and 10', () => {
  const x = q('p-tilapia');
  assert.equal(svgOf(x.figure), tiPic, 'same graph as the lesson');
  const opts = x.options.map((o) => o.text.en);
  assert.ok(opts.includes('About 30 °C') && opts.includes('About 40 °C') && opts.includes('About 10 °C'));
  assert.ok(opts.some((o) => /no difference/.test(o)));
  assert.equal(x.options.filter((o) => o.correct).length, 1);
  // the distractor feedback uses the lethal point 42 from the figure
  assert.ok(/42/.test(x.options.find((o) => /40/.test(o.text.en)).feedback.en));
});

test('p-rate: (13 - 5) / (7 - 3) = 2 cm per day, the figure shows those heights, distractors 8 and 1,6', () => {
  const x = q('p-rate');
  assert.equal(x.type, 'numeric');
  assert.equal(x.answer, (13 - 5) / (7 - 3));
  assert.equal(x.answer, 2);
  assert.ok(x.tolerance > 0 && x.tolerance < 0.5);
  same(x.commonErrors.map((e) => e.value), [8, 1.6]);
  x.commonErrors.forEach((e) => { assert.notEqual(e.value, x.answer); assert.ok(Math.abs(e.value - x.answer) > x.tolerance); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.equal(svgOf(x.figure), daysPic, 'the same bean pots');
  // the numbers of the question are the heights of the figure
  const hs = stemsOf(daysPic).map((s) => Math.round(cmOf(s, 10)));
  assert.equal((hs[3] - hs[1]) / (7 - 3), x.answer);
  assert.equal(hs[3] - hs[1], 8, 'the 8 cm distractor is the whole growth');
  assert.equal((13 - 5) / (7 - 3 + 1), 1.6, 'the 1,6 distractor divides by 5 days');
  assert.ok(/\(13 − 5\)/.test(x.explain.en) && /2 cm/.test(x.explain.en));
  assert.ok(/13 cm/.test(x.prompt.en) && /5 cm/.test(x.prompt.en) && /day 7/.test(x.prompt.en) && /day 3/.test(x.prompt.en));
  assert.ok(/cm/.test(x.unit.en) && /cm/.test(x.unit.vi));
});

test('p-grow-or-develop: classification buckets agree with growth vs development', () => {
  const x = q('p-grow-or-develop');
  same(x.buckets.map((b) => b.id), ['growth', 'develop']);
  assert.equal(x.items.length, 6);
  assert.equal(x.items.filter((i) => i.bucket === 'growth').length, 3);
  assert.equal(x.items.filter((i) => i.bucket === 'develop').length, 3);
  x.items.forEach((i) => { assert.ok(['growth', 'develop'].includes(i.bucket)); assert.ok(i.feedback.vi && i.feedback.en && i.text.vi && i.text.en); });
  const by = (re) => x.items.find((i) => re.test(i.text.en)).bucket;
  assert.equal(by(/5 cm to 13 cm/), 'growth');
  assert.equal(by(/piglet/), 'growth');
  assert.equal(by(/trunk gets wider/), 'growth');
  assert.equal(by(/first flowers/), 'develop');
  assert.equal(by(/tadpole grows legs/), 'develop');
  assert.equal(by(/caterpillar turns into a pupa/), 'develop');
  // the 5 -> 13 cm example is on the bean figure (day 3 and day 7)
  const hs = stemsOf(daysPic).map((s) => Math.round(cmOf(s, 10)));
  assert.ok(hs.includes(5) && hs.includes(13));
  // a caterpillar-to-pupa step is a real step of the model's life cycle
  const bf = M.lifeCycle('butterfly').map((s) => s.id);
  assert.equal(bf.indexOf('bf-pupa') - bf.indexOf('bf-larva'), 1);
});

test('p-frog-order: the four items follow lifeCycle("frog")', () => {
  const x = q('p-frog-order');
  assert.equal(x.type, 'order');
  assert.equal(x.items.length, 4);
  const lc = M.lifeCycle('frog');
  const kw = [/egg/i, /tadpole/i, /froglet/i, /adult/i];
  x.items.forEach((it, i) => {
    assert.ok(kw[i].test(it.text.en), 'item ' + i + ': ' + it.text.en);
    assert.ok(kw[i].test(lc[i].name.en), 'stage ' + i + ': ' + lc[i].name.en);
    assert.ok(it.text.vi.trim());
  });
  assert.ok(M.isOrdered(lc.map((s, i) => ({ id: s.id, text: x.items[i].text.en }))), 'the keyed order is a full cycle');
  assert.ok(!M.isOrdered([lc[1], lc[0], lc[2], lc[3]]), 'a swap is not');
  assert.ok(x.wrongFeedback.vi && x.wrongFeedback.en && x.explain.en);
  assert.ok(/eggs/.test(x.wrongFeedback.en), 'starts from eggs');
});

test('numeric and classify and order questions carry feedback in both languages', () => {
  [].concat(checks, practice, apply).forEach((x) => {
    ['prompt'].forEach((k) => { assert.ok(x[k].vi.trim() && x[k].en.trim(), x.id + ' ' + k); });
    assert.ok(['mcq', 'classify', 'order', 'numeric', 'open'].includes(x.type), x.id + ' type ' + x.type);
    if (x.explain) assert.ok(x.explain.vi.trim() && x.explain.en.trim(), x.id + ' explain');
  });
});

test('apply questions: the keyed option matches the lesson (mosquito stages, forest, garlic inhibitor, sunlight)', () => {
  const key = (id) => q(id).options.find((o) => o.correct).text.en;
  assert.ok(/eggs/.test(key('a-still-water')) && /wrigglers/.test(key('a-still-water')));
  assert.ok(/grow tall/.test(key('a-forest')) && /widen/.test(key('a-forest')));
  assert.equal(key('a-garlic'), 'A growth inhibitor');
  assert.ok(/vitamin D/.test(key('a-sunbath')));
  // the still-water answer matches the three water stages of the mosquito cycle
  assert.ok(/Eggs, wrigglers and tumblers/.test(q('a-still-water').options.find((o) => o.correct).feedback.en));
  assert.equal(M.lifeCycle('mosquito').slice(0, 3).length, 3);
  // the stimulant distractor is the opposite of the inhibitor
  assert.ok(q('a-garlic').options.some((o) => /stimulant/.test(o.text.en) && !o.correct));
});

test('the "mosquito" check and the review card agree with the life cycle model', () => {
  const card = steps.review.cards.find((c) => c.id === 'mosquito');
  assert.ok(/wriggler/.test(card.front.en) && /still water/.test(card.back.en));
  const names = M.lifeCycle('mosquito').map((s) => s.name.en);
  assert.ok(names[1].includes('wriggler'));
});

/* ================= 6. explore tasks and review ================= */
test('explore: tasks are auto-checked and mention what the model does', () => {
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); assert.ok(t.text.vi.trim() && t.text.en.trim()); });
  const byId = (id) => steps.explore.tasks.find((t) => t.id === id).text.en;
  assert.ok(/2 weeks/.test(byId('ribbon')) && /ribbon/.test(byId('ribbon')));
  assert.ok(/flowers/.test(byId('flower')));
  assert.ok(/flooded|heat|sun/.test(byId('limit')));
  assert.ok(/butterfly/i.test(byId('cycle')));
  assert.ok(/frog, mosquito or chicken/.test(byId('cycle2')));
  // the three "limit" examples the child tries all give slow growth in the model
  assert.equal(M.status({ water: 'high' }), 'slow');
  assert.equal(M.status({ light: 'high' }), 'slow');
  assert.equal(M.status({ temp: 'high' }), 'slow');
  [{ water: 'high' }, { light: 'high' }, { temp: 'high' }].forEach((c) => assert.ok(M.growth(c) < 1));
});

test('review cards and key points are non-empty, bilingual, and link to the lesson numbers', () => {
  steps.review.cards.forEach((c) => {
    ['front', 'back'].forEach((k) => assert.ok(c[k].vi.trim() && c[k].en.trim(), c.id + ' ' + k));
  });
  const nail = steps.review.cards.find((c) => c.id === 'nail-myth');
  assert.ok(/nail/.test(nail.front.en));
  const meri = steps.review.cards.find((c) => c.id === 'meristems');
  assert.equal(svgOf(meri.figure), kp[2], 'the meristem card reuses the key-point figure');
  steps.summary.keyPoints.forEach((k) => { assert.ok(k.text.vi.trim() && k.text.en.trim()); assert.ok(k.alt.vi.trim() && k.alt.en.trim()); });
  assert.equal(kp[0], daysPic);
  assert.equal(kp[1], stagesPic);
  assert.equal(kp[3], butterflyPic);
  assert.equal(kp[4], waterPic);
  assert.equal(kp[5], mosquitoPic);
  assert.ok(/2, 5, 9, 13 cm/.test(steps.summary.keyPoints[0].alt.en));
});

test('the model note says the numbers are only an illustration, and the mission and warning exist', () => {
  const model = blocks.find((b) => b.type === 'callout' && b.kind === 'model');
  assert.ok(/model/.test(model.text.en) && /illustrat/.test(model.text.en));
  assert.ok(blocks.find((b) => b.kind === 'warning').text.en.includes('parent'));
  assert.ok(steps.apply.mission.en.includes('parent'));
});

test('lesson text numbers match the facts: 1 m, 3 weeks, 30 degrees, bean days', () => {
  const t = (i, j) => chains[i].items[j].text;
  assert.ok(/1 m/.test(t(1, 0).en) && /1 m/.test(t(1, 0).vi));
  assert.ok(/30 °C/.test(t(3, 0).en));
  assert.ok(/5\.6 °C/.test(t(3, 0).en) && /5,6 °C/.test(t(3, 0).vi));
  assert.ok(/42 °C/.test(t(3, 0).en));
  assert.ok(/2 cm, 5 cm, 9 cm, then 13 cm/.test(chains[0].items[0].alt.en));
  assert.ok(/1 m/.test(chains[1].items[0].alt.en) && /3 m/.test(steps.hook.figure.alt.en) && /6 m/.test(steps.hook.figure.alt.en));
});

/* ================= nguồn mở đợt 3 (11/12/2026, tự soạn theo picNail, picBamboo, picFish) ================= */
const big18 = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].every((f) => +f[1] >= 18);
test('nguồn mở đợt 3: bamboo paint mark -> farther from the lower node; the picture shows only the start', () => {
  assert.equal(lesson.version, 6);
  const ids = practice.map((x) => x.id);
  assert.equal(ids[ids.indexOf('p-even-growth') + 1], 'b7-gro-whatif-bamboo-mark');
  const x = q('b7-gro-whatif-bamboo-mark');
  assert.equal(x.kind, 'what-if');
  const right = x.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Farther away, because intercalary meristem above the node lengthens the internode');
  const s = x.figure.svg;
  const nodes = [...s.matchAll(/class="node" d="M66,(\d+)/g)].map((r) => +r[1]);
  const mark = +s.match(/class="mark" x="69" y="(\d+)" width="22" height="6"/)[1] + 3;
  assert.equal(nodes.length, 2);
  assert.equal(mark, (nodes[0] + nodes[1]) / 2, 'the paint mark is drawn halfway along the internode');
  const later = s.match(/class="later" x="284" y="(\d+)" width="22" height="(\d+)"/);
  const first = s.match(/<rect x="69" y="(\d+)" width="22" height="(\d+)" rx="4" fill="#86efac"/);
  assert.equal(+later[2], +first[2], 'the "weeks later" outline is the same length: the growth is not drawn');
  assert.equal(count(s, /class="mark"/g), 1, 'one paint mark only (none in the later outline)');
  assert.match(s, />\?</);
  assert.ok(big18(s));
});

test('nguồn mở đợt 3: tilapia pond at 5 °C is below the 5.6 °C limit of picFish; thermometer drawn to scale', () => {
  const ids = apply.map((x) => x.id);
  assert.equal(ids[ids.indexOf('a-sunbath') + 1], 'b7-gro-apply-tilapia-cold');
  assert.equal(ids[ids.length - 1], 'a-own', 'the own-words question stays last');
  const x = q('b7-gro-apply-tilapia-cold');
  assert.equal(x.kind, 'real-world');
  const right = x.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Harvest the fish, or cover and keep the pond warm beforehand');
  assert.ok(5 < 5.6, 'the forecast is under the lethal point');
  const s = x.figure.svg;
  // thermometer: 0 °C at y = 192, 15 px per °C
  const merc = +s.match(/class="mercury" x="345" y="([\d.]+)"/)[1];
  const limit = +s.match(/class="limit" d="M326,([\d.]+)/)[1];
  near(merc, 192 - 15 * 5, 'mercury at 5 °C', 1e-9);
  near(limit, 192 - 15 * 5.6, 'limit line at 5.6 °C', 0.05);
  assert.ok(merc > limit, 'the mercury stops below the limit line');
  assert.ok(textsVi(s).includes('Ngưỡng 5,6 °C') && textsVi(s).includes('Nước ao: 5 °C (minh hoạ)'));
  assert.match(s, />\?</);
  assert.doesNotMatch(s, /Thu hoạch|Harvest|che chắn|cover/i, 'the picture does not give the answer');
  assert.ok(big18(s));
});

test('b7-growth: version is 6 and all SVGs satisfy Rule 91 (viewBox<=400, font-size>=18, text fits box)', () => {
  assert.equal(lesson.version, 6);
  function checkSvg(svg, label) {
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb, label + ' has viewBox');
    const W = +vb[1];
    assert.ok(W <= 400, label + ' viewBox width ' + W + ' <= 400');
    const rects = [...svg.matchAll(/<rect[^>]*x="([\d.]+)"[^>]*y="([\d.]+)"[^>]*width="([\d.]+)"[^>]*height="([\d.]+)"[^>]*>/g)]
      .map((r) => ({ x: +r[1], y: +r[2], w: +r[3], h: +r[4] }))
      .filter((r) => r.w >= 40 && r.h >= 24 && r.w < W - 4);
    for (const m of svg.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1], inner = m[2];
      const fsMatch = attrs.match(/font-size="([\d.]+)"/);
      assert.ok(fsMatch && +fsMatch[1] >= 18, label + ' font-size >= 18: ' + m[0]);
      const fs = +fsMatch[1];
      const x = +(attrs.match(/x="([\d.]+)"/)?.[1] || 0);
      const y = +(attrs.match(/y="([\d.]+)"/)?.[1] || 0);
      const anc = attrs.match(/text-anchor="(\w+)"/)?.[1] || 'start';
      const lines = inner.includes('<tspan')
        ? [...inner.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((t) => t[1])
        : [inner];
      for (const line of lines) {
        const txt = line.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
        const est = txt.length * 0.55 * fs;
        const left = anc === 'middle' ? x - est / 2 : anc === 'end' ? x - est : x;
        const right = anc === 'middle' ? x + est / 2 : anc === 'end' ? x : x + est;
        assert.ok(left >= 0 && right <= W, label + ' text within viewBox: "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + ']');
        const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 10).sort((a, b) => a.w - b.w)[0];
        if (box) {
          assert.ok(est < box.w - 16, label + ' text fits box(' + box.w + '): "' + txt + '" est=' + est.toFixed(1));
        }
      }
    }
  }
  const seen = new Set();
  (function walk(o, w) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string' && !seen.has(o.svg)) { seen.add(o.svg); checkSvg(o.svg, w); }
    Object.keys(o).forEach((k) => walk(o[k], w + '.' + k));
  })(lesson.steps, 'steps');
  assert.ok(seen.size >= 4, 'checked multiple SVGs');
  // Negative self-test: overflowing label inside box must throw
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="100" height="60"/><text x="60" y="45" text-anchor="middle" font-size="18">Text Qua Dai Tran Khung</text></svg>', 'neg-test'));
});
