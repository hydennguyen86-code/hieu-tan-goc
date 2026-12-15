/* [Claude] Every Vietnamese label drawn in an SVG figure has an English twin, so EN mode shows no Vietnamese in pictures.
 * Scanner: tools/svg-vi-scan.js (node tools/svg-vi-scan.js --list prints what is missing). Allowed exceptions, with their
 * reason, are in ALLOWED there: place names, money amounts in đồng. */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { scan, scanSource, ALLOWED } = require('../tools/svg-vi-scan');

test('no Vietnamese-only <text> in lessons, drills and exams', () => {
  const rows = scan();
  const msg = rows.map((r) => r.file + ': ' + r.found.map((x) => x.line + ' «' + x.text + '»').join(', ')).join('\n');
  assert.strictEqual(rows.length, 0, 'add class="vi"/"en" pairs (KL.svg.t) for:\n' + msg);
});

test('scanner catches what it should and allows only listed exceptions', () => {
  const t = (s) => scanSource(s).map((x) => x.text);
  assert.deepStrictEqual(t('<text x="1" y="2">Nghìn</text>'), ['Nghìn']);
  assert.deepStrictEqual(t('<text x=\\"1\\" y=\\"2\\">Xe 1</text>'), ['Xe 1'], 'escaped quotes and Vietnamese words without marks');
  assert.deepStrictEqual(t('<g class="bi-svg"><text class="vi" y="2">Nghìn</text><text class="en" y="20">Thousands</text></g>'), []);
  assert.deepStrictEqual(t('<text y="2">Hà Nội</text><text y="4">2 000 đ</text><text y="6">6 × 5 000 = 30 000 đ</text>'), []);
  assert.deepStrictEqual(t('<text y="2">Thối: 2 000 đ</text>'), ['Thối: 2 000 đ'], 'words before an amount still need English');
  assert.deepStrictEqual(t('<text y="2">Mai</text><text y="4">12 cm</text><text y="6">Nam</text>'), [], 'names and units are the same in both');
  assert.ok(ALLOWED.every((a) => a.why), 'every exception says why');
});
