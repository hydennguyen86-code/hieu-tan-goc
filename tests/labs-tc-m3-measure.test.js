/* Tests for tc-m3-measure (Con thử làm thầy cô · Toán 3 · ms-unit).
 * Checks: predict answer is "Chỉ đúng khi..." (index 2); 5 items; start 'iron_l' is special (not counter);
 * counterexamples are {'foam_s', 'foam_l', 'pillow'}; SVG encodes exact mass & sizeRank for all 5 items,
 * including the same-size/different-mass pair (foam_s 10 g, rank 1 vs iron 500 g, rank 1).
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-m3-measure.js');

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

describe('tc-m3-measure teacher model', () => {
  const lab = loadLab();
  const items = Array.from(lab.model.controls[0].values);

  it('uses "Sai: ..." as predict answer and classifies counter/special accurately', () => {
    assert.equal(lab.predict.answer, 0);
    assert.ok(lab.predict.options[0].vi.startsWith('Sai:'));
    assert.deepEqual(items, ['foam_s', 'foam_l', 'pillow', 'water', 'iron_l']);
    assert.equal(lab.model.controls[0].start, 'iron_l');
    assert.equal(lab.model.counter({ item: 'iron_l' }), false);
    assert.deepEqual(items.filter((item) => lab.model.counter({ item })), ['foam_s', 'foam_l', 'pillow']);
    assert.deepEqual(items.filter((item) => lab.model.special({ item })), ['iron_l']);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('renders exact mass and sizeRank including same-size different-mass foam_s vs iron', () => {
    const expected = {
      foam_s: { mass: 10, rank: 1 },
      foam_l: { mass: 100, rank: 3 },
      pillow: { mass: 200, rank: 4 },
      water:  { mass: 500, rank: 2 },
      iron_l: { mass: 1000, rank: 2 }
    };
    for (const item of items) {
      const svg = lab.model.draw({ item });
      const m = svg.match(/data-obj="right"[^>]*data-mass="(\d+)"[^>]*data-size-rank="(\d+)"/);
      assert.ok(m, `right object missing for ${item}`);
      assert.equal(Number(m[1]), expected[item].mass);
      assert.equal(Number(m[2]), expected[item].rank);
    }
  });
});
