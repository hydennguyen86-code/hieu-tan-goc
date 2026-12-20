/* Tests for tc-m7-proportional (Con thử làm thầy cô · Toán 7 · pq-direct).
 * Checks: predict answer is "Chỉ đúng khi..." (index 2); 6 combos (v in {6,12,18}, rest in {0,1});
 * start (12, 0) is the sole special case (24 km, not counter); all other 5 combos are counterexamples;
 * SVG bar widths match exact distances s2 = v * (2 - rest).
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-m7-proportional.js');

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

describe('tc-m7-proportional teacher model', () => {
  const lab = loadLab();
  const vs = Array.from(lab.model.controls[0].values);
  const rests = Array.from(lab.model.controls[1].values);

  it('uses "Chỉ đúng khi..." predict answer and classifies 1 special + 5 counters across 6 combos', () => {
    assert.equal(lab.predict.answer, 2);
    assert.ok(lab.predict.options[2].vi.startsWith('Chỉ đúng khi'));
    assert.equal(vs.length * rests.length, 6);
    assert.equal(lab.model.counter({ v: 12, rest: 0 }), false);
    assert.equal(lab.model.special({ v: 12, rest: 0 }), true);

    let cCount = 0, sCount = 0;
    for (const v of vs) {
      for (const rest of rests) {
        const isC = lab.model.counter({ v, rest });
        const isS = lab.model.special({ v, rest });
        assert.notEqual(isC, isS);
        if (isC) cCount++;
        if (isS) sCount++;
      }
    }
    assert.equal(cCount, 5);
    assert.equal(sCount, 1);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('draws trip2 bar width proportional to s2 = v * (2 - rest)', () => {
    for (const v of vs) {
      for (const rest of rests) {
        const s2 = v * (2 - rest);
        const svg = lab.model.draw({ v, rest });
        const m = svg.match(/data-bar="trip2"[^>]*data-km="(\d+)"[^>]*\swidth="([\d.]+)"/);
        assert.ok(m, `trip2 bar missing for (${v},${rest})`);
        assert.equal(Number(m[1]), s2);
        assert.ok(Math.abs(Number(m[2]) - s2 * 8.5) < 0.05);
      }
    }
  });
});
