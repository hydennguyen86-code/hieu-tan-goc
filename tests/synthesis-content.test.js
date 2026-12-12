'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const window = { KL: {} };
vm.runInNewContext(fs.readFileSync(require.resolve('../js/synthesis-content.js'), 'utf8'), { window });
const items = window.KL.synthesisContent;

test('Synthesis catalog has distinct topics and bilingual explanations', () => {
  assert.ok(items.length >= 24);
  assert.equal(new Set(items.map(d => d.id)).size, items.length);
  for (const d of items) {
    assert.match(d.id, /^s\d+$/);
    assert.equal(d.captions.length, d.rows.length - 1, d.id);
    d.captions.forEach((row,i) => assert.equal(row.length, Math.max(d.rows[i].length,d.rows[i+1].length), d.id));
    const q = d.check;
    assert.equal(q.choices.length, 2);
    assert.ok([0,1].includes(q.correct));
    for (const lang of ['vi','en']) {
      assert.notEqual(q.choices[0][lang],q.choices[1][lang]);
      for (const t of [d.title,d.note,...d.captions.flat(),...d.rows.flat().map(n=>n.label),q.question,q.why,...q.choices]) {
        assert.ok(t[lang].trim(), d.id);
      }
    }
    for (const i of d.upward || []) assert.ok(Number.isInteger(i) && i>=0 && i<d.captions.flat().length);
  }
  assert.deepEqual(Array.from(items.find(d=>d.id==='s29').upward),[1,3]);
});

test('Local illustrations only contain drawing primitives and point to existing nodes', () => {
  for (const d of items) for (const [key,svg] of Object.entries(d.art)) {
    const [r,c] = key.split('-');
    assert.ok(d.rows[r][c],d.id);
    assert.match(svg,/^<svg\b/);
    assert.doesNotMatch(svg,/<(?!\/?(?:svg|g|rect|circle|ellipse|path|line|polygon|polyline)\b)|\bon\w+\s*=|href\s*=|url\s*\(/i);
  }
});
