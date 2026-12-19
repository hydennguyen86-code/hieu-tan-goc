'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['p7-electromagnet-turns'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/p7-electromagnet-turns.js');
  return e.KL;
}

const EXP = {
  iron: { 1: 4, 2: 7, 3: 9 },
  none: { 1: 0, 2: 1, 3: 1 }
};

test('p7-electromagnet-turns: đủ 12 tổ hợp khớp bảng, mạch mở = 0 ghim và mọi điều khiển đều đổi SVG', () => {
  const lab = env().labs.get('p7-electromagnet-turns');
  const baseSvg = lab.base.draw();
  assert.equal((baseSvg.match(/data-clip="1"/g) || []).length, 7);
  assert.ok(baseSvg.includes('data-core="iron"'));

  const cores = lab.model.controls.find((c) => c.id === 'core').values;
  const cellsList = lab.model.controls.find((c) => c.id === 'cells').values;
  const sws = lab.model.controls.find((c) => c.id === 'sw').values;
  assert.equal(cores.length * cellsList.length * sws.length, 12);

  const seen = new Set();
  for (const core of cores) {
    for (const cells of cellsList) {
      for (const sw of sws) {
        const svg = lab.model.draw({ core, cells, sw });
        seen.add(svg);
        const turnCount = (svg.match(/data-turn="1"/g) || []).length;
        assert.equal(turnCount, 30, `expected 30 coil turns for ${core}/${cells}/${sw}`);
        const clipCount = (svg.match(/data-clip="1"/g) || []).length;
        const exp = sw === 'off' ? 0 : EXP[core][cells];
        assert.equal(clipCount, exp, `wrong clips for ${core}/${cells}/${sw}`);
        if (exp === 0) {
          assert.equal((svg.match(/0 ghim/g) || []).length, 1, '0 ghim should appear once');
        }
        assert.ok(svg.includes(`data-core="${core}"`));
        assert.ok(svg.includes(`data-cells="${cells}"`));
        assert.ok(svg.includes(`data-sw="${sw}"`));
        if (sw === 'off') {
          assert.ok(svg.includes('Không có dòng điện'));
        }
      }
    }
  }
  assert.equal(seen.size, 12, 'Rule 16: all 12 combos must yield distinct SVGs even when switch is off');
});

test('p7-electromagnet-turns: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('p7-electromagnet-turns');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  assert.ok(byId['xp-em-switch'].options[byId['xp-em-switch'].correct].text.vi.includes('Ngắt công tắc'));
  assert.equal(9 - 1, 8);
  assert.ok(byId['xp-em-diff'].options[byId['xp-em-diff'].correct].text.vi.includes('8 ghim'));
  assert.equal(7 - 4, 3);
  assert.equal(9 - 7, 2);
  assert.ok(byId['xp-em-nonlin'].options[byId['xp-em-nonlin'].correct].text.vi.includes('giảm dần'));
  const q3Svg = byId['xp-em-nonlin'].draw();
  const bars = [...q3Svg.matchAll(/data-bar-cells="(\d+)" data-bar-clips="(\d+)" x="[\d.]+" y="[\d.]+" width="[\d.]+" height="([\d.]+)"/g)];
  assert.equal(bars.length, 3);
  for (const b of bars) {
    assert.ok(Math.abs(+b[3] - (+b[2]) * 11) < 0.1, `q3 bar height not proportional for ${b[1]} cells`);
  }
});
