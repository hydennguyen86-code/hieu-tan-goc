/* [Qoder] p7-electromagnet (Bai 20) — authored lesson, not yet in lessons/manifest.js.
 * The proposed manifest row is injected here so KL.registerLesson accepts the lesson
 * and KL.validate checks it against the real graph (prerequisite p7-magnet).
 * When Codex adds the row to lessons/manifest.js, the injection below becomes a no-op
 * duplicate guard and can be simplified to load({ lessons: ['p7-electromagnet'] }).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ROW = {
  id: 'p7-electromagnet', grade: 7, subject: 'physics', owner: 'Qoder',
  title: { vi: 'Chế tạo nam châm điện đơn giản', en: 'Build a simple electromagnet' },
  ref: { vi: 'KHTN 7 · Bài 20', en: 'Science 7 · Lesson 20' },
  prerequisites: ['p7-magnet'], related: []
};

const { KL, run } = load({ lessons: [] });
if (!KL.nodes[ROW.id]) KL.defineManifest({ version: 1, lessons: KL.manifest.lessons.concat([ROW]) });
run('lessons/p7-electromagnet/widgets.js');
run('lessons/p7-electromagnet/lesson.js');
const m = KL.widgets['p7-electromagnet/bench'].model;

// vm-realm objects have foreign prototypes, so compare structures via JSON
const json = (v) => JSON.stringify(v);

test('lesson and manifest (with the proposed row) validate cleanly', () => {
  assert.ok(KL.lessons['p7-electromagnet'], 'lesson registered');
  assert.equal(json(KL.validate.lesson(KL.lessons['p7-electromagnet'])), '[]');
  assert.equal(json(KL.validate.manifest()), '[]');
});

test('explore task ids match the ids the bench widget ticks', () => {
  const tasks = KL.lessons['p7-electromagnet'].steps.explore.tasks.map((t) => t.id).sort();
  assert.equal(json(tasks), json(['cells', 'core', 'current', 'oersted', 'turns']));
});

test('switch open: no strength, no clips, compass back to north', () => {
  [20, 50, 80].forEach((turns) => [1, 2, 3].forEach((cells) => ['iron', 'wood', 'air'].forEach((core) => {
    assert.equal(m.strength(turns, cells, core, false), 0);
    assert.equal(m.clips(turns, cells, core, false), 0);
    assert.equal(m.isMagnetic(false), false);
  })));
  assert.equal(m.wireStrength(3, false), 0);
  assert.equal(m.needle(0, false), 90);
  assert.equal(m.needle(0, true), 90);
});

test('strength grows with turns and with cells (same wire convention)', () => {
  assert.ok(m.strength(60, 1, 'iron', true) > m.strength(20, 1, 'iron', true));
  assert.ok(m.strength(20, 3, 'iron', true) > m.strength(20, 1, 'iron', true));
  assert.ok(m.clips(60, 1, 'iron', true) > m.clips(20, 1, 'iron', true));
  assert.ok(m.clips(20, 3, 'iron', true) > m.clips(20, 1, 'iron', true));
  assert.equal(m.strength(40, 2, 'iron', true), 2 * m.strength(40, 1, 'iron', true));
});

test('iron core beats non-iron; wood and air are equivalent', () => {
  [20, 40, 80].forEach((turns) => [1, 3].forEach((cells) => {
    assert.ok(m.clips(turns, cells, 'iron', true) > m.clips(turns, cells, 'wood', true));
    assert.equal(m.clips(turns, cells, 'wood', true), m.clips(turns, cells, 'air', true));
    assert.equal(m.strength(turns, cells, 'wood', true), m.strength(turns, cells, 'air', true));
  }));
});

test('clips stay within 1..12 for every slider-reachable on-state', () => {
  for (let t = m.TURNS_MIN; t <= m.TURNS_MAX; t += m.TURNS_STEP) {
    for (let c = m.CELLS_MIN; c <= m.CELLS_MAX; c++) {
      ['iron', 'wood', 'air'].forEach((core) => {
        const n = m.clips(t, c, core, true);
        assert.ok(Number.isInteger(n) && n >= 0 && n <= m.CLIP_MAX, t + '/' + c + '/' + core);
      });
    }
  }
  assert.equal(m.clips(20, 1, 'iron', true), 1);
  assert.equal(m.clips(80, 3, 'iron', true), m.CLIP_MAX);
});

test('reversing the battery swaps the poles and the side the needle turns to', () => {
  assert.equal(json(m.poles(false)), json({ left: 'S', right: 'N' }));
  assert.equal(json(m.poles(true)), json({ left: 'N', right: 'S' }));
  const s = m.strength(40, 2, 'iron', true);
  assert.ok(m.needle(s, false) < 90);
  assert.ok(m.needle(s, true) > 90);
  assert.ok(Math.abs((90 - m.needle(s, false)) - (m.needle(s, true) - 90)) < 1e-9);
});

test('needle deflection grows with strength but stays under 90 degrees (weak field: small turn, not a full turn)', () => {
  const weak = m.deflection(m.strength(20, 1, 'air', true));
  const mid = m.deflection(m.strength(20, 1, 'iron', true));
  const strong = m.deflection(m.strength(80, 3, 'iron', true));
  assert.ok(weak < 10, 'air core, 20 turns, 1 cell: needle barely moves, got ' + weak);
  assert.ok(weak < mid && mid < strong && strong < 90);
  assert.ok(strong > 75);
  assert.equal(m.deflection(0), 0);
});

test('a straight wire already turns the needle, more with more cells, and has no clips to show', () => {
  assert.ok(m.deflection(m.wireStrength(1, true), true) > 15);
  assert.ok(m.deflection(m.wireStrength(3, true), true) > m.deflection(m.wireStrength(1, true), true));
  assert.ok(m.needle(m.wireStrength(1, true), false, true) < 75);
});

test('any coil (even without a core) is stronger than a straight wire on the same cells; an iron core is much stronger', () => {
  for (let c = 1; c <= 3; c++) {
    for (let t = 20; t <= 80; t += 10) {
      assert.ok(m.strength(t, c, 'air', true) > m.wireStrength(c, true));
      assert.ok(m.strength(t, c, 'iron', true) >= 5 * m.strength(t, c, 'wood', true));
    }
  }
});

test('heat gauge rises while the switch is closed (faster with more cells) and falls when open, always within 0..1', () => {
  let a = 0, b = 0;
  for (let i = 0; i < 20; i++) { a = m.heatStep(a, true, 1, 0.1); b = m.heatStep(b, true, 3, 0.1); }
  assert.ok(b > a && a > 0 && b <= 1);
  let c = b;
  for (let i = 0; i < 100; i++) c = m.heatStep(c, false, 3, 0.1);
  assert.equal(c, 0);
  for (let i = 0; i < 200; i++) c = m.heatStep(c, true, 3, 0.1);
  assert.equal(c, 1);
});

test('lesson does not teach the right-hand grip rule and warns about short circuits', () => {
  const text = JSON.stringify(KL.lessons['p7-electromagnet']);
  assert.ok(!/nắm tay phải|right-hand/i.test(text));
  assert.ok(/nóng/.test(text) && /vài giây/.test(text));
});

test('sliders clamp to the allowed grid', () => {
  assert.equal(m.clampTurns(0), 20);
  assert.equal(m.clampTurns(999), 80);
  assert.equal(m.clampTurns(34), 30);
  assert.equal(m.clampCells(0), 1);
  assert.equal(m.clampCells(9), 3);
  assert.equal(m.clampCells(2.4), 2);
});
/* Đợt nguồn mở 3 (OpenSciEd MS v2.0 đơn vị 8.3, chỉ lấy ý): hình khoảng cách 3 cm / 9 cm và câu kiểm p7-em-chk-whatif-weak-cell. */
test('nguồn mở đợt 3: compass distance drawn at 19 px/cm, weak-cell check keeps its answer hidden', () => {
  const L = KL.lessons['p7-electromagnet'], blocks = L.steps.why.blocks;
  assert.ok(L.version >= 5);
  const fig = blocks.find((b) => b.type === 'figure' && /em-compass/.test(b.svg));
  assert.ok(fig, 'distance figure in why');
  const comp = [...fig.svg.matchAll(/class="em-compass" data-cm="(\d+)" data-deg="(\d+)"><circle cx="([\d.]+)"[\s\S]*?rotate\((\d+) /g)].map((x) => x.slice(1).map(Number));
  assert.equal(comp.length, 2);
  comp.forEach(([cm, deg, cx, rot]) => { assert.equal(cx - 144, cm * 19); assert.equal(rot, deg); assert.ok(fig.svg.includes('>' + deg + '°<')); });
  assert.deepEqual(comp.map((c) => c[0]), [3, 9]);
  assert.ok(comp[0][1] > comp[1][1], 'nearer compass turns more');
  const q = blocks.filter((b) => b.type === 'check').map((b) => b.question).find((x) => x.id === 'p7-em-chk-whatif-weak-cell');
  assert.ok(q && q.figure);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(q.options.find((o) => o.correct).text.vi.length > 0, true);
  assert.equal((q.figure.svg.match(/>5 kẹp</g) || []).length, 1, 'only the fresh cell shows its clip count');
  assert.ok(/>\?</.test(q.figure.svg));
  [fig.svg, q.figure.svg].forEach((svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  }));
});
