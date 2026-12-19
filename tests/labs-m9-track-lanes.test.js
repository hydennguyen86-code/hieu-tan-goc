/* Kiểm độc lập cho phòng thử Toán 9 m9-track-lanes (Lô VD-16). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadLab() {
  const root = fs.existsSync(path.resolve(__dirname, '..', 'js', 'svg.js'))
    ? path.resolve(__dirname, '..')
    : path.resolve(__dirname, '..', '..', 'REPO-GOC');
  const ctx = { window: null, globalThis: null, console };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const f of ['js/svg.js', 'js/labs.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  }
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 'm9-track-lanes.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 'm9-track-lanes.js')
    : path.resolve(__dirname, '..', 'labs', 'm9-track-lanes.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 'm9-track-lanes.js' });
  return ctx.KL.labs.get('m9-track-lanes');
}

function r2(x) { return Math.round(x * 100) / 100; }
function fmtVi(x) { return String(r2(x)).replace('.', ','); }

test('m9-track-lanes: 8 tổ hợp đúng bảng, phần dài thêm = 6,28 × (k − 1), data-stagger tỉ lệ, readout và cỡ chữ >= 22', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 'm9-arc-length');
  assert.equal(lab.skill, 'm9-al-arc');
  assert.equal(lab.predict.options.length, 3);
  assert.equal(lab.transfer.length, 3);

  const lanes = [1, 2, 4, 8];
  const radii = [30, 40];
  let combos = 0;

  for (const lane of lanes) {
    for (const radius of radii) {
      combos++;
      const lane1Turns = r2(2 * 3.14 * radius);
      const laneTurns = r2(2 * 3.14 * (radius + lane - 1));
      const extra = r2(6.28 * (lane - 1));
      const expectedPx = Math.round(extra * 3);

      assert.equal(r2(laneTurns - lane1Turns), extra, `lane ${lane}, r=${radius}: diff = 6.28*(k-1)`);

      const svg = lab.model.draw({ lane, radius });
      assert.ok(svg.includes(`data-lane="${lane}"`), `lane ${lane}, r=${radius}: lane attr`);
      assert.ok(svg.includes(`data-radius="${radius}"`), `lane ${lane}, r=${radius}: radius attr`);
      assert.ok(svg.includes(`data-stagger="${extra}"`), `lane ${lane}, r=${radius}: data-stagger=${extra}`);
      assert.ok(svg.includes(`data-stagger-px="${expectedPx}"`), `lane ${lane}, r=${radius}: data-stagger-px=${expectedPx}`);

      // Primary font-size >= 22
      const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
      assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `lane ${lane}, r=${radius}: primary font-size >= 22`);

      // Readout matches lane, radius, turns, and extra
      const ro = lab.model.readout({ lane, radius }).map((x) => x.vi).join(' ');
      assert.ok(ro.includes(`Làn ${lane}`), `lane ${lane}, r=${radius}: readout mentions lane`);
      assert.ok(ro.includes(`r = ${radius} m`), `lane ${lane}, r=${radius}: readout mentions radius`);
      assert.ok(ro.includes(`${fmtVi(laneTurns)} m`), `lane ${lane}, r=${radius}: readout mentions laneTurns`);
      if (lane > 1) {
        assert.ok(ro.includes(`${fmtVi(extra)} m`), `lane ${lane}, r=${radius}: readout mentions extra ${fmtVi(extra)} m`);
      } else {
        assert.ok(ro.includes('không cần'), `lane 1, r=${radius}: readout says no stagger needed`);
      }
    }
  }
  assert.equal(combos, 8);
});

test('m9-track-lanes: kiểm riêng ca bằng nhau giữa r = 30 m và r = 40 m, sân to ra nhưng khoảng so le giữ nguyên, không lộ đáp án và luật hint', () => {
  const lab = loadLab();

  // Surprise equal case: for every lane, data-stagger and data-stagger-px are IDENTICAL at r=30 and r=40,
  // while track inner radius (data-track-r) grows from 32 to 46.
  for (const lane of [1, 2, 4, 8]) {
    const svg30 = lab.model.draw({ lane, radius: 30 });
    const svg40 = lab.model.draw({ lane, radius: 40 });
    const st30 = svg30.match(/data-stagger="([^"]+)"/)[1];
    const st40 = svg40.match(/data-stagger="([^"]+)"/)[1];
    const px30 = Number(svg30.match(/data-stagger-px="(\d+)"/)[1]);
    const px40 = Number(svg40.match(/data-stagger-px="(\d+)"/)[1]);
    const tr30 = Number(svg30.match(/data-track-r="(\d+)"/)[1]);
    const tr40 = Number(svg40.match(/data-track-r="(\d+)"/)[1]);
    assert.equal(st30, st40, `lane ${lane}: stagger metres identical for r=30 and r=40`);
    assert.equal(px30, px40, `lane ${lane}: stagger pixels identical for r=30 and r=40`);
    assert.ok(tr40 > tr30, `lane ${lane}: drawn track visibly larger for r=40 (${tr40}) than r=30 (${tr30})`);
  }

  // Specifically verify lane 8 equal case (43,96 m)
  const ro8_30 = lab.model.readout({ lane: 8, radius: 30 }).map((x) => x.vi).join(' ');
  const ro8_40 = lab.model.readout({ lane: 8, radius: 40 }).map((x) => x.vi).join(' ');
  assert.ok(ro8_30.includes('43,96 m') && ro8_40.includes('43,96 m'), 'lane 8 always +43,96 m');

  // Base SVG must not leak 44 m or 43,96 m
  const baseSvg = lab.base.draw();
  assert.ok(!/44\s*m/i.test(baseSvg) && !/43,96/.test(baseSvg), 'Base SVG must not leak 44 m or 43,96 m');
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  // Transfer options & hints
  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-tl-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      assert.ok(!/[()]/.test(opt.text.vi) && !/[()]/.test(opt.text.en), `${q.id}: no parentheses on options`);
      if (opt.hint) {
        assert.ok(!/3,14\s*[×·*]\s*2/.test(opt.hint.vi) && !/2\s*[×·*]\s*3,14/.test(opt.hint.vi),
          'Hint must not write 2 × 3,14');
      }
    }
  }
});
