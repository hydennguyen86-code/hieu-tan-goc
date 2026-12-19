/* [Fable] Content gate: EVERY registered lesson must pass the schema validator (SPEC.md section 3).
 * Placeholder files (not yet written) are skipped and listed. Workers: run `npm test` before reporting.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL, warnings } = load({ lessons: true });

test('lesson files load without registry warnings', () => {
  assert.deepEqual(warnings, []);
});

test('the gold lesson exists', () => {
  assert.ok(KL.lessons['p7-friction']);
});

KL.nodeOrder.forEach((id) => {
  test('lesson ' + id, (t) => {
    const lesson = KL.lessons[id];
    if (!lesson) { t.skip('placeholder - not written yet'); return; }
    assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
    // every widget registered by this lesson's widgets.js is namespaced with the lesson id
    const src = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
    (src.match(/registerWidget\(\s*['"]([^'"]+)['"]/g) || []).forEach((m) => {
      const name = m.match(/['"]([^'"]+)['"]/)[1];
      assert.ok(name.startsWith(id + '/'), 'widget "' + name + '" must start with "' + id + '/"');
    });
    assert.ok(!/\bfetch\s*\(|XMLHttpRequest|\bimport\s*\(|^\s*import\s|^\s*export\s/m.test(src), 'no fetch / XHR / ES modules (file:// rule)');
    assert.ok(!/https?:\/\/(?!www\.youtube\.com|youtu\.be|phet\.colorado\.edu|www\.w3\.org)/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), 'only YouTube and PhET may be referenced');
    assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(src), 'no emoji in content (draw SVG instead: consistent on every computer)');
  });
});

test('card ids are unique across the app', () => {
  const seen = {};
  KL.nodeOrder.forEach((id) => {
    assert.ok(KL.lessons[id], 'missing loaded lesson for manifest node ' + id);
    KL.lessons[id].steps.review.cards.forEach((c) => {
      const gid = id + ':' + c.id; assert.ok(!seen[gid], gid); seen[gid] = true;
    });
  });
});
