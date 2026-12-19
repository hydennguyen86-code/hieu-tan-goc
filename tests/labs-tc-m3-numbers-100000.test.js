/* Tests for tc-m3-numbers-100000 (Con thử làm thầy cô · Toán 3 · n5-compare).
 * Checks: all 5 settings of b against fixed A = 19 999, exact counterexamples {20000, 30100} and
 * special cases {14999, 18999}, SVG dot positions on the number line (order matches numerical order),
 * and digit-9 counts in data-nines.
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-m3-numbers-100000.js');

function loadLab() {
  const ctx = {
    KL: {
      svg: {
        t: (x, y, vi, en, opts) => {
          const sz = (opts && opts.size) || 14;
          return `<text x="${x}" y="${y}" font-size="${sz}">${vi}</text><text x="${x}" y="${y + sz}" font-size="${sz}">${en}</text>`;
        }
      },
      labs: { _d: null, define(d) { this._d = d; } }
    }
  };
  vm.runInNewContext(fs.readFileSync(LAB_JS, 'utf8'), ctx);
  return ctx.KL.labs._d;
}

describe('tc-m3-numbers-100000 teacher model', () => {
  const lab = loadLab();
  const values = Array.from(lab.model.controls[0].values);

  it('has 5 settings, start 14999 is not a counterexample, and counterexamples are exactly {20000, 30100}', () => {
    assert.deepEqual(values, [9999, 14999, 18999, 20000, 30100]);
    assert.equal(lab.model.controls[0].start, 14999);
    assert.equal(lab.model.counter({ b: 14999 }), false);

    const counters = values.filter((b) => lab.model.counter({ b }));
    const specials = values.filter((b) => lab.model.special({ b }));
    assert.deepEqual(counters, [20000, 30100]);
    assert.deepEqual(specials, [14999, 18999]);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('places dot B to the right of dot A iff B > 19999 and records exact 9-counts', () => {
    const expected9 = { 9999: 4, 14999: 3, 18999: 3, 20000: 0, 30100: 0 };
    for (const b of values) {
      const svg = lab.model.draw({ b });
      const xa = Number(svg.match(/data-dot="a"[^>]*cx="([\d.]+)"/)[1]);
      const xb = Number(svg.match(/data-dot="b"[^>]*cx="([\d.]+)"/)[1]);
      if (b > 19999) assert.ok(xb > xa, `b=${b} should lie right of A`);
      else assert.ok(xb < xa, `b=${b} should lie left of A`);
      const ninesB = Number(svg.match(/data-row="b"[^>]*data-nines="(\d+)"/)[1]);
      assert.equal(ninesB, expected9[b]);
    }
  });
});
