/* Kiểm độc lập cho phòng thử Khoa học 5 s5-soil-drain (Lô VD-15). */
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
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 's5-soil-drain.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 's5-soil-drain.js')
    : path.resolve(__dirname, '..', 'labs', 's5-soil-drain.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 's5-soil-drain.js' });
  return ctx.KL.labs.get('s5-soil-drain');
}

const TABLE = {
  sand:   { label: 'Đất cát',  1: 120, 5: 160, 10: 160 },
  garden: { label: 'Đất vườn', 1: 30,  5: 90,  10: 120 },
  clay:   { label: 'Đất sét',  1: 10,  5: 30,  10: 50  }
};

test('s5-soil-drain: 9 tổ hợp đúng bảng, giữ lại = 200 - chảy, data-ml đúng tỉ lệ, readout và cỡ chữ >= 22', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 's5-soil');
  assert.equal(lab.skill, 's5-sl-role');
  assert.equal(lab.predict.options.length, 3);
  assert.equal(lab.transfer.length, 3);

  const soils = ['sand', 'garden', 'clay'];
  const times = [1, 5, 10];
  let combos = 0;

  for (const soil of soils) {
    for (const minutes of times) {
      combos++;
      const drained = TABLE[soil][minutes];
      const kept = 200 - drained;
      const svg = lab.model.draw({ soil, minutes });

      // Beaker water level and bars match ml
      assert.ok(svg.includes(`data-soil="${soil}" data-minutes="${minutes}" data-ml="${drained}"`), `${soil}/${minutes}: beaker data-ml=${drained}`);
      assert.ok(svg.includes(`data-bar="drained" data-ml="${drained}"`), `${soil}/${minutes}: drained bar=${drained}`);
      assert.ok(svg.includes(`data-bar="kept" data-ml="${kept}"`), `${soil}/${minutes}: kept bar=${kept}`);

      // Primary font-size >= 22
      const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
      assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `${soil}/${minutes}: primary font-size >= 22`);

      // Readout matches soil, minutes, drained, kept
      const ro = lab.model.readout({ soil, minutes }).map((x) => x.vi).join(' ');
      assert.ok(ro.includes(TABLE[soil].label), `${soil}/${minutes}: readout mentions soil`);
      assert.ok(ro.includes(`${minutes} phút`), `${soil}/${minutes}: readout mentions minutes`);
      assert.ok(ro.includes(`${drained} ml`), `${soil}/${minutes}: readout mentions drained`);
      assert.ok(ro.includes(`${kept} ml`), `${soil}/${minutes}: readout mentions kept`);
    }
  }
  assert.equal(combos, 9);
});

test('s5-soil-drain: kiểm riêng ca bằng nhau (vườn 10p = cát 1p = 120 ml), không SGK, không thập phân/%, luật hint', () => {
  const lab = loadLab();
  assert.equal(TABLE.garden[10], 120);
  assert.equal(TABLE.sand[1], 120);

  const roSand1 = lab.model.readout({ soil: 'sand', minutes: 1 }).map((x) => x.vi).join(' ');
  const roGarden10 = lab.model.readout({ soil: 'garden', minutes: 10 }).map((x) => x.vi).join(' ');
  assert.ok(roSand1.includes('120 ml') && roSand1.includes('10 phút của đất vườn'), 'sand/1 mentions equal case');
  assert.ok(roGarden10.includes('120 ml') && roGarden10.includes('1 phút'), 'garden/10 mentions equal case');

  const baseSvg = lab.base.draw();
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  // Grade 5 constraints: no %, no decimals, no >=/<=, no SGK
  const allTexts = [];
  function collect(x) {
    if (!x) return;
    if (typeof x === 'string') { allTexts.push(x); return; }
    if (Array.isArray(x)) { x.forEach(collect); return; }
    if (typeof x === 'object') { Object.keys(x).forEach((k) => collect(x[k])); }
  }
  collect({ hero: lab.hero, base: lab.base.text, predict: lab.predict, explain: lab.explain, transfer: lab.transfer, done: lab.done });
  for (const soil of ['sand', 'garden', 'clay']) {
    for (const minutes of [1, 5, 10]) {
      collect(lab.model.readout({ soil, minutes }));
      collect(lab.model.alt({ soil, minutes }));
    }
  }
  const joined = allTexts.join('\n');
  assert.ok(!/%/.test(joined), 'Grade 5 lab must not contain %');
  assert.ok(!/\d+[.,]\d+/.test(joined), 'Grade 5 lab must not contain decimals');
  assert.ok(!/[≥≤]/.test(joined), 'Grade 5 lab must not contain >= or <=');
  assert.ok(!/SGK|sách giáo khoa/i.test(joined), 'Grade 5 lab must not cite SGK');

  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-sd5-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      assert.ok(!/[()]/.test(opt.text.vi) && !/[()]/.test(opt.text.en), `${q.id}: no parentheses in options`);
      if (opt.hint) {
        assert.ok(!/200\s*[−-]\s*70/.test(opt.hint.vi), 'Hint must not write 200 - 70');
      }
    }
  }
});
