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
  assert.equal(json(tasks), json(['cells', 'core', 'flip', 'off', 'turns']));
});

test('switch open: no strength, no clips, compass back to north', () => {
  [20, 50, 80].forEach((turns) => [1, 2, 3].forEach((cells) => ['iron', 'wood', 'air'].forEach((core) => {
    assert.equal(m.strength(turns, cells, core, false), 0);
    assert.equal(m.clips(turns, cells, core, false), 0);
    assert.equal(m.isMagnetic(false), false);
  })));
  assert.equal(m.needle(false, false), 90);
  assert.equal(m.needle(true, false), 90);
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

test('reversing the battery swaps the poles and the compass needle', () => {
  assert.equal(json(m.poles(false)), json({ left: 'S', right: 'N' }));
  assert.equal(json(m.poles(true)), json({ left: 'N', right: 'S' }));
  assert.equal(m.needle(false, true), 0);
  assert.equal(m.needle(true, true), 180);
});

test('sliders clamp to the allowed grid', () => {
  assert.equal(m.clampTurns(0), 20);
  assert.equal(m.clampTurns(999), 80);
  assert.equal(m.clampTurns(34), 30);
  assert.equal(m.clampCells(0), 1);
  assert.equal(m.clampCells(9), 3);
  assert.equal(m.clampCells(2.4), 2);
});