/* [rewrite-r2] Pure model behind s3-plant-parts/plant-lab: build the plant, and the two-plant test of what a plant needs. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s3-plant-parts'] });
const m = KL.widgets['s3-plant-parts/plant-lab'].model;
const lesson = KL.lessons['s3-plant-parts'];
const cfg = (o) => Object.assign({}, m.DEFAULT, o);

test('the lesson validates', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
});

test('five parts, each with a bilingual name, job and clue; leaves make the food, roots take in water and minerals', () => {
  assert.deepEqual([...m.PARTS.map((p) => p.id)], ['root', 'stem', 'leaf', 'flower', 'fruit']);
  m.PARTS.forEach((p) => ['name', 'job', 'clue'].forEach((k) => assert.ok(p[k].vi && p[k].en, p.id + ' ' + k)));
  assert.match(m.part('leaf').job.vi, /thức ăn/);
  assert.match(m.part('root').job.vi, /nước và chất khoáng/);
  assert.doesNotMatch(m.part('root').job.vi, /thức ăn/);
  assert.equal(m.part('nope'), null);
});

test('build: a card fits only its own place, and a wrong place gives the clue of that place', () => {
  m.PARTS.forEach((c) => m.PARTS.forEach((s) => {
    const r = m.place(c.id, s.id);
    assert.equal(r.ok, c.id === s.id, c.id + ' on ' + s.id);
    if (!r.ok) assert.ok(r.msg.vi.includes(s.clue.vi), 'clue for ' + s.id);
  }));
  assert.equal(m.place(null, 'root').ok, false);
});

test('day 0: plant B looks exactly like plant A whatever is changed (the test starts fair)', () => {
  const a = m.grow(m.DEFAULT, 0);
  [cfg({ water: 'none' }), cfg({ light: 'off' }), cfg({ soil: 'sand' }), cfg({ water: 'flood' }), cfg({ soil: 'lots' })].forEach((c) => {
    const b = m.grow(c, 0);
    assert.equal(b.height, a.height); assert.equal(b.color, 0); assert.equal(b.droop, 0);
  });
});

test('everything good: grows every day, stays green and upright', () => {
  let prev = 0;
  for (let d = 0; d <= m.MAX_DAY; d++) {
    const g = m.grow(m.DEFAULT, d);
    assert.ok(g.height >= prev); prev = g.height;
    assert.equal(g.color, 0); assert.equal(g.droop, 0); assert.equal(g.key, 'ok');
  }
});

test('dark: TALLER than plant A after a week, but thin with yellow leaves, and flops later (matches the home test)', () => {
  const a = m.grow(m.DEFAULT, 7), b = m.grow(cfg({ light: 'off' }), 7);
  assert.ok(b.height > a.height, 'stretches taller');
  assert.equal(b.thin, true); assert.ok(b.color >= 2, 'yellow');
  assert.ok(m.grow(cfg({ light: 'off' }), 14).droop > 0.3, 'weak at the end');
});

test('no water: stops growing and wilts within a few days', () => {
  const b3 = m.grow(cfg({ water: 'none' }), 3);
  assert.ok(b3.droop >= 0.9); assert.ok(b3.height < m.grow(m.DEFAULT, 3).height);
  assert.equal(m.grow(cfg({ water: 'none' }), 6).color, 3);
});

test('poor sand: same as A for the first days (seed stores), then clearly smaller and yellowish, but not dead', () => {
  for (let d = 0; d <= 4; d++) {
    const b = m.grow(cfg({ soil: 'sand' }), d), a = m.grow(m.DEFAULT, d);
    assert.equal(b.height, a.height, 'height day ' + d); assert.equal(b.leaves, a.leaves, 'leaves day ' + d); assert.equal(b.color, 0);
  }
  const b = m.grow(cfg({ soil: 'sand' }), 10), a = m.grow(m.DEFAULT, 10);
  assert.ok(a.height - b.height >= 2); assert.ok(b.leaves < a.leaves); assert.ok(b.color >= 1); assert.equal(b.droop, 0);
  assert.ok(m.grow(cfg({ soil: 'sand' }), 14).height < m.grow(m.DEFAULT, 14).height - 3);
});

test('too much is also bad: flooding darkens the roots, too much fertiliser burns them', () => {
  const f = m.grow(cfg({ water: 'flood' }), 6), l = m.grow(cfg({ soil: 'lots' }), 5);
  assert.equal(f.rootsDark, true); assert.ok(f.color >= 1); assert.ok(f.height < m.grow(m.DEFAULT, 6).height);
  assert.equal(l.rootsDark, true); assert.ok(l.droop >= 0.9); assert.equal(l.color, 3);
});

test('only a fair test (one change, long enough) ticks a task; two changes at once tick nothing', () => {
  assert.equal(m.task(cfg({ water: 'none' }), 3), 'dry');
  assert.equal(m.task(cfg({ water: 'none' }), 2), null);
  assert.equal(m.task(cfg({ light: 'off' }), 7), 'dark');
  assert.equal(m.task(cfg({ soil: 'sand' }), 9), null);
  assert.equal(m.task(cfg({ soil: 'sand' }), 10), 'minerals');
  assert.equal(m.task(cfg({ water: 'flood' }), 5), 'too-much');
  assert.equal(m.task(cfg({ soil: 'lots' }), 5), 'too-much');
  assert.equal(m.task(cfg({ light: 'off', soil: 'sand' }), 14), null);
  assert.equal(m.task(m.DEFAULT, 14), null);
  assert.equal(m.grow(cfg({ light: 'off', water: 'none' }), 5).key, 'multi');
  assert.equal(m.message(cfg({ light: 'off', water: 'none' }), 5), m.MSG.multi);
});

test('every single change has an early and a late message in both languages', () => {
  ['water:none', 'water:flood', 'light:off', 'soil:sand', 'soil:lots'].forEach((k) => {
    assert.equal(m.MSG[k].length, 2);
    m.MSG[k].forEach((x) => assert.ok(x.vi && x.en && !/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(x.en), k));
  });
});

test('explore tasks are exactly the ones the widget can tick', () => {
  assert.deepEqual([...lesson.steps.explore.tasks.map((t) => t.id)], ['build', 'dry', 'dark', 'minerals', 'too-much']);
});

test('grade-3 wording: no long sentences in the main text, and minerals are never played down', () => {
  const texts = [];
  lesson.steps.why.blocks.forEach((b) => { if (b.text) texts.push(b.text.vi); if (b.items) b.items.forEach((i) => texts.push((i.text || i).vi)); });
  lesson.steps.summary.keyPoints.forEach((k) => texts.push((k.text || k).vi));
  texts.forEach((t) => t.replace(/\*\*/g, '').split(/(?<=[.!?])\s+/).forEach((s) => {
    assert.ok(s.split(/\s+/).filter(Boolean).length <= 18, 'sentence too long: ' + s);
  }));
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /ít thôi|chỉ cần ít|cần ít/);
  assert.doesNotMatch(all, /quang hợp|thụ phấn|carbon dioxide/);
  assert.doesNotMatch(all.replace(/"en":"[^"]*"/g, ''), /khí oxygen|nhả oxygen/);
});

/* Đợt nguồn mở 3 (tự soạn theo SGK TN&XH 3 Kết nối tri thức, chủ đề Thực vật và động vật): s3-pp-whatif-soon (bước 5),
 * đổi dữ kiện so với p-cup ("sau một ngày" thành "mới cắm được một lát"). Cánh hoa vẽ trắng, chỉ có dấu hỏi. */
test('nguồn mở đợt 3: just after cutting, the petals are not blue yet; the picture only asks', () => {
  assert.equal(lesson.version, 8);
  const P = lesson.steps.practice.questions;
  const qn = P.find((x) => x.id === 's3-pp-whatif-soon');
  assert.ok(qn && qn.kind === 'what-if');
  assert.equal(P.indexOf(qn), P.findIndex((x) => x.id === 'p-roots') + 1);
  assert.ok(P.length >= 4 && P.length <= 8);
  const right = qn.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.match(right[0].text.vi, /^Chưa ngả xanh/);
  assert.doesNotMatch(JSON.stringify(qn), /cốc 2|cup 2/, 'only one cup in this question');
  const words = (t) => t.split(/\s+/).filter(Boolean).length;
  assert.ok(words(qn.prompt.vi) <= 22);
  qn.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10); assert.ok(words(o.feedback.vi) <= 25, o.feedback.vi); });
  assert.doesNotMatch(qn.prompt.en + qn.explain.en + qn.options.map((o) => o.text.en + o.feedback.en).join(' ') + qn.figure.alt.en, /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i);
  const svg = qn.figure.svg;
  const petals = [...svg.matchAll(/class="petal"[^>]* fill="([^"]+)"/g)].map((x) => x[1]);
  assert.equal(petals.length, 6); petals.forEach((f) => assert.equal(f, '#ffffff', 'petals stay white: the answer is not drawn'));
  assert.equal((svg.match(/class="cup"/g) || []).length, 1, 'one cup');
  assert.match(svg, /class="blue-water"/);
  /* the minute hand is 2 minutes (12 degrees) past twelve */
  const h = /class="minute-hand" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/.exec(svg).slice(1).map(Number);
  const deg = Math.atan2(h[2] - h[0], h[1] - h[3]) * 180 / Math.PI;
  assert.ok(Math.abs(deg - 12) < 0.5, 'minute hand at ' + deg);
  assert.match(svg, />Mới một lát</); assert.match(svg, />\?</);
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]);
  });
});
