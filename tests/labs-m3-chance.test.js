'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-chance'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-chance.js');
  return e.KL;
}

test('m3-chance: số bi vẽ và nhãn kết luận đúng với mọi (red, blue)', () => {
  const lab = env().labs.get('m3-chance');
  const reds = lab.model.controls.find(c => c.id === 'red').values;
  const blues = lab.model.controls.find(c => c.id === 'blue').values;
  assert.strictEqual(reds.length * blues.length, 25);

  for (const r of reds) {
    for (const b of blues) {
      const svg = lab.model.draw({ red: r, blue: b });
      const redCount = (svg.match(/data-ball="red"/g) || []).length;
      const blueCount = (svg.match(/data-ball="blue"/g) || []).length;
      assert.strictEqual(redCount, r, `red count for (${r},${b})`);
      assert.strictEqual(blueCount, b, `blue count for (${r},${b})`);

      const read = lab.model.readout({ red: r, blue: b }).map(x => x.vi).join(' ');
      if (r === 0 && b === 0) {
        assert.ok(svg.includes('Túi rỗng'), 'empty bag svg');
        assert.ok(read.includes('Túi rỗng'), 'empty bag readout');
        assert.ok(!/Chắc chắn|Có thể|Không thể/.test(read), 'empty bag not classified');
      } else if (r === 0) {
        assert.ok(svg.includes('Không thể'), `impossible svg for (${r},${b})`);
        assert.ok(read.includes('Không thể'), `impossible readout for (${r},${b})`);
      } else if (b === 0) {
        assert.ok(svg.includes('Chắc chắn'), `certain svg for (${r},${b})`);
        assert.ok(read.includes('Chắc chắn'), `certain readout for (${r},${b})`);
      } else {
        assert.ok(svg.includes('Có thể'), `possible svg for (${r},${b})`);
        assert.ok(read.includes('Có thể'), `possible readout for (${r},${b})`);
      }
    }
  }
});

test('m3-chance: đáp án câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m3-chance');
  const byId = Object.fromEntries(lab.transfer.map(q => [q.id, q]));

  // xp-ch-make-blue: box (2 red, 3 blue) -> remove all 2 red leaves (0 red, 3 blue) -> certain blue
  const q1 = byId['xp-ch-make-blue'];
  assert.ok(q1.options[q1.correct].text.vi.includes('Bỏ hết 2 bi đỏ'));

  // xp-ch-error-rare: box (4 red, 1 blue) -> blue > 0 && red > 0 => possible
  const q2 = byId['xp-ch-error-rare'];
  assert.ok(q2.options[q2.correct].text.vi.includes('có thể'));

  // xp-ch-pick-two: 1 red, 3 blue, pick 2 -> min blue picked = max(0, 2 - 1) = 1 >= 1 => certain
  const minBlue = Math.max(0, 2 - 1);
  assert.strictEqual(minBlue, 1);
  const q3 = byId['xp-ch-pick-two'];
  assert.ok(q3.options[q3.correct].text.vi.startsWith('Đúng'));
});
