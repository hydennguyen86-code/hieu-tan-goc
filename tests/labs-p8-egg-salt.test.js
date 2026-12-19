/* Kiểm độc lập cho phòng thử KHTN 8 p8-egg-salt (Lô VD-13). */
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
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 'p8-egg-salt.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 'p8-egg-salt.js')
    : path.resolve(__dirname, '..', 'labs', 'p8-egg-salt.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 'p8-egg-salt.js' });
  return ctx.KL.labs.get('p8-egg-salt');
}

function fmtNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

test('p8-egg-salt: 12 tổ hợp, D = 1000 + 14*n độc lập, đếm đúng n thìa, data-state, readout và cỡ chữ >= 22', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 'p8-buoyancy');
  assert.equal(lab.skill, 'p8-bu-float');
  assert.equal(lab.predict.options.length, 3);
  assert.equal(lab.transfer.length, 3);

  const spoonsList = [0, 1, 2, 3, 4, 5];
  const eggSpecs = [
    { key: 'fresh', d: 1028, label: 'trứng tươi' },
    { key: 'old',   d: 995,  label: 'trứng để lâu' }
  ];
  let combos = 0;

  for (const egg of eggSpecs) {
    for (const spoons of spoonsList) {
      combos++;
      const dWater = 1000 + 14 * spoons;
      const expectedState = dWater < egg.d ? 'sink' : (dWater === egg.d ? 'suspend' : 'float');
      const expectedWord = expectedState === 'sink' ? 'chìm' : (expectedState === 'suspend' ? 'lơ lửng' : 'nổi');

      const svg = lab.model.draw({ spoons, egg: egg.key });
      // Count drawn spoons independently (luật 36)
      const drawnSpoons = (svg.match(/data-spoon="/g) || []).length;
      assert.equal(drawnSpoons, spoons, `egg=${egg.key}, n=${spoons}: drawn spoons === ${spoons}`);

      // Egg state matches table
      assert.ok(svg.includes(`data-egg="${egg.key}"`), `egg=${egg.key}, n=${spoons}: data-egg matches`);
      assert.ok(svg.includes(`data-state="${expectedState}"`), `egg=${egg.key}, n=${spoons}: data-state=${expectedState}`);

      // Density bar data matches independent calculation
      assert.ok(svg.includes(`data-bar="water" data-density="${dWater}"`), `egg=${egg.key}, n=${spoons}: water bar density=${dWater}`);
      assert.ok(svg.includes(`data-bar="egg" data-density="${egg.d}"`), `egg=${egg.key}, n=${spoons}: egg bar density=${egg.d}`);

      // Primary font-size >= 22
      const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
      assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `egg=${egg.key}, n=${spoons}: primary font-size >= 22`);

      // Readout matches egg type, densities, and state
      const ro = lab.model.readout({ spoons, egg: egg.key }).map((x) => x.vi).join(' ');
      assert.ok(ro.includes(egg.label), `egg=${egg.key}, n=${spoons}: readout mentions ${egg.label}`);
      assert.ok(ro.includes(fmtNum(dWater)), `egg=${egg.key}, n=${spoons}: readout mentions D water ${dWater}`);
      assert.ok(ro.includes(fmtNum(egg.d)), `egg=${egg.key}, n=${spoons}: readout mentions D egg ${egg.d}`);
      assert.ok(ro.includes(`trứng ${expectedWord}`), `egg=${egg.key}, n=${spoons}: readout mentions state ${expectedWord}`);
    }
  }
  assert.equal(combos, 12);
});

test('p8-egg-salt: kiểm riêng ca bằng nhau (trứng tươi, 2 thìa, 1 028 = 1 028, lơ lửng), ca bác lời Huy (3 thìa), và luật hint', () => {
  const lab = loadLab();
  // Equal case
  const roEq = lab.model.readout({ spoons: 2, egg: 'fresh' }).map((x) => x.vi).join(' ');
  assert.ok(roEq.includes('1 028 = 1 028'), 'Equal case must show 1 028 = 1 028');
  assert.ok(roEq.includes('lơ lửng'), 'Equal case must state lơ lửng');

  // First fresh float refutes Huy
  const roFloat3 = lab.model.readout({ spoons: 3, egg: 'fresh' }).map((x) => x.vi).join(' ');
  assert.ok(roFloat3.includes('Khối lượng quả trứng không đổi'), 'Fresh n=3 must state egg mass is unchanged');

  // Safety note in limit
  assert.ok(lab.explain.limit.vi.includes('không đủ để biết trứng còn ăn được hay đã hỏng'), 'Limit must include food-safety note');

  // Base SVG must not leak 2 spoons answer
  const baseSvg = lab.base.draw();
  assert.ok(!/2 thìa/i.test(baseSvg), 'Base SVG must not reveal 2 thìa');
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  // Transfer questions & hints
  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-es-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      assert.ok(!/[()]/.test(opt.text.vi) && !/[()]/.test(opt.text.en), `${q.id}: no parentheses in options`);
      if (opt.hint) {
        assert.ok(!/1\s*056/.test(opt.hint.vi), 'Hint must not reveal 1 056');
        assert.ok(!/14\s*[·×x*]\s*4/.test(opt.hint.vi), 'Hint must not write 14*4');
      }
    }
  }
});
