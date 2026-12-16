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

test('Home lesson, real-life use and video follow the lesson rules', () => {
  const perHome = {};
  const yt = /^https:\/\/(www\.youtube\.com\/watch\?v=[\w-]{11}|youtu\.be\/[\w-]{11})$/;
  for (const d of items) {
    if (d.home) {
      assert.ok(d.rows.flat().some(n => n.lesson === d.home), d.id + ': home must be a lesson in the map');
      perHome[d.home] = (perHome[d.home] || 0) + 1;
      assert.ok(perHome[d.home] <= 2, d.home + ': at most two maps per lesson');
    }
    if (d.apply) for (const lang of ['vi','en']) assert.ok(d.apply[lang].trim(), d.id);
    if (d.video) {
      const v = d.video;
      assert.match(v.url, yt, d.id);
      assert.ok(['vi','en'].includes(v.lang), d.id);
      assert.ok(v.source && v.title.vi && v.title.en, d.id);
      assert.match(v.verified, /^\d{4}-\d{2}-\d{2}$/, d.id + ': the link must be checked');
    }
  }
});

test('Maps that host an interactive model stay in the catalog', () => {
  // atlas-synthesis.js attaches a lab to these maps; deleting one would hide its model
  const src = fs.readFileSync(require.resolve('../js/atlas-synthesis.js'), 'utf8');
  const block = src.match(/var experiments=\{([\s\S]*?)\n  \};/)[1];
  const ids = new Set(Array.from(block.matchAll(/\b(s\d+)\s*:/g), m => m[1]));
  const have = new Set(items.map(d => d.id));
  for (const id of ids) assert.ok(have.has(id), id + ' has a model: keep it or move the model first');
});
