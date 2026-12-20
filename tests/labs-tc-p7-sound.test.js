/* Tests for tc-p7-sound (Con thử làm thầy cô · KHTN 7 · p7-sound-pitch).
 * Checks: 6 combos (amp in {1,3}, freq in {100,200,400}), start (3, 400) is special (not counter),
 * counters = {(3,100), (3,200)}; parses SVG wave path coordinates for data-wave="b" to verify exact
 * peak-to-center vertical amplitude (10*amp px) and exact cycle count (freq*0.01).
 */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const LAB_JS = path.join(ROOT, 'js', 'labs', 'tc-p7-sound.js');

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

describe('tc-p7-sound teacher model', () => {
  const lab = loadLab();
  const amps = Array.from(lab.model.controls[0].values);
  const freqs = Array.from(lab.model.controls[1].values);

  it('has 6 combos, start (3, 400) is special, and {(3,100),(3,200)} are counterexamples', () => {
    assert.deepEqual(amps, [1, 3]);
    assert.deepEqual(freqs, [100, 200, 400]);
    assert.equal(lab.model.counter({ amp: 3, freq: 400 }), false);
    assert.equal(lab.model.special({ amp: 3, freq: 400 }), true);

    const counters = [];
    for (const amp of amps) {
      for (const freq of freqs) {
        if (lab.model.counter({ amp, freq })) counters.push(`${amp}-${freq}`);
      }
    }
    assert.deepEqual(counters, ['3-100', '3-200']);
    assert.equal(lab.model.counter(lab.model.example), true);
  });

  it('draws exact wave amplitude and cycle count in SVG path for wave B', () => {
    const CY = 198;
    for (const amp of amps) {
      for (const freq of freqs) {
        const svg = lab.model.draw({ amp, freq });
        const m = svg.match(/data-wave="b"[^>]*d="([^"]+)"/);
        assert.ok(m, `wave b missing for (${amp},${freq})`);
        const ys = [...m[1].matchAll(/[ML]\s*([\d.]+)\s+([\d.]+)/g)].map((g) => Number(g[2]));
        const maxDev = Math.max(...ys.map((y) => Math.abs(y - CY)));
        assert.ok(Math.abs(maxDev - amp * 10) < 0.5, `amp deviation ${maxDev} != ${amp * 10}`);

        // Count local crests (strict minima of y since SVG y increases downward)
        let crests = 0;
        for (let i = 1; i < ys.length - 1; i++) {
          if (ys[i] < ys[i - 1] && ys[i] <= ys[i + 1] && ys[i] < CY - 2) crests++;
        }
        assert.equal(crests, freq * 0.01, `cycle count for (${amp},${freq})`);
      }
    }
  });
});
