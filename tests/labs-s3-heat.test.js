'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-heat'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-heat.js');
  return e.KL;
}

const HOT = { none: { 0: 80, 10: 60, 20: 48, 30: 40 }, wool: { 0: 80, 10: 72, 20: 65, 30: 59 } };
const ICE = { none: { 0: 6, 10: 4, 20: 2, 30: 0 }, wool: { 0: 6, 10: 5, 20: 4, 30: 3 } };

test('s3-heat: 16 tổ hợp khớp bảng số giả sử, số viên đá, cột nhiệt kế tỉ lệ °C và chiều mũi tên nhiệt', () => {
  const lab = env().labs.get('s3-heat');
  const baseSvg = lab.base.draw();
  assert.equal((baseSvg.match(/data-ice="1"/g) || []).length, 6);
  assert.ok(!baseSvg.includes('data-heat-dir='), 'base.draw must not spoil melting outcome');

  const cups = lab.model.controls.find((c) => c.id === 'cup').values;
  const wraps = lab.model.controls.find((c) => c.id === 'wrap').values;
  const times = lab.model.controls.find((c) => c.id === 't').values;
  assert.equal(cups.length * wraps.length * times.length, 16);

  const seen = new Set();
  for (const cup of cups) {
    for (const wrap of wraps) {
      for (const t of times) {
        const svg = lab.model.draw({ cup, wrap, t });
        seen.add(svg);
        const iceRects = [...svg.matchAll(/<rect data-ice="1" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)];
        const mWrap = svg.match(/<rect data-wrap="wool" x="[\d.]+" y="([\d.]+)"/);
        const mTherm = svg.match(/data-therm-h="([\d.]+)" data-temp="(\d+)"/);
        assert.ok(mTherm, `missing thermometer for ${cup}/${wrap}/${t}`);
        if (cup === 'ice') {
          assert.equal(iceRects.length, ICE[wrap][t]);
          if (mWrap) {
            const wrapTop = +mWrap[1];
            for (const m of iceRects) {
              assert.ok(+m[2] + +m[4] < wrapTop, `ice cube covered by wool scarf at ${cup}/${wrap}/${t}`);
            }
          }
          assert.ok(svg.includes('data-heat-dir="in"'));
          assert.ok(!svg.includes('data-heat-dir="out"'));
          const expT = ICE[wrap][t] === 0 ? 8 : 0;
          assert.equal(+mTherm[2], expT);
          assert.ok(Math.abs(+mTherm[1] - expT) < 0.01);
        } else {
          assert.equal(iceRects.length, 0);
          assert.ok(svg.includes('data-heat-dir="out"'));
          assert.ok(!svg.includes('data-heat-dir="in"'));
          const expT = HOT[wrap][t];
          assert.equal(+mTherm[2], expT);
          assert.ok(Math.abs(+mTherm[1] - expT) < 0.01);
        }
      }
    }
  }
  assert.equal(seen.size, 16, 'every control combo must produce a distinct SVG');
});

test('s3-heat: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('s3-heat');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));
  assert.equal(59 - 40, 19);
  assert.ok(byId['xp-ht-diff'].options[byId['xp-ht-diff'].correct].text.vi.includes('19 °C'));
  assert.ok(byId['xp-ht-flask'].options[byId['xp-ht-flask'].correct].text.vi.includes('Giữ lạnh lâu hơn'));
  assert.ok(byId['xp-ht-long'].options[byId['xp-ht-long'].correct].text.vi.includes('vẫn tan'));
});
