/* [Claude] m3-shapes-make: the tool-lab model (right angle, diameter, which turn fills the square), every right answer re-computed,
 * the pictures drawn to scale (ruler marks, radius, grid squares, counted pieces), registration, skills and the three exam questions. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const id = 'm3-shapes-make';
const { KL, run } = load({ lessons: true, exams: ['toan3-t5'] });
pathScripts().forEach(run);
const lesson = KL.lessons[id];
const steps = lesson.steps;
const M = KL.widgets[id + '/tool-lab'].model;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = checks.concat(steps.practice.questions, steps.apply.questions);
const question = (qid) => { const q = questions.find((x) => x.id === qid); assert.ok(q, qid); return q; };
const right = (q) => q.options.find((o) => o.correct);
const cm = (s) => Number(String(s).replace(/[^\d]/g, ''));
const count = (svg, re) => (svg.match(re) || []).length;
const deq = (a, b, m) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), m);
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

test('model: one right angle, diameter = 2 radii, only the opposite corner fills the square, missions', () => {
  deq(M.ANGLES.filter((a) => M.isRight(a.deg)).map((a) => a.id), ['B']);
  [2, 3, 4, 5].forEach((r) => { assert.equal(M.diameter(r), 2 * r); assert.ok(M.diameterChoices(r).includes(2 * r)); });
  deq(M.CORNERS.filter(M.fillsSquare), ['tr']);
  assert.equal(M.mission('square', { angle: 'B', verdict: 'yes' }), 'right');
  assert.equal(M.mission('square', { angle: 'A', verdict: 'no' }), null);
  assert.equal(M.mission('compass', { r: 4, d: 8 }), 'circle');
  assert.equal(M.mission('grid', { corner: 'tr' }), 'square');
  M.ANGLES.forEach((a) => {   // the drawn angle really has a.deg degrees
    const d = M.squareSvg(a.id, false).match(/class="angle"[^>]*d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/).slice(1).map(Number);
    const v1 = [d[0] - d[2], d[1] - d[3]], v2 = [d[4] - d[2], d[5] - d[3]];
    const deg = Math.acos((v1[0] * v2[0] + v1[1] * v2[1]) / Math.hypot(...v1) / Math.hypot(...v2)) * 180 / Math.PI;
    assert.ok(Math.abs(deg - a.deg) < 0.5, a.id + ' ' + deg);
  });
  [2, 3, 4, 5].forEach((r) => assert.match(M.compassSvg(r), new RegExp('class="circle"[^>]*r="' + r * M.CM + '"')));
});

test('explore: three auto missions', () => {
  deq(steps.explore.tasks.map((t) => [t.id, t.auto]), [['right', true], ['circle', true], ['square', true]]);
});

test('every right answer re-computed', () => {
  const want = { 'c-radius': 8 / 2, 'c-join': 3 + 3, 'p-compass': 5 * 2, 'p-cut': 4 / 2, 'p-wider': 5 * 2 - 3 * 2, 'p-halves': 4 / 2, 'a-bowl': 14 / 2 };
  for (const [qid, v] of Object.entries(want)) assert.equal(cm(right(question(qid)).text.vi), v, qid);
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, '6 cm');
  assert.match(right(question('p-error')).text.vi, /6 cm/);
  assert.equal(right(question('a-cubes')).text.vi, 'Khối hộp chữ nhật');
  for (const q of questions.filter((x) => x.type === 'mcq')) {   // the drag games and the own-words question have no options
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id);
  }
});

test('pictures are drawn to scale and count right', () => {
  const chain = steps.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items).map((c) => c.svg);
  assert.match(chain[0], /class="seg" data-from="0" data-to="5"/);
  assert.match(chain[0], /class="ruler" data-cm="8"/);
  assert.match(chain[1], /data-deg="90"/);
  assert.match(chain[2], /class="circle" data-r="3"/);
  assert.equal(count(chain[2], /class="half"/g), 2);
  assert.equal(count(chain[3], /class="sq" data-cm="8"/g), 2);
  assert.match(steps.hook.figure.svg, /class="circle" data-r="3" cx="200" cy="110" r="90"/);
  assert.match(steps.hook.figure.svg, /x1="200" y1="110" x2="290"/, 'radius drawn 3 cm');
  assert.match(question('p-error').figure.svg, /data-from="1" data-to="7"/);
  assert.equal(count(question('p-halves').figure.svg, /class="tri"/g), 4);
  assert.equal(count(question('a-cubes').figure.svg, /class="cube"/g), 6);
  assert.doesNotMatch(question('p-error').figure.svg, /6 cm/, 'the picture does not give the answer');
  assert.doesNotMatch(question('a-bowl').figure.svg, /7 cm/);
});

test('every question has one skill of this lesson; skills carry T3-HH-2', () => {
  const skills = KL.skillMap.toan3.filter((s) => s.lesson === id);
  deq(skills.map((s) => [s.id, s.yccd]), [['sm-tools', 'T3-HH-2'], ['sm-circle', 'T3-HH-2'], ['sm-compose', 'T3-HH-2']]);
  deq(skills.flatMap((s) => s.qs).sort(), questions.map((q) => q.id).sort());
  skills.forEach((s) => assert.ok(s.qs.length >= 3, s.id));
});

test('validator, manifest', () => {
  deq(KL.validate.lesson(lesson), []);
  assert.equal(lesson.version, 4);
  deq(KL.nodes[id].prerequisites, ['m3-measure', 'm3-perimeter-area']);
  assert.match(KL.nodes[id].ref.vi, /cần kiểm/);
});

test('grade-3 word limits and English without Vietnamese marks', () => {
  steps.why.blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 14, it.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  });
  steps.summary.keyPoints.forEach((k) => assert.ok(words(k.text.vi) <= 8, k.text.vi));
  (function walk(x) {
    if (x && typeof x === 'object') {
      if (typeof x.en === 'string' && typeof x.vi === 'string') assert.doesNotMatch(x.en, /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i, x.en);
      Object.values(x).forEach(walk);
    }
  })(steps);
});

test('exam tháng 5 (Phần 3 Ôn tập cuối năm): t3-sm-diameter, t3-sm-pencil, t3-sm-row', () => {
  const exam = KL.mockExams.get('toan3-t5');
  const find = (qid) => KL.mockExams.items(exam).find((it) => it.key === qid).question;
  const d = find('t3-sm-diameter'), p = find('t3-sm-pencil'), r = find('t3-sm-row');
  assert.equal(cm(right(d).text.vi), 6 * 2);
  assert.match(right(p).text.vi, new RegExp((11 - 2) + ' cm'));
  assert.equal(cm(right(r).text.vi), 4 * 3);
  assert.match(p.figure.svg, /class="pencil" data-from="2" data-to="11"/);
  assert.equal(count(r.figure.svg, /class="sq" data-cm="4"/g), 3);
  assert.doesNotMatch(p.figure.svg, /9 cm/); assert.doesNotMatch(r.figure.svg, /12 cm/);
  [d, p, r].forEach((q) => assert.equal(q.review, id));
  const tags = KL.skillMap.tags['exam:toan3-t5'];
  deq([tags['t3-sm-diameter'], tags['t3-sm-pencil'], tags['t3-sm-row']], ['sm-circle', 'sm-tools', 'sm-compose']);
  deq(KL.mockExams.validate(exam), []);
});

/* Đợt nguồn mở 3 (Illustrative Mathematics K–5, Grade 3 Unit 7, CC BY 4.0, chỉ lấy ý): hình m3-sm-chain-rect-sq (bước 3, 1 cm = 25 px)
 * và câu m3-sm-apply-four-sq (bước 6, 1 cm = 30 px). */
test('nguồn mở đợt 3: two 16 × 8 rectangles make a 16 cm square; four 2 cm cards make a 4 cm square', () => {
  const blocks = steps.why.blocks;
  assert.ok(blocks.length <= 14);
  const i = blocks.findIndex((b) => b.id === 'm3-sm-chain-rect-sq');
  assert.ok(i > 0 && blocks[i - 1].question.id === 'c-join', 'right after c-join');
  assert.ok(words(blocks[i].caption.vi) <= 14);
  const svg = blocks[i].svg;
  const pieces = [...svg.matchAll(/class="piece" data-w="(\d+)" data-h="(\d+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)]
    .map((m) => m.slice(1).map(Number));
  assert.equal(pieces.length, 4);
  pieces.forEach(([w, h, , , pw, ph]) => { assert.deepEqual([w, h], [16, 8]); assert.equal(pw, w * 6); assert.equal(ph, h * 6); });
  const joined = pieces.slice(2);   // the square on the right: same x, stacked
  assert.equal(joined[0][2], joined[1][2]);
  assert.equal(joined[0][3] + joined[0][5], joined[1][3]);
  assert.equal(joined[0][5] + joined[1][5], joined[0][4], '8 + 8 = 16 cm: a square');
  assert.equal(count(svg, />16 cm</g), 3);
  assert.equal(count(svg, />8 cm</g), 1);

  const q = question('m3-sm-apply-four-sq');
  assert.equal(q.kind, 'real-world');
  assert.equal(cm(right(q).text.vi), 2 + 2);
  assert.equal(steps.apply.questions.indexOf(q), steps.apply.questions.findIndex((x) => x.id === 'a-cubes') + 1);
  const sqs = [...q.figure.svg.matchAll(/class="sq" data-cm="2" x="([\d.]+)" y="([\d.]+)" width="60" height="60"/g)].map((m) => [+m[1], +m[2]]);
  assert.equal(sqs.length, 4);
  const xs = sqs.map((p) => p[0]), ys = sqs.map((p) => p[1]);
  assert.equal(Math.max(...xs) + 60 - Math.min(...xs), 4 * 30, 'big square is 4 cm wide');
  assert.equal(Math.max(...ys) + 60 - Math.min(...ys), 4 * 30, 'and 4 cm high');
  assert.match(q.figure.svg, />\? cm</);
  assert.doesNotMatch(q.figure.svg, />4 cm</, 'the picture does not give the answer away');
  [svg, q.figure.svg].forEach((s) => [...s.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]);
  }));
  assert.ok(steps.apply.questions.filter((x) => x.type !== 'open').length <= 5);
});

test('luật 91: chữ trong khung SVG vừa ô (kể cả EN)', () => {
  const svgs = [];
  (function collect(x) {
    if (!x || typeof x !== 'object') return;
    if (typeof x.svg === 'string') svgs.push(x.svg);
    Object.values(x).forEach(collect);
  })(steps);
  for (const svg of svgs) {
    const rects = [...svg.matchAll(/<rect\b([^>]*)>/g)].map((m) => {
      const g = (k) => { const r = m[1].match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      return { x: g('x') || 0, y: g('y') || 0, w: g('width'), h: g('height') };
    }).filter((r) => r.w && r.h && r.w < 395);
    for (const tm of svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)) {
      const attrs = tm[1], txt = tm[2].trim();
      const x = +(attrs.match(/\bx="([\d.]+)"/) || [0, 0])[1];
      const y = +(attrs.match(/\by="([\d.]+)"/) || [0, 0])[1];
      const fs = +(attrs.match(/font-size="([\d.]+)"/) || [0, 22])[1];
      const isEn = /class="en"/.test(attrs);
      const estW = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      const box = rects.find((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
      if (box) assert.ok(estW < box.w - 16, 'tràn khung: ' + txt + ' (' + estW.toFixed(1) + ' >= ' + (box.w - 16) + ')');
    }
  }
});
