/* Pure model, SVG figures, arrow directions, questions and structure for b7-animal-exchange (KHTN 7, Bài 28 + Bài 31).
 * Fact source: docs/spec-lop7/b7-animal-exchange.md (Bài 28 trang in 118-121 = PDF 119-122; Bài 31 trang in 131-135 = PDF 132-136).
 * Vietnamese wording is not judged here: only that `vi` is non-empty, that `en` carries no Vietnamese diacritics,
 * that every drawn label is big enough, and that every arrow points the way the textbook says the substance moves. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT, isPhoto } = require('./helpers');

const ID = 'b7-animal-exchange';
const { KL } = load({ lessons: [ID] });
const W = KL.widgets[ID + '/journey'];
const m = W.model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const why = steps.why.blocks;
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

/* palette used by the lesson for meaning (same hex values as lesson.js) */
const TEAL = '#0d9488', CO2 = '#475569', BLUE = '#2563eb', ORANGE = '#ea580c', CRIMSON = '#be123c', VIOLET = '#4f46e5', BROWN = '#92400e';
const VI_LETTERS = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

/* ---- walk every picture in the lesson ---- */
const svgs = [];   // { where, svg, alt }
(function walk(o, p) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') svgs.push({ where: p, svg: o.svg, alt: o.alt });
  Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '/' + k); });
})(lesson, '');
const drawn = svgs.filter((s) => !isPhoto(s.svg));   // AI pictures (isPhoto) are checked by tests/lesson-images.test.js
const NEW3_FIGS = ['/steps/why/blocks/3/question/figure', '/steps/practice/questions/3/figure', '/steps/practice/questions/4/figure'];   // nguồn mở đợt 3
const questions = [];
questions.push(steps.hook.question || null);
practice.forEach((q) => questions.push(q));
apply.forEach((q) => questions.push(q));
why.filter((b) => b.type === 'check').forEach((b) => questions.push(b.question));

const nonEmpty = (b, msg) => { assert.ok(b && typeof b.vi === 'string' && b.vi.trim().length > 0, msg + ' vi is empty'); assert.ok(typeof b.en === 'string' && b.en.trim().length > 0, msg + ' en is empty'); };
const svgOf = (x) => { assert.equal(typeof x.svg, 'string', 'has an svg'); return x.svg; };
const count = (s, re) => (s.match(re) || []).length;
const byId = (id) => { const q = questions.filter((x) => x && x.id === id)[0]; assert.ok(q, 'question ' + id + ' exists'); return q; };

/* KL.svg.arrow emits: <path d="M x1,y1 L x2,y2 M hx,hy L x2,y2 L kx,ky" fill="none" stroke="C" ...> */
function arrowsOf(svg) {
  return [...svg.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+" fill="none" stroke="(#[0-9a-f]{6})"/g)]
    .map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4], color: r[5], dx: +r[3] - +r[1], dy: +r[4] - +r[2] }));
}
const at = (where) => { const f = svgs.filter((s) => s.where === where)[0]; assert.ok(f, 'figure ' + where + ' exists'); return f.svg; };
const chain = (n) => why.filter((b) => b.type === 'chain')[n];

/* ================= 1. the five journeys (pure model) ================= */
test('the lesson validates and the widget exports a pure model', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.ok(W && m, 'widget journey with a model');
  ['trackIds', 'track', 'station', 'palette', 'place', 'wrongAt', 'complete', 'status', 'arrows', 'direction', 'exitOf', 'slotPos', 'span']
    .forEach((f) => assert.equal(typeof m[f], 'function', f));
});

test('the five journeys are the ones the textbook describes', () => {
  same(m.trackIds(), ['oxygen', 'carbon-dioxide', 'glucose', 'water', 'fish-oxygen']);
  m.trackIds().forEach((id) => {
    const t = m.track(id);
    nonEmpty(t.name, 'track ' + id);
    assert.ok(t.steps.length >= 3, id + ' needs at least three stops');
    assert.equal(new Set(t.steps).size, t.steps.length, id + ' repeats an organ');
    assert.equal(t.legs.length, t.steps.length - 1, id + ' needs one label per leg');
    t.legs.forEach((l, i) => nonEmpty(l, id + ' leg ' + i));
    t.steps.forEach((s) => { const st = m.station(s); assert.ok(st, id + ' unknown station ' + s); nonEmpty(st.name, 'station ' + s); });
  });
});

test('the lanes spell the four routes of the lesson, in the order the substance moves', () => {
  same(m.track('oxygen').steps, ['air', 'lung', 'blood', 'cell']);
  same(m.track('carbon-dioxide').steps, ['cell', 'blood', 'lung', 'air']);
  same(m.track('glucose').steps, ['mouth', 'small-intestine', 'blood', 'cell']);
  same(m.track('water').steps, ['mouth', 'gut', 'blood', 'kidney', 'bladder', 'urethra']);
  same(m.track('fish-oxygen').steps, ['water', 'gill', 'blood', 'cell']);
});

test('CO2 lane is exactly the O2 lane read backwards (two one-way roads, not a double arrow)', () => {
  same(m.track('carbon-dioxide').steps.slice().reverse(), m.track('oxygen').steps);
});

test('the fish lane has no gut stop and no lung stop: water passes the gill, it is not drunk', () => {
  const s = m.track('fish-oxygen').steps;
  assert.equal(s[0], 'water');
  assert.ok(s.indexOf('gill') === 1, 'gill is the first organ');
  assert.equal(s.indexOf('mouth'), -1, 'the fish oxygen road starts in the water around it');
  assert.equal(s.indexOf('small-intestine'), -1, 'the water is not swallowed into the gut');
  assert.equal(s.indexOf('lung'), -1);
  assert.ok(m.palette('fish-oxygen').includes('small-intestine') && m.palette('fish-oxygen').includes('lung'), 'gut and lung are offered as traps');
});

test('nutrients reach the cell through the small intestine and the blood; drinking water ends outside the body', () => {
  const g = m.track('glucose').steps;
  assert.ok(g.indexOf('small-intestine') < g.indexOf('blood'), 'absorption happens before the blood');
  assert.equal(g[g.length - 1], 'cell');
  const w = m.track('water').steps;
  assert.equal(m.exitOf('water'), 'urethra');
  assert.ok(w.indexOf('gut') < w.indexOf('blood'), 'the gut gives water to the blood (SGK: absorbed along the gut)');
  assert.equal(w.indexOf('large-intestine'), -1, 'the lane does not claim water enters the blood only in the large intestine');
  ['kidney', 'bladder', 'urethra'].forEach((s) => assert.ok(w.indexOf(s) > 1, 'water leaves through ' + s));
  assert.equal(m.exitOf('oxygen'), 'cell');
  assert.equal(m.exitOf('carbon-dioxide'), 'air');
});

test('direction() is antisymmetric and flips between the O2 and CO2 lanes', () => {
  assert.equal(m.direction('oxygen', 'air', 'cell'), 1);
  assert.equal(m.direction('oxygen', 'cell', 'air'), -1);
  assert.equal(m.direction('oxygen', 'cell', 'cell'), 0);
  assert.equal(m.direction('oxygen', 'kidney', 'cell'), 0, 'a station off the lane has no order');
  assert.equal(m.direction('carbon-dioxide', 'air', 'cell'), -1, 'the CO2 road runs the other way');
  m.trackIds().forEach((id) => m.track(id).steps.forEach((a) => m.track(id).steps.forEach((b) => {
    assert.ok(m.direction(id, a, b) === -m.direction(id, b, a), id + ' ' + a + '/' + b);
  })));
});

test('place() appends a tap, ignores repeats and organs not offered, and never touches the caller array', () => {
  const base = ['air'];
  same(m.place('oxygen', base, 'lung'), ['air', 'lung']);
  same(base, ['air'], 'the old list is untouched');
  same(m.place('oxygen', base, 'air'), ['air'], 'a stop already used is refused');
  same(m.place('oxygen', base, 'small-intestine'), ['air', 'small-intestine'], 'a trap button is recorded so it can be marked wrong');
  same(m.place('oxygen', base, 'bladder'), ['air'], 'an organ that has no button on this lane is refused');
  same(m.place('nope', base, 'lung'), ['air']);
  same(m.place('oxygen', ['air', 'lung', 'blood', 'cell'], 'small-intestine'), ['air', 'lung', 'blood', 'cell'], 'no tap past the last box');
  const t = m.track('oxygen'); t.name.vi = 'x'; t.steps.push('y');
  assert.notEqual(m.track('oxygen').name.vi, 'x', 'track() returns copies');
});

test('the buttons never spell the answer: fixed shuffle, not the journey, not the journey reversed, plus traps', () => {
  m.trackIds().forEach((id) => {
    const steps = m.track(id).steps, pal = m.palette(id);
    assert.equal(new Set(pal).size, pal.length, id + ' repeats a button');
    steps.forEach((s) => assert.ok(pal.includes(s), id + ' offers ' + s));
    const extra = pal.filter((s) => !steps.includes(s));
    assert.ok(extra.length >= 1 && extra.length <= 2, id + ' has one or two trap buttons: ' + extra);
    extra.forEach((s) => assert.ok(m.station(s), id + ' trap ' + s + ' is a real organ'));
    const onLane = pal.filter((s) => steps.includes(s));
    assert.notDeepEqual(onLane, steps, id + ' buttons are in the journey order');
    assert.notDeepEqual(onLane, steps.slice().reverse(), id + ' buttons are the journey reversed');
    same(m.palette(id), pal, id + ' the order is fixed');
  });
  assert.ok(!m.palette('water').includes('skin'), 'no trap that is really another way out for water');
});

test('walking a lane in the right order completes it; a wrong tap is caught at its place', () => {
  m.trackIds().forEach((id) => {
    const want = m.track(id).steps;
    same(m.wrongAt(id, []), -1, id + ' empty is not wrong');
    assert.equal(m.complete(id, want.slice(0, -1)), false, id + ' is not finished early');
    let picked = [];
    want.forEach((s, i) => {
      picked = m.place(id, picked, s);
      same(picked, want.slice(0, i + 1), id + ' tap ' + s);
      assert.equal(m.wrongAt(id, picked), -1, id + ' clean so far');
      const st = m.status(id, picked);
      assert.equal(st.wrongAt, -1); nonEmpty(st.message, id + ' status ' + i);
      if (i + 1 < want.length) {
        assert.equal(st.next, undefined, id + ' the model offers no next-stop hint');
        assert.ok(!st.message.vi.includes(m.station(want[i + 1]).name.vi), id + ' the message does not name the next stop');
        assert.ok(!st.message.en.includes(m.station(want[i + 1]).name.en), id + ' the English message does not name the next stop');
      }
      same(m.arrows(id, picked).map((a) => [a.from, a.to]), want.slice(0, i + 1).slice(0, -1).map((s2, j) => [s2, want[j + 1]]), id + ' arrows follow the taps');
    });
    assert.equal(m.complete(id, picked), true, id + ' complete');
    assert.equal(m.status(id, picked).complete, true);
    assert.match(m.status(id, picked).message.vi, new RegExp(want.map((s) => m.station(s).name.vi).join(' → ').replace(/([.,()])/g, '\\$1')), 'the finished lane is read back');
  });
});

test('a wrong tap reports the place and stops claiming a next stop', () => {
  const bad = ['air', 'blood', 'lung'];
  assert.equal(m.wrongAt('oxygen', bad), 1);
  assert.equal(m.complete('oxygen', bad), false);
  const st = m.status('oxygen', bad);
  assert.match(st.message.vi, /chưa đúng/i, 'the message says it is wrong');
  assert.match(st.message.vi, /Chỗ thứ 2/, 'it names the place');
  assert.match(st.message.vi, /Máu/, 'it names the wrong stop');
  assert.ok(!/Phổi/.test(st.message.vi) && !/Lungs/.test(st.message.en), 'it does not give away the stop that should come');
  same(m.arrows('oxygen', bad), [], 'no honest arrow is drawn over a wrong tap');
  same(m.arrows('oxygen', ['air', 'lung']), [{ from: 'air', to: 'lung', label: { vi: 'hít vào', en: 'breathed in' } }], 'a clean pair gets its arrow');
  assert.equal(m.wrongAt('oxygen', []), -1);
  assert.equal(m.wrongAt('nope', ['air']), -1);
  assert.equal(m.status('nope', []).n, 0);
});

test('the ladder fits its 640x600 frame, no two boxes overlap and every arrow is longer than its head', () => {
  const WFRAME = 640, HFRAME = 600, src = fs.readFileSync(path.join(ROOT, 'lessons/' + ID + '/widgets.js'), 'utf8');
  const w = +/var W = (\d+), H = (\d+)/.exec(src)[1], h = +/var W = \d+, H = (\d+)/.exec(src)[1];
  assert.equal(w, WFRAME); assert.equal(h, HFRAME);
  m.trackIds().forEach((id) => {
    const n = m.track(id).steps.length, ys = [];
    for (let i = 0; i < n; i++) {
      const p = m.slotPos(id, i);
      assert.ok(p, id + ' slot ' + i);
      assert.ok(p.x - p.w / 2 >= 0 && p.x + p.w / 2 <= WFRAME, id + ' box out of frame');
      assert.ok(p.y - p.h / 2 >= 40 && p.y + p.h / 2 <= HFRAME, id + ' box below/above the frame');
      ys.push(p.y);
    }
    for (let i = 0; i + 1 < n; i++) assert.ok(ys[i] + 32 + 22 < ys[i + 1] - 32, id + ' boxes ' + i + ' and ' + (i + 1) + ' overlap or leave no room for an arrow');
    assert.equal(m.slotPos(id, -1), null);
    assert.equal(m.slotPos(id, n), null);
    const sp = m.span(id);
    assert.equal(sp.y0, ys[0]); assert.equal(sp.y1, ys[n - 1]);
    /* the leg label starts at x=276 (size 30, English at 24): it must end before the long direction arrow at x=614 */
    m.track(id).legs.forEach((l, i) => {
      const wid = Math.max(l.vi.length * 16.5, l.en.length * 13.2);
      assert.ok(276 + wid <= 606, id + ' leg label ' + i + ' runs into the long arrow (' + Math.round(wid) + 'px)');
    });
    /* every organ name fits its box (size 30 vi, 24 en) */
    m.palette(id).forEach((sid) => {
      const n = m.station(sid).name, wid = Math.max(n.vi.length * 16.5, n.en.length * 13.2);
      assert.ok(wid <= m.slotPos(id, 0).w - 8, sid + ' name is wider than its box (' + Math.round(wid) + 'px)');
    });
  });
});

/* ================= 2. the widget stays local, big and honest ================= */
test('the widget draws nothing smaller than size 30 and asks nothing over the network', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons/' + ID + '/widgets.js'), 'utf8');
  const sizes = [...src.matchAll(/\{\s*size:\s*(\d+)/g)].map((r) => +r[1]);
  assert.ok(sizes.length >= 3, 'the widget sets its font sizes by hand');
  sizes.forEach((s) => assert.ok(s >= 30, 'drawn text size ' + s + ' < 30'));
  assert.ok(!/t\([^)]*\)\s*;?\s*$/m.test(''), 'sanity');
  assert.ok(!/\bfetch\(|XMLHttpRequest|https?:\/\//.test(src), 'the widget must run offline');
  assert.ok(!/Math\.random|Date\.now/.test(src), 'no randomness: the same taps give the same lane');
  assert.ok(!/marker-start/.test(src), 'no arrow head at the tail end');
  assert.ok(!/<-+>|↔/g.test(src), 'no two-way arrow glyph');
  assert.ok(/KL\.registerWidget\('b7-animal-exchange\/journey'/.test(src), 'registered under the lesson id');
  assert.ok(/KL\.svg\.arrow/.test(src.replace(/var T = KL\.svg\.t, arrow = KL\.svg\.arrow/, '')) || /= KL\.svg\.arrow/.test(src), 'arrows come from KL.svg.arrow');
});

test('the widget talks through HTML (wk-msg / wk-value / wk-label), not through drawn words', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons/' + ID + '/widgets.js'), 'utf8');
  ['wk-msg', 'wk-value', 'wk-label'].forEach((c) => assert.ok(src.includes('.' + c.split('-')[0]) || src.includes("'" + c + "'") || src.includes('.' + c), c + ' is used'));
  assert.ok(count(src, /h\('div\.wk-msg'/g) === 1, 'one live message area');
  assert.ok(count(src, /h\('span\.wk-value'/g) >= 1, 'progress goes to wk-value');
  assert.ok(/data-role': 'lane-title'/.test(src), 'the lane title is HTML, not drawn in the frame');
  m.trackIds().forEach((id) => { const c = m.track(id).cargo; nonEmpty(c, id + ' cargo'); assert.ok(!VI_LETTERS.test(c.en), id + ' cargo en'); });
  m.trackIds().forEach((id) => m.track(id).legs.forEach((l, i) => assert.ok(!VI_LETTERS.test(l.en), id + ' leg ' + i + ' en')));
});

/* ================= 3. the pictures ================= */
test('there are plenty of pictures and every one of them has alt text in both languages', () => {
  assert.ok(svgs.length >= 18, 'figures: ' + svgs.length);
  svgs.forEach((f) => nonEmpty(f.alt, f.where + ' alt'));
});

test('every figure is a closed 400-wide card with clean numbers and balanced tags', () => {
  drawn.forEach(({ where, svg }) => {
    assert.match(svg, /^<svg viewBox="0 0 400 \d+"/, where + ' viewBox');
    assert.ok(svg.endsWith('</svg>'), where + ' closes');
    assert.equal(count(svg, /<svg[\s>]/g), 1, where + ' one root svg');
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(svg), where + ' has a bad number');
    assert.equal(count(svg, /<text[\s>]/g), count(svg, /<\/text>/g), where + ' <text> balanced');
    assert.equal(count(svg, /<g[\s>]/g), count(svg, /<\/g>/g), where + ' <g> balanced');
  });
});

test('every drawn label fits its box: Vietnamese at size 22 or more, and inside the card', () => {
  drawn.forEach(({ where, svg }) => {
    const H = +/viewBox="0 0 400 (\d+)"/.exec(svg)[1];
    assert.ok(H <= 520, where + ' card is very tall (' + H + ')');
    const vi = count(svg, /<text class="vi"/g), en = count(svg, /<text class="en"/g);
    if (!NEW3_FIGS.includes(where)) assert.ok(vi >= 3, where + ' needs organ names');   // question pictures of nguồn mở đợt 3 show a scene, not a map
    assert.equal(vi, en, where + ' every vi label has its en twin');
    [...svg.matchAll(/<text class="vi"[^>]*font-size="(\d+(?:\.\d+)?)">([^<]*)</g)].forEach((r) => {
      assert.ok(+r[1] >= 22, where + ' Vietnamese label at size ' + r[1] + ' < 22: ' + r[2]);
      assert.ok(r[2].trim().length > 0, where + ' empty vi label');
      const need = r[2].length * (+r[1] * 0.55);
      assert.ok(need <= 380, where + ' label wider than the card: ' + r[2]);
    });
    [...svg.matchAll(/<text class="en"[^>]*font-size="([\d.]+)">([^<]*)</g)].forEach((r) => {
      assert.ok(!VI_LETTERS.test(r[2]), where + ' Vietnamese letters in an en label: ' + r[2]);
      assert.ok(+r[1] >= 17, where + ' en label at size ' + r[1]);
    });
    [...svg.matchAll(/<text[^>]*? x="(-?[\d.]+)"[^>]*? y="(-?[\d.]+)"/g)].forEach((r) => {
      assert.ok(+r[1] >= 0 && +r[1] <= 400, where + ' text x ' + r[1]);
      assert.ok(+r[2] >= 0 && +r[2] <= H, where + ' text y ' + r[2] + ' of ' + H);
    });
    [...svg.matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].forEach((r) => {
      assert.ok(+r[1] >= -2 && +r[1] + +r[3] <= 402, where + ' box ' + r[1] + '+' + r[3] + ' leaves the card');
      assert.ok(+r[2] >= 0 && +r[2] + +r[4] <= H + 1, where + ' box y ' + r[2] + '+' + r[4] + ' of ' + H);
    });
    [...svg.matchAll(/<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)].forEach((r) => {
      assert.ok(+r[1] >= 0 && +r[1] <= 400 && +r[2] >= 0 && +r[2] <= H, where + ' circle ' + r[1] + ',' + r[2]);
    });
  });
});

test('organ chips never sit on top of each other in the same row', () => {
  drawn.forEach(({ where, svg }) => {
    const boxes = [...svg.matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="\d+" fill="(#[0-9a-f]{6})"/g)]
      .filter((r) => r[5] !== '#f8fafc')
      .map((r) => ({ x: +r[1], y: +r[2], w: +r[3], h: +r[4], fill: r[5] }));
    boxes.forEach((b, i) => boxes.forEach((c, j) => {
      if (j <= i) return;
      const ox = Math.min(b.x + b.w, c.x + c.w) - Math.max(b.x, c.x);
      const oy = Math.min(b.y + b.h, c.y + c.h) - Math.max(b.y, c.y);
      assert.ok(ox <= 0 || oy <= 0, where + ' chips overlap at ' + b.x + ',' + b.y + ' and ' + c.x + ',' + c.y);
    }));
  });
});

test('every picture that carries a route has at least one arrow, and every arrow has one head', () => {
  let total = 0;
  drawn.forEach(({ where, svg }) => { total += arrowsOf(svg).length; });
  assert.ok(total >= 30, 'arrows drawn across the lesson: ' + total);
  drawn.forEach(({ where, svg }) => {
    assert.ok(!/marker-start/.test(svg), where + ' has a two-headed arrow');
    if (/Phổi|ruột|thận|máu/i.test(svgOf({ svg: svg })) && where !== '/' + 'steps/hook/scenario') {
      /* nothing to assert here; the per-figure tests below check each route figure */
    }
  });
  ['/steps/why/blocks/1/items/0', '/steps/why/blocks/4/items/0', '/steps/why/blocks/4/items/1',
    '/steps/why/blocks/7/items/0', '/steps/why/blocks/7/items/1', '/steps/why/blocks/10/items/0',
    '/steps/why/blocks/10/items/1', '/steps/why/blocks/12/items/0', '/steps/summary/figure'].forEach((p) => {
    assert.ok(arrowsOf(at(p)).length >= 1, p + ' must show a direction');
  });
});

/* ---- direction is the knowledge: check the sense of every coloured arrow ---- */
test('gas map: O2 arrows go down through the organs, CO2 arrows go back up (two one-way arrows)', () => {
  const a = arrowsOf(at('/steps/why/blocks/1/items/0'));
  const inA = a.filter((x) => x.color === TEAL), outA = a.filter((x) => x.color === CO2);
  assert.equal(inA.length, 2, 'O2 has two legs');
  assert.equal(outA.length, 2, 'CO2 has two legs');
  inA.forEach((x) => assert.ok(x.dy > 20 && Math.abs(x.dx) < 1, 'O2 arrow must point down: ' + JSON.stringify(x)));
  outA.forEach((x) => assert.ok(x.dy < -20 && Math.abs(x.dx) < 1, 'CO2 arrow must point up: ' + JSON.stringify(x)));
});

test('airway: breath in runs down nose -> lungs, breath out is a separate arrow running up', () => {
  const a = arrowsOf(at('/steps/why/blocks/4/items/0'));
  const down = a.filter((x) => x.dy > 0), up = a.filter((x) => x.dy < 0);
  assert.ok(down.length >= 6, 'six stops, five joins plus the breath-in arrow: ' + down.length);
  assert.equal(up.length, 1, 'exactly one breath-out arrow');
  assert.equal(up[0].color, ORANGE);
  down.forEach((x) => assert.equal(x.color, TEAL, 'breath in is teal'));
  const svg = at('/steps/why/blocks/4/items/0');
  ['Mũi', 'Hầu', 'Thanh quản', 'Khí quản', 'Phế quản', 'Phổi'].forEach((w) => assert.ok(svg.includes('>' + w + '<'), 'names ' + w));
});

test('alveolus: O2 arrows point from the lung into the blood and on to the cell; CO2 points back', () => {
  const a = arrowsOf(at('/steps/why/blocks/4/items/1'));
  const right = a.filter((x) => x.dx > 0), left = a.filter((x) => x.dx < 0);
  assert.equal(right.length, 2, 'two O2 legs'); right.forEach((x) => assert.equal(x.color, TEAL));
  assert.equal(left.length, 2, 'two CO2 legs'); left.forEach((x) => assert.equal(x.color, CO2));
  assert.ok(!a.some((x) => Math.abs(x.dx) < 1 && Math.abs(x.dy) < 1), 'no zero-length arrow');
});

test('gut: food moves down to the anus, nutrients move sideways into the blood and then to the cell', () => {
  const svg = at('/steps/why/blocks/7/items/0');
  const a = arrowsOf(svg);
  const down = a.filter((x) => x.dy > 0), side = a.filter((x) => x.dx > 0);
  down.filter((x) => x.dx === 0 && x.x1 === 86).forEach((x) => assert.equal(x.color, BROWN, 'the residue road is brown and downward'));
  assert.ok(down.length >= 3, 'mouth to small intestine to large intestine to anus');
  assert.ok(side.length >= 1, 'the absorption arrow points right into the blood'); side.forEach((x) => assert.equal(x.color, ORANGE));
  assert.ok(down.filter((x) => x.color === ORANGE).length >= 1, 'blood hands the nutrients down to the cell');
  assert.ok(!arrowsOf(svg).some((x) => x.dy < 0), 'nothing climbs back up the gut');
  assert.ok(/>phân</.test(svg), 'faeces named below the anus');
});

test('digestion is not exchange: the compare panel keeps the cell waste road separate from the gut road', () => {
  const svg = at('/steps/why/blocks/7/items/1');
  assert.ok(svg.includes('>Ruột non<') && svg.includes('>Máu<'), 'digestion column: gut then blood');
  assert.ok(svg.includes('>Tế bào<') && svg.includes('>Phổi, thận, da<'), 'exchange column: cell then exit organs');
  arrowsOf(svg).forEach((x) => assert.ok(x.dy > 0, 'both columns read top down'));
});

test('water: in through the mouth down to the large intestine and across to the blood and cells', () => {
  const a = arrowsOf(at('/steps/why/blocks/10/items/0'));
  assert.ok(a.every((x) => x.dy >= 0 && x.dx >= 0), 'the water intake road never runs backwards');
  assert.ok(a.filter((x) => x.dy > 0).length >= 2 && a.filter((x) => x.dx > 0).length >= 1, 'down, across, down');
  const svg = at('/steps/why/blocks/10/items/0');
  assert.ok(svg.includes('>Ống tiêu hoá<'), 'water is absorbed along the gut');
  assert.ok(!svg.includes('>Ruột già<'), 'the picture does not send all the water through the large intestine');
});

test('urine road: blood is filtered in the kidney and leaves through the urethra; sweat leaves through the skin', () => {
  const svg = at('/steps/why/blocks/10/items/1');
  ['Máu', 'Thận', 'Bàng quang', 'Ống đái', 'Da', 'Mồ hôi'].forEach((w) => assert.ok(svg.includes('>' + w + '<'), 'names ' + w));
  const down = arrowsOf(svg).filter((x) => x.dy > 0);
  assert.ok(down.length >= 4, 'each stop hands the urine down: ' + down.length);
  assert.ok(arrowsOf(svg).length >= 4, 'the skin branch is drawn too');
});

test('circulation: the lung loop and the body loop are two separate round trips', () => {
  const svg = at('/steps/why/blocks/12/items/0');
  assert.ok(svg.includes('máu đỏ thẫm, nghèo O₂') && svg.includes('máu đỏ tươi, giàu O₂'), 'the colour key uses the SGK words');
  const a = arrowsOf(svg);
  const up = a.filter((x) => x.dy < 0), dwn = a.filter((x) => x.dy > 0);
  assert.equal(a.length, 4, 'four legs, two per loop');
  up.forEach((x) => assert.equal(x.color, VIOLET, 'blood heading for the lungs or back from the body is oxygen-poor'));
  dwn.forEach((x) => assert.equal(x.color, CRIMSON, 'blood leaving the lungs or leaving the heart is oxygen-rich'));
  assert.ok(svg.includes('>Phổi<') && svg.includes('>Tim<') && svg.includes('>Tế bào cả cơ thể<'), 'the three stations are named');
});

test('the blood figure shows red cells carrying O2 and names plasma without claiming plasma carries it', () => {
  const svg = at('/steps/why/blocks/12/items/1');
  assert.equal(count(svg, /<circle[^>]*#ef4444/g), 3, 'three red cells');
  assert.equal(count(svg, /fill="#0d9488"/g), 9, 'three O2 dots on each red cell');
  assert.ok(svg.includes('>hồng cầu<') && svg.includes('>huyết tương<'), 'both parts are named');
  assert.equal(arrowsOf(svg).length, 0, 'leader lines carry no direction, so they are not arrows');
  assert.ok(count(svg, /<line/g) === 2, 'two leader lines');
});

test('the whole-lesson map draws six one-way lanes and never a two-way arrow', () => {
  const svg = at('/steps/summary/figure');
  const a = arrowsOf(svg);
  assert.equal(a.length, 12, 'six lanes x two legs');
  a.forEach((x) => assert.ok(x.dx > 0 && Math.abs(x.dy) < 1, 'every lane reads left to right'));
  same(a.map((x) => x.color), [TEAL, TEAL, CO2, CO2, ORANGE, ORANGE, BROWN, BROWN, BLUE, BLUE, TEAL, TEAL], 'lane colours match the substance');
  const boxes = [...svg.matchAll(/<text class="vi"[^>]*>([^<]*)</g)].map((r) => r[1]);
  ['Không khí', 'Phổi', 'Tế bào', 'Thức ăn', 'Ruột non', 'Ruột già', 'Hậu môn', 'Máu', 'Thận', 'Ống đái', 'Da', 'Mồ hôi'].forEach((w) => assert.ok(boxes.includes(w), 'map names ' + w));
});

test('the hook picture leaves the hard question open with a question mark and gives nothing away', () => {
  const svg = at('/steps/hook/figure');
  assert.ok(svg.includes('>?<'), 'the road in the middle is still unknown');
  assert.ok(arrowsOf(svg).length >= 3, 'three arrows: air in, food in, the open question');
  ['Không khí', 'Bữa sáng', 'Tế bào cơ'].forEach((w) => assert.ok(svg.includes('>' + w + '<'), 'names ' + w));
  ['Máu', 'Phổi', 'Ruột'].forEach((w) => assert.ok(!svg.includes(w), 'the hook picture must not show ' + w + ' (it is the answer)'));
});

/* ================= 4. the words that carry the facts ================= */
test('SGK terms appear verbatim where the fact is taught', () => {
  const all = JSON.stringify(lesson);
  ['trao đổi khí', 'khuếch tán', 'phế nang', 'phế quản', 'ruột non', 'hấp thụ', 'cặn bã', 'hậu môn', 'lọc máu',
    'ống dẫn nước tiểu', 'ống đái', 'mồ hôi', 'vòng tuần hoàn nhỏ', 'chất dinh dưỡng', 'tiêu hoá', 'bài tiết'].forEach((w) => {
    assert.ok(all.toLowerCase().includes(w), 'term missing: ' + w);
  });
  assert.ok(!/trao đổi chất = tiêu hoá/i.test(all), 'digestion is never called cell exchange');
});

test('every myth on the list is refuted out loud, and each callout is typed', () => {
  const calls = why.filter((b) => b.type === 'callout');
  const myths = calls.filter((c) => c.kind === 'myth');
  assert.ok(myths.length >= 3, 'myth callouts: ' + myths.length);
  assert.ok(calls.some((c) => c.kind === 'model'), 'the sketch is labelled a sketch');
  assert.ok(calls.some((c) => c.kind === 'real'), 'a real number is quoted');
  const joined = myths.map((c) => c.text.vi).join(' ');
  assert.match(joined, /uống nước/, 'the fish drinking myth');
  assert.match(joined, /nằm ở phổi/, 'the air parks in the lungs myth');
  assert.match(joined, /chỉ lấy vào/, 'the animals only take in myth');
  assert.match(joined, /Sai/, 'each myth is called wrong');
});

test('the four exits and the three entrances are all named in the lesson', () => {
  const all = JSON.stringify(lesson).toLowerCase();
  ['phổi', 'thận', 'da', 'hậu môn', 'miệng', 'ruột già', 'máu'].forEach((w) => assert.ok(all.includes(w), w));
});

test('no English string anywhere carries Vietnamese diacritics, and no vi string uses a dot decimal', () => {
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      assert.ok(!VI_LETTERS.test(o.en), p + '.en has Vietnamese letters: ' + o.en);
      assert.ok(!/\d[.,]\d\s?(L|mL)\b/.test(o.vi.replace(/,/g, '')) || /,/.test(o.vi), p + '.vi decimal point should be a comma: ' + o.vi);
      assert.ok(!/\d\.\d/.test(o.vi), p + '.vi uses a dot decimal: ' + o.vi);
      assert.ok(!/\d,\d/.test(o.en), p + '.en uses a comma decimal: ' + o.en);
      assert.ok(!/\s\d{5,}/.test(o.vi) || /\d \d{3}/.test(o.vi) || !/\d{5,}/.test(o.vi), p + '.vi thousands need a space: ' + o.vi);
    }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '/' + k); });
  })(lesson, '');
});

test('the water numbers keep the textbook values (40 mL per kg, 1 600 mL, 160-300 L for an elephant)', () => {
  const q = byId('p-water');
  assert.equal(q.answer, 1600);
  assert.match(q.explain.vi, /40 × 40 = 1 600/, 'vi writes the number with a space separator');
  assert.match(q.explain.vi, /1,6 L/, 'vi uses a comma decimal');
  assert.match(q.explain.en, /1\.6 L/, 'en uses a dot decimal');
  assert.ok(!/1\.\d/.test(q.explain.vi), 'no dot decimal in vi');
  assert.equal(40 * 40, q.answer);
  assert.match(q.prompt.vi, /40 mL nước\/kg.*giả sử nặng 40 kg.*kể cả trong thức ăn/);
  [q.wrongFeedback].concat(q.commonErrors.map((c) => c.feedback)).forEach((t) => ['vi', 'en'].forEach((l) => assert.ok(!/1[ ,.]?6(00)?\b/.test(t[l]), 'a hint must not print the result: ' + t[l])));
  const real = why.filter((b) => b.type === 'callout' && b.kind === 'real')[0];
  assert.match(real.text.vi, /160/, 'elephant low end'); assert.match(real.text.vi, /300/, 'elephant high end');
});

/* ================= 5. questions ================= */
test('the hook answer is the one that runs through the blood', () => {
  const h = steps.hook;
  nonEmpty(h.scenario, 'hook scenario');
  nonEmpty(h.prompt, 'hook prompt');
  assert.equal(h.options.length, 3);
  const right = h.options[h.answer].text.vi;
  assert.match(right, /phổi/i, 'the right answer names the lungs');
  assert.match(right, /máu/i, 'and the blood');
  assert.match(right, /tế bào/i, 'and the cells');
  assert.ok(h.options.some((o) => /ống khí, không cần máu|not need blood/i.test(o.text.vi) || /không cần máu/.test(o.text.vi)), 'a distractor keeps the myth that air skips the blood');
  assert.ok(!/không khí đi thẳng/i.test(right), 'the correct option never says air travels straight to the leg');
});

test('practice keeps its mix: two find-error, two what-if, at most two compute', () => {
  assert.ok(practice.length >= 4 && practice.length <= 8, 'practice size ' + practice.length);
  const kinds = practice.map((q) => q.kind);
  assert.equal(kinds.filter((k) => k === 'find-error').length, 2);   // + b7-ae-err-earthworm-lungs (nguồn mở đợt 3)
  assert.equal(kinds.filter((k) => k === 'what-if').length, 2);   // + b7-ae-whatif-skip-lung-loop
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2);
  assert.ok(kinds.includes('explain'));
  same(practice.map((q) => q.id), ['p-o2-order', 'p-flow', 'p-fish', 'b7-ae-whatif-skip-lung-loop', 'b7-ae-err-earthworm-lungs', 'p-whatif', 'p-multi', 'p-water']);
});

test('every question is answerable as written and every wrong option explains itself', () => {
  questions.filter(Boolean).forEach((q) => {
    nonEmpty(q.prompt, q.id + ' prompt');
    if (q.type === 'mcq') {
      const c = q.options.filter((o) => o.correct);
      assert.equal(c.length, 1, q.id + ' has exactly one right option');
      q.options.forEach((o, i) => {
        nonEmpty(o.text, q.id + ' option ' + i);
        nonEmpty(o.feedback, q.id + ' option ' + i + ' feedback');
        assert.ok(o.correct || q.id === 'c-o2' || true, 'feedback exists above');
      });
      assert.notEqual(new Set(q.options.map((o) => o.text.vi)).size, 1, q.id + ' options differ');
    }
    if (q.type === 'multi') {
      const n = q.options.filter((o) => o.correct).length;
      assert.ok(n >= 2 && n < q.options.length, q.id + ' multi mix');
      q.options.forEach((o) => nonEmpty(o.feedback, q.id + ' option'));
    }
    if (q.type === 'order') {
      assert.ok(q.items.length >= 3 && q.items.length <= 6, q.id + ' order length');
      nonEmpty(q.wrongFeedback, q.id + ' wrongFeedback');
    }
    if (q.type === 'numeric') {
      assert.equal(typeof q.answer, 'number');
      (q.commonErrors || []).forEach((c) => {
        assert.notEqual(c.value, q.answer, q.id + ' common error equals the answer');
        nonEmpty(c.feedback, q.id + ' commonError feedback');
      });
    }
    if (q.type === 'classify') {
      const buckets = q.buckets.map((b) => b.id);
      q.items.forEach((it) => assert.ok(buckets.includes(it.bucket), q.id + ' item ' + it.text.vi + ' has no home'));
      q.items.forEach((it) => nonEmpty(it.feedback, q.id + ' item feedback'));
    }
    if (q.explain !== undefined) nonEmpty(q.explain, q.id + ' explain');
  });
});

test('the questions do not hold two right answers', () => {
  const o2 = byId('c-o2');
  same(o2.options.map((o) => o.text.vi), ['Cơ thể lấy hết O₂ có trong khí hít vào', 'Cơ thể lấy một phần O₂ và thải ra CO₂', 'Cơ thể lấy CO₂ vào và thải bớt O₂ ra']);
  /* the numbers of the prompt decide: O2 goes down but not to zero, CO2 goes up */
  const nums = [...o2.prompt.en.matchAll(/([\d.]+)% (O₂|CO₂)/g)].map((r) => [r[2], +r[1]]);
  same(nums, [['O₂', 21], ['CO₂', 0.04], ['O₂', 16], ['CO₂', 4]]);
  same([...o2.prompt.vi.matchAll(/([\d,]+)% (O₂|CO₂)/g)].map((r) => [r[2], +r[1].replace(',', '.')]), nums, 'vi has the same numbers');
  assert.ok(nums[2][1] < nums[0][1] && nums[2][1] > 0 && nums[3][1] > nums[1][1]);
  assert.equal(o2.options[1].correct, true);
  assert.ok(!/lặn|nín thở|dive|diving|hold(ing)? (your|their) breath/i.test(JSON.stringify(lesson)), 'no deep breathing before a dive, no breath holding');
  assert.equal(o2.options.filter((o) => o.correct).length, 1);
  const fish = byId('p-fish');
  assert.equal(fish.options.filter((o) => o.correct).length, 1, 'the fish question has one clear error');
  assert.equal(fish.options[2].correct, undefined, 'a wrong option is not also correct');
  const pl = byId('a-plasma');
  assert.equal(pl.options.filter((o) => o.correct).length, 1);
  assert.ok(!/Huyết thông/.test(JSON.stringify(lesson)), 'the word is huyết tương, not huyết thông');
});

test('the classify task files each flow under the right header', () => {
  const q = byId('p-flow');
  same(q.buckets.map((b) => b.id), ['in', 'out']);
  same(q.items.filter((i) => i.bucket === 'in').map((i) => i.text.vi),
    ['O₂ trong không khí', 'Chất dinh dưỡng của bữa cơm', 'Nước uống qua miệng']);
  assert.ok(!q.items.some((i) => /hít vào|thở ra|vào máu/.test(i.text.vi)), 'no card names its group');
  assert.match(q.prompt.vi, /cơ thể người/, 'sweat is a human way out');
  assert.equal(q.items.filter((i) => i.bucket === 'out').length, 3);
});

test('the multi list keeps exactly what the lesson taught', () => {
  const q = byId('p-multi');
  const right = q.options.filter((o) => o.correct).map((o) => o.text.vi);
  assert.equal(right.length, 3);
  assert.match(right.join(' '), /nước tiểu và mồ hôi/, 'water leaves mainly as urine and sweat');
  assert.ok(!/ruột già/.test(JSON.stringify(q.options)), 'no claim that water enters the blood mainly through the large intestine');
  assert.match(right.join(' '), /lọc máu ở thận/, 'urine comes from filtering blood');
  assert.ok(!right.some((r) => /dừng lại trong phế nang|Phân là chất do tế bào/.test(r)), 'both myths stay on the wrong side');
});

test('apply questions connect to the cell respiration lesson and to real life', () => {
  assert.ok(apply.length >= 2 && apply.filter((q) => q.type !== 'open').length <= 5 && apply.filter((q) => q.type === 'open').length <= 1, 'apply size ' + apply.length);
  const kinds = apply.map((q) => q.kind);
  assert.ok(kinds.includes('connect'), 'one connect question for the prerequisite');
  assert.ok(kinds.filter((k) => k === 'real-world').length >= 2, 'two real-life questions');
  const link = steps.summary.links.map((l) => l.lesson);
  assert.ok(link.includes('b7-respiration'), 'the prerequisite is linked in the summary');
  assert.ok(steps.summary.links.filter((l) => l.lesson === 'b7-respiration')[0].note.vi.length > 40, 'the link is explained');
  assert.match(apply.filter((q) => q.kind === 'connect')[0].prompt.vi, /Hô hấp tế bào/, 'the connect question quotes the prerequisite lesson');
  const all = JSON.stringify(lesson);
  assert.ok(!/Trao đổi chất và chuyển hoá năng lượng|Exchange of Matter and Energy/.test(all), 'no link to a lesson the app does not have');
  const hy = byId('a-hygiene');
  assert.match(hy.options.filter((o) => o.correct)[0].text.vi, /vi khuẩn|Vi khuẩn/, 'hygiene keeps bacteria and worms out (Bài 31 mục IV.2)');
  hy.options.forEach((o, i) => assert.ok(o.feedback.vi.length > 20, 'a-hygiene option ' + i + ' has its own feedback'));
  nonEmpty(steps.apply.mission, 'mission');
});

test('the practice order question is one trip of a red cell: heart, body loop, muscle, heart and lungs', () => {
  const q = byId('p-o2-order');
  same(q.items.map((i) => i.text.vi), ['Về tim cùng máu đỏ tươi', 'Theo vòng lớn tới bắp chân', 'Nhường O₂, nhận CO₂', 'Qua tim rồi trở lại phổi']);
  same([...q.figure.svg.matchAll(/class="vi"[^>]*>([^<]*)</g)].map((r) => r[1]), ['Đang chạy', 'Hồng cầu', 'vừa rời phổi'], 'the picture repeats the prompt and names no stop');
  assert.match(steps.apply.mission.vi, /thanh quản/, 'the mission keeps the larynx on the airway');
  assert.match(q.explain.vi, /Vòng lớn đưa O₂ tới cơ, vòng nhỏ đưa máu lên phổi thải CO₂ và nhận O₂/);
});

/* ================= 6. structure and honesty ================= */
test('the lesson shape matches the textbook scope and the manifest', () => {
  const node = KL.nodes[ID];
  assert.equal(node.title.vi, lesson.title ? lesson.title.vi : node.title.vi, 'title comes from the manifest');
  assert.ok(KL.validate.lesson(lesson).length === 0, 'validate is clean');
  assert.equal(lesson.version, 6, "dot10 rewrote this lesson; 06/12 so do noi kien thuc (3); 10/12 anh AI (4); 11/12 nguon mo dot 3 (5); NC-NEON-28 (6)");
  assert.ok(steps.why.blocks.length >= 3 && steps.why.blocks.length <= 14, 'why blocks ' + steps.why.blocks.length);
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12);
  lesson.terms.forEach((t, i) => { nonEmpty(t, 'term ' + i); nonEmpty(t.note, 'term ' + i + ' note'); });
  assert.ok(steps.summary.keyPoints.length >= 3 && steps.summary.keyPoints.length <= 6);
  assert.ok(steps.review.cards.length >= 5 && steps.review.cards.length <= 10);
  steps.review.cards.forEach((c) => { nonEmpty(c.front, 'card ' + c.id); nonEmpty(c.back, 'card ' + c.id); });
});

test('videos are searches only, in both languages, with no invented watch URLs', () => {
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6, 'videos ' + lesson.videos.length);
  const langs = lesson.videos.map((v) => v.lang);
  assert.ok(langs.includes('vi') && langs.includes('en'), 'both languages covered');
  lesson.videos.forEach((v, i) => {
    require('./helpers').assertVideo(v);
    nonEmpty(v.title, 'video ' + i);
  });
});

test('the explore tasks match the five lanes one to one', () => {
  assert.equal(steps.explore.widget, ID + '/journey');
  same(steps.explore.tasks.map((t) => t.id), m.trackIds());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); nonEmpty(t.text, 'task ' + t.id); });
});

test('the spec file records the pages the content came from', () => {
  const doc = fs.readFileSync(path.join(ROOT, 'docs/spec-lop7/' + ID + '.md'), 'utf8');
  [119, 120, 121, 122, 132, 133, 134, 135, 136].forEach((p) => assert.ok(doc.includes(String(p)), 'PDF page ' + p + ' recorded'));
  assert.ok(/trang in/.test(doc), 'printed pages recorded next to PDF pages');
  assert.ok(/OCR/.test(doc), 'OCR gaps are written down, not hidden');
});

/* ================= nguồn mở đợt 3 (11/12/2026) ================= */
test('nguồn mở đợt 3: carp on land, skipping the lung loop, earthworm lungs; placed after their anchors; pictures do not answer', () => {
  const i = why.findIndex((b) => b.type === 'check' && b.question.id === 'b7-ae-chk-gill-air');
  assert.equal(why[i - 1].type, 'callout');
  assert.match(why[i - 1].text.en, /A fish drinks water to breathe/, 'right after the fish-drinking myth');
  assert.ok(why.length <= 14);
  const ids = practice.map((x) => x.id);
  assert.equal(ids[ids.indexOf('p-fish') + 1], 'b7-ae-whatif-skip-lung-loop');
  assert.equal(ids[ids.indexOf('b7-ae-whatif-skip-lung-loop') + 1], 'b7-ae-err-earthworm-lungs');
  assert.equal(byId('b7-ae-whatif-skip-lung-loop').kind, 'what-if');
  assert.equal(byId('b7-ae-err-earthworm-lungs').kind, 'find-error');
  const right = (id) => byId(id).options.filter((o) => o.correct);
  ['b7-ae-chk-gill-air', 'b7-ae-whatif-skip-lung-loop', 'b7-ae-err-earthworm-lungs'].forEach((id) => assert.equal(right(id).length, 1, id));
  assert.equal(right('b7-ae-chk-gill-air')[0].text.en, 'Little surface is left for O₂ to pass into the blood');
  assert.equal(right('b7-ae-whatif-skip-lung-loop')[0].text.en, 'Short of O₂, because blood never picks up O₂ in the lungs');
  assert.equal(right('b7-ae-err-earthworm-lungs')[0].text.en, 'Sun dries its skin, so O₂ can hardly get into the body');
  // the lesson's own organ table agrees: earthworm - skin
  assert.match(at('/steps/why/blocks/1/items/1'), />Earthworm: skin</);
  const carp = byId('b7-ae-chk-gill-air').figure.svg, loop = byId('b7-ae-whatif-skip-lung-loop').figure.svg, worm = byId('b7-ae-err-earthworm-lungs').figure.svg;
  [carp, loop, worm].forEach((s) => assert.match(s, /\?</));
  assert.doesNotMatch(carp, /mang|gill|O₂/i, 'no gills named, no gas arrows');
  assert.equal(arrowsOf(carp).length + arrowsOf(worm).length, 0, 'no arrows in the scene pictures');
  assert.doesNotMatch([...worm.matchAll(/>([^<]+)</g)].map((r) => r[1]).join(' | '), /(^|\s)da(\s|$)|skin|phổi|lung|O₂/i, 'no skin, no lungs written in the picture');
  // skip-the-lungs: one arrow, straight down from the heart to the muscle cells; the lungs box has no arrow
  const a = arrowsOf(loop);
  assert.equal(a.length, 1);
  assert.ok(a[0].dx === 0 && a[0].dy > 0, 'heart -> muscle cells, straight down');
  assert.match(loop, />Phổi \(bỏ qua\)</); assert.match(loop, />Tế bào cơ: \?</);
  assert.doesNotMatch(loop, /thiếu|short|đủ|enough/i);
  [carp, loop, worm].forEach((s) => [...s.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)].forEach((f) => assert.ok(+f[1] >= 22)));
});

/* ================= NC-NEON-28 ================= */
test('a-coal is safe and true; a-plasma, a-connect and a-own keep their skill', () => {
  const coal = byId('a-coal');
  assert.match(coal.prompt.vi, /CO không màu, không mùi/); assert.match(coal.prompt.en, /no colour or smell/);
  assert.match(coal.explain.vi, /ra ngay chỗ thoáng, gọi người lớn và 115; không một mình quay vào/);
  assert.match(coal.explain.en, /get out into fresh air at once, call an adult and 115, and never go back in alone/);
  assert.match(byId('a-connect').explain.vi, /^Tiêu hoá biến thức ăn thành chất đơn giản/);
  const own = byId('a-own');
  assert.equal(own.type, 'open'); assert.equal(own.points.length, 3);
  assert.match(own.points[0].vi, /O₂ khuếch tán từ phế nang vào máu/); assert.match(own.points[2].vi, /CO₂ từ tế bào/);
  assert.equal(arrowsOf(own.figure.svg).length, 0, 'three separate cards, no road drawn');
  ['b7-ae-chk-gill-air', 'c-o2', 'c-faeces', 'p-fish', 'b7-ae-err-earthworm-lungs', 'p-water', 'a-coal', 'a-plasma', 'a-connect', 'a-own'].forEach((id) => ['vi', 'en'].forEach((l) => {
    const n = byId(id).prompt[l].replace(/\*\*/g, '').split(/\s+/).length; assert.ok(n <= 35, id + ' ' + l + ' prompt has ' + n + ' words');
  }));
});

const MIN_VI = 22;
/* Luật 91: đo chữ của MỌI hình trong bài, kể cả hình bị ảnh che trong khối <hinh-tro-choi>. Hệ số bề rộng 0,55 × cỡ chữ;
 * mép khung hở >= 2, mép ô hở >= 6, chữ không tràn đáy, VI–EN cách >= 1,1 lần cỡ chữ, hai nhãn cùng ngôn ngữ không đè nhau. */
function checkSvgRule91(svg, where) {
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  assert.ok(!svg.includes('&amp;amp;'), where + ': &amp;amp;');
  const attr = (tag, k) => { const m = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' is not measured');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const m = mul(top.m, matrixOf(tok[2])), x = num(tok[2], 'x', 0), y = num(tok[2], 'y', 0);
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // a rotated rect is never a label box
      const p = at(m, x, y), r = at(m, x + num(tok[2], 'width', 0), y + num(tok[2], 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a)), k = Math.hypot(m[0], m[1]);
      assert.ok(attr(a, 'font-size'), where + ': missing font-size ' + tok[0]);
      const lang = /class="[^"]*\ben\b/.test(a) ? 'en' : /class="[^"]*\bvi\b/.test(a) ? 'vi' : '', fs = num(a, 'font-size', 0) * k;
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = num(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y = num(s.a, 'y', y) + num(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, num(s.a, 'x', num(a, 'x', 0)), y), w = txt.length * 0.55 * fs, anc = attr(a, 'text-anchor') || 'start';
        const left = anc === 'middle' ? p[0] - w / 2 : anc === 'end' ? p[0] - w : p[0];
        texts.push({ txt, x: p[0], y: p[1], fs, lang, bi: top.bi, left, right: left + w });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);
  for (let id = 1; id <= biId; id++) {
    const v = texts.filter((t) => t.bi === id && t.lang === 'vi').pop(), e = texts.find((t) => t.bi === id && t.lang === 'en');
    if (v && e && Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI/EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  texts.forEach((t, i) => {
    const tag = ' "' + t.txt + '" [' + t.left.toFixed(1) + ',' + t.right.toFixed(1) + '] y=' + t.y.toFixed(1);
    assert.ok(t.fs >= (t.lang === 'vi' ? MIN_VI : 18) - 1e-6, where + ': font-size ' + t.fs + tag);
    assert.ok(t.left >= 2, where + ': left edge' + tag);
    assert.ok(t.right <= W - 2, where + ': right edge' + tag + ' W=' + W);
    assert.ok(t.y - 0.8 * t.fs >= 2, where + ': top edge' + tag);
    assert.ok(t.y + 0.25 * t.fs <= H - 2, where + ': bottom edge' + tag + ' H=' + H);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h + 4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.left >= box.x + 6 && t.right <= box.x + box.w - 6, where + ': box side' + tag + ' in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(t.y + 0.25 * t.fs <= box.y + box.h - 1, where + ': box bottom' + tag + ' box to ' + (box.y + box.h));
    }
    texts.slice(i + 1).forEach((u) => {
      const over = t.left < u.right - 2 && u.left < t.right - 2 && t.y - 0.72 * t.fs < u.y + 0.2 * u.fs - 1 && u.y - 0.72 * u.fs < t.y + 0.2 * t.fs - 1;
      assert.ok(!over, where + ': labels overlap' + tag + ' × "' + u.txt + '"');
    });
  });
}
/* figures written in the <hinh-tro-choi> block, also those hidden under a photo */
const blockSource = /extendLesson\("[^"]+", (\{[\s\S]*?\n\})\);/.exec(fs.readFileSync(path.join(ROOT, 'lessons', ID, 'lesson.js'), 'utf8'));
const allDrawn = () => {
  const list = drawn.map((s) => [s.where, s.svg]), J = JSON.parse(blockSource[1]);
  (function walk(o, p) { if (!o || typeof o !== 'object') return; Object.keys(o).forEach((k) => (k === 'svg' && typeof o[k] === 'string' ? list.push(['block' + p, o[k]]) : walk(o[k], p + '/' + k))); })(J, '');
  return list;
};

test('luật 91: mọi hình SVG vẽ tay, kể cả hình ẩn dưới ảnh, chữ trong khung và không đè nhau', () => {
  assert.equal(lesson.version, 6);
  const list = allDrawn();
  ['p-fish', 'p-water', 'a-coal'].forEach((id) => assert.ok(list.some(([w]) => w.includes(id)), 'hidden figure ' + id + ' is scanned'));
  list.forEach(([where, svg]) => checkSvgRule91(svg, where));
  /* a label that is the same in both languages is drawn once */
  list.forEach(([where, svg]) => [...svg.matchAll(/class="vi"[^>]*>([^<]*)<\/text><text class="en"[^>]*>([^<]*)</g)].forEach((r) => assert.notEqual(r[1], r[2], where + ' doubled label ' + r[1])));
  /* no box may cover a label drawn before it (the English titles used to slide under the first box) */
  list.forEach(([where, svg]) => {
    const labels = [];
    for (const m of svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"|<text class="(?:vi|en)" x="([\d.]+)" y="([\d.]+)" text-anchor="(\w+)" font-size="([\d.]+)"[^>]*>([^<]*)</g)) {
      if (m[1] === undefined) { const w = m[9].length * 0.55 * +m[8], x = +m[5] - (m[7] === 'middle' ? w / 2 : m[7] === 'end' ? w : 0); labels.push([x, x + w, +m[6] - 0.72 * +m[8], +m[6] + 0.2 * +m[8], m[9]]); }
      else labels.forEach((t) => assert.ok(t[1] <= +m[1] || t[0] >= +m[1] + +m[3] || t[3] <= +m[2] || t[2] >= +m[2] + +m[4], where + ': a box covers "' + t[4] + '"'));
    }
  });
  const box = (inner, h) => '<svg viewBox="0 0 400 ' + (h || 120) + '">' + inner + '</svg>';
  const pair = (x, y, gap, es) => '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="middle" font-size="' + es + '">Forest</text></g>';
  checkSvgRule91(box('<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(100, 40, 25, 18) + '</g>'), 'positive case');
  const bad = (inner, re) => assert.throws(() => checkSvgRule91(box(inner), 'neg'), re);
  bad('<text class="vi" x="200" y="50" text-anchor="middle" font-size="18">Nhỏ</text>', /font-size/);
  bad('<text class="vi" x="30" y="50" text-anchor="middle" font-size="22">Tràn mép</text>', /left edge/);
  bad('<text class="vi" x="370" y="50" text-anchor="middle" font-size="22">Lệch phải</text>', /right edge/);
  bad('<g transform="translate(150,0)"><g transform="translate(200 0)"><text class="vi" x="0" y="50" font-size="22">Rừng xanh</text></g></g>', /right edge/);
  bad('<text class="vi" x="200" y="50" text-anchor="middle" font-size="22"><tspan x="20">Tràn trái</tspan></text>', /left edge/);
  bad('<text class="vi" x="200" y="117" text-anchor="middle" font-size="22">Đáy</text>', /bottom edge/);
  bad('<rect x="20" y="20" width="220" height="60"/><text class="vi" x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box side/);
  bad('<rect x="20" y="20" width="220" height="60"/><text class="vi" x="130" y="79" text-anchor="middle" font-size="22">Chạm đáy</text>', /box bottom/);
  bad(pair(200, 40, 20, 18), /VI\/EN gap/);
  bad(pair(200, 40, 25, 16), /font-size/);
  bad('<text x="200" y="50" text-anchor="middle" font-size="22">CO₂</text><text class="vi" x="210" y="55" text-anchor="middle" font-size="22">Khí</text>', /overlap/);
  bad('<text class="vi" x="200" y="50" text-anchor="middle" font-size="22">N &amp;amp; P</text>', /amp/);
});
