/* Tests for tc-m3-times-more-less (Con thử làm thầy cô · Toán 3 · tm-scale).
 * Checks: all 15 combos (a in 1..5, k in 2..4), only (2, 2) is special (start), all other 14 are
 * counterexamples, and SVG marble counts in data-marble="mul" and data-marble="add" match a*k and a+k.
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-m3-times-more-less.js');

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

describe('tc-m3-times-more-less teacher model', () => {
  const lab = loadLab();
  const aVals = lab.model.controls[0].values;
  const kVals = lab.model.controls[1].values;

  it('has 15 combos, only (2, 2) is special/start, and the other 14 are counterexamples', () => {
    assert.equal(aVals.length * kVals.length, 15);
    assert.equal(lab.model.counter({ a: 2, k: 2 }), false);
    assert.equal(lab.model.special({ a: 2, k: 2 }), true);
    let cCount = 0, sCount = 0;
    for (const a of aVals) {
      for (const k of kVals) {
        const isC = lab.model.counter({ a, k });
        const isS = lab.model.special({ a, k });
        assert.notEqual(isC, isS, `(${a},${k}) must be either counter or special`);
        if (isC) cCount++;
        if (isS) sCount++;
      }
    }
    assert.equal(cCount, 14);
    assert.equal(sCount, 1);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('draws exact marble counts a*k and a+k for every combo', () => {
    for (const a of aVals) {
      for (const k of kVals) {
        const svg = lab.model.draw({ a, k });
        const mulCount = (svg.match(/data-marble="mul"/g) || []).length;
        const addCount = (svg.match(/data-marble="add"/g) || []).length;
        assert.equal(mulCount, a * k, `mul marbles for (${a},${k})`);
        assert.equal(addCount, a + k, `add marbles for (${a},${k})`);
      }
    }
  });
});
