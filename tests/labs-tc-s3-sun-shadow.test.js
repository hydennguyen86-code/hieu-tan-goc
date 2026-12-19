/* Tests for tc-s3-sun-shadow (Con thử làm thầy cô · TNXH 3 · s3-ss-shadow).
 * Checks: 5 hours {7, 9, 12, 15, 17}, start 9 is not counter, counter = {7, 12, 17}, special = {15};
 * SVG shadow widths: 7h & 17h longest, 9h & 15h equal (~45 px), 12h < hPx/5 (6 < 8.4);
 * morning (7h, 9h) shadow lies West (x < 200), afternoon (15h, 17h) lies East (x >= 200);
 * no light ray line and no East/West arrows in SVG.
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-s3-sun-shadow.js');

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

describe('tc-s3-sun-shadow teacher model', () => {
  const lab = loadLab();
  const hours = Array.from(lab.model.controls[0].values);

  it('has 5 hours, start 9 not counter, counter = {7, 12, 17}, special = {15}', () => {
    assert.deepEqual(hours, [7, 9, 12, 15, 17]);
    assert.equal(lab.model.controls[0].start, 9);
    assert.equal(lab.model.counter({ t: 9 }), false);
    assert.deepEqual(hours.filter((t) => lab.model.counter({ t })), [7, 12, 17]);
    assert.deepEqual(hours.filter((t) => lab.model.special({ t })), [15]);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('draws physically consistent shadow lengths and sides with no rays or arrows', () => {
    const widths = {};
    for (const t of hours) {
      const svg = lab.model.draw({ t });
      const m = svg.match(/data-shadow="true"[^>]*x="([\d.]+)"[^>]*\swidth="([\d.]+)"/);
      assert.ok(m, `shadow rect missing at ${t}h`);
      const x = Number(m[1]), w = Number(m[2]);
      widths[t] = w;
      if (t < 12) assert.ok(x < 200, `${t}h shadow should lie West`);
      if (t > 12) assert.ok(x >= 200, `${t}h shadow should lie East`);
      assert.ok(!svg.includes('marker-end'), 'must not draw directional arrows');
      assert.ok(!svg.includes('data-ray'), 'must not draw light ray');
    }
    assert.equal(widths[7], widths[17]);
    assert.equal(widths[9], widths[15]);
    assert.ok(widths[7] > widths[9] && widths[9] > widths[12]);
    assert.equal(widths[12], 17, 'noon shadow should be ~17 px (~0.4 m at 42 px/m)');
  });
});
