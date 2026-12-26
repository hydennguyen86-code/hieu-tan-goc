'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's1-senses';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/dark-room'].model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));

function assertPictureChoices(options, label) {
  assert.equal(options.length, 2, label);
  for (const [i, option] of options.entries()) {
    const choice = `${label} option ${i + 1}`;
    assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
    for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
  }
}

function* lessonEntries(value, trail = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [trail, value];
  for (const [key, child] of Object.entries(value)) yield* lessonEntries(child, `${trail}.${key}`);
}

test('the room light reveals all three objects', () => {
  assert.deepEqual(Array.from(model.visible(true, null)).sort(), ['ball', 'bear', 'book']);
});

test('nothing is visible in the unlit room', () => {
  assert.deepEqual(Array.from(model.visible(false, null)), []);
});

test('the torch on the right reveals the ball and hides the bear', () => {
  const visible = model.visible(false, { x: model.AIMS.right, y: 180 });
  assert.ok(visible.includes('ball'));
  assert.ok(!visible.includes('bear'));
});

test('each torch aim reveals exactly one object', () => {
  const expected = { left: 'bear', mid: 'book', right: 'ball' };
  assert.deepEqual(Object.keys(model.AIMS).sort(), Object.keys(expected).sort());
  for (const [aim, x] of Object.entries(model.AIMS)) {
    assert.deepEqual(Array.from(model.visible(false, { x, y: 180 })), [expected[aim]], aim);
  }
});

test('the torch reveals nothing when aimed at empty space', () => {
  assert.deepEqual(Array.from(model.visible(false, { x: 200, y: 40 })), []);
});

test('a stronger drum hit makes the rice bounce higher', () => {
  const soft = model.bounce('soft');
  assert.ok(soft > 0);
  assert.ok(model.bounce('strong') > soft);
});

test('the rice stays still without a drum hit', () => {
  assert.equal(model.bounce('none'), 0);
});

test('the drum is silent without a hit', () => {
  assert.equal(model.sound('none'), 'none');
});

test('the hook says the ball cannot be seen in the dark', () => {
  assert.equal(hook.answer, 0);
  assert.equal(hook.options[hook.answer].text.vi, 'Không thấy');
});

for (const [questionId, answer, title] of [
  ['w-bell', 'Tai', 'ears hear the bell'],
  ['w-still', 'Không kêu', 'a still drum is silent'],
  ['a-candy', 'Báo bố mẹ', 'tell a parent about strange candy'],
  ['a-sun', 'Không nhìn', 'look away from the Sun']
]) {
  test(title, () => {
    const correct = questionsById.get(questionId).options.filter(option => option.correct);
    assert.deepEqual(Array.from(correct, option => option.text.vi), [answer], questionId);
  });
}

test('a safety callout warns against looking straight at the Sun', () => {
  const warnings = why.blocks.filter(block => block.type === 'callout' && block.kind === 'warning');
  assert.ok(warnings.some(block => /không (?:được )?nhìn thẳng (?:vào )?Mặt Trời/i.test(block.text.vi)));
});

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

test('English text has no Vietnamese diacritics', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, `${trail}.en`);
    for (const [, label] of (entry.svg || '').matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(label.normalize(), vietnamese, `${trail}.svg`);
    }
  }
});

test('Vietnamese read-aloud text has no raw maths signs', () => {
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+]/, trail);
    }
  }
});

test('the textbook reference is marked pending', () => {
  assert.match(KL.nodes[id].ref.vi, /chờ đối chiếu SGK/);
});

test('the lesson credits CK-12', () => {
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(source, /\bCK-12\b/);
});

test('the widget completes every explore task', () => {
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8');
  const calls = new Set(Array.from(source.matchAll(/\bctx\s*\.\s*done\s*\(\s*(['"])([^'"]+)\1\s*\)/g), match => match[2]));
  for (const taskId of ['dark', 'torch', 'drum', ...explore.tasks.map(task => task.id)]) {
    assert.ok(calls.has(taskId), `Missing ctx.done('${taskId}')`);
  }
});

test('version is bumped to 4', () => {
  assert.equal(lesson.version, 4);
});

test('widget DOM interaction completes tasks only on right actions', () => {
  function makeEl(tag) {
    const el = {
      tagName: tag.toUpperCase(), attrs: {}, children: [], listeners: {},
      className: '', hidden: false, disabled: false, innerHTML: '', textContent: '',
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k]; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); },
      click() { if (this.disabled) return; (this.listeners.click || []).forEach(fn => fn({ target: this })); }
    };
    return el;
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
  KL.svg = Object.assign({}, origSvg, {
    create() { return makeEl('svg'); },
    reducedMotion() { return true; },
    animate() { return () => {}; },
    point() { return { x: 0, y: 0 }; }
  });
  try {
    const host = makeEl('div'), done = [];
    const inst = KL.widgets[id + '/dark-room'](host, { done: t => done.push(t) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);
    assert.deepEqual(done, [], 'no task done before clicking');
    byRole('torch').click();
    assert.deepEqual(done, [], 'torch disabled when light is on');
    byRole('light').click();
    assert.ok(done.includes('dark'), 'light off completes dark');
    byRole('torch').click();
    byRole('aim-left').click();
    assert.ok(!done.includes('torch'), 'aiming at bear does not complete torch');
    byRole('aim-right').click();
    assert.ok(done.includes('torch'), 'aiming at ball completes torch');
    byRole('view-drum').click();
    byRole('hit-soft').click();
    assert.ok(!done.includes('drum'), 'soft tap does not complete drum');
    byRole('hit-strong').click();
    assert.ok(done.includes('drum'), 'strong hit completes drum');
    inst.destroy();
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
