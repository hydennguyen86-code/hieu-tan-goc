/* Kiểm độc lập cho phòng thử Toán 4 m4-million-count (Lô VD-14). */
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
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 'm4-million-count.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 'm4-million-count.js')
    : path.resolve(__dirname, '..', 'labs', 'm4-million-count.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 'm4-million-count.js' });
  return ctx.KL.labs.get('m4-million-count');
}

function fmtNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

test('m4-million-count: 8 tổ hợp, đổi giây độc lập, đếm đúng số ô ngày/giờ, readout và cỡ chữ >= 22', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 'm4-big-numbers');
  assert.equal(lab.skill, 'm4-bn-apply');
  assert.equal(lab.predict.options.length, 3);
  assert.equal(lab.transfer.length, 3);

  const targets = [1000, 10000, 100000, 1000000];
  const plans = ['continuous', '8h'];
  let combos = 0;

  for (const target of targets) {
    const totalH = Math.floor(target / 3600);
    const totalM = Math.floor((target % 3600) / 60);
    const totalS = target % 60;

    for (const plan of plans) {
      combos++;
      const daySec = plan === 'continuous' ? 86400 : 28800;
      const fullDays = Math.floor(target / daySec);
      const remSec = target % daySec;
      const remH = Math.floor(remSec / 3600);
      const remM = Math.floor((remSec % 3600) / 60);
      const remS = remSec % 60;

      const svg = lab.model.draw({ target, plan });
      // Primary font-size >= 22
      const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
      assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `${target}/${plan}: primary font-size >= 22`);

      if (target <= 10000) {
        // Zoomed-in 24 hour boxes
        assert.ok(svg.includes('Phóng to'), `${target}/${plan}: zoomed SVG states Phóng to`);
        const hourCells = (svg.match(/data-hour-cell="/g) || []).length;
        const fullHours = (svg.match(/data-hour-state="full"/g) || []).length;
        const partialHours = (svg.match(/data-hour-state="partial"/g) || []).length;
        assert.equal(hourCells, 24, `${target}/${plan}: 24 hour boxes`);
        assert.equal(fullHours, totalH, `${target}/${plan}: ${totalH} full hour boxes`);
        assert.equal(partialHours, (target % 3600) > 0 ? 1 : 0, `${target}/${plan}: 1 partial hour box`);
      } else {
        // Day grid: fullDays full boxes + 1 partial box (luật 36)
        const fullDrawn = (svg.match(/data-day-state="full"/g) || []).length;
        const partialDrawn = (svg.match(/data-day-state="partial"/g) || []).length;
        assert.equal(fullDrawn, fullDays, `${target}/${plan}: ${fullDays} full day boxes`);
        assert.equal(partialDrawn, remSec > 0 ? 1 : 0, `${target}/${plan}: 1 partial day box`);
      }

      // Readout verification
      const ro = lab.model.readout({ target, plan }).map((x) => x.vi).join(' ');
      assert.ok(ro.includes(fmtNum(target)), `${target}/${plan}: readout mentions target`);
      assert.ok(ro.includes(plan === 'continuous' ? 'liên tục' : '8 giờ'), `${target}/${plan}: readout mentions plan`);
      if (target === 1000) {
        assert.ok(ro.includes('16 phút 40 giây'));
      } else if (target === 10000) {
        assert.ok(ro.includes('2 giờ 46 phút 40 giây'));
      } else if (target === 100000) {
        assert.ok(ro.includes('27 giờ 46 phút 40 giây'));
        if (plan === 'continuous') assert.ok(ro.includes('1 ngày 3 giờ 46 phút 40 giây'));
        else assert.ok(ro.includes('3 ngày đủ 8 giờ') && ro.includes('3 giờ 46 phút 40 giây'));
      } else {
        assert.ok(ro.includes('277 giờ 46 phút 40 giây'));
        if (plan === 'continuous') assert.ok(ro.includes('11 ngày 13 giờ 46 phút 40 giây'));
        else assert.ok(ro.includes('34 ngày đủ 8 giờ') && ro.includes('5 giờ 46 phút 40 giây'));
      }
      assert.equal(remH * 3600 + remM * 60 + remS, remSec);
      assert.equal(totalH * 3600 + totalM * 60 + totalS, target);
    }
  }
  assert.equal(combos, 8);
});

test('m4-million-count: kiểm riêng ca 100 000 -> 1 000 000, không SGK, không thập phân/%, không lộ đáp án', () => {
  const lab = loadLab();
  // Comparison case 100 000 -> 1 000 000
  const roMil = lab.model.readout({ target: 1000000, plan: 'continuous' }).map((x) => x.vi).join(' ');
  assert.ok(roMil.includes('900 000 giây'), 'Must note +900 000 s gap');
  assert.ok(roMil.includes('hơn 10 ngày đếm liên tục'), 'Must note >10 extra nonstop days');

  // 1 000 000 continuous draws exactly 11 full + 1 partial day box (luật 36)
  const svgMil = lab.model.draw({ target: 1000000, plan: 'continuous' });
  assert.equal((svgMil.match(/data-day-state="full"/g) || []).length, 11);
  assert.equal((svgMil.match(/data-day-state="partial"/g) || []).length, 1);

  // Base SVG must not leak 11 days
  const baseSvg = lab.base.draw();
  assert.ok(!/11 ngày/i.test(baseSvg) && !/11 days/i.test(baseSvg), 'Base SVG must not reveal >11 days');
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  // Grade 4 constraints: no %, no decimals, no >=/<=, no "SGK" in user-facing text
  const allTexts = [];
  function collect(x) {
    if (!x) return;
    if (typeof x === 'string') { allTexts.push(x); return; }
    if (Array.isArray(x)) { x.forEach(collect); return; }
    if (typeof x === 'object') { Object.keys(x).forEach((k) => collect(x[k])); }
  }
  collect({ hero: lab.hero, base: lab.base.text, predict: lab.predict, explain: lab.explain, transfer: lab.transfer, done: lab.done });
  for (const target of [1000, 10000, 100000, 1000000]) {
    for (const plan of ['continuous', '8h']) {
      collect(lab.model.readout({ target, plan }));
      collect(lab.model.alt({ target, plan }));
    }
  }
  const joined = allTexts.join('\n');
  assert.ok(!/%/.test(joined), 'Grade 4 lab must not contain %');
  assert.ok(!/\d+[.,]\d+/.test(joined), 'Grade 4 lab must not contain decimals');
  assert.ok(!/[≥≤]/.test(joined), 'Grade 4 lab must not contain >= or <=');
  assert.ok(!/SGK|sách giáo khoa/i.test(joined), 'Grade 4 lab must not cite SGK');

  // Transfer questions & hints
  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-mc-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      assert.ok(!/[()]/.test(opt.text.vi) && !/[()]/.test(opt.text.en), `${q.id}: no parentheses in options`);
      if (opt.hint) {
        assert.ok(!/60\s*[×x·*]\s*60/.test(opt.hint.vi), 'Hint must not write 60*60');
      }
    }
  }
});
