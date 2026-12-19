/* Kiểm độc lập cho phòng thử Toán 7 m7-cube-scale (Lô VD-12). */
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
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 'm7-cube-scale.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 'm7-cube-scale.js')
    : path.resolve(__dirname, '..', 'labs', 'm7-cube-scale.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 'm7-cube-scale.js' });
  return ctx.KL.labs.get('m7-cube-scale');
}

function fmtNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

test('m7-cube-scale: 6 tổ hợp, tính độc lập S và V, tỉ số k*k và k*k*k, đếm đúng ô vẽ và readout', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 'm7-prisms');
  assert.equal(lab.skill, 'box-cube');
  assert.equal(lab.transfer.length, 3);
  assert.equal(lab.predict.options.length, 3);

  const aList = [2, 5];
  const kList = [1, 2, 3];
  let combos = 0;

  for (const a of aList) {
    const baseArea = 6 * a * a;
    const baseVol = a * a * a;
    for (const k of kList) {
      combos++;
      const edge = a * k;
      const area = 6 * edge * edge;
      const vol = edge * edge * edge;
      assert.equal(area / baseArea, k * k, `a=${a}, k=${k}: area ratio = k*k`);
      assert.equal(vol / baseVol, k * k * k, `a=${a}, k=${k}: volume ratio = k*k*k`);

      const svg = lab.model.draw({ a, k });
      // Count drawn squares independently (luật 36)
      const origCells = (svg.match(/data-orig-cell="1"/g) || []).length;
      const faceCells = (svg.match(/data-face-cell="/g) || []).length;
      const volCells = (svg.match(/data-vol-cell="/g) || []).length;
      assert.equal(origCells, 1, `a=${a}, k=${k}: 1 original cell`);
      assert.equal(faceCells, k * k, `a=${a}, k=${k}: k*k face cells`);
      assert.equal(volCells, k * k * k, `a=${a}, k=${k}: k*k*k volume cells`);

      // Primary font-size >= 22
      const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
      assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `a=${a}, k=${k}: primary font-size >= 22`);

      // Readout verification
      const ro = lab.model.readout({ a, k }).map((x) => x.vi).join(' ');
      assert.ok(ro.includes(`a = ${a} cm`), `a=${a}, k=${k}: readout mentions a`);
      assert.ok(ro.includes(`k = ${k}`), `a=${a}, k=${k}: readout mentions k`);
      assert.ok(ro.includes(`${edge} cm`), `a=${a}, k=${k}: readout mentions new edge`);
      assert.ok(ro.includes(`${fmtNum(area)} cm²`), `a=${a}, k=${k}: readout mentions area`);
      assert.ok(ro.includes(`${fmtNum(vol)} cm³`), `a=${a}, k=${k}: readout mentions volume`);
      assert.ok(ro.includes(`gấp ${k * k} lần`), `a=${a}, k=${k}: readout mentions k*k`);
      assert.ok(ro.includes(`gấp ${k * k * k} lần`), `a=${a}, k=${k}: readout mentions k*k*k`);
    }
  }
  assert.equal(combos, 6);
});

test('m7-cube-scale: kiểm riêng ca bẫy đơn vị (a=2, k=3: 216 cm² và 216 cm³ khác đại lượng) và luật hint', () => {
  const lab = loadLab();
  const roTrap = lab.model.readout({ a: 2, k: 3 }).map((x) => x.vi).join(' ');
  assert.ok(roTrap.includes('216 cm²') && roTrap.includes('216 cm³'));
  assert.ok(roTrap.includes('hai đại lượng khác nhau'), 'Unit trap must state different quantities');
  assert.ok(roTrap.includes('không so sánh được cm² với cm³'), 'Unit trap must warn against comparing cm² and cm³');

  const baseSvg = lab.base.draw();
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-cs-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      if (opt.hint) {
        assert.ok(!/6\s*[·×x*]\s*6\s*[·×x*]\s*6/.test(opt.hint.vi), 'Hint must not write 6*6*6');
        assert.ok(!/3\s*[·×x*]\s*3\s*=\s*9/.test(opt.hint.vi), 'Hint must not write 3*3=9');
      }
    }
  }
});
