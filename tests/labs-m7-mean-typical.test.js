/* Kiểm độc lập cho phòng thử Toán 7 m7-mean-typical (Lô VD-11). */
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
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 'm7-mean-typical.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 'm7-mean-typical.js')
    : path.resolve(__dirname, '..', 'labs', 'm7-mean-typical.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 'm7-mean-typical.js' });
  return ctx.KL.labs.get('m7-mean-typical');
}

function collectStrings(obj, out = []) {
  if (typeof obj === 'string') out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((x) => collectStrings(x, out));
  else if (obj && typeof obj === 'object') Object.values(obj).forEach((x) => collectStrings(x, out));
  return out;
}

test('m7-mean-typical: 6 tổ hợp, trung bình và đếm ít hơn/bằng/nhiều hơn tính độc lập, cột và đường TB đúng tỉ lệ', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 'm7-data-problems');
  assert.equal(lab.skill, 'dp-check');
  assert.equal(lab.transfer.length, 3);
  assert.equal(lab.predict.options.length, 3);

  const fixed = [2, 3, 3, 4, 3];
  const expected = [
    { x: 3,  sum: 18, mean: 3,   less: 1, eq: 4, more: 1 },
    { x: 6,  sum: 21, mean: 3.5, less: 4, eq: 0, more: 2 },
    { x: 9,  sum: 24, mean: 4,   less: 4, eq: 1, more: 1 },
    { x: 15, sum: 30, mean: 5,   less: 5, eq: 0, more: 1 },
    { x: 21, sum: 36, mean: 6,   less: 5, eq: 0, more: 1 },
    { x: 27, sum: 42, mean: 7,   less: 5, eq: 0, more: 1 }
  ];

  for (const row of expected) {
    const vals = [...fixed, row.x];
    const sum = vals.reduce((a, b) => a + b, 0);
    const mean = sum / 6;
    assert.equal(sum, row.sum);
    assert.equal(mean, row.mean);
    assert.equal(vals.filter((n) => n < mean).length, row.less);
    assert.equal(vals.filter((n) => n === mean).length, row.eq);
    assert.equal(vals.filter((n) => n > mean).length, row.more);

    const svg = lab.model.draw({ x: row.x });

    // Proportional bars: 6 px per hour, base at y=254
    const bars = [...svg.matchAll(/<rect data-bar-idx="(\d+)" data-val="(\d+)"[^>]*y="(\d+(?:\.\d+)?)"[^>]*height="(\d+(?:\.\d+)?)"/g)];
    assert.equal(bars.length, 6, `x=${row.x}: 6 bars drawn`);
    for (const b of bars) {
      const idx = Number(b[1]);
      const val = Number(b[2]);
      const y = Number(b[3]);
      const h = Number(b[4]);
      assert.equal(val, vals[idx]);
      assert.equal(h, val * 6, `x=${row.x} bar ${idx}: height = val * 6`);
      assert.equal(y + h, 254, `x=${row.x} bar ${idx}: sits on baseline 254`);
    }

    // Dashed mean line at y = 254 - mean * 6
    const mLine = svg.match(/<line data-mean-line="1" data-mean="([^"]+)"[^>]*y1="([^"]+)"[^>]*y2="([^"]+)"/);
    assert.ok(mLine, `x=${row.x}: mean line present`);
    assert.equal(Number(mLine[1]), row.mean);
    assert.equal(Number(mLine[2]), 254 - row.mean * 6);
    assert.equal(Number(mLine[3]), 254 - row.mean * 6);

    // Font size >= 22
    const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
    assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `x=${row.x}: font-size >= 22`);

    // Readout verification
    const ro = lab.model.readout({ x: row.x }).map((item) => item.vi).join(' ');
    const meanVi = Number.isInteger(row.mean) ? String(row.mean) : String(row.mean).replace('.', ',');
    assert.ok(ro.includes(`x = ${row.x}`), `x=${row.x}: readout mentions x`);
    assert.ok(ro.includes(`tổng ${row.sum}`), `x=${row.x}: readout mentions sum`);
    assert.ok(ro.includes(`= ${meanVi} giờ`), `x=${row.x}: readout mentions mean`);
    assert.ok(ro.includes(`${row.less} bạn ít hơn`), `x=${row.x}: readout mentions less`);
    assert.ok(ro.includes(`${row.eq} bạn bằng`), `x=${row.x}: readout mentions equal`);
    assert.ok(ro.includes(`${row.more} bạn nhiều hơn`), `x=${row.x}: readout mentions more`);
  }
});

test('m7-mean-typical: kiểm riêng ca x = 6 (không bạn nào đúng 3,5) và không dùng từ "trung vị"', () => {
  const lab = loadLab();
  const ro6 = lab.model.readout({ x: 6 }).map((item) => item.vi).join(' ');
  assert.ok(ro6.includes('không bạn nào đọc đúng 3,5'), 'x=6 must state nobody reads 3.5');
  assert.ok(ro6.includes('không nhất thiết là số của ai trong nhóm'), 'x=6 must explain mean need not match any member');

  const baseSvg = lab.base.draw();
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  const texts = collectStrings({
    hero: lab.hero, base: lab.base.text, predict: lab.predict,
    explain: lab.explain, transfer: lab.transfer, done: lab.done
  });
  for (const t of texts) {
    assert.ok(!/trung vị/i.test(t), `Must not use "trung vị": ${t}`);
  }

  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-mt-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      if (opt.hint) {
        assert.ok(!/100\s*[:÷/]\s*5/.test(opt.hint.vi), 'Hint must not write 100 : 5');
      }
    }
  }
});
