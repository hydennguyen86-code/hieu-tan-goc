/* Tests for tc-b7-respiration (Con thử làm thầy cô · KHTN 7 · b7-resp-link).
 * Checks: 3 light modes {'dark', 'dim', 'bright'}, start 'dark' is special (not counter),
 * counterexamples = {'dim', 'bright'}; verifies SVG respiration bar stays constant (2) across all modes
 * while photosynthesis bar is 0, 2, 10 and net O2 is -2, 0, +8.
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-b7-respiration.js');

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

describe('tc-b7-respiration teacher model', () => {
  const lab = loadLab();
  const modes = Array.from(lab.model.controls[0].values);

  it('has 3 light modes, start dark is special, and {dim, bright} are counterexamples', () => {
    assert.deepEqual(modes, ['dark', 'dim', 'bright']);
    assert.equal(lab.model.controls[0].start, 'dark');
    assert.equal(lab.model.counter({ light: 'dark' }), false);
    assert.deepEqual(modes.filter((light) => lab.model.special({ light })), ['dark']);
    assert.deepEqual(modes.filter((light) => lab.model.counter({ light })), ['dim', 'bright']);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('keeps respiration constant at 2 across all light modes and computes exact net O2', () => {
    const spec = {
      dark:   { photo: 0,  resp: 2, net: -2 },
      dim:    { photo: 2,  resp: 2, net: 0  },
      bright: { photo: 10, resp: 2, net: 8  }
    };
    for (const light of modes) {
      const svg = lab.model.draw({ light });
      const p = Number(svg.match(/data-rate="photo"[^>]*data-val="(\d+)"/)[1]);
      const r = Number(svg.match(/data-rate="resp"[^>]*data-val="(\d+)"/)[1]);
      const n = Number(svg.match(/data-net-o2="(-?\d+)"/)[1]);
      assert.deepEqual({ photo: p, resp: r, net: n }, spec[light], `rates for ${light}`);
    }
  });
});
