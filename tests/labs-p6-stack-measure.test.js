/* Kiểm độc lập cho phòng thử KHTN 6 p6-stack-measure (Lô VD-15). */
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
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 'p6-stack-measure.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 'p6-stack-measure.js')
    : path.resolve(__dirname, '..', 'labs', 'p6-stack-measure.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 'p6-stack-measure.js' });
  return ctx.KL.labs.get('p6-stack-measure');
}

function fmtVi(num) {
  return String(Number(num.toFixed(4))).replace('.', ',');
}

test('p6-stack-measure: 10 tổ hợp, làm tròn thước độc lập, ước lượng = đọc/n, sai số = 0,5/n, readout và cỡ chữ >= 22', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 'p6-measuring');
  assert.equal(lab.skill, 'p6-ms-apply');
  assert.equal(lab.predict.options.length, 3);
  assert.equal(lab.transfer.length, 3);

  const nList = [1, 10, 50, 100, 200];
  const papers = [
    { key: 'print',    thick: 0.08, label: 'Giấy in' },
    { key: 'notebook', thick: 0.12, label: 'Giấy vở' }
  ];
  let combos = 0;

  for (const p of papers) {
    for (const n of nList) {
      combos++;
      const actual = Number((n * p.thick).toFixed(4));
      const readMm = Math.round(actual);
      const err = Number((0.5 / n).toFixed(4));
      const est = n === 1 ? null : Number((readMm / n).toFixed(4));

      const svg = lab.model.draw({ n, paper: p.key });
      assert.ok(svg.includes(`data-n="${n}" data-paper="${p.key}"`), `${p.key}/${n}: stack attributes match`);
      assert.ok(svg.includes(`data-read-mm="${readMm}"`), `${p.key}/${n}: readMm=${readMm}`);
      assert.ok(svg.includes(`data-highlight-mm="${readMm}"`), `${p.key}/${n}: highlight tick=${readMm}`);

      // Primary font-size >= 22
      const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
      assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `${p.key}/${n}: primary font-size >= 22`);

      // Readout verification
      const ro = lab.model.readout({ n, paper: p.key }).map((x) => x.vi).join(' ');
      assert.ok(ro.includes(p.label), `${p.key}/${n}: readout mentions paper`);
      assert.ok(ro.includes(`${n} tờ`), `${p.key}/${n}: readout mentions n`);
      assert.ok(ro.includes(`${fmtVi(actual)} mm`), `${p.key}/${n}: readout mentions actual`);
      assert.ok(ro.includes(`thước đọc ${readMm} mm`), `${p.key}/${n}: readout mentions readMm`);
      if (n === 1) {
        assert.ok(ro.includes('không đo được'), `${p.key}/1: readout states không đo được`);
      } else {
        assert.ok(ro.includes(`${fmtVi(est)} mm`), `${p.key}/${n}: readout mentions est`);
        assert.ok(ro.includes(`±${fmtVi(err)} mm`), `${p.key}/${n}: readout mentions err`);
      }
    }
  }
  assert.equal(combos, 10);
});

test('p6-stack-measure: kiểm riêng ca bẫy n=10 (cả 2 loại cùng 0,1 mm), n=1 không đo được, không lộ đáp án và luật hint', () => {
  const lab = loadLab();
  // Equal/trap case n=10
  assert.equal(Math.round(10 * 0.08) / 10, 0.1);
  assert.equal(Math.round(10 * 0.12) / 10, 0.1);
  const roPrint10 = lab.model.readout({ n: 10, paper: 'print' }).map((x) => x.vi).join(' ');
  const roNote10 = lab.model.readout({ n: 10, paper: 'notebook' }).map((x) => x.vi).join(' ');
  assert.ok(roPrint10.includes('0,1 mm') && roPrint10.includes('50 tờ'), 'print/10 mentions trap and 50 sheets');
  assert.ok(roNote10.includes('0,1 mm') && roNote10.includes('50 tờ'), 'notebook/10 mentions trap and 50 sheets');

  // Base SVG must not leak 100 sheets or 0,08 mm
  const baseSvg = lab.base.draw();
  assert.ok(!/100 tờ/i.test(baseSvg) && !/0,08/.test(baseSvg), 'Base SVG must not leak answer');
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  // Transfer questions & hints
  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-sm-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      assert.ok(!/[()]/.test(opt.text.vi) && !/[()]/.test(opt.text.en), `${q.id}: no parentheses in options`);
      if (opt.hint) {
        assert.ok(!/24\s*[:/÷]\s*300/.test(opt.hint.vi), 'Hint must not write 24 : 300');
      }
    }
  }
});
