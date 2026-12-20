/* Tests for tc-c7-atom (Con thử làm thầy cô · KHTN 7 · c7-atom-parts).
 * Checks: 6 real neutral atoms (H, He, C, O, Na, Al), start 'C' is special (not counter),
 * counterexamples = {H, Na, Al}, special = {He, C, O}, and exact SVG counts of data-part="p", "n", "e".
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-c7-atom.js');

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

describe('tc-c7-atom teacher model', () => {
  const lab = loadLab();
  const elems = Array.from(lab.model.controls[0].values);

  it('has 6 neutral atoms, start C not counter, counter = {H, Na, Al}, special = {He, C, O}', () => {
    assert.deepEqual(elems, ['H', 'He', 'C', 'O', 'Na', 'Al']);
    assert.equal(lab.model.controls[0].start, 'C');
    assert.equal(lab.model.counter({ elem: 'C' }), false);
    assert.deepEqual(elems.filter((elem) => lab.model.counter({ elem })), ['H', 'Na', 'Al']);
    assert.deepEqual(elems.filter((elem) => lab.model.special({ elem })), ['He', 'C', 'O']);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('renders exact proton, neutron, and electron counts in SVG for all 6 atoms', () => {
    const spec = {
      H:  [1, 0, 1],
      He: [2, 2, 2],
      C:  [6, 6, 6],
      O:  [8, 8, 8],
      Na: [11, 12, 11],
      Al: [13, 14, 13]
    };
    for (const elem of elems) {
      const svg = lab.model.draw({ elem });
      const p = (svg.match(/data-part="p"/g) || []).length;
      const n = (svg.match(/data-part="n"/g) || []).length;
      const e = (svg.match(/data-part="e"/g) || []).length;
      assert.deepEqual([p, n, e], spec[elem], `particle counts for ${elem}`);
    }
  });
});
