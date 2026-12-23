/* Stimulus-box model, drawings (read from the SVG strings), questions and structure for b7-responses.
 * Vietnamese wording is NOT checked (only non-empty). Blocks / figures are found by type, position, id or `en`. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, isPhoto } = require('./helpers');

const { KL } = load({ lessons: ['b7-responses'] });
const W = KL.widgets['b7-responses/stimulus-box'];
const M = W.model;
const D = M.draw;
const lesson = KL.lessons['b7-responses'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps || 0.15), (msg || '') + ' expected ' + b + ' got ' + a);
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0, where + ' bilingual'); };
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const WORDS = ['a', 'one', 'two', 'three', 'four', 'five'];

/* ---------- reading SVG strings ---------- */
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const count = (s, re) => (s.match(re) || []).length;
const sunsOf = (s) => [...s.matchAll(/<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="([\d.]+)" fill="#fbbf24"/g)].map((r) => ({ x: +r[1], y: +r[2], r: +r[3] }));
/* shoot stems: a quadratic path in the stem colour (green, or pale yellow in the dark): base = first point, tip = last point */
const stemsOf = (s) => [...s.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) Q(-?[\d.]+),(-?[\d.]+) (-?[\d.]+),(-?[\d.]+)" fill="none" stroke="(#4d7c0f|#d9d36a)" stroke-width="[46]" stroke-linecap="round"\/>/g)]
  .map((r) => ({ x: +r[1], y: +r[2], tx: +r[5], ty: +r[6], pale: r[7] === '#d9d36a' }));
/* the main root: a quadratic path in the root colour, width 7 */
const rootsOf = (s) => [...s.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) Q(-?[\d.]+),(-?[\d.]+) (-?[\d.]+),(-?[\d.]+)" fill="none" stroke="#d6b25e" stroke-width="7"/g)]
  .map((r) => ({ x: +r[1], y: +r[2], tx: +r[5], ty: +r[6] }));
const jarsOf = (s) => [...s.matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="26" height="58" rx="5" fill="#e0f2fe"/g)].map((r) => ({ x: +r[1] + 13, y: +r[2] }));
const stakesOf = (s) => [...s.matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="8" height="([\d.]+)" rx="3" fill="#a16207" stroke="#713f12"/g)].map((r) => ({ x: +r[1] + 4, top: +r[2] }));
const coilArcs = (s) => [...s.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) A8,3\.4 0 0 0 (-?[\d.]+),(-?[\d.]+)"/g)].map((r) => ({ cx: (+r[1] + +r[3]) / 2 }));
const ARROW = /d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+" fill="none" stroke="(#[0-9a-f]{3,6})" stroke-width="([\d.]+)"/g;
const arrowsOf = (s) => [...s.matchAll(ARROW)].map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4], color: r[5], w: +r[6] }));
const sgn = (v) => (Math.abs(v) < 0.05 ? 0 : v < 0 ? -1 : 1);
const textsEn = (s) => [...s.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const allText = (s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
/* groups with no nested group: <g transform="translate(x y) scale(s)">...</g> */
const flatGroups = (s) => [...s.matchAll(/<g transform="translate\((-?[\d.]+) (-?[\d.]+)\) scale\((-?[\d.]+)\)">((?:(?!<g)[\s\S])*?)<\/g>/g)].map((r) => ({ x: +r[1], y: +r[2], s: +r[3], inner: r[4] }));

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const hookPic = svgOf(steps.hook.figure);
const [lightPic, waterPic, tendrilPic, mimosaPic, definePic] = chains[0].items.map(svgOf);
const [hotPic, chicksPic, speedPic, rolePic] = chains[1].items.map(svgOf);
const [swallowPic, chickPeckPic, dogPic] = chains[2].items.map(svgOf);
const [trellisPic, lampPic, fishPic, habitPic] = chains[3].items.map(svgOf);
const rootsLeftPic = svgOf(checks.find((c) => c.id === 'c-roots-left').figure);
const mapPic = svgOf(steps.summary.figure);
const kp = steps.summary.keyPoints.map(svgOf);
const [kpDefine, kpTropisms, kpSpeed, kpChick, kpDog, kpTrellis] = kp;

const STATES = [];
M.LIGHTS.forEach((light) => M.WATERS.forEach((water) => M.SUPPORTS.forEach((support) => STATES.push({ light, water, support }))));
const DAYS = [0, 1, 2, 3, 4, 5];

/* ================= 1. structure ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-responses');
  assert.ok(KL.nodeOrder.includes('b7-responses'), 'listed in the manifest');
  assert.equal(typeof W, 'function', 'widget registered');
  same(chains.map((c) => c.items.length), [5, 4, 3, 4]);
  assert.equal(checks.length, 2);
  assert.equal(blocks.length <= 14, true, 'at most 14 blocks in step 3');
  assert.equal(blocks[0].type, 'text');
  same(blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['myth', 'myth', 'model', 'warning']);
  assert.equal(steps.explore.widget, 'b7-responses/stimulus-box');
  assert.equal(practice.length, 8);   // 7 + b7-res-whatif-water-both-sides (nguồn mở đợt 3)
  assert.equal(apply.length, 5, '4 authored + the own-words question');
  ['b7-photosynthesis'].forEach((id) => {
    assert.ok(steps.summary.links.some((l) => l.lesson === id), 'summary links to ' + id);
    assert.ok(KL.nodeOrder.includes(id), id + ' exists in the manifest');
  });
});

test('terms include the three tropisms and the two behaviour kinds (by en)', () => {
  const en = lesson.terms.map((t) => t.en);
  ['phototropism', 'hydrotropism', 'thigmotropism', 'tendril', 'stimulus', 'innate behaviour', 'learned behaviour'].forEach((w) => {
    assert.ok(en.some((e) => e.toLowerCase().includes(w)), 'term ' + w);
  });
  lesson.terms.forEach((t) => { assert.ok(t.vi.trim().length > 0 && t.en.trim().length > 0); });
});

test('ids are unique: questions, explore tasks, review cards', () => {
  const qids = [].concat(checks, practice, apply).map((q) => q.id);
  assert.equal(new Set(qids).size, qids.length, 'question ids');
  qids.forEach((id) => assert.ok(id && typeof id === 'string'));
  const tids = steps.explore.tasks.map((t) => t.id);
  assert.equal(new Set(tids).size, tids.length, 'task ids');
  const cids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cids).size, cids.length, 'card ids');
  assert.equal(cids.length, 8);
});

test('every {vi,en} pair of the lesson is non-empty and `en` has no Vietnamese letters', () => {
  let pairs = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      pairs++;
      assert.ok(o.vi.trim().length > 0, where + ' vi empty');
      assert.ok(o.en.trim().length > 0, where + ' en empty');
      assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(pairs > 150, 'found ' + pairs + ' bilingual pairs');
});

/* ================= 2. the pure model ================= */
test('norm: defaults and unknown values fall back', () => {
  same(M.norm(), { light: 'top', water: 'even', support: 'none' });
  same(M.norm({ light: 'bogus', water: 7, support: null }), { light: 'top', water: 'even', support: 'none' });
  same(M.norm({ light: 'left', water: 'right', support: 'left' }), { light: 'left', water: 'right', support: 'left' });
  assert.equal(M.DAYS, 5);
  same(M.LIGHTS.slice().sort(), ['left', 'none', 'right', 'top']);
  same(M.WATERS.slice().sort(), ['even', 'left', 'right']);
  same(M.SUPPORTS.slice().sort(), ['left', 'none', 'right']);
});

test('shootAngle: day 5 is +-35 degrees toward the light; top light or no light: straight', () => {
  const st = (light) => ({ light, water: 'even', support: 'none' });
  assert.equal(M.shootAngle(st('left'), 5), -35);
  assert.equal(M.shootAngle(st('right'), 5), 35);
  assert.equal(M.shootAngle(st('top'), 5) + 0, 0);
  assert.equal(M.shootAngle(st('none'), 5) + 0, 0);
  assert.equal(M.MAX_SHOOT, 35);
  DAYS.forEach((d) => assert.equal(M.shootAngle(st('top'), d) + 0 === 0 && M.shootAngle(st('none'), d) + 0 === 0, true));
  assert.equal(M.shootAngle(st('left'), 0) + 0, 0, 'day 0 is straight');
  assert.equal(M.shootAngle(M.norm(), 3) + 0, 0);
});

test('rootAngle: day 5 is +-30 degrees toward the water; even watering: straight down', () => {
  const st = (water) => ({ light: 'top', water, support: 'none' });
  assert.equal(M.rootAngle(st('left'), 5), -30);
  assert.equal(M.rootAngle(st('right'), 5), 30);
  assert.equal(M.rootAngle(st('even'), 5), 0);
  assert.equal(M.MAX_ROOT, 30);
  DAYS.forEach((d) => assert.equal(M.rootAngle(st('even'), d) + 0, 0));
  assert.equal(M.rootAngle(st('right'), 0) + 0, 0);
});

test('angles never shrink as the days pass (by |angle|), grow with the days and use the same sign', () => {
  STATES.forEach((st) => {
    let ps = 0, pr = 0;
    DAYS.forEach((d) => {
      const s = M.shootAngle(st, d), r = M.rootAngle(st, d);
      assert.ok(Math.abs(s) >= ps - 1e-9, 'shoot ' + JSON.stringify(st) + ' day ' + d);
      assert.ok(Math.abs(r) >= pr - 1e-9, 'root ' + JSON.stringify(st) + ' day ' + d);
      assert.ok(Math.abs(s) <= 35 && Math.abs(r) <= 30);
      if (d > 0) {
        assert.equal(sgn(s), sgn(M.shootAngle(st, 5)), 'shoot keeps its side');
        assert.equal(sgn(r), sgn(M.rootAngle(st, 5)), 'root keeps its side');
      }
      ps = Math.abs(s); pr = Math.abs(r);
    });
  });
  const st = { light: 'right', water: 'left', support: 'none' };
  assert.ok(M.shootAngle(st, 5) > M.shootAngle(st, 1), 'strictly more bent by day 5');
  assert.ok(Math.abs(M.rootAngle(st, 5)) > Math.abs(M.rootAngle(st, 1)));
});

test('shoot and root are independent: water does not move the shoot, light does not move the root', () => {
  M.LIGHTS.forEach((light) => {
    const ref = DAYS.map((d) => M.shootAngle({ light, water: 'even', support: 'none' }, d));
    M.WATERS.forEach((water) => M.SUPPORTS.forEach((support) => {
      same(DAYS.map((d) => M.shootAngle({ light, water, support }, d)), ref, 'shoot ' + light + ' ' + water + ' ' + support);
    }));
  });
  M.WATERS.forEach((water) => {
    const ref = DAYS.map((d) => M.rootAngle({ light: 'top', water, support: 'none' }, d));
    M.LIGHTS.forEach((light) => M.SUPPORTS.forEach((support) => {
      same(DAYS.map((d) => M.rootAngle({ light, water, support }, d)), ref, 'root ' + light + ' ' + water + ' ' + support);
    }));
  });
  /* the opposite-sides case from the practice question: light left, water right */
  const st = { light: 'left', water: 'right', support: 'none' };
  assert.ok(M.shootAngle(st, 5) < 0 && M.rootAngle(st, 5) > 0);
});

test('grow: shoot, root and tendril directions, pale only in the dark', () => {
  M.LIGHTS.forEach((light) => M.WATERS.forEach((water) => M.SUPPORTS.forEach((support) => {
    const g = M.grow({ light, water, support });
    assert.equal(g.shoot, light === 'left' ? 'left' : light === 'right' ? 'right' : 'up');
    assert.equal(g.root, water === 'left' ? 'left' : water === 'right' ? 'right' : 'down');
    assert.equal(g.tendril, support === 'none' ? 'free' : support);
    assert.equal(g.pale, light === 'none');
  })));
  same(M.grow(), { shoot: 'up', root: 'down', tendril: 'free', pale: false });
});

test('stemLength: 14 px a day, 18 in the dark; rootLength grows 11 a day', () => {
  DAYS.forEach((d) => {
    assert.equal(M.stemLength({ light: 'top' }, d), 36 + 14 * d);
    assert.equal(M.stemLength({ light: 'left' }, d), 36 + 14 * d);
    assert.equal(M.stemLength({ light: 'right' }, d), 36 + 14 * d);
    assert.equal(M.stemLength({ light: 'none' }, d), 36 + 18 * d);
    assert.equal(M.rootLength(d), 22 + 11 * d);
    if (d > 0) assert.ok(M.stemLength({ light: 'none' }, d) > M.stemLength({ light: 'top' }, d), 'taller in the dark on day ' + d);
  });
  assert.equal(M.stemLength({ light: 'none' }, 0), M.stemLength({ light: 'top' }, 0));
  M.SUPPORTS.forEach((support) => M.WATERS.forEach((water) => assert.equal(M.stemLength({ light: 'none', water, support }, 5), 126)));
});

test('days are clamped to 0..5 and rounded', () => {
  const st = { light: 'left', water: 'right', support: 'left' };
  assert.equal(M.shootAngle(st, 99), M.shootAngle(st, 5));
  assert.equal(M.shootAngle(st, -3) + 0, 0);
  assert.equal(M.rootAngle(st, 99), 30);
  assert.equal(M.shootAngle(st, undefined) + 0, 0);
  assert.equal(M.shootAngle(st, 2.6), M.shootAngle(st, 3));
  assert.equal(M.stemLength(st, 40), M.stemLength(st, 5));
  assert.equal(M.rootLength(-1), 22);
  assert.equal(M.tendril(st, 99), 'wrapped');
});

test('tendril: none before day 2, reaching on day 2, wrapped from day 3; no stake: free', () => {
  ['left', 'right'].forEach((support) => {
    const st = { light: 'top', water: 'even', support };
    same(DAYS.map((d) => M.tendril(st, d)), ['none', 'none', 'reaching', 'wrapped', 'wrapped', 'wrapped']);
  });
  same(DAYS.map((d) => M.tendril({ light: 'top', water: 'even', support: 'none' }, d)), ['none', 'none', 'free', 'free', 'free', 'free']);
  M.LIGHTS.forEach((light) => M.WATERS.forEach((water) => {
    assert.equal(M.tendril({ light, water, support: 'right' }, 4), 'wrapped', 'light and water do not matter');
  }));
});

test('tropism labels (en): phototropism, hydrotropism, thigmotropism', () => {
  assert.equal(M.tropism('light').en, 'phototropism');
  assert.equal(M.tropism('water').en, 'hydrotropism');
  assert.equal(M.tropism('support').en, 'thigmotropism');
  ['light', 'water', 'support'].forEach((k) => assert.ok(M.tropism(k).vi.trim().length > 0));
  assert.equal(M.tropism('nothing'), null);
  assert.equal(M.tropism(), null);
});

test('describe: both languages for every state and day, names the tropism that is acting', () => {
  STATES.forEach((st) => DAYS.forEach((d) => {
    const m = M.describe(st, d);
    assert.ok(m.vi.trim().length > 0 && m.en.trim().length > 0, JSON.stringify(st) + d);
    assert.ok(!/undefined|NaN|\[object/.test(m.vi + m.en));
    assert.ok(!VN.test(m.en), 'en has no Vietnamese letters');
    assert.ok(m.en.includes('Day ' + d), 'day number');
    if (d === 0) return;
    assert.equal(/phototropism/.test(m.en), st.light === 'left' || st.light === 'right', 'phototropism ' + JSON.stringify(st) + d);
    assert.equal(/hydrotropism/.test(m.en), st.water !== 'even', 'hydrotropism ' + JSON.stringify(st) + d);
    assert.equal(/thigmotropism/.test(m.en), M.tendril(st, d) === 'wrapped', 'thigmotropism ' + JSON.stringify(st) + d);
    if (st.light === 'left') assert.match(m.en, /left/);
    if (st.light === 'right') assert.match(m.en, /right/);
  }));
  assert.match(M.describe({ light: 'none' }, 3).en, /dark/);
  assert.equal(M.describe({}, 0).en.includes('phototropism'), false);
  assert.notEqual(M.describe({ light: 'left' }, 0).vi, M.describe({ light: 'left' }, 4).vi);
});

/* ================= 3. behaviour cards ================= */
const INNATE = { 'chick-peck': /chick/i, 'spider-web': /spider/i, 'turtle-sea': /turtle/i, 'bee-comb': /bee/i };
const LEARNED = { 'dog-sit': /dog/i, 'fish-clap': /fish/i, 'parrot-talk': /parrot/i, 'red-light': /red light/i };

test('BEHAVIOURS: 8 cards, 4 innate and 4 learned, found by id and en', () => {
  assert.equal(M.BEHAVIOURS.length, 8);
  assert.equal(new Set(M.BEHAVIOURS.map((b) => b.id)).size, 8);
  same(M.BEHAVIOURS.filter((b) => b.kind === 'innate').map((b) => b.id).sort(), Object.keys(INNATE).sort());
  same(M.BEHAVIOURS.filter((b) => b.kind === 'learned').map((b) => b.id).sort(), Object.keys(LEARNED).sort());
  Object.entries(Object.assign({}, INNATE, LEARNED)).forEach(([id, re]) => {
    const b = M.behaviour(id);
    assert.ok(b, id);
    assert.match(b.label.en, re, id + ' label');
    bi(b.label, id + ' label'); bi(b.why, id + ' why');
    assert.ok(!VN.test(b.label.en + b.why.en), id + ' en has no Vietnamese letters');
  });
  assert.equal(M.behaviour('nope'), null);
});

test('classifyBehaviour and check: right answer is ok, wrong answer is not, with bilingual feedback', () => {
  Object.keys(INNATE).forEach((id) => assert.equal(M.classifyBehaviour(id), 'innate', id));
  Object.keys(LEARNED).forEach((id) => assert.equal(M.classifyBehaviour(id), 'learned', id));
  assert.equal(M.classifyBehaviour('nope'), null);
  M.BEHAVIOURS.forEach((b) => {
    const other = b.kind === 'innate' ? 'learned' : 'innate';
    const yes = M.check(b.id, b.kind), no = M.check(b.id, other);
    assert.equal(yes.ok, true, b.id + ' right');
    assert.equal(no.ok, false, b.id + ' wrong');
    bi(yes.text, b.id + ' right text'); bi(no.text, b.id + ' wrong text');
    assert.ok(!/undefined/.test(yes.text.en + no.text.en));
    assert.notEqual(yes.text.en, no.text.en);
    assert.equal(M.check(b.id, 'something else').ok, false, 'nonsense answer is wrong');
    assert.equal(M.check(b.id, undefined).ok, false);
  });
  const missing = M.check('nope', 'innate');
  assert.equal(missing.ok, false);
  bi(missing.text, 'unknown card');
});

test('every behaviour card has a picture with no bad numbers, in D.ICON', () => {
  assert.equal(Object.keys(D.ICON).length, 8);
  M.BEHAVIOURS.forEach((b) => {
    assert.equal(typeof D.ICON[b.id], 'function', b.id);
    const s = D.ICON[b.id]();
    assert.ok(s.length > 200, b.id + ' draws something');
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), b.id + ' has a bad number');
    assert.equal(count(s, /<g[ >]/g), count(s, /<\/g>/g), b.id + ' <g> balanced');
    assert.equal(count(s, /<text[ >]/g), count(s, /<\/text>/g));
    const wrapped = D.icon(b.id, 10, 20, 0.5);
    assert.match(wrapped, /^<g transform="translate\(10 20\) scale\(0\.5\)">/);
  });
  assert.ok(!/<text/.test(D.ICON['dog-sit'](true)), 'dog without a speech bubble has no text');
  assert.ok(/<text/.test(D.ICON['dog-sit']()), 'dog with a speech bubble');
  assert.match(textsEn(D.ICON['dog-sit']()).join(' '), /Sit/);
  assert.match(textsEn(D.ICON['parrot-talk']()).join(' '), /Hello/);
});

test('behaviour pictures show what the card says: 1 chick + shell, 1 spider web, 2 turtles to the sea, 7 comb cells, 3 fish', () => {
  const chick = D.ICON['chick-peck']();
  assert.equal(count(chick, /rx="30" ry="25"/g), 1, 'one chick');
  assert.equal(count(chick, /rx="5" ry="3\.2"/g), 4, 'four grains');
  assert.equal(count(chick, /fill="#fffbeb"/g), 1, 'an eggshell');
  assert.equal(count(D.ICON['spider-web'](), /<line [^>]*stroke="#94a3b8" stroke-width="1\.8"/g), 9, '8 spokes and the thread');
  const sea = D.ICON['turtle-sea']();
  assert.equal(count(sea, /rx="22" ry="17"/g), 2, 'two turtles');
  const arrows = arrowsOf(sea);
  assert.equal(arrows.length, 2);
  arrows.forEach((a) => assert.ok(a.x2 > a.x1 && a.x2 > 200, 'arrow runs right, toward the sea (right half)'));
  assert.equal(count(D.ICON['bee-comb'](), /<path d="M[^"]*Z" fill="#fcd34d"/g), 7, 'seven six-sided cells');
  D.ICON['bee-comb']().match(/<path d="M[^"]*Z" fill="#fcd34d"/g).forEach((p) => assert.equal(count(p, / L/g), 5, 'six corners'));
  assert.equal(count(D.ICON['fish-clap'](), /rx="20" ry="11"/g), 3, 'three fish');
  assert.equal(count(D.ICON['red-light'](), /fill="#ef4444"/g), 1, 'one red lamp lit');
});

/* ================= 4. drawings built by the widget kit ================= */
test('scene: every light / water / stake / day draws cleanly and follows the model numbers', () => {
  STATES.forEach((st) => DAYS.forEach((d) => {
    const s = D.scene(st, d, { noBg: true });
    const tag = JSON.stringify(st) + ' day ' + d;
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), tag + ' bad number');
    assert.equal(count(s, /<g[ >]/g), count(s, /<\/g>/g), tag + ' <g> balanced');
    /* the bare scene leaves out the background rectangle */
    assert.equal(count(s, /<rect x="0" y="0" width="400" height="300"/g), 0);
    assert.equal(count(D.scene(st, d), /<rect x="0" y="0" width="400" height="300"/g), 1, 'background');
    /* the light */
    const suns = sunsOf(s);
    if (st.light === 'none') assert.equal(suns.length, 0, tag + ' no sun when off');
    else {
      assert.equal(suns.length, 1, tag + ' one sun');
      assert.equal(sgn(suns[0].x - 200), st.light === 'left' ? -1 : st.light === 'right' ? 1 : 0, tag + ' sun side');
    }
    assert.equal(sunsOf(D.scene(st, d, { noBg: true, noLight: true })).length, 0, 'noLight');
    /* the stem: tip at the length and angle the model gives */
    const stems = stemsOf(s);
    assert.equal(stems.length, 1, tag + ' one stem');
    const L = M.stemLength(st, d), a = M.shootAngle(st, d) * Math.PI / 180;
    near(stems[0].x, 200, tag + ' stem base x');
    near(stems[0].tx, 200 + (L / 2) * Math.sin(a), tag + ' stem tip x');
    near(stems[0].ty, stems[0].y - L / 2 - (L / 2) * Math.cos(a), tag + ' stem tip y');
    assert.equal(stems[0].pale, st.light === 'none', tag + ' pale in the dark');
    /* the main root */
    const roots = rootsOf(s);
    assert.equal(roots.length, 1, tag + ' one main root');
    const RL = M.rootLength(d), ra = M.rootAngle(st, d) * Math.PI / 180;
    near(roots[0].tx, 200 + (RL / 2) * Math.sin(ra), tag + ' root tip x');
    near(roots[0].ty, roots[0].y + RL / 2 + (RL / 2) * Math.cos(ra), tag + ' root tip y (grows down)');
    /* water jar and stake */
    const jars = jarsOf(s);
    assert.equal(jars.length, st.water === 'even' ? 0 : 1, tag + ' jar');
    if (jars.length) assert.equal(sgn(jars[0].x - 200), st.water === 'left' ? -1 : 1, tag + ' jar side');
    const stakes = stakesOf(s);
    assert.equal(stakes.length, st.support === 'none' ? 0 : 1, tag + ' stake');
    if (stakes.length) assert.equal(sgn(stakes[0].x - 200), st.support === 'left' ? -1 : 1, tag + ' stake side');
    /* the tendril coils round the stake only once it has wrapped */
    const arcs = coilArcs(s), td = M.tendril(st, d);
    assert.equal(arcs.length, td === 'wrapped' ? 8 : 0, tag + ' coil arcs');
    if (td === 'wrapped') arcs.forEach((c) => near(c.cx, stakes[0].x, tag + ' coils on the stake', 0.01));
    assert.equal(count(D.scene(st, d, { noBg: true, noTendril: true }), /A8,3\.4/g), 0, 'noTendril');
    /* the shoot is longer in the dark, in step with the model */
    if (st.light === 'none' && d > 0) {
      const lit = stemsOf(D.scene({ light: 'top', water: st.water, support: st.support }, d, { noBg: true }))[0];
      assert.ok(stems[0].y - stems[0].ty > lit.y - lit.ty, tag + ' taller than a lit plant');
    }
  }));
});

test('plant(): a shoot bending left puts the tip left of the base, a root bending left puts the tip left', () => {
  const left = D.plant({ x: 200, y: 100, len: 60, angle: -30, rootLen: 50, rootAngle: -30 });
  const right = D.plant({ x: 200, y: 100, len: 60, angle: 30, rootLen: 50, rootAngle: 30 });
  assert.ok(left.tip.x < 200 && left.rootTip.x < 200);
  assert.ok(right.tip.x > 200 && right.rootTip.x > 200);
  assert.ok(left.tip.y < 100 && left.rootTip.y > 100, 'shoot goes up, root goes down');
  near(left.tip.x + right.tip.x, 400, 'mirror images', 1e-9);
  assert.ok(!/NaN/.test(left.stem + left.roots + right.stem + right.roots));
});

/* ================= 5. lesson figures ================= */
test('every figure: viewBox, no NaN, balanced text and groups, alt in both languages, en without Vietnamese letters', () => {
  assert.equal(figures.length, 42, 'found ' + figures.length + ' figures');   // 36 drawn + 6 AI pictures (tools/anh-ai.js)
  assert.equal(figures.filter(({ fig }) => isPhoto(fig.svg)).length, 6);
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    if (isPhoto(s)) { assert.ok(fig.alt && fig.alt.vi.trim().length > 0 && fig.alt.en.trim().length > 0, where + ' photo alt'); return; }   // photos: tests/lesson-images.test.js
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, where);
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), where + ' has a bad number');
    assert.equal(count(s, /<text[ >]/g), count(s, /<\/text>/g), where + ' <text> balanced');
    assert.equal(count(s, /<g[ >]/g), count(s, /<\/g>/g), where + ' <g> balanced');
    assert.equal(count(s, /<svg[ >]/g), count(s, /<\/svg>/g), where + ' <svg> balanced');
    assert.ok(fig.alt && fig.alt.vi.trim().length > 0 && fig.alt.en.trim().length > 0, where + ' alt');
    assert.ok(!VN.test(fig.alt.en), where + ' alt en has Vietnamese letters');
    textsEn(s).forEach((t) => assert.ok(!VN.test(t), where + ' en label has Vietnamese letters: ' + t));
    assert.equal(textsEn(s).length, count(s, /<text class="vi"/g), where + ' every label has both languages');
  });
  /* the figures used twice are the same drawings (a pair is skipped only where one copy was replaced by an AI picture) */
  const sameDrawing = (a, b, msg) => { if (!isPhoto(a) && !isPhoto(b)) assert.equal(a, b, msg); };
  sameDrawing(kpDefine, definePic);
  sameDrawing(kpSpeed, speedPic);
  sameDrawing(kpChick, chickPeckPic);
  sameDrawing(kpDog, dogPic);
  sameDrawing(kpTrellis, trellisPic);
  sameDrawing(svgOf(steps.apply.figure), lampPic, 'apply figure is the light-trap picture');
});

test('hook picture: a window with one sun on the left, a young plant growing straight, a question mark', () => {
  assert.equal(sunsOf(hookPic).length, 1);
  assert.ok(sunsOf(hookPic)[0].x < 100, 'the window is on the left');
  const stems = stemsOf(hookPic);
  assert.equal(stems.length, 1);
  assert.equal(sgn(stems[0].tx - stems[0].x), 0, 'the plant is straight');
  assert.ok(allText(hookPic).includes('?'), 'question mark');
  assert.ok(arrowsOf(hookPic).length >= 2 && arrowsOf(hookPic).every((a) => a.x2 > a.x1), 'light rays travel from the window to the plant');
  assert.match(steps.hook.scenario.en, /left/i, 'scenario puts the window on the left');
});

test('hook question: the answer is the shoot bending toward the window', () => {
  assert.equal(steps.hook.options.length, 4);
  assert.ok(steps.hook.answer >= 0 && steps.hook.answer < 4);
  assert.match(steps.hook.options[steps.hook.answer].text.en, /toward the window/);
  steps.hook.options.forEach((o, i) => bi(o.text, 'hook option ' + i));
  steps.hook.options.forEach((o, i) => { if (i !== steps.hook.answer) assert.ok(!/toward the window/.test(o.text.en), 'only one option says toward'); });
  bi(steps.hook.prompt, 'hook prompt'); bi(steps.hook.reveal, 'hook reveal'); bi(steps.hook.scenario, 'hook scenario');
  assert.match(steps.hook.reveal.en, /phototropism/);
  /* the model agrees: light on the left, even water */
  assert.ok(M.shootAngle({ light: 'left', water: 'even', support: 'none' }, 5) < 0);
});

test('light picture: sun on the left, shoot bent 35 degrees to the left on day 5, drawn by the model', () => {
  const stems = stemsOf(lightPic);
  assert.equal(stems.length, 1);
  assert.equal(sunsOf(lightPic).length, 1);
  assert.ok(sunsOf(lightPic)[0].x < stems[0].x, 'sun left of the plant');
  assert.ok(stems[0].tx < stems[0].x, 'tip left of the base');
  const L = M.stemLength({ light: 'left' }, 5);
  near(stems[0].tx - stems[0].x, (L / 2) * Math.sin(-35 * Math.PI / 180), 'tip offset', 0.2);
  assert.ok(lightPic.includes(D.scene({ light: 'left', water: 'even', support: 'none' }, 5, { noBg: true, noTendril: true })), 'the scene is the model scene on day 5');
  assert.ok(allText(lightPic).some((t) => /5/.test(t)), 'labelled day 5');
  assert.ok(textsEn(lightPic).some((t) => /Day 5/.test(t)));
  assert.match(chains[0].items[0].text.en, /phototropism/);
});

test('water picture: even watering gives straight roots, a jar on the right gives roots bent to the right', () => {
  const roots = rootsOf(waterPic), jars = jarsOf(waterPic);
  assert.equal(roots.length, 2);
  assert.equal(jars.length, 1);
  assert.equal(sgn(roots[0].tx - roots[0].x), 0, 'first pot: straight down');
  assert.equal(sgn(roots[1].tx - roots[1].x), 1, 'second pot: bent right');
  assert.ok(jars[0].x > roots[1].x, 'jar on the right of the plant');
  near(roots[1].tx - roots[1].x, (M.rootLength(5) / 2) * Math.sin(30 * Math.PI / 180), 'root tip offset', 0.2);
  roots.forEach((r) => assert.ok(r.ty > r.y, 'roots go down'));
  assert.equal(sunsOf(waterPic).length, 0);
  stemsOf(waterPic).forEach((s) => assert.equal(sgn(s.tx - s.x), 0, 'shoots stay straight'));
  assert.equal(count(waterPic, /stroke-dasharray="6 6"/g), 1, 'one divider');
  assert.match(chains[0].items[1].text.en, /hydrotropism/);
});

test('tendril picture: two panels, one tendril curling free, one coiled round a bamboo stake (5 coils)', () => {
  assert.equal(count(tendrilPic, /fill="#d9a441"/g), 2, 'one bamboo stake per panel');
  assert.equal(coilArcs(tendrilPic).length, 10, '5 coils, 2 arcs each, in the second panel only');
  coilArcs(tendrilPic).forEach((c) => assert.ok(c.cx > 200, 'coils in the right panel'));
  assert.equal(count(tendrilPic, /stroke-width="2\.6" stroke-linecap="round"\/>/g) >= 1, true, 'a free curl in the left panel');
  assert.match(chains[0].items[2].text.en, /thigmotropism/);
});

test('mimosa picture: two leaves, each with 4 pinnae of 9 pairs of leaflets; the second is folded and droops', () => {
  const leaves = flatGroups(mimosaPic).filter((g) => /fill="#4ade80" stroke="#15803d" stroke-width="1\.2"/.test(g.inner));
  assert.equal(leaves.length, 2, 'two leaves');
  leaves.forEach((g, i) => {
    assert.equal(count(g.inner, /<ellipse /g), 72, 'leaf ' + i + ': 4 pinnae x 9 pairs x 2');
    assert.equal(count(g.inner, /stroke="#4d7c0f" stroke-width="2\.5"\/>/g), 4, 'leaf ' + i + ': 4 pinnae');
    assert.equal(count(g.inner, /stroke="#4d7c0f" stroke-width="4"/g), 1, 'one leaf stalk');
  });
  assert.ok(leaves[0].x < leaves[1].x, 'before on the left, after on the right');
  const open = leaves[0].inner.match(/<ellipse cx="[^"]*" cy="[^"]*" rx="(\d+(?:\.\d+)?)" ry="(\d+(?:\.\d+)?)"/);
  const shut = leaves[1].inner.match(/<ellipse cx="[^"]*" cy="[^"]*" rx="(\d+(?:\.\d+)?)" ry="(\d+(?:\.\d+)?)"/);
  assert.ok(+open[2] > +shut[2], 'open leaflets are wider than folded ones');
  const stalk = (g) => /<path d="M0,0 L(-?[\d.]+),(-?[\d.]+)" stroke="#4d7c0f" stroke-width="4"/.exec(g.inner);
  assert.ok(+stalk(leaves[0])[2] < 0, 'open leaf stalk points up');
  assert.ok(+stalk(leaves[1])[2] > 0, 'folded leaf stalk droops');
  assert.equal(count(mimosaPic, /rx="8" height="56"|width="16" height="56" rx="8"/g), 1, 'one finger');
  assert.equal(count(mimosaPic, /stroke="#7f1d1d"/g) > 0, true, 'prickles on the stems');
});

test('define picture: stimulus -> response in 3 rows; the shoot bends left toward the sun on the left; the root bends right; the leaf folds', () => {
  const suns = sunsOf(definePic), stems = stemsOf(definePic), roots = rootsOf(definePic);
  assert.equal(suns.length, 1);
  assert.ok(stems.length >= 1, 'the bent plant');
  const bent = stems.find((s) => Math.abs(s.tx - s.x) > 1);
  assert.ok(bent, 'one stem leans');
  assert.ok(suns[0].x < bent.x && bent.tx < bent.x, 'light on the left, shoot toward it');
  near(bent.tx - bent.x, (46 / 2) * Math.sin(-32 * Math.PI / 180), 'angle -32', 0.2);
  assert.equal(roots.length, 1);
  assert.ok(roots[0].tx > roots[0].x, 'root grows to the right (toward the water)');
  const folded = flatGroups(definePic).filter((g) => /fill="#4ade80" stroke="#15803d" stroke-width="1\.2"/.test(g.inner));
  assert.equal(folded.length, 1);
  assert.equal(folded[0].s, 0.5);
  assert.equal(count(folded[0].inner, /<ellipse /g), 72, '4 x 9 pairs');
  assert.equal(count(folded[0].inner, /rx="5\.5" ry="1\.8"/g), 72, 'folded leaflets');
  assert.ok(arrowsOf(definePic).filter((a) => a.color === '#64748b').length >= 3, 'an arrow in each row');
  arrowsOf(definePic).filter((a) => a.w === 4 && a.color === '#64748b').forEach((a) => assert.ok(a.x2 > a.x1, 'stimulus to response runs left to right'));
  assert.ok(textsEn(definePic).includes('Stimulus') && textsEn(definePic).includes('Response'));
});

test('hot mug picture: the hand pulls away (red arrow points away from the mug); the faded hand is dashed', () => {
  const red = arrowsOf(hotPic).filter((a) => a.color === '#dc2626');
  assert.equal(red.length, 1);
  assert.ok(red[0].x2 < red[0].x1, 'arrow points left, away from the mug');
  assert.equal(count(hotPic, /stroke-dasharray="5 4"/g) > 0, true, 'faded hand is dashed');
  assert.equal(count(hotPic, /fill="#f87171"/g), 1, 'one mug');
  assert.equal(count(hotPic, /stroke="#94a3b8" stroke-width="3"/g), 3, 'three wisps of steam');
});

test('chicks picture: one hen and 3 chicks, 3 arrows all pointing at the hen (to the left)', () => {
  assert.equal(count(chicksPic, /rx="46" ry="34"/g), 1, 'one hen');
  assert.equal(count(chicksPic, /rx="30" ry="25"/g), 3, 'three chicks');
  const a = arrowsOf(chicksPic).filter((x) => x.w === 3.5);
  assert.equal(a.length, 3);
  a.forEach((x) => assert.ok(x.x2 < x.x1 && x.x2 > 150, 'arrow points toward the hen'));
  assert.match(chains[1].items[1].alt.en, /\b3\b|three/);
  assert.equal(count(chicksPic, /<g transform="translate\(\d+ 0\) scale\(-1 1\)">/g), 3, 'chicks are mirrored to face the hen');
});

test('speed picture: top row a straight plant and a plant bent 32 degrees toward the sun on the right, "3-5 days"; bottom row a hand pulling away', () => {
  const stems = stemsOf(speedPic), suns = sunsOf(speedPic);
  assert.equal(stems.length, 2);
  assert.equal(suns.length, 1);
  assert.equal(sgn(stems[0].tx - stems[0].x), 0, 'first plant straight');
  assert.equal(sgn(stems[1].tx - stems[1].x), 1, 'second plant leans right');
  assert.ok(suns[0].x > stems[1].x, 'sun on the right of the bent plant');
  near(stems[1].tx - stems[1].x, (46 / 2) * Math.sin(32 * Math.PI / 180), 'angle 32', 0.2);
  assert.ok(textsEn(speedPic).some((t) => /3\W5 days/.test(t)), '3-5 days is written in the picture');
  assert.match(chains[1].items[2].alt.en, /3 to 5 days/);
  assert.ok(textsEn(speedPic).some((t) => /blink/.test(t)));
  assert.ok(arrowsOf(speedPic).some((a) => a.color === '#dc2626' && a.x2 < a.x1), 'hand pulls back to the left');
});

test('role picture: the bent shoot on the left (toward the sun), a hen with 2 chicks on the right', () => {
  const stems = stemsOf(rolePic), suns = sunsOf(rolePic);
  assert.equal(stems.length, 1);
  assert.equal(suns.length, 1);
  assert.ok(suns[0].x < stems[0].x && stems[0].tx < stems[0].x);
  assert.equal(count(rolePic, /rx="30" ry="25"/g), 2, 'two chicks');
  assert.equal(count(rolePic, /rx="46" ry="34"/g), 1, 'one hen');
});

test('swallow picture: 3 swallows, cold bare tree and snow on the left, a warm sun on the right, dashed route to the right', () => {
  assert.equal(count(swallowPic, /rx="16" ry="7" fill="#1e3a8a"/g), 3);
  assert.equal(count(swallowPic, /stroke="#60a5fa" stroke-width="2\.5"/g), 9, '3 snowflakes of 3 lines');
  const suns = sunsOf(swallowPic);
  assert.equal(suns.length, 1);
  assert.ok(suns[0].x > 200, 'sun on the right');
  assert.equal(count(swallowPic, /stroke="#78350f" stroke-width="5"/g), 1, 'one bare tree');
  assert.match(swallowPic, /stroke-dasharray="7 6"/);
  const route = /<path d="M(\d+),(\d+) Q\d+,\d+ (\d+),(\d+)" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="7 6"/.exec(swallowPic);
  assert.ok(route && +route[3] > +route[1], 'the route runs left to right');
  assert.match(chains[2].items[0].alt.en, /Three swallows/);
});

test('innate and learned pictures are the card pictures: a chick pecking, a dog sitting with the word Sit', () => {
  assert.ok(chickPeckPic.includes(D.ICON['chick-peck']()));
  assert.equal(count(chickPeckPic, /rx="30" ry="25"/g), 1);
  assert.ok(dogPic.includes(D.ICON['dog-sit']()));
  assert.ok(textsEn(dogPic).some((t) => /Sit/.test(t)));
  assert.equal(count(dogPic, /fill="#a16207"\/>/g), 1, 'a treat in the hand');
});

test('trellis picture: bamboo frame, a vine with tendrils coiled round the bar, 2 luffas', () => {
  assert.equal(count(trellisPic, /width="22" height="\d+" rx="11" fill="#65a30d"/g), 2, 'two luffas');
  assert.equal(count(trellisPic, /fill="#d9a441" stroke="#92400e" stroke-width="2"\/>/g), 3, 'two bamboo posts and a cross bar');
  assert.equal(count(trellisPic, /<rect x="50" y="58" width="300"/g), 1, 'one cross bar');
  assert.equal(coilArcs(trellisPic).length, 24, '4 tendrils x 3 coils x 2 arcs');
  assert.equal(count(trellisPic, /<g transform="rotate\(90 \d+ 63\)">/g), 4, 'four tendrils coiled round the bar');
  assert.equal(count(trellisPic, /<g transform="translate\([^"]*\) rotate\([^"]*\) scale\(0\.95\)">/g), 4, 'four leaves on the bar');
  assert.match(chains[3].items[0].alt.en, /two long luffas/);
});

test('light-trap picture: 4 moths each with an arrow toward the lamp; 2 birds each with an arrow away from the scarecrow', () => {
  assert.equal(count(lampPic, /rx="2\.6" ry="8"/g), 4, 'four moths');
  const lamp = { x: 102, y: 72 };
  assert.ok(/<circle cx="102" cy="72" r="18" fill="#fde047"/.test(lampPic), 'the lamp bulb');
  const toLamp = arrowsOf(lampPic).filter((a) => a.color === '#fde68a');
  assert.equal(toLamp.length, 4);
  toLamp.forEach((a) => {
    const d1 = Math.hypot(a.x1 - lamp.x, a.y1 - lamp.y), d2 = Math.hypot(a.x2 - lamp.x, a.y2 - lamp.y);
    assert.ok(d2 < d1, 'moth arrow moves closer to the lamp');
  });
  assert.equal(count(lampPic, /d="M\d+,\d+ q7,-10 14,0 q7,-10 14,0"/g), 2, 'two birds');
  const away = arrowsOf(lampPic).filter((a) => a.color === '#64748b' && a.w === 2.5);
  assert.equal(away.length, 2);
  away.forEach((a) => assert.ok(a.x2 !== a.x1 && Math.abs(a.x2 - 298) > Math.abs(a.x1 - 298), 'bird arrow leads away from the scarecrow at x=298'));
  assert.equal(count(lampPic, /fill="#ef4444" stroke="#991b1b"/g), 1, 'one scarecrow shirt');
  assert.equal(count(lampPic, /rx="62" ry="14" fill="#60a5fa"/g), 1, 'a basin of water under the lamp');
});

test('fish picture: 2 hands clapping and 3 fish', () => {
  assert.ok(fishPic.includes(D.ICON['fish-clap']()));
  assert.equal(count(fishPic, /rx="20" ry="11"/g), 3, 'three fish');
  assert.equal(count(fishPic, /width="22" height="40" rx="11" fill="#fcd9b6"/g), 2, 'two hands');
  assert.match(chains[3].items[2].alt.en, /three fish/);
});

test('habit picture: an alarm clock at 6:00 (hour hand 180 degrees, minute hand 0 degrees) and 7 ticked day boxes', () => {
  const hands = [...habitPic.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)" stroke="#1e293b" stroke-width="(\d)" stroke-linecap="round"\/>/g)]
    .map((r) => ({ cx: +r[1], cy: +r[2], x: +r[3], y: +r[4], w: +r[5] }));
  const hour = hands.find((h) => h.w === 6), minute = hands.find((h) => h.w === 4);
  assert.ok(hour && minute, 'two hands');
  assert.equal(hour.cx, minute.cx); assert.equal(hour.cy, minute.cy);
  const angle = (h) => ((Math.atan2(h.x - h.cx, -(h.y - h.cy)) * 180 / Math.PI) + 360) % 360;   // clockwise from 12 o'clock
  near(angle(hour), 180, 'hour hand points at 6', 1e-9);
  near(angle(minute), 0, 'minute hand points at 12', 1e-9);
  assert.ok(Math.hypot(hour.x - hour.cx, hour.y - hour.cy) < Math.hypot(minute.x - minute.cx, minute.y - minute.cy), 'hour hand is shorter');
  assert.ok(textsEn(habitPic).some((t) => t.includes('6:00')) || allText(habitPic).includes('6:00'), '6:00 written');
  assert.equal(count(habitPic, /<rect x="[\d.]+" y="76" width="26" height="30" rx="5"/g), 7, '7 day boxes');
  assert.equal(count(habitPic, /l5,6 l10,-12/g), 7, '7 ticks');
  same([...habitPic.matchAll(/<text[^>]*font-size="18"[^>]*>(\d)<\/text>/g)].map((r) => +r[1]), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(count(habitPic, /<circle cx="[\d.]+" cy="[\d.]+" r="46" fill="#fff" stroke="#ef4444"/g), 1, 'one clock face');
  assert.equal(count(habitPic, /M[\d.]+,[\d.]+ L[\d.]+,[\d.]+" stroke="#64748b" stroke-width="2\.5"/g), 12, '12 hour marks');
  assert.match(chains[3].items[3].alt.en, /7 day boxes/);
});

test('roots-left check picture: a cut-away pot with roots bending left and no jar', () => {
  const roots = rootsOf(rootsLeftPic);
  assert.equal(roots.length, 1);
  assert.ok(roots[0].tx < roots[0].x, 'roots bend left');
  assert.equal(jarsOf(rootsLeftPic).length, 0, 'the water is not shown');
  near(roots[0].tx - roots[0].x, (90 / 2) * Math.sin(-32 * Math.PI / 180), 'angle -32', 0.2);
  assert.equal(sgn(stemsOf(rootsLeftPic)[0].tx - stemsOf(rootsLeftPic)[0].x), 0, 'shoot straight');
});

test('summary pictures: tropisms (light, water, stake) and the map reuse the model scenes', () => {
  [kpTropisms, mapPic].forEach((pic) => {
    const suns = sunsOf(pic), stems = stemsOf(pic), roots = rootsOf(pic), jars = jarsOf(pic), stakes = stakesOf(pic);
    assert.equal(suns.length, 1, 'one sun');
    assert.equal(stems.length, 3, 'three plants');
    assert.equal(roots.length, 3);
    assert.equal(jars.length, 1, 'one water jar');
    assert.equal(stakes.length, 1, 'one stake');
    assert.deepEqual(stems.map((s) => sgn(s.tx - s.x)), [-1, 0, 0], 'only the first shoot bends, to the left, toward the sun');
    assert.ok(suns[0].x < stems[0].x);
    assert.deepEqual(roots.map((r) => sgn(r.tx - r.x)), [0, 1, 0], 'only the second root bends, to the right, toward the jar');
    assert.ok(jars[0].x > roots[1].x);
    assert.equal(coilArcs(pic).length, 8, 'the tendril coils round the stake');
    near(coilArcs(pic)[0].cx, stakes[0].x, 'coils sit on the stake', 0.01);
  });
});

test('summary map: 700 high, a response hub, plants / animals / behaviour sections, chick and dog cards', () => {
  assert.match(mapPic, /^<svg viewBox="0 0 400 700"/);
  assert.ok(textsEn(mapPic).includes('RESPONSE'));
  ['innate', 'learned'].forEach((w) => assert.ok(textsEn(mapPic).includes(w), w));
  assert.equal(count(mapPic, /rx="30" ry="25"/g), 3, 'a chick in the behaviour card plus two chicks with the hen');
  assert.equal(count(mapPic, /rx="46" ry="34"/g), 1, 'one hen');
});

test('a light is always on the side the shoot bends to, in every figure that shows both', () => {
  let checked = 0;
  figures.forEach(({ where, fig }) => {
    const suns = sunsOf(fig.svg), stems = stemsOf(fig.svg).filter((s) => Math.abs(s.tx - s.x) > 0.5);
    if (!stems.length) return;
    assert.equal(suns.length, 1, where + ' a bent shoot needs one light');
    stems.forEach((s) => {
      assert.equal(sgn(s.tx - s.x), sgn(suns[0].x - s.x), where + ' the shoot bends toward the light');
      checked++;
    });
  });
  assert.ok(checked >= 6, 'checked ' + checked + ' bent shoots');
});

test('a jar is always on the side the root bends to, in every figure that shows both', () => {
  let checked = 0;
  figures.forEach(({ where, fig }) => {
    const jars = jarsOf(fig.svg), roots = rootsOf(fig.svg).filter((r) => Math.abs(r.tx - r.x) > 0.5);
    if (!jars.length) return;
    roots.forEach((r) => {
      assert.equal(sgn(r.tx - r.x), sgn(jars[0].x - r.x), where + ' the root bends toward the water');
      checked++;
    });
  });
  assert.ok(checked >= 3, 'checked ' + checked + ' bent roots');
});

test('the light-experiment time (3 to 5 days) is in the English text', () => {
  const found = [];
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.en === 'string' && /\b3\s*(?:–|-|to)\s*5 days\b/.test(o.en)) found.push(where);
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson.steps, 'steps');
  assert.ok(found.length >= 3, 'mentioned in ' + found.length + ' places: ' + found.join(', '));
  const lt = practice.find((q) => q.id === 'p-light-test');
  assert.ok(lt.items.some((i) => /3\W5 days/.test(i.text.en)), 'in the experiment steps');
  assert.ok(blocks.some((b) => b.type === 'callout' && b.kind === 'model' && /3 to 5 days/.test(b.text.en)), 'in the model note');
});

/* ================= 6. questions ================= */
const mcqs = checks.concat(practice.filter((q) => q.type === 'mcq'), apply.filter((q) => q.type === 'mcq'));

test('every mcq: exactly one correct option, every wrong option has feedback, explain present', () => {
  assert.equal(mcqs.length, 2 + 5 + 4);
  mcqs.forEach((q) => {
    assert.ok(q.options.length >= 3 && q.options.length <= 4, q.id + ' option count');
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one correct');
    q.options.forEach((o, i) => {
      bi(o.text, q.id + ' option ' + i);
      bi(o.feedback, q.id + ' option ' + i + ' feedback');
      assert.ok(!VN.test(o.text.en + o.feedback.en), q.id + ' en has no Vietnamese letters');
    });
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
    assert.ok(q.kind, q.id + ' has a kind');
  });
  same(mcqs.map((q) => q.id), ['c-roots-left', 'c-buffalo', 'p-no-nerves', 'p-turn-pot', 'b7-res-whatif-water-both-sides', 'p-opposite', 'p-shade', 'a-trellis', 'a-light-trap', 'a-scarecrow', 'a-habit']);
});

test('c-roots-left: roots bent left means the damp soil is on the left (agrees with the model)', () => {
  const q = checks.find((c) => c.id === 'c-roots-left');
  assert.match(q.options.find((o) => o.correct).text.en, /left/i);
  assert.ok(M.rootAngle({ water: 'left' }, 5) < 0, 'water on the left bends the root left');
  assert.equal(q.options.filter((o) => !o.correct).filter((o) => /left/i.test(o.text.en) && !/right/i.test(o.text.en)).length, 0, 'no wrong option says left');
  /* second clue: the shoot is straight, so the lamp is right above */
  assert.match(q.options.find((o) => o.correct).text.en, /Water on the left, lamp right above/);
  assert.equal(M.shootAngle({ light: 'top' }, 5), 0, 'light from above keeps the shoot straight');
  assert.ok(M.shootAngle({ light: 'right' }, 5) > 0, 'a lamp on the right would bend it');
  assert.match(q.figure.alt.en, /shoot grows straight up/);
});

test('c-buffalo: learned behaviour', () => {
  const q = checks.find((c) => c.id === 'c-buffalo');
  assert.match(q.options.find((o) => o.correct).text.en, /^Learned/);
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!/^Learned/.test(o.text.en)));
});

test('p-opposite: the lamp moves to the right, the water stays right: shoot and root both right (the model agrees)', () => {
  const q = practice.find((x) => x.id === 'p-opposite');
  const before = { light: 'left', water: 'right', support: 'none' }, st = { light: 'right', water: 'right', support: 'none' };
  assert.ok(M.shootAngle(before, 5) < 0 && M.rootAngle(before, 5) > 0);
  assert.ok(M.shootAngle(st, 5) > 0 && M.rootAngle(st, 5) > 0);
  assert.match(q.prompt.en, /light is on the left and the water on the right/);
  assert.match(q.prompt.en, /moves only the lamp to the right/);
  assert.match(q.figure.alt.en, /^At first: .*lamp on the left, wet tray on the right/, 'the picture is the starting set-up');
  assert.match(q.options.find((o) => o.correct).text.en, /^Shoot and root both right$/);
  /* the four combinations are all present exactly once */
  same(q.options.map((o) => o.text.en).sort(), ['Shoot and root both left', 'Shoot and root both right', 'Shoot left, root right', 'Shoot right, root left']);
});

test('p-tropism: classify into light / water / touch, each bucket has items, ids match', () => {
  const q = practice.find((x) => x.id === 'p-tropism');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['light', 'water', 'touch']);
  q.buckets.forEach((b) => bi(b.label, 'bucket ' + b.id));
  assert.equal(q.items.length, 6);
  q.items.forEach((it, i) => { bi(it.text, 'item ' + i); bi(it.feedback, 'item feedback ' + i); assert.ok(q.buckets.some((b) => b.id === it.bucket)); });
  q.buckets.forEach((b) => assert.equal(q.items.filter((it) => it.bucket === b.id).length, 2, b.id + ' has 2 items'));
  const by = (id) => q.items.filter((it) => it.bucket === id).map((it) => it.text.en).join(' | ');
  assert.match(by('light'), /sun/); assert.match(by('light'), /lamp/);
  assert.match(by('water'), /ditch/); assert.match(by('water'), /pipe/);
  assert.match(by('touch'), /vine coils/); assert.match(by('touch'), /pepper/);
});

test('p-behaviour: classify into innate / learned, matches the card model', () => {
  const q = practice.find((x) => x.id === 'p-behaviour');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['innate', 'learned']);
  assert.equal(q.items.length, 6);
  q.buckets.forEach((b) => bi(b.label, 'bucket ' + b.id));
  q.items.forEach((it, i) => { bi(it.text, 'item ' + i); bi(it.feedback, 'item feedback ' + i); });
  q.buckets.forEach((b) => assert.equal(q.items.filter((it) => it.bucket === b.id).length, 3, b.id + ' has 3 items'));
  const innate = q.items.filter((it) => it.bucket === 'innate').map((it) => it.text.en).join(' | ');
  const learned = q.items.filter((it) => it.bucket === 'learned').map((it) => it.text.en).join(' | ');
  assert.match(innate, /baby/); assert.match(innate, /Nestlings/); assert.match(innate, /frogs croak/);
  assert.match(learned, /monkey/); assert.match(learned, /cat/); assert.match(learned, /wash your hands/);
});

test('p-light-test: order question with the four steps of the phototropism experiment', () => {
  const q = practice.find((x) => x.id === 'p-light-test');
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 4);
  q.items.forEach((it, i) => bi(it.text, 'item ' + i));
  bi(q.prompt, 'prompt'); bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
  const en = q.items.map((it) => it.text.en);
  assert.match(en[0], /seeds|sprout/i);
  assert.match(en[1], /box/i);
  assert.match(en[2], /3\W5 days/);
  assert.match(en[3], /Lift|look/i);
});

test('a-light-trap, a-scarecrow, a-trellis, a-habit: the correct option matches the lesson idea (by en)', () => {
  const by = (id) => apply.find((x) => x.id === id).options.find((o) => o.correct).text.en;
  assert.match(by('a-trellis'), /tendrils/);
  assert.match(by('a-light-trap'), /toward lamps/);
  assert.match(by('a-scarecrow'), /learned/);
  assert.match(by('a-habit'), /every day/);
  assert.equal(apply.find((x) => x.id === 'a-light-trap').options.length, 3);
});

test('review cards: 8 cards with a front and a back in both languages; the three-tropisms card has a figure', () => {
  const cards = steps.review.cards;
  assert.equal(cards.length, 8);
  cards.forEach((c) => { bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back'); assert.ok(!VN.test(c.front.en + c.back.en)); });
  assert.equal(cards.filter((c) => c.figure).length, 4, 'three-tropisms + 3 added card pictures');
  cards.filter((c) => c.figure).forEach((c) => bi(c.figure.alt, c.id + ' card figure alt'));
  const withFig = cards.filter((c) => c.id === 'three');
  assert.equal(svgOf(withFig[0].figure), kpTropisms, 'the figure is the three-tropisms picture');
  bi(withFig[0].figure.alt, 'card figure alt');
});

test('summary: 6 key points each with a picture and short text; map caption in both languages', () => {
  const k = steps.summary.keyPoints;
  assert.equal(k.length, 6);
  k.forEach((p) => { svgOf(p); bi(p.text, 'keypoint text'); bi(p.alt, 'keypoint alt'); });
  bi(steps.summary.figure.caption, 'map caption'); bi(steps.summary.figure.alt, 'map alt');
  assert.equal(steps.summary.links.length, 1);
  bi(steps.summary.links[0].note, 'link note');
});

test('why-step chain items have a picture and a short text; text blocks and callouts are bilingual', () => {
  chains.forEach((c, i) => {
    bi(c.title, 'chain ' + i + ' title');
    c.items.forEach((it, j) => { svgOf(it); bi(it.text, 'chain ' + i + ' item ' + j); bi(it.alt, 'chain ' + i + ' item ' + j + ' alt'); assert.ok(it.text.en.split(/\s+/).length <= 40, 'chain text <= 40 words'); });
  });
  blocks.filter((b) => b.type === 'text' || b.type === 'callout').forEach((b, i) => bi(b.text, 'block ' + i));
});

/* ================= 7. the widget wiring ================= */
const widgetSource = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b7-responses', 'widgets.js'), 'utf8');
const doneIds = [...widgetSource.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]);

test('explore tasks match exactly what the widget reports through ctx.done', () => {
  const tasks = steps.explore.tasks;
  same(tasks.map((t) => t.id), ['light', 'water', 'support', 'sort']);
  same([...new Set(doneIds)].sort(), tasks.map((t) => t.id).sort());
  tasks.forEach((t) => { assert.equal(t.auto, true, t.id + ' is auto'); bi(t.text, 'task ' + t.id); });
  bi(steps.explore.intro, 'explore intro');
  assert.ok(steps.explore.intro.en.length > 0);
});

test('every explore condition can be met in the model, and only with the right settings', () => {
  /* light: a side light, from day 3 */
  assert.ok(M.shootAngle({ light: 'left' }, 3) !== 0 && M.shootAngle({ light: 'right' }, 3) !== 0);
  assert.equal(M.shootAngle({ light: 'top' }, 5), 0); assert.equal(M.shootAngle({ light: 'none' }, 5), 0);
  /* water: water on a side, from day 3 */
  assert.ok(M.rootAngle({ water: 'left' }, 3) !== 0 && M.rootAngle({ water: 'right' }, 3) !== 0);
  assert.equal(M.rootAngle({ water: 'even' }, 5), 0);
  /* support: the tendril wrapped, which needs a stake and day 3 */
  ['left', 'right'].forEach((support) => {
    assert.equal(M.tendril({ support }, 2), 'reaching');
    assert.equal(M.tendril({ support }, 3), 'wrapped');
  });
  assert.notEqual(M.tendril({ support: 'none' }, 5), 'wrapped');
  /* sort: all 8 cards can be answered correctly */
  assert.equal(M.BEHAVIOURS.filter((b) => M.check(b.id, M.classifyBehaviour(b.id)).ok).length, 8);
  /* the widget starts on the left light, so the first task is reachable by pressing the day button 3 times */
  assert.match(widgetSource, /light: 'left', water: 'even', support: 'none'/);
});

test('the widget wires day button, reset, three segmented controls and the sort buttons', () => {
  ['day-next', 'reset', 'light', 'water', 'support', 'innate', 'learned', 'next', 'score'].forEach((role) => {
    assert.ok(widgetSource.includes("'data-role': '" + role + "'") || widgetSource.includes("'" + role + "');"), 'role ' + role);
  });
  assert.ok(M.DAYS === 5, 'five days of growth');
  assert.equal(typeof W.model.draw.scene, 'function');
});

/* ================= nguồn mở đợt 3 (11/12/2026, tự soạn theo picWater) ================= */
test('nguồn mở đợt 3: two drip jars, one each side -> roots grow straight down; the picture does not show the roots', () => {
  assert.equal(lesson.version, 6);
  const ids = practice.map((x) => x.id);
  assert.equal(ids[ids.indexOf('p-turn-pot') + 1], 'b7-res-whatif-water-both-sides');
  assert.ok(practice.length <= 8);
  const q = practice.find((x) => x.id === 'b7-res-whatif-water-both-sides');
  assert.equal(q.kind, 'what-if');
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Mostly straight down, spreading evenly to both sides');
  assert.ok(Math.abs(M.rootAngle({ water: 'even' }, 5)) < 1e-9, 'the model: even water, straight root');
  const s = q.figure.svg;
  assert.equal(jarsOf(s).length, 2, 'two jars');
  const [a, b] = jarsOf(s).map((j) => j.x).sort((x, y) => x - y);
  assert.equal(a + b, 400, 'the jars sit symmetrically about the pot centre');
  assert.equal(rootsOf(s).length, 0, 'no root drawn: the answer is not shown');
  assert.match(s, />\?</);
  [...s.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((f) => assert.ok(+f[1] >= 18, 'font ' + f[1]));
});

/* ================= NC-NEON-33 ================= */
/* ================= Rule 91: EVERY figure of the lesson. ViewBox <= 400 wide; VI >= minVi, EN >= 18; estimated text width 0.55 x size x characters;
 * four edges of the canvas (2 px) and of the box around the label (16 px in all = 8 px a side); no two labels on top of each other in VI, EN or VI+EN mode;
 * nested <g transform> and nested <svg> measured (text under a rotation fails); VI/EN lines >= 1.1 x size apart; words and decimals always as a vi/en pair;
 * EN text (painted grey by css/app.css) never on a dark box ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const lum = (hex) => { const c = hex.length === 4 ? hex.replace(/#(.)(.)(.)/, '#$1$1$2$2$3$3') : hex; const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return (0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2]) / 255; };
function checkRule91Svg(svg, where, minVi) {
  minVi = minVi || 21;
  const vb = svg.match(/^<svg[^>]*viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, odd: top.odd };
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && v.length === 1 && v[0] > 0) r.k *= v[0];
      else r.odd = t[0];   // a rotation or a mirror: allowed for drawings, never for text
    }
    return r;
  };
  const inner = (top, tag) => {
    const b = attr(tag, 'viewBox').split(/\s+/).map(Number), k = Math.min(num(tag, 'width', b[2]) / b[2], num(tag, 'height', b[3]) / b[3]);
    return { k: top.k * k, x: top.x + top.k * (num(tag, 'x', 0) - b[0] * k), y: top.y + top.k * (num(tag, 'y', 0) - b[1] * k), odd: top.odd, bi: top.bi };
  };
  const rects = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0, odd: '' }];
  let biId = 0;
  for (const tok of svg.slice(vb[0].length).matchAll(/<g\b([^>]*)>|<\/(?:g|svg)>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>|<svg\b([^>]*)>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>' || tok[0] === '</svg>') stack.pop();
    else if (tok[1] !== undefined) stack.push(Object.assign(shift(top, tok[1]), { bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi }));
    else if (tok[5] !== undefined) stack.push(inner(top, tok[5]));
    else if (tok[2] !== undefined) {
      const t = shift(top, tok[2]);
      if (!t.odd) rects.push({ x: t.x + t.k * num(tok[2], 'x', 0), y: t.y + t.k * num(tok[2], 'y', 0), w: t.k * num(tok[2], 'width', 0), h: t.k * num(tok[2], 'height', 0), fill: attr(tok[2], 'fill') });
    } else {
      const a = tok[3], t = shift(top, a), txt = tok[4].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[4], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ': transform ' + t.odd + ' is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
    }
  }
  assert.equal(stack.length, 0, where + ': unbalanced groups');
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && t.vi), ens = texts.filter((t) => t.bi === id && t.en);
    if (!vis.length && !ens.length) { texts.filter((t) => t.bi === id).forEach((t) => assert.match(t.txt, /^[\d\W]+$/, where + ': bi-svg group without both languages')); continue; }
    assert.ok(vis.length && ens.length, where + ': bi-svg group without both languages');
    const v = vis[vis.length - 1], e = ens[0];
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : minVi) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN91.test(t.txt) || /\d,\d/.test(t.txt) || /[a-z]{2}/i.test(t.txt)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN91.test(t.txt) && !/\d,\d/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.l >= box.x + 8 && t.r <= box.x + box.w - 8, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
      if (t.en && /^#/.test(box.fill || '')) assert.ok(lum(box.fill) > 0.6, name + ': EN text on a dark box ' + box.fill);
    }
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs91() {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (k === 'svg' && typeof c === 'string') figs.push([trail, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(lesson.steps, 'steps');
  return figs;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">Nước</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Water</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g><g transform="rotate(20)"><path d="M0,0"/></g>'), 'pos');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);                                  // right edge, centred label
  bad(svg(text(15, 56, '1234')), /canvas overflow/);                                   // left edge
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);              // off-centre anchor
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(93, 56, '1234')), /box overflow/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<svg x="0" y="0" width="200" height="60" viewBox="0 0 400 120">' + text(200, 56, '1234') + '</svg>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /label overlap/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'S = dài × rộng')), /no vi\/en class/);
  bad(svg(text(200, 56, 'light')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">Nước</text></g>'), /without both languages/);
  bad(svg('<rect x="20" y="10" width="200" height="90" fill="#1e293b"/>' + pair(18, 65)), /dark box/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}

/* labels written before this lot are 18 units high; new or redrawn figures use 21 */
const NEW21 = /\.(p-no-nerves|p-opposite|p-light-test|p-shade|a-own|what|mimosa|innate-learned)\.figure$/;
test('rule 91: every drawn figure of the lesson (labels inside the canvas and their box, English >= 18, no overlap in three modes)', () => {
  rule91Negatives();
  const figs = allSvgs91(), drawn = figs.filter(([, s]) => !isPhoto(s));
  assert.equal(figs.length - drawn.length, 6, 'six photos are skipped, nothing else');
  assert.ok(drawn.length >= 28, 'all drawings are walked: ' + drawn.length);
  assert.equal(drawn.filter(([w]) => NEW21.test(w)).length, 8, 'eight figures are held to 21');
  drawn.forEach(([w, s]) => checkRule91Svg(s, w, NEW21.test(w) ? 21 : 18));
  drawn.forEach(([w, s]) => assert.ok(count(s, /<(path|line|circle|ellipse|polygon)\b/g) >= 4, w + ' is a picture, not only text'));
});

test('a-own: silkworm and cart horse, not the scarecrow again; the figure does not name the type', () => {
  const q = apply.find((x) => x.id === 'a-own');
  assert.ok(!/scarecrow/i.test(q.prompt.en), 'a-own does not repeat a-scarecrow');
  assert.match(q.prompt.en, /silkworms/); assert.match(q.prompt.en, /cart horse/i);
  const seen = q.figure.svg + q.figure.alt.vi + q.figure.alt.en + q.prompt.vi + q.prompt.en;
  assert.doesNotMatch(seen, /bẩm sinh|học được|innate|learned|không cần ai dạy|training|tập luyện/i);
  assert.equal(q.points.length, 3);
  assert.match(q.points[0].en, /innate/); assert.match(q.points[1].en, /learned/);
});

test('figures do not print the answer to their own question', () => {
  const p = (id) => practice.find((x) => x.id === id);
  const shade = p('p-shade').figure, words = (f) => f.svg.replace(/<[^>]+>/g, ' ') + ' ' + f.alt.vi + ' ' + f.alt.en;
  assert.doesNotMatch(words(shade), /quang hợp|thức ăn|hướng sáng|photosynthesis|food|phototropism|bend|cong/i);
  assert.match(shade.svg, />\?</);
  assert.doesNotMatch(words(p('p-no-nerves').figure), /thiếu nước|hướng nước|thirst|hydrotropism|thần kinh|nerve/i);
  /* p-light-test: panels are read left to right, top to bottom; that order is not the order of the steps */
  const labels = [...p('p-light-test').figure.svg.matchAll(/<text class="en" x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)</g)].sort((a, b) => a[2] - b[2] || a[1] - b[1]).map((m) => m[3]);
  same(labels, ['5 days', 'Cut hole', 'Sprouting', 'In daylight']);
  const step = { Sprouting: 0, 'Cut hole': 1, 'In daylight': 2, '5 days': 3 };
  const order = labels.map((l) => step[l]);
  assert.ok(order[0] !== 0 && order.some((v, i) => i && v < order[i - 1]), 'mixed order');
  assert.match(p('p-light-test').figure.alt.en, /mixed order/);
});

test('prompts <= 35 words; options of a question are of similar length; EN has no he/she for named people', () => {
  const words = (s) => s.trim().split(/\s+/).length, all = checks.concat(practice, apply);
  const NEW = ['c-roots-left', 'p-no-nerves', 'p-opposite', 'a-trellis', 'a-light-trap', 'a-habit', 'b7-res-whatif-water-both-sides', 'a-own'];
  all.filter((q) => NEW.includes(q.id)).forEach((q) => ['vi', 'en'].forEach((l) => assert.ok(words(q.prompt[l]) <= 35, q.id + ' ' + l + ': ' + words(q.prompt[l]) + ' words')));
  all.filter((q) => q.options && NEW.includes(q.id) && !/whatif/.test(q.id)).forEach((q) => ['vi', 'en'].forEach((l) => {
    const n = q.options.map((o) => o.text[l].length);
    assert.ok(Math.min(...n) >= 0.75 * Math.max(...n), q.id + ' ' + l + ' lengths ' + n);
  }));
  all.filter((q) => NEW.includes(q.id)).forEach((q) => assert.doesNotMatch(q.prompt.en, /\b(he|she|his|her)\b/i, q.id));
});
