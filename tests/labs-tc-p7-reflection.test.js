/* Tests for tc-p7-reflection (Con thử làm thầy cô · KHTN 7 · p7-reflect-law).
 * Checks: 5 alpha values {20, 30, 45, 60, 90}, start 45 is special (not counter), counter = {20, 30, 60, 90};
 * measures actual angles of incident and reflected rays directly from SVG line endpoints with atan2.
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-p7-reflection.js');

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

describe('tc-p7-reflection teacher model', () => {
  const lab = loadLab();
  const alphas = Array.from(lab.model.controls[0].values);

  it('has 5 angles, start 45 is special, and {20, 30, 60, 90} are counterexamples', () => {
    assert.deepEqual(alphas, [20, 30, 45, 60, 90]);
    assert.equal(lab.model.controls[0].start, 45);
    assert.equal(lab.model.counter({ alpha: 45 }), false);
    assert.deepEqual(alphas.filter((alpha) => lab.model.special({ alpha })), [45]);
    assert.deepEqual(alphas.filter((alpha) => lab.model.counter({ alpha })), [20, 30, 60, 90]);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('draws incident and reflected rays at exact angle i = 90 - alpha from the vertical normal', () => {
    for (const alpha of alphas) {
      const svg = lab.model.draw({ alpha });
      const inc = svg.match(/data-ray="incident"[^>]*x1="([\d.]+)"[^>]*y1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"/);
      const ref = svg.match(/data-ray="reflected"[^>]*x1="([\d.]+)"[^>]*y1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"/);
      assert.ok(inc && ref, `rays missing for alpha=${alpha}`);
      const expectedI = 90 - alpha;
      const incDeg = Math.atan2(Number(inc[3]) - Number(inc[1]), Number(inc[4]) - Number(inc[2])) * 180 / Math.PI;
      const refDeg = Math.atan2(Number(ref[3]) - Number(ref[1]), Number(ref[2]) - Number(ref[4])) * 180 / Math.PI;
      assert.ok(Math.abs(incDeg - expectedI) < 0.2, `incident angle ${incDeg} != ${expectedI}`);
      assert.ok(Math.abs(refDeg - expectedI) < 0.2, `reflected angle ${refDeg} != ${expectedI}`);
    }
  });
});
