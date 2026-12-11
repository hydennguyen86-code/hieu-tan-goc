/* b8-excretion: câu nguồn mở đợt 3 nhóm H (11/12/2026). OpenSciEd MS v2.0 unit 7.3, CC BY-NC 4.0, chỉ lấy ý.
 * Checks the answer of each new question, what the pictures draw, that question pictures do not show the answer,
 * and the font size floor (grade 8: >= 18 in a 400-wide frame). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-excretion'] });
const lesson = KL.lessons['b8-excretion'];
const M = KL.widgets['b8-excretion/kidney-lab'].model;
const P = lesson.steps.practice.questions;
const find = (id) => P.find((x) => x.id === id);
const rightEn = (q) => { const r = q.options.filter((o) => o.correct); assert.equal(r.length, 1, q.id); return r[0].text.en; };
const fontsOk = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18, 'font ' + m[1]));

test('nguồn mở đợt 3: places, kinds, step size and answers', () => {
  assert.equal(lesson.version, 4);
  const ids = P.map((x) => x.id);
  assert.equal(ids[ids.indexOf('p-filter') + 1], 'b8-exc-err-no-reabsorb');
  assert.equal(ids[ids.indexOf('p-whatif') + 1], 'b8-exc-whatif-one-kidney-path');
  assert.ok(P.length >= 4 && P.length <= 8);
  assert.equal(find('b8-exc-err-no-reabsorb').kind, 'find-error');
  assert.equal(find('b8-exc-whatif-one-kidney-path').kind, 'what-if');
  assert.equal(rightEn(find('b8-exc-err-no-reabsorb')), 'Filtrate still contains needed water, glucose, and salts reabsorbed by tubules');
  assert.equal(rightEn(find('b8-exc-whatif-one-kidney-path')), 'Yes: it still goes through its own ureter to the bladder and urethra');
  /* the answer agrees with the lab model: water, glucose and salts pass the filter; the path is kidney -> ureter -> bladder -> urethra */
  ['water', 'glucose', 'salt', 'urea'].forEach((id) => assert.equal(M.passesFilter(id), true, id));
  assert.deepEqual(Array.from(M.pathOrder()), ['kidney', 'ureter', 'bladder', 'urethra']);
});

test('nguồn mở đợt 3: filtrate picture shows only what passes the filter, and no way back to the blood', () => {
  const svg = find('b8-exc-err-no-reabsorb').figure.svg;
  const ps = [...svg.matchAll(/class="particle p-(\w+)"/g)].map((m) => m[1]);
  assert.equal(ps.length, 8);
  ps.forEach((id) => assert.equal(M.passesFilter(id), true, id + ' is in the filtrate'));
  assert.doesNotMatch(svg, /tái hấp thụ|về máu|reabsorb|to blood/i, 'the picture does not show the answer');
  assert.match(svg, />\?</);
  fontsOk(svg);
});

test('nguồn mở đợt 3: one-kidney picture: two kidneys (one greyed), bladder, urethra, no ureters, no arrows', () => {
  const svg = find('b8-exc-whatif-one-kidney-path').figure.svg;
  assert.equal((svg.match(/class="kidney k-on"/g) || []).length, 1);
  assert.equal((svg.match(/class="kidney k-off"[^>]*opacity="0.6"/g) || []).length, 1);
  assert.match(svg, /class="bladder"/); assert.match(svg, /class="urethra"/);
  assert.doesNotMatch(svg, /ureter|ống dẫn/); assert.doesNotMatch(svg, /marker|<polygon|fill="none" stroke="[^"]*" stroke-width="[^"]*" stroke-linecap="round" stroke-linejoin="round"/, "no arrow");
  assert.match(svg, /Minh hoạ/); assert.match(svg, />\?</);
  fontsOk(svg);
});
