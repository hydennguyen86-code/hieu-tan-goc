/* Vietnamese rewrite checks and export for the fractions lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { load, ROOT } = require('./helpers');
const { scan, check, decode, encode } = require('../tools/vi-roundtrip');

test('check accepts a rewrite that preserves the number, unit, bold text and English', () => {
  const orig = { vi: 'Con vẽ **đoạn thẳng** dài 3 cm.', en: 'Draw a **line segment** 3 cm long.', maxWords: 7, svg: false };
  assert.equal(check(orig, { vi: 'Vẽ **đoạn thẳng** dài 3 cm nhé.', en: orig.en }), null);
});

test('check rejects a changed fraction or a missing number', () => {
  const orig = { vi: 'Tô 3 phần, tức là 3/4 cái bánh.', en: 'Colour 3 pieces, or 3/4 of the cake.', maxWords: 14, svg: false };
  assert.match(check(orig, { vi: 'Tô 3 phần, tức là 3/5 cái bánh.', en: orig.en }), /\S/, 'changed denominator');
  assert.match(check(orig, { vi: 'Tô số phần bằng 3/4 cái bánh.', en: orig.en }), /\S/, 'removed standalone 3');
});

test('check rejects changes to units, bold text or English, extra words, and empty Vietnamese', () => {
  const orig = { vi: 'Con vẽ **đoạn thẳng** dài 3 cm.', en: 'Draw a **line segment** 3 cm long.', maxWords: 7, svg: false };
  const cases = [
    ['changed unit', 'Con vẽ **đoạn thẳng** dài 3 m.', orig.en],
    ['removed bold marks', 'Con vẽ đoạn thẳng dài 3 cm.', orig.en],
    ['changed bold text', 'Con vẽ **đường thẳng** dài 3 cm.', orig.en],
    ['exceeded word limit', 'Con hãy vẽ **đoạn thẳng** dài 3 cm.', orig.en],
    ['changed English', orig.vi, 'Draw a 3 cm **line segment**.'],
    ['empty Vietnamese', '', orig.en],
    ['whitespace-only Vietnamese', ' \n ', orig.en]
  ];
  for (const [label, vi, en] of cases) assert.match(check(orig, { vi, en }), /\S/, label);
});

test('check applies the character limit only to SVG text', () => {
  const orig = { vi: 'Chia bánh.', en: 'Divide the cake.', maxWords: 3, svg: true };
  const atLimit = { vi: 'Cắt bánh ra', en: orig.en };  // 11 characters, up 10%
  const overLimit = { vi: 'Cắt bánh ra.', en: orig.en };  // 12 characters, up 20%
  const longer = { vi: 'Chia bánh ra.', en: orig.en };  // 13 characters, up 30%
  assert.equal(check(orig, atLimit), null);
  assert.match(check(orig, overLimit), /\S/);
  assert.equal(check({ ...orig, svg: false }, longer), null);
});

test('encode and decode preserve quotes, backslashes, newlines and Vietnamese letters', () => {
  const original = "Dấu nháy ' và dấu \\ ở đây.\nTiếng Việt";
  const escaped = encode(original);
  assert.equal(escaped, String.raw`Dấu nháy \' và dấu \\ ở đây.\nTiếng Việt`);
  assert.equal(decode(escaped), original);
});

test('scan finds bilingual literals in source order and flags SVG labels', () => {
  const src = String.raw`
    q('Dấu nháy \'đơn\'', 'It\'s a single quote');
    ({ vi: 'phân số', en: 'fraction' });
    T(200, 180, 'tử số', 'numerator', { size: 20 });
    T(x + 165, y + 150, 'mẫu số', 'denominator', { size: 20 });
    T(+(px + w / 2).toFixed(1), y, 'bằng nhau', 'equal', { size: 20 });
    ['một nửa', 'one half'];
    ['half', 'halves'];
    S.biText(320, 225, { vi: 'Tô màu', en: 'Colour' }, { size: 17 });
  `;
  assert.deepEqual(scan(src).map(({ vi, en, svg }) => [vi, en, svg]), [
    ["Dấu nháy 'đơn'", "It's a single quote", false],
    ['phân số', 'fraction', false],
    ['tử số', 'numerator', true],
    ['mẫu số', 'denominator', true],
    ['bằng nhau', 'equal', true],
    ['một nửa', 'one half', true],
    ['Tô màu', 'Colour', true]
  ]);
});

test('export writes bilingual items with unique keys and the fractions lesson word limits', (t) => {
  const id = 'm4-fractions';
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vi-roundtrip-'));
  t.after(() => fs.rmSync(outDir, { recursive: true, force: true }));
  execFileSync(process.execPath, ['tools/vi-roundtrip.js', 'export', id, outDir], { cwd: ROOT });
  const items = JSON.parse(fs.readFileSync(path.join(outDir, id + '.json'), 'utf8'));

  assert.ok(Array.isArray(items) && items.length > 0);
  const keys = new Set();
  for (const item of items) {
    assert.deepEqual(Object.keys(item).sort(), ['en', 'key', 'maxWords', 'vi', 'where']);
    const { key, where, vi, en, maxWords } = item;
    assert.match(key, /^(lesson|widgets)\.js#\d+$/);
    assert.ok(!keys.has(key), `duplicate key ${key}`);
    keys.add(key);
    assert.match(where, /\S/, key);
    assert.equal(typeof vi, 'string', key);
    assert.equal(typeof en, 'string', key);
    assert.notEqual(vi, en, key);
    assert.ok(Number.isInteger(maxWords) && maxWords > 0, key);
  }
  assert.ok(items.some(({ key }) => key.startsWith('widgets.js#')), 'widget text is exported');

  const { KL } = load({ lessons: [id] });
  const { why, summary } = KL.lessons[id].steps;
  const chainPaths = [];
  why.blocks.forEach((block, blockIndex) => {
    if (block.type !== 'chain') return;
    block.items.forEach((item, itemIndex) => chainPaths.push(`steps.why.blocks[${blockIndex}].items[${itemIndex}].text`));
  });
  const keyPointPaths = Array.from(summary.keyPoints, (item, index) => `steps.summary.keyPoints[${index}].text`);
  const chainTexts = items.filter(({ where }) => /^steps\.why\.blocks\[\d+\]\.items\[\d+\]\.text$/.test(where));
  const keyPointTexts = items.filter(({ where }) => /^steps\.summary\.keyPoints\[\d+\]\.text$/.test(where));
  assert.deepEqual(chainTexts.map(({ where }) => where).sort(), chainPaths.sort());
  assert.deepEqual(keyPointTexts.map(({ where }) => where).sort(), keyPointPaths.sort());
  for (const { where, maxWords } of chainTexts) assert.equal(maxWords, 14, where);
  for (const { where, maxWords } of keyPointTexts) assert.equal(maxWords, 8, where);
});
