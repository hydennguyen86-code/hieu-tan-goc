/* KL.gen with num: 'real' (Toán 7): a typical mistake whose value never ends (1/3 = 0.333333…) is typed rounded,
 * so it carries its own tolerance; the rounded value must hit THAT mistake, never the answer or another mistake. */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { load, pathScripts } = require('./helpers');

test('non-terminating mistakes match when typed with 2 decimals, and only them', () => {
  const env = load({ lessons: true }); pathScripts().forEach(env.run);
  const G = env.KL.gen, near = (x, t, extra) => Math.abs(x - t) <= extra + 1e-9;
  let widened = 0;
  G.templates().filter((t) => t.num === 'real').forEach((t) => {
    for (let s = 1; s <= 300; s++) {
      const q = G.question(t.lesson, G.idOf(t.id, s)); if (!q) continue;
      q.commonErrors.forEach((c) => {
        const ends = Math.abs(c.value * 1000 - Math.round(c.value * 1000)) < 1e-6;
        if (ends) { assert.ok(!c.tolerance, q.id + ' ' + c.code + ': exact value, no extra tolerance'); return; }
        if (!c.tolerance) return;   // too close to the answer or another mistake: exact match only
        widened++;
        const typed = Math.round(c.value * 100) / 100;
        assert.ok(near(typed, c.value, c.tolerance), q.id + ' ' + c.code + ': ' + typed + ' hits ' + c.value);
        assert.ok(!near(typed, q.answer, q.tolerance || 0), q.id + ': rounded mistake is not the answer');
        q.commonErrors.filter((o) => o !== c).forEach((o) => assert.ok(!near(typed, o.value, Math.max(Math.abs(o.value) * 0.005, o.tolerance || 0)), q.id + ': ' + c.code + ' vs ' + o.code));
      });
    }
  });
  assert.ok(widened > 100, 'some mistakes are widened: ' + widened);
});
