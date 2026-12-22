'use strict';
/* Lessons load one at a time (js/loader.js), so each must work with only its own files plus what index.html loads:
 * no widget registered by another lesson, no content that changes when other lessons are present. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function widgetsUsed(lesson) {
  const out = new Set();
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.widget === 'string') out.add(o.widget);
    Object.keys(o).forEach((k) => walk(o[k]));
  })(lesson);
  return [...out];
}
const text = (o) => JSON.stringify(o, (k, v) => (typeof v === 'function' ? String(v) : v));

test('every lesson works when it is the only one loaded', () => {
  const all = load({ lessons: true }).KL, bad = [];
  for (const id of all.nodeOrder) {
    const { KL, warnings } = load({ lessons: [id] }), lesson = KL.lessons[id];
    if (!lesson) { bad.push(id + ': did not register'); continue; }
    widgetsUsed(lesson).filter((w) => !KL.widgets[w] && !KL.widgets[id + '/' + w]).forEach((w) => bad.push(id + ': widget "' + w + '" comes from another lesson'));
    if (text(lesson) !== text(all.lessons[id])) bad.push(id + ': content differs when loaded alone');
    if (warnings.length) bad.push(id + ': ' + warnings[0]);
  }
  assert.deepEqual(bad, []);
});
