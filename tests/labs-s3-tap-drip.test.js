/* Kiểm độc lập cho phòng thử TNXH 3 s3-tap-drip (Lô VD-11). */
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
  const labFile = fs.existsSync(path.resolve(__dirname, '..', 'js', 'labs', 's3-tap-drip.js'))
    ? path.resolve(__dirname, '..', 'js', 'labs', 's3-tap-drip.js')
    : path.resolve(__dirname, '..', 'labs', 's3-tap-drip.js');
  vm.runInContext(fs.readFileSync(labFile, 'utf8'), ctx, { filename: 's3-tap-drip.js' });
  return ctx.KL.labs.get('s3-tap-drip');
}

function collectStrings(obj, out = []) {
  if (typeof obj === 'string') out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((x) => collectStrings(x, out));
  else if (obj && typeof obj === 'object') Object.values(obj).forEach((x) => collectStrings(x, out));
  return out;
}

test('s3-tap-drip: 8 tổ hợp, tính độc lập ml, đổi l ml, đếm đúng chai đầy/dở và readout từng ca', () => {
  const lab = loadLab();
  assert.ok(lab);
  assert.equal(lab.lesson, 's3-use-wisely');
  assert.equal(lab.skill, 's3-uw-save');
  assert.equal(lab.transfer.length, 3);
  assert.equal(lab.predict.options.length, 3);

  const rates = { slow: 200, fast: 400 };
  const hoursList = [1, 5, 10, 24];
  let combos = 0;

  for (const [rateId, mlPerH] of Object.entries(rates)) {
    for (const h of hoursList) {
      combos++;
      const v = { rate: rateId, hours: h };
      const totalMl = mlPerH * h;
      const full = Math.floor(totalMl / 1000);
      const rem = totalMl % 1000;

      const svg = lab.model.draw(v);
      const fullCount = (svg.match(/data-bottle="full"/g) || []).length;
      const partialMatches = [...svg.matchAll(/data-bottle="partial"[^>]*data-ml="(\d+)"/g)];
      assert.equal(fullCount, full, `${rateId}/${h}: full bottles drawn`);
      if (rem > 0) {
        assert.equal(partialMatches.length, 1, `${rateId}/${h}: 1 partial bottle`);
        assert.equal(Number(partialMatches[0][1]), rem, `${rateId}/${h}: partial ml`);
      } else {
        assert.equal(partialMatches.length, 0, `${rateId}/${h}: 0 partial bottle`);
      }

      // Font size >= 22
      const sizes = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
      assert.ok(sizes.length > 0 && sizes.every((sz) => sz >= 22), `${rateId}/${h}: font-size >= 22`);

      // Readout verification
      const ro = lab.model.readout(v).map((x) => x.vi).join(' ');
      const fmtTotal = String(totalMl).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      assert.ok(ro.includes(`${mlPerH} ml/giờ`), `${rateId}/${h}: readout mentions rate`);
      assert.ok(ro.includes(`${h} giờ`), `${rateId}/${h}: readout mentions hours`);
      assert.ok(ro.includes(`${fmtTotal} ml`), `${rateId}/${h}: readout mentions total ml`);
      if (full > 0 && rem > 0) {
        assert.ok(ro.includes(`${full} l ${rem} ml`), `${rateId}/${h}: readout converts l ml`);
      } else if (full > 0 && rem === 0) {
        assert.ok(ro.includes(`(${full} l)`), `${rateId}/${h}: readout converts exact l`);
      }
      assert.ok(full === 0 ? ro.includes('chưa đầy chai 1 l nào') : ro.includes(`${full} chai 1 l đầy`), `${rateId}/${h}: readout mentions full bottles`);
    }
  }
  assert.equal(combos, 8);
});

test('s3-tap-drip: kiểm riêng ca bằng nhau (chậm 10 giờ = nhanh 5 giờ = 2 000 ml)', () => {
  const lab = loadLab();
  const rSlow10 = lab.model.readout({ rate: 'slow', hours: 10 }).map((x) => x.vi).join(' ');
  const rFast5 = lab.model.readout({ rate: 'fast', hours: 5 }).map((x) => x.vi).join(' ');
  assert.ok(rSlow10.includes('2 000 ml') && rSlow10.includes('nhanh 5 giờ'));
  assert.ok(rFast5.includes('2 000 ml') && rFast5.includes('chậm 10 giờ'));

  const svgSlow10 = lab.model.draw({ rate: 'slow', hours: 10 });
  const svgFast5 = lab.model.draw({ rate: 'fast', hours: 5 });
  assert.equal((svgSlow10.match(/data-bottle="full"/g) || []).length, 2);
  assert.equal((svgFast5.match(/data-bottle="full"/g) || []).length, 2);
});

test('s3-tap-drip: luật lớp 3 (không %, không số thập phân, không ≥/≤, base >= 22, không lộ đáp số trong hint)', () => {
  const lab = loadLab();
  const baseSvg = lab.base.draw();
  const baseSizes = [...baseSvg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
  assert.ok(baseSizes.length > 0 && baseSizes.every((sz) => sz >= 22));

  const texts = collectStrings({
    hero: lab.hero, base: lab.base.text, predict: lab.predict,
    explain: lab.explain, transfer: lab.transfer, done: lab.done
  });
  for (const t of texts) {
    assert.ok(!/%/.test(t), `No % in Grade 3: ${t}`);
    assert.ok(!/\d[.,]\d/.test(t), `No decimals in Grade 3: ${t}`);
    assert.ok(!/[≥≤]/.test(t), `No >=/<= in Grade 3: ${t}`);
  }
  for (const q of lab.transfer) {
    assert.ok(q.id.startsWith('xp-td-'));
    assert.equal(q.options.length, 4);
    for (const opt of q.options) {
      if (opt.hint) {
        assert.ok(!/300\s*[×x*]\s*10/.test(opt.hint.vi), 'Hint must not write 300 x 10');
        assert.ok(!/200\s*[×x*]\s*24/.test(opt.hint.vi), 'Hint must not write 200 x 24');
      }
    }
  }
});
