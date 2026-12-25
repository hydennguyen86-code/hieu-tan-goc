'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's1-sky';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/day-slider'].model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply, review } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));
const words = s => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const DAY_HOURS = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

function assertPictureChoices(options, label) {
  assert.equal(options.length, 2, label);
  for (const [i, option] of options.entries()) {
    const choice = `${label} option ${i + 1}`;
    assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
    assert.match(option.svg, /viewBox="0 0 160 120"/, choice);
    for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
  }
}

function* lessonEntries(value, trail = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [trail, value];
  for (const [key, child] of Object.entries(value)) yield* lessonEntries(child, `${trail}.${key}`);
}

/* ---------- model ---------- */
test('the Sun rises in the east (right of the picture) and sets in the west (left)', () => {
  const c = model.SCENE.cx;
  assert.ok(model.sunPos(6).x > c, 'sunrise on the east side');
  assert.ok(model.sunPos(9).x > c, 'morning Sun on the east side');
  assert.ok(model.sunPos(15).x < c, 'afternoon Sun on the west side');
  assert.ok(model.sunPos(18).x < c, 'sunset on the west side');
  assert.ok(Math.abs(model.sunPos(6).y - model.SCENE.cy) < 1e-9 && Math.abs(model.sunPos(18).y - model.SCENE.cy) < 1e-9, 'rises and sets on the horizon');
});

test('the Sun moves steadily from east to west through the day', () => {
  for (let h = 6; h < 18; h++) assert.ok(model.sunPos(h + 1).x < model.sunPos(h).x, h + ' h → ' + (h + 1) + ' h');
});

test('the Sun sits on a half circle (geometry, not eyeballed)', () => {
  const { cx, cy, r } = model.SCENE;
  for (const h of DAY_HOURS) {
    const p = model.sunPos(h);
    assert.ok(Math.abs(Math.hypot(p.x - cx, p.y - cy) - r) < 1e-9, h + ' h on the circle');
    assert.ok(p.y <= cy + 1e-9, h + ' h above the horizon');
  }
});

test('the Sun is highest at noon', () => {
  const noon = model.sunPos(12);
  for (const h of DAY_HOURS.filter(h => h !== 12)) assert.ok(noon.y < model.sunPos(h).y, 'higher at 12 h than at ' + h + ' h');
  assert.equal(noon.elev, 90);
});

test('the shadow is shortest at noon and longer in the morning and evening', () => {
  const noon = model.shadowLength(12, 10);
  for (const h of DAY_HOURS.filter(h => h !== 12)) assert.ok(model.shadowLength(h, 10) > noon, h + ' h longer than noon');
  for (let h = 8; h < 12; h++) assert.ok(model.shadowLength(h, 10) > model.shadowLength(h + 1, 10), 'morning shadow shrinks at ' + h + ' h');
  for (let h = 12; h < 16; h++) assert.ok(model.shadowLength(h + 1, 10) > model.shadowLength(h, 10), 'afternoon shadow grows at ' + h + ' h');
  assert.equal(model.shadowLength(6, 10), model.shadowLength(18, 10), 'morning and evening alike');
});

test('shadow length = height ÷ tan(Sun height), capped near the horizon', () => {
  assert.ok(Math.abs(model.shadowLength(9, 10) - 10) < 1e-9, '45° gives a shadow as long as the thing');
  assert.ok(Math.abs(model.shadowLength(10, 6) - 6 / Math.tan(Math.PI / 3)) < 1e-9);
  assert.equal(model.shadowLength(6, 10), model.KMAX * 10);
  assert.ok(Math.abs(model.shadowLength(15, 20) - 2 * model.shadowLength(15, 10)) < 1e-9, 'twice as tall, twice as long');
});

test('the shadow points away from the Sun', () => {
  const c = model.SCENE.cx;
  for (const h of DAY_HOURS.filter(h => h !== 12)) {
    const sunSide = Math.sign(model.sunPos(h).x - c);
    assert.equal(model.shadowDir(h), -sunSide, h + ' h');
  }
  assert.equal(model.shadowDir(8), -1, 'morning shadow points west (left)');
  assert.equal(model.shadowDir(16), 1, 'afternoon shadow points east (right)');
  assert.equal(model.shadowDir(12), 0, 'noon: straight under');
});

test('it is night after 18 h: no Sun, no shadow', () => {
  for (const h of DAY_HOURS) assert.equal(model.isNight(h), false, h + ' h is day');
  for (const h of [19, 20, 21, 22, 23, 24]) {
    assert.equal(model.isNight(h), true, h + ' h is night');
    assert.equal(model.sunPos(h).up, false);
    assert.equal(model.shadowLength(h, 10), 0);
  }
  assert.equal(model.MIN, 6);
  assert.equal(model.MAX, 24);
});

/* ---------- lesson ---------- */
test('the hook says a pale Moon can show in the day', () => {
  assert.equal(hook.options.length, 2);
  assert.equal(hook.answer, 0);
  assert.equal(hook.options[hook.answer].text.vi, 'Có ngày thấy được');
});

for (const [questionId, answer] of [
  ['w-shortest', 'Buổi trưa'], ['w-night', 'Trăng và sao'], ['p-sunset', 'Phía tây'], ['p-day-stars', 'Sai rồi'],
  ['p-noon-shadow', 'Bóng ngắn lại'], ['p-day-moon', 'Sai rồi'], ['a-bright-sun', 'Không nhìn Mặt Trời'], ['a-school-shadow', 'Bóng dài']
]) {
  test(questionId + ' has the right answer', () => {
    const correct = questionsById.get(questionId).options.filter(option => option.correct);
    assert.deepEqual(Array.from(correct, option => option.text.vi), [answer]);
  });
}

test('every question has two picture choices and one correct answer', () => {
  for (const question of questions) {
    assert.equal(question.type, 'mcq', question.id);
    assertPictureChoices(question.options, question.id);
    assert.equal(question.options.filter(option => option.correct).length, 1, question.id);
  }
});

test('the hook has two picture choices', () => {
  assertPictureChoices(hook.options, 'hook');
});

test('"right / wrong" answer marks are neutral grey, never red or green', () => {
  for (const question of questions.filter(q => q.kind === 'find-error')) {
    for (const option of question.options) assert.doesNotMatch(option.svg, /#dc2626|#ef4444|#16a34a|#22c55e|#15803d/i, question.id);
  }
});

test('grade-1 limits: sizes of the steps and word counts', () => {
  assert.ok(why.blocks.length >= 3 && why.blocks.length <= 10, 'why blocks ' + why.blocks.length);
  assert.ok(why.blocks.some(b => b.type === 'chain') && why.blocks.some(b => b.type === 'check'));
  assert.equal(practice.questions.length, 4);
  assert.ok(practice.questions.some(q => q.kind === 'find-error'));
  assert.ok(practice.questions.some(q => q.kind === 'what-if'));
  assert.equal(apply.questions.length, 2);
  assert.equal(review.cards.length, 5);
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12);
  for (const b of why.blocks) {
    if (b.type === 'chain') b.items.forEach(it => assert.ok(words(it.text.vi) <= 8, it.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 20, b.text.vi);
  }
  for (const q of questions) {
    assert.ok(words(q.prompt.vi) <= 12, q.prompt.vi);
    q.options.forEach(o => { assert.ok(words(o.text.vi) <= 4, o.text.vi); assert.ok(words(o.feedback.vi) <= 20, o.feedback.vi); });
  }
});

test('step 3 warns against looking at the Sun and busts the daytime-stars myth', () => {
  const callouts = why.blocks.filter(b => b.type === 'callout');
  assert.ok(callouts.some(b => b.kind === 'warning' && /Không nhìn thẳng vào Mặt Trời/.test(b.text.vi)));
  assert.ok(callouts.some(b => b.kind === 'myth' && /sao/.test(b.text.vi)));
  const chain = why.blocks.find(b => b.type === 'chain');
  assert.equal(chain.items[2].text.vi, 'Chiều Mặt Trời xuống thấp, bóng lại dài.');
});

test('Vietnamese text in figures is at least size 26 in 400-wide frames, no ALL CAPS', () => {
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.svg !== 'string' || !/viewBox="0 0 400 /.test(entry.svg)) continue;
    for (const m of entry.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const size = +(m[1].match(/font-size="([\d.]+)"/) || [])[1];
      assert.ok(size >= 26, `${trail}: "${m[2]}" size ${size}`);
      if (/[a-zà-ỹ]{2}/i.test(m[2])) assert.notEqual(m[2], m[2].toUpperCase(), `${trail}: ALL CAPS "${m[2]}"`);
    }
  }
});

test('pictures put east on the right: the morning Sun is right of centre, the evening Sun left', () => {
  // the "rises east" key point: its Sun (class="sun") is right of the middle; the noon card has it in the middle
  const cx = svg => +svg.match(/<circle class="sun" cx="([\d.]+)"/)[1];
  assert.ok(cx(lesson.steps.summary.keyPoints[0].svg) > 200);
  assert.ok(Math.abs(cx(lesson.steps.summary.keyPoints[1].svg) - 200) < 0.5);
  const chain = why.blocks.find(b => b.type === 'chain');
  assert.ok(cx(chain.items[2].svg) < 200, 'afternoon Sun in the west');
});

test('the night pictures draw exactly the stars the alt text counts', () => {
  const night = why.blocks.filter(b => b.type === 'chain')[1].items[0];
  assert.match(night.alt.vi, /bảy ngôi sao/);
  assert.equal((night.svg.match(/class="star"/g) || []).length, 7);
  const kp = lesson.steps.summary.keyPoints[2];
  assert.match(kp.alt.vi, /sáu ngôi sao/);
  assert.equal((kp.svg.match(/class="star"/g) || []).length, 6);
});

test('English text has no Vietnamese diacritics', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, `${trail}.en`);
  }
});

test('Vietnamese read-aloud text has no raw maths signs', () => {
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+]/, trail);
  }
});

test('the textbook reference is marked pending', () => {
  assert.match(KL.nodes[id].ref.vi, /chờ đối chiếu SGK/);
  assert.match(fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8'), /CHỜ ĐỐI CHIẾU SGK/);
});

test('the lesson credits CK-12', () => {
  assert.match(fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8'), /\bCK-12\b/);
});

test('the widget completes every explore task', () => {
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8');
  const calls = new Set(Array.from(source.matchAll(/\bctx\s*\.\s*done\s*\(\s*(['"])([^'"]+)\1\s*\)/g), match => match[2]));
  assert.deepEqual(Array.from(explore.tasks, t => t.id), ['morning', 'noon', 'evening']);
  for (const task of explore.tasks) {
    assert.equal(task.auto, true, task.id);
    assert.ok(calls.has(task.id), `Missing ctx.done('${task.id}')`);
  }
});

test('version is bumped to 3', () => {
  assert.equal(lesson.version, 3);
});

test('widget DOM interaction completes tasks only at target hours', () => {
  function makeEl(tag) {
    return {
      tagName: tag.toUpperCase(), attrs: {}, children: [], listeners: {},
      className: '', hidden: false, disabled: false, value: '', innerHTML: '', textContent: '',
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k]; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); },
      click() { if (this.disabled) return; (this.listeners.click || []).forEach(fn => fn({ target: this })); },
      emit(ev) { (this.listeners[ev] || []).forEach(fn => fn({ target: this })); }
    };
  }
  function walk(node, out = []) {
    if (!node || typeof node !== 'object') return out;
    out.push(node);
    for (const c of node.children || []) walk(c, out);
    return out;
  }
  const origUi = KL.ui, origSvg = KL.svg;
  KL.ui = {
    h(spec, attrs, children) {
      const parts = spec.split('.');
      const el = makeEl(parts[0] || 'div');
      if (parts.length > 1) el.className = parts.slice(1).join(' ');
      if (attrs) for (const [k, v] of Object.entries(attrs)) {
        if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v);
      }
      const list = Array.isArray(children) ? children : children != null ? [children] : [];
      for (const c of list) el.appendChild(typeof c === 'string' ? { textContent: c } : c);
      return el;
    },
    bi(b) { return { textContent: b?.vi || '' }; },
    clear(el) { el.children = []; return el; },
    addStyle() {}
  };
  KL.svg = Object.assign({}, origSvg, { create() { return makeEl('svg'); } });
  try {
    const host = makeEl('div'), done = [];
    KL.widgets[id + '/day-slider'](host, { done: t => done.push(t) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);
    assert.deepEqual(done, [], 'no task done on load');
    byRole('hour-plus').click(); // 10h
    assert.deepEqual(done, [], '10h does not complete any task');
    const range = byRole('hour-range');
    range.value = '18'; range.emit('change');
    assert.ok(!done.includes('evening'), '18h is not past 18h');
    byRole('hour-6').click();
    assert.ok(done.includes('morning'), '6h completes morning');
    byRole('hour-12').click();
    assert.ok(done.includes('noon'), '12h completes noon');
    byRole('hour-20').click();
    assert.ok(done.includes('evening'), '20h completes evening');
  } finally {
    KL.ui = origUi;
    KL.svg = origSvg;
  }
});

function checkSvgBounds(svg, label) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return [];
  const W = +vb[1], H = +vb[2], issues = [];
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attr = m[1], raw = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!raw) continue;
    const x = +(attr.match(/\sx="(-?[\d.]+)"/) || [])[1];
    const y = +(attr.match(/\sy="(-?[\d.]+)"/) || [])[1];
    const size = +(attr.match(/\sfont-size="([\d.]+)"/) || [])[1];
    const anchor = (attr.match(/\stext-anchor="([^"]+)"/) || [])[1] || 'start';
    const isEn = /\sclass="en"/.test(attr);
    if (!Number.isFinite(size) || size < 18) issues.push(`${label}: size ${size} < 18 ("${raw}")`);
    if (!isEn && W >= 400 && size < 22) issues.push(`${label}: VI size ${size} < 22 ("${raw}")`);
    const w = raw.length * 0.55 * size;
    const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    const right = anchor === 'middle' ? x + w / 2 : anchor === 'end' ? x : x + w;
    if (left < 2 || right > W - 2 || y - size * 0.85 < 2 || y + size * 0.25 > H - 2) {
      issues.push(`${label}: "${raw}" out of [${W}x${H}] (L=${left.toFixed(1)}, R=${right.toFixed(1)}, y=${y})`);
    }
  }
  return issues;
}

test('rule 91: all SVG text fits within 4 edges and meets minimum size', () => {
  const issues = [];
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.svg === 'string') issues.push(...checkSvgBounds(entry.svg, trail));
  }
  assert.deepEqual(issues, []);
  const badSvg = '<svg viewBox="0 0 400 100"><text x="380" y="50" font-size="26" text-anchor="middle">Chữ bị tràn mép phải</text></svg>';
  assert.ok(checkSvgBounds(badSvg, 'overflow-check').length > 0, 'overflow self-test must catch clipped centered text');
});
