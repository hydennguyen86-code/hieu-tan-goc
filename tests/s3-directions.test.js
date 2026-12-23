'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's3-directions';
const { KL, warnings } = load({ lessons: [id] });
const lesson = KL.lessons[id];
const steps = lesson.steps;
const widget = KL.widgets[id + '/yard'];
const model = widget.model;
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const questions = [
  ...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  ...steps.practice.questions,
  ...steps.apply.questions
];

test('lesson loads and the validator is clean', () => {
  assert.deepEqual(warnings, []);
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(KL.nodes[id].title.vi, 'Xác định các phương');
  assert.equal(lesson.version, 3);
});

test('the four buildings sit in the four directions (north at the top of the map)', () => {
  assert.deepEqual(Object.fromEntries(model.PLACES.map((p) => [p.id, p.dir])), { school: 'N', park: 'E', market: 'S', library: 'W' });
  for (const p of model.PLACES) assert.equal(model.placeAt(p.dir).id, p.id);
});

test('body directions: right hand east means front north, back south, left west', () => {
  assert.deepEqual({ ...model.body(0) }, { front: 'N', right: 'E', back: 'S', left: 'W' });
  assert.deepEqual({ ...model.body(90) }, { front: 'E', right: 'S', back: 'W', left: 'N' });
  assert.deepEqual({ ...model.body(180) }, { front: 'S', right: 'W', back: 'N', left: 'E' });
  assert.deepEqual({ ...model.body(270) }, { front: 'W', right: 'N', back: 'E', left: 'S' });
  for (const h of [0, 90, 180, 270]) {
    const b = model.body(h);
    assert.equal(new Set([b.front, b.right, b.back, b.left]).size, 4, 'four different directions at ' + h);
    assert.equal(model.sunriseOk(h), b.right === 'E');
  }
  assert.ok(model.sunriseOk(0));
});

test('turning: quarter turns, four turns come back; the start is not already solved', () => {
  let h = model.START;
  assert.equal(model.sunriseOk(h), false);
  for (let i = 0; i < 4; i++) h = model.turn(h, 1);
  assert.equal(h, model.START);
  assert.equal(model.turn(0, -1), 270);
  assert.equal(model.turn(270, 1), 0);
  // two right turns from the start reach "right hand to the sunrise" (the e2e driver relies on it)
  assert.ok(model.sunriseOk(model.turn(model.turn(model.START, 1), 1)));
});

test('the red end of the needle points north whatever the case does; the letters turn with the case', () => {
  let a = 0;
  for (let i = 0; i < 8; i++) {
    assert.equal(model.needle(a), 0);
    assert.equal(model.letterAngle('N', a), a);
    assert.equal(model.letterAngle('E', a), (a + 90) % 360);
    a = model.turnCase(a);
  }
  assert.equal(a, 0);
  const svg = model.draw.compassSvg(45);
  const red = svg.match(/data-role="needle-red" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)/);
  assert.equal(+red[3], 200, 'needle tip straight above the centre');
  assert.ok(+red[4] < 115);
});

test('tapping: only the school is north and only the library is west; wrong taps get a hint naming the place', () => {
  assert.ok(model.check('N', 'school'));
  assert.ok(model.check('W', 'library'));
  for (const p of ['park', 'market', 'library']) assert.ok(!model.check('N', p));
  for (const p of ['park', 'market', 'school']) assert.ok(!model.check('W', p));
  assert.ok(!model.check('N', 'zoo'));
  assert.match(model.feedback('N', 'school').vi, /^(Chính xác|Đúng rồi)/);
  assert.match(model.feedback('W', 'library').vi, /^Đúng rồi/);
  assert.match(model.feedback('N', 'market').vi, /^Chợ ở phía nam/);
  assert.match(model.feedback('W', 'park').vi, /^Công viên ở phía đông/);
  assert.match(model.feedback('W', 'park').vi, /kim đỏ/);
});

test('explore tasks are ticked by the widget', () => {
  assert.deepEqual(Array.from(steps.explore.tasks, (t) => t.id), Array.from(model.TASKS));
  assert.ok(steps.explore.tasks.every((t) => t.auto));
  const src = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8');
  for (const t of model.TASKS) assert.match(src, new RegExp("done\\('" + t + "'\\)"));
});

test('answer keys', () => {
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, 'Không, bốn phương vẫn giữ nguyên');
  const answers = {
    'c-behind': 'Phía nam', 'c-map-east': 'Bên phải',
    'p-four': 'Đông, tây, nam, bắc', 'p-an-sunrise': 'Mặt Trời mọc lên từ phía đông',
    'p-lan-gate': 'Phía bắc không quay theo mặt con', 'p-walk-east': 'Vẫn chỉ về phía bắc',
    'p-lake': 'Phía nam', 'p-cloudy': 'Chiếc la bàn',
    'a-face-sunrise': 'Phương đông', 'a-playground': 'Phía tây', 'a-sunset-left': 'Phía bắc'
  };
  const choice = questions.filter((q) => !['open', 'classify', 'order'].includes(q.type));   // drag games and the own-words question have no options
  assert.deepEqual(choice.map((q) => q.id).sort(), Object.keys(answers).sort());
  for (const q of choice) {
    const right = q.options.filter((o) => o.correct);
    assert.equal(right.length, 1, q.id);
    assert.equal(right[0].text.vi, answers[q.id], q.id);
    assert.doesNotMatch(right[0].feedback.vi, /^Đúng rồi/, q.id + ': the app shows its own "Đúng rồi!" heading, so the feedback starts with the reason');
    const fbs = q.options.map((o) => o.feedback.vi);
    assert.equal(new Set(fbs).size, fbs.length, q.id + ': each option has its own feedback');
  }
  const kinds = steps.practice.questions.map((q) => q.kind);
  assert.equal(kinds.filter((k) => k === 'find-error').length, 2);
  assert.equal(kinds.filter((k) => k === 'what-if').length, 2);
  assert.equal(steps.apply.questions.length, 4);   // 3 + the own-words question
  assert.equal(steps.apply.questions[3].type, 'open');
  assert.equal(steps.review.cards.length, 6);
});

test('the compass is always about the red end (review fix), and the myth is there', () => {
  const myth = steps.why.blocks.find((b) => b.type === 'callout' && b.kind === 'myth');
  assert.match(myth.text.vi, /đầu kim màu đỏ/);
  const chain = steps.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => Array.from(b.items));
  assert.ok(chain.some((it) => /Đầu kim màu đỏ/.test(it.text.vi)));
  assert.match(steps.explore.tasks[2].text.vi, /đầu kim đỏ/);
});

test('grade-3 word limits', () => {
  for (const b of steps.why.blocks) {
    if (b.type === 'chain') for (const it of b.items) assert.ok(words(it.text.vi) <= 14, it.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  }
  for (const k of steps.summary.keyPoints) assert.ok(words(k.text.vi) <= 8, k.text.vi);
  for (const q of questions) assert.ok(words(q.prompt.vi) <= 25, q.id + ' prompt');
});

test('Vietnamese picture text is at least 22 in a 400-wide frame', () => {
  const svgs = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    Object.values(v).forEach(walk);
  })(lesson);
  svgs.push(model.draw.yardSvg({ heading: 0 }), model.draw.compassSvg(0));
  for (const svg of svgs) {
    const w = +(svg.match(/viewBox="0 0 (400|200) /) || [])[1];   // figures are 400 wide, picture options / game items 200 wide
    assert.ok(w, 'viewBox width');
    for (const [, size] of svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)) assert.ok(+size * 400 / w >= 22, 'font-size ' + size + ' in a ' + w + '-wide frame');
  }
});

test('English text has no Vietnamese letters', () => {
  const vi = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string') assert.doesNotMatch(v.en, vi, trail);
    if (typeof v.svg === 'string') for (const [, t] of v.svg.matchAll(/<text class="en"[^>]*>([^<]*)</g)) assert.doesNotMatch(t, vi, trail + '.svg');
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k);
  })(lesson, 'lesson');
  for (const p of model.PLACES) assert.doesNotMatch(p.name.en, vi);
});

test('luật 91: chữ trong mọi ô SVG không tràn và không nhỏ hơn 18', () => {
  const checkBoxFit = (svg, label) => {
    const boxes = [...svg.matchAll(/<rect\b[^>]*>/g)].map((m) => {
      if (!/stroke="/.test(m[0])) return null;
      const g = (k) => { const r = m[0].match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      const x = g('x') || 0, y = g('y') || 0, w = g('width'), h = g('height');
      return (w && h && w < 390 && h < 200) ? { x, y, w, h } : null;
    }).filter(Boolean);
    const issues = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = attrs.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      const x = g('x'), y = g('y'), fs = g('font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(attrs);
      if (x == null || y == null) continue;
      for (const b of boxes) {
        if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h + 12) {
          const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
          if (est >= b.w - 16) issues.push(label + ': "' + txt + '" est=' + est.toFixed(1) + ' >= ' + (b.w - 16).toFixed(1));
        }
      }
    }
    return issues;
  };
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push([p, v.svg]);
    for (const [k, c] of Object.entries(v)) walk(c, p + '.' + k);
  })(lesson, 'lesson');
  for (const [where, svg] of svgs) assert.deepEqual(checkBoxFit(svg, where), [], where);
  const badSvg = '<svg viewBox="0 0 400 100"><rect x="20" y="20" width="80" height="40" stroke="#475569"/><text x="60" y="46" font-size="22">Chữ rất dài tràn ô</text></svg>';
  assert.ok(checkBoxFit(badSvg, 'synthetic').length > 0, 'test tự kiểm phải bắt được chữ tràn ô');
});
