/* Kiểm độc lập cho phòng thử Toán 9 m9-cone-half (Lô VD-16). */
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
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 'm9-cone-half.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 'm9-cone-half.js')
    : path.resolve(__dirname, '..', 'labs', 'm9-cone-half.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 'm9-cone-half.js' });
  return ctx.KL.labs.get('m9-cone-half');
}

test('m9-cone-half: 8 tổ hợp đúng công thức (nón 320×k³, trụ 960×k), lưới 64 ô đếm được, readout và cỡ chữ >= 22', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 'm9-cylinder-cone');
  assert.equal(lab.skill, 'm9-cc-cone');
  assert.equal(lab.predict.options.length, 3);
  assert.equal(lab.transfer.length, 3);

  const shapes = [
    { key: 'cone', full: 320, labelVi: 'Ly nón' },
    { key: 'cylinder', full: 960, labelVi: 'Ly trụ' }
  ];
  const levels = [
    { key: 'q1', k: 0.25 },
    { key: 'half', k: 0.5 },
    { key: 'q3', k: 0.75 },
    { key: 'full', k: 1 }
  ];
  let combos = 0;

  for (const sh of shapes) {
    for (const lv of levels) {
      combos++;
      const ratio = sh.key === 'cone' ? lv.k * lv.k * lv.k : lv.k;
      const expectedMl = Math.round(sh.full * ratio);
      const expectedCells = Math.round(64 * ratio);

      const svg = lab.model.draw({ shape: sh.key, level: lv.key });
      assert.ok(svg.includes(`data-shape="${sh.key}"`), `${sh.key}/${lv.key}: shape attr`);
      assert.ok(svg.includes(`data-level="${lv.key}"`), `${sh.key}/${lv.key}: level attr`);
      assert.ok(svg.includes(`data-ml="${expectedMl}"`), `${sh.key}/${lv.key}: ml=${expectedMl}`);
      assert.ok(svg.includes(`data-filled-cells="${expectedCells}"`), `${sh.key}/${lv.key}: filled=${expectedCells}`);

      // Count actual drawn cells in the 8x8 grid (luật 36)
      const totalCells = (svg.match(/data-cell="/g) || []).length;
      const filledCells = (svg.match(/data-filled="1"/g) || []).length;
      const emptyCells = (svg.match(/data-filled="0"/g) || []).length;
      assert.equal(totalCells, 64, `${sh.key}/${lv.key}: exactly 64 grid cells`);
      assert.equal(filledCells, expectedCells, `${sh.key}/${lv.key}: filled cells = ${expectedCells}`);
      assert.equal(filledCells + emptyCells, 64, `${sh.key}/${lv.key}: filled + empty = 64`);
      assert.ok(svg.includes('Mỗi ô = 1/64 ly'), `${sh.key}/${lv.key}: grid legend present`);

      // Primary font-size >= 22
      const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
      assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `${sh.key}/${lv.key}: primary font-size >= 22`);

      // Readout matches shape, ml, and cells
      const ro = lab.model.readout({ shape: sh.key, level: lv.key }).map((x) => x.vi).join(' ');
      assert.ok(ro.includes(sh.labelVi), `${sh.key}/${lv.key}: readout mentions shape`);
      assert.ok(ro.includes(`${expectedMl} ml`), `${sh.key}/${lv.key}: readout mentions ${expectedMl} ml`);
      assert.ok(ro.includes(`${expectedCells}/64 ô`) || ro.includes(`tô ${expectedCells} trong 64 ô`), `${sh.key}/${lv.key}: readout mentions ${expectedCells}/64 ô`);
    }
  }
  assert.equal(combos, 8);
});

test('m9-cone-half: kiểm riêng ca nửa chiều cao (40 ml vs 480 ml), ca bất ngờ 3/4 (135 ml < 160 ml), không lộ đáp án và luật hint', () => {
  const lab = loadLab();

  // Main comparison case: half height
  const coneHalfRo = lab.model.readout({ shape: 'cone', level: 'half' }).map((x) => x.vi).join(' ');
  const cylHalfRo = lab.model.readout({ shape: 'cylinder', level: 'half' }).map((x) => x.vi).join(' ');
  assert.ok(coneHalfRo.includes('40 ml') && coneHalfRo.includes('1/8 ly'), 'cone/half: 40 ml = 1/8 ly');
  assert.ok(cylHalfRo.includes('480 ml') && cylHalfRo.includes('1/2 ly'), 'cylinder/half: 480 ml = 1/2 ly');

  // Surprise case: cone at 3/4 height is 135 ml, still less than half (160 ml), top 1/4 holds 185 ml
  const coneQ3Ro = lab.model.readout({ shape: 'cone', level: 'q3' }).map((x) => x.vi).join(' ');
  assert.ok(135 < 320 / 2, '135 ml < 160 ml');
  assert.equal(320 - 135, 185);
  assert.ok(coneQ3Ro.includes('135 ml') && coneQ3Ro.includes('27/64 ly') && coneQ3Ro.includes('160 ml') && coneQ3Ro.includes('185 ml'),
    'cone/q3 readout explains surprise < half and top 1/4 = 185 ml');

  // Base SVG must not leak 1/8 or 40 ml
  const baseSvg = lab.base.draw();
  assert.ok(!/1\/8/.test(baseSvg) && !/\b40\s*ml\b/i.test(baseSvg), 'Base SVG must not reveal 1/8 or 40 ml');
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  // Transfer options & hints
  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-ch-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      assert.ok(!/[()]/.test(opt.text.vi) && !/[()]/.test(opt.text.en), `${q.id}: no parentheses on options`);
      if (opt.hint) {
        assert.ok(!/640\s*[:/÷]\s*8/.test(opt.hint.vi), 'Hint must not write 640 : 8');
        assert.ok(!/24\s*[:/÷]\s*8/.test(opt.hint.vi), 'Hint must not write 24 : 8');
      }
    }
  }
});
